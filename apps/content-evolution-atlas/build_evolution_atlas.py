#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
apps/content-evolution-atlas/build_evolution_atlas.py
Mason Yang Blog — Content Evolution Atlas 薄轉接資料產生器 (Zero-Dependency, Idempotent)

單一掃描器原則：
- 透過 in-process 匯入 tools.analyze_content_evolution.run_analysis() 取得演化指標與全站 link_map。
- 本腳本嚴禁自行解析 HTML，嚴禁透過 subprocess 呼叫外部腳本再讀 JSON。
- 輸出決定性 (deterministic) JS 檔：assets/data/content-evolution-atlas.js (window.__EVOLUTION_ATLAS__)。

使用範例：
    py apps/content-evolution-atlas/build_evolution_atlas.py
    py apps/content-evolution-atlas/build_evolution_atlas.py --gsc Pages.csv
    py apps/content-evolution-atlas/build_evolution_atlas.py --gsc-queries Queries.csv
    py apps/content-evolution-atlas/build_evolution_atlas.py --quiet
"""
from __future__ import annotations

import argparse
import csv
import datetime as dt
import json
import re
import sys
from collections import Counter, defaultdict
from pathlib import Path
from typing import Any, Dict, List, Optional, Set, Tuple

ROOT_DIR = Path(__file__).resolve().parent.parent.parent
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))

from tools.analyze_content_evolution import (  # noqa: E402
    DEFAULT_BASE_URL,
    _normalize_internal_href,
    load_knowledge_js,
    run_analysis,
)
from tools.core.ssot_parser import load_articles_js  # noqa: E402
from tools.propagate_metrics import (  # noqa: E402
    DEFAULT_REGISTRY_PATH,
    audit_freshness_cli,
    extract_latest_news_date,
)

DEFAULT_ATLAS_OUT = ROOT_DIR / "assets" / "data" / "content-evolution-atlas.js"

TOPIC_FRESHNESS_ORDER: Tuple[str, ...] = (
    "topic-macro",
    "topic-ai",
    "topic-crypto-web3",
    "topic-gold-currency-crisis",
    "topic-mental-health-rehab",
    "topic-core",
)

LAYER_ORDER: Tuple[str, ...] = (
    "L1A_POINT_PROJECT",
    "L1B_POINT_KNOWLEDGE",
    "L1C_PLANE_TOPIC",
    "L2_LINE_POST",
    "L2_LINE_NEWS",
    "L2_LINE_AI_WORKFLOW",
    "L0_PULSE",
)

EDGE_TYPE_ORDER: Dict[str, int] = {
    "callout_backfill": 0,
    "timeline_cite": 1,
    "hub_aggregate": 2,
    "body_link": 3,
    "entity_link": 4,
    "pulse_ref": 5,
    "gap_suggest": 6,
}


def classify_layer(node_key: str) -> Optional[str]:
    """依路徑規則判定節點所屬「點／線／面／脈衝」層級。"""
    if node_key.startswith("pulse:"):
        return "L0_PULSE"
    if node_key.startswith("project/"):
        return "L1A_POINT_PROJECT"
    if node_key.startswith("knowledge/"):
        return "L1B_POINT_KNOWLEDGE"
    if node_key.startswith("post/topic-"):
        return "L1C_PLANE_TOPIC"
    if node_key.startswith("post/"):
        return "L2_LINE_POST"
    if node_key.startswith("news/"):
        return "L2_LINE_NEWS"
    if node_key.startswith("ai-workflow/"):
        return "L2_LINE_AI_WORKFLOW"
    return None


def _is_entity_target(target: str) -> bool:
    return target.startswith("project/") or target.startswith("knowledge/")


def build_atlas_payload(
    gsc_path: Optional[Path] = None,
    gsc_base_url: str = DEFAULT_BASE_URL,
    gsc_queries_path: Optional[Path] = None,
) -> Dict[str, Any]:
    """透過 in-process run_analysis() 組裝 Content Evolution Atlas 資料契約。"""
    report = run_analysis(
        gsc_path=gsc_path,
        gsc_base_url=gsc_base_url,
        quiet=True,
        include_link_map=True,
        write_outputs=False,
    )

    link_map: Dict[str, Dict[str, Set[str]]] = report.get("link_map", {})
    aux: Dict[str, Any] = report.get("_atlas_aux", {})
    pulse_list: List[Dict[str, Any]] = aux.get("pulse_list", [])
    gsc_impressions: Dict[str, int] = aux.get("gsc_impressions", {})

    # 1. 蒐集全站節點與層級映射
    layers: Dict[str, str] = {}
    for link in sorted(link_map.keys()):
        layer = classify_layer(link)
        if layer:
            layers[link] = layer

    pulse_nodes: List[Tuple[str, Optional[str]]] = []
    for p in pulse_list:
        pid = str(p.get("id", "")).strip()
        if not pid:
            continue
        p_key = f"pulse:{pid}"
        layers[p_key] = "L0_PULSE"
        rel_url = str(p.get("related_post_url", "") or "").strip()
        norm_target = _normalize_internal_href(rel_url, "") if rel_url else None
        pulse_nodes.append((p_key, norm_target))

    # 2. 組裝真實連結邊（排除重複與自連結）
    real_edge_set: Set[Tuple[str, str, str]] = set()
    real_pair_seen: Set[Tuple[str, str]] = set()

    for source in sorted(link_map.keys()):
        entry = link_map[source]
        targets = sorted(entry.get("targets", set()))
        callout_targets = entry.get("callout_targets", set())
        timeline_targets = entry.get("timeline_targets", set())
        source_layer = layers.get(source)

        for target in targets:
            if target == source or target not in layers:
                continue

            if source_layer == "L2_LINE_NEWS" and target in callout_targets and target.startswith("post/"):
                etype = "callout_backfill"
            elif source.startswith("post/") and target in timeline_targets and target.startswith("news/"):
                etype = "timeline_cite"
            elif source_layer == "L1C_PLANE_TOPIC" and (target.startswith("post/") or target.startswith("news/")):
                etype = "hub_aggregate"
            elif _is_entity_target(target):
                etype = "entity_link"
            else:
                etype = "body_link"

            real_edge_set.add((source, target, etype))
            real_pair_seen.add((source, target))

    # Pulse -> related_post_url
    for p_key, norm_target in sorted(pulse_nodes):
        if norm_target and norm_target in layers:
            real_edge_set.add((p_key, norm_target, "pulse_ref"))
            real_pair_seen.add((p_key, norm_target))

    # 3. 純衍生 gap_suggest 邊（僅來自既有 analyzer 輸出，不另寫推論邏輯）
    gap_edge_set: Set[Tuple[str, str, str]] = set()

    for cand in report.get("backfill_candidates", []):
        src = cand.get("news_link", "")
        if src not in layers:
            continue
        for dst in cand.get("target_posts", []):
            if dst in layers and src != dst and (src, dst) not in real_pair_seen:
                gap_edge_set.add((src, dst, "gap_suggest"))

    for gap in report.get("freshness_gaps", []):
        src = gap.get("post_link", "")
        if src not in layers:
            continue
        for item in gap.get("uncited_newer_news", []):
            dst = item.get("link", "")
            if dst in layers and src != dst and (src, dst) not in real_pair_seen:
                gap_edge_set.add((src, dst, "gap_suggest"))

    for wave in report.get("same_wave_clusters", []):
        if wave.get("consolidated"):
            continue
        src = wave.get("earlier_link", "")
        dst = wave.get("later_link", "")
        if src in layers and dst in layers and src != dst and (src, dst) not in real_pair_seen:
            gap_edge_set.add((src, dst, "gap_suggest"))

    all_edges_sorted = sorted(
        real_edge_set | gap_edge_set,
        key=lambda e: (EDGE_TYPE_ORDER.get(e[2], 99), e[0], e[1]),
    )
    edges: List[Dict[str, str]] = [
        {"source": s, "target": t, "type": et} for (s, t, et) in all_edges_sorted
    ]

    # 4. 計算節點指標 metrics（僅以真實連結計算出入度）
    in_deg: Counter[str] = Counter()
    out_deg: Counter[str] = Counter()
    for s, t, _ in real_edge_set:
        out_deg[s] += 1
        in_deg[t] += 1

    has_timeline_map: Dict[str, bool] = {}
    for p in report.get("evergreen_posts", []):
        has_timeline_map[p["link"]] = bool(p.get("has_timeline", False))
    for h in report.get("topic_hubs", []):
        has_timeline_map[h["link"]] = bool(h.get("has_timeline", False))

    uncited_map: Dict[str, int] = {
        g["post_link"]: int(g.get("uncited_newer_news_count", 0))
        for g in report.get("freshness_gaps", [])
        if g.get("post_link")
    }

    metrics: Dict[str, Dict[str, Any]] = {}
    for node_key in sorted(layers.keys()):
        lm_entry = link_map.get(node_key)
        has_callout = bool(lm_entry and lm_entry.get("callout_targets"))
        m_rec: Dict[str, Any] = {
            "inDegree": int(in_deg.get(node_key, 0)),
            "outDegree": int(out_deg.get(node_key, 0)),
            "hasCallout": has_callout,
            "hasTimeline": bool(has_timeline_map.get(node_key, False)),
            "uncitedNewerNewsCount": int(uncited_map.get(node_key, 0)),
        }
        if node_key in gsc_impressions:
            m_rec["gscImpressions"] = int(gsc_impressions[node_key])
        metrics[node_key] = m_rec

    # 5. 統計 meta（UI 數字唯一來源；使用決定性日期確保同日連跑冪等）
    layer_counts: Dict[str, int] = {k: 0 for k in LAYER_ORDER}
    for layer_name in layers.values():
        layer_counts[layer_name] = layer_counts.get(layer_name, 0) + 1

    edge_type_counts: Counter[str] = Counter(e["type"] for e in edges)
    orphan_count = sum(
        1 for k, m in metrics.items()
        if not k.startswith("pulse:") and m["inDegree"] == 0
    )

    evolution = {
        "overview": report.get("overview", {}),
        "topics": report.get("topics", []),
        "tags": report.get("tags", []),
        "action_queue": report.get("action_queue", []),
        "freshness_gaps": report.get("freshness_gaps", []),
        "backfill_candidates": report.get("backfill_candidates", []),
        "same_wave_clusters": report.get("same_wave_clusters", []),
        "metrics_freshness": _build_metrics_freshness(report),
        "content_matrix_opportunities": report.get("content_matrix_opportunities", {}),
        "intent_opportunities": _build_intent_opportunities(gsc_queries_path),
    }

    payload: Dict[str, Any] = {
        "meta": {
            "generated": {
                "date": dt.date.today().isoformat(),
                "gsc_source": str(gsc_path) if gsc_path else None,
                "gsc_queries_source": str(gsc_queries_path) if gsc_queries_path else None,
            },
            "counts": {
                "layers": layer_counts,
                "total_nodes": len(layers),
                "total_edges": len(edges),
                "real_edges": len(real_edge_set),
                "gap_edges": len(gap_edge_set),
                "orphan_nodes": orphan_count,
                "edge_types": {k: int(edge_type_counts.get(k, 0)) for k in sorted(EDGE_TYPE_ORDER.keys())},
            },
        },
        "layers": dict(sorted(layers.items())),
        "metrics": metrics,
        "edges": edges,
        "evolution": evolution,
    }
    return payload


def _build_metrics_freshness(
    report: Dict[str, Any],
    registry_path: Path = DEFAULT_REGISTRY_PATH,
) -> Dict[str, Any]:
    """透過 in-process audit_freshness_cli 與中央帳本組裝全站 6 大主題指標新鮮度。"""
    if not registry_path.exists():
        return {
            "available": False,
            "registry_updated_at": "",
            "summary": {
                "total_topics": 0,
                "fresh_count": 0,
                "stale_count": 0,
                "static_count": 0,
                "evergreen_gap_count": 0,
            },
            "topics": [],
            "evergreen_gaps_top10": [],
        }

    registry = json.loads(registry_path.read_text(encoding="utf-8"))
    audit = audit_freshness_cli(registry, report, topic_filter=None)
    alert_by_topic = {
        a.get("topic"): a
        for a in audit.get("topic_ledger_alerts", [])
        if isinstance(a, dict) and a.get("topic")
    }
    hub_by_link = {
        h.get("link"): h
        for h in report.get("topic_hubs", [])
        if isinstance(h, dict) and h.get("link")
    }

    topic_map: Dict[str, Dict[str, Any]] = {}
    for topic_id, t_cfg in sorted(registry.get("topics", {}).items()):
        hub_page = str(t_cfg.get("hub_page", ""))
        ledger = t_cfg.get("macro_ledger", []) or []
        ledger_max = max([str(item.get("updated_at", "")) for item in ledger] or [""])
        hub_info = hub_by_link.get(hub_page, {})
        latest_news_date = extract_latest_news_date(hub_info.get("cited_news", []))
        alert = alert_by_topic.get(topic_id)
        status = "STALE" if alert else "FRESH"
        message = (
            str(alert.get("message", ""))
            if alert
            else "帳本指標已與 Hub 最新引用研報同步"
        )
        topic_map[topic_id] = {
            "topic": topic_id,
            "hub_page": hub_page,
            "mode": "dynamic",
            "status": status,
            "metric_count": len(ledger),
            "ledger_max_updated_at": ledger_max,
            "latest_cited_news_date": latest_news_date,
            "message": message,
        }

    core_cfg = registry.get("entities", {}).get("topic_core")
    if isinstance(core_cfg, dict):
        core_hub = str(core_cfg.get("target_page", "post/topic-core.html"))
        core_metrics = core_cfg.get("metrics", {}) or {}
        core_max = max(
            [
                str(m.get("updated_at", ""))
                for m in core_metrics.values()
                if isinstance(m, dict)
            ]
            or [""]
        )
        core_hub_info = hub_by_link.get(core_hub, {})
        core_latest_news = extract_latest_news_date(core_hub_info.get("cited_news", []))
        topic_map["topic-core"] = {
            "topic": "topic-core",
            "hub_page": core_hub,
            "mode": "static_anchor",
            "status": "STATIC",
            "metric_count": len(core_metrics),
            "ledger_max_updated_at": core_max,
            "latest_cited_news_date": core_latest_news,
            "message": "靜態戰略專題錨點（由 entities.topic_core 受管）",
        }

    ordered_keys = [k for k in TOPIC_FRESHNESS_ORDER if k in topic_map]
    ordered_keys.extend(sorted(k for k in topic_map if k not in TOPIC_FRESHNESS_ORDER))
    topic_items = [topic_map[k] for k in ordered_keys]

    evergreen_gaps = list(audit.get("evergreen_freshness_gaps", []))
    evergreen_gaps.sort(
        key=lambda g: (-int(g.get("uncited_newer_news_count", 0)), str(g.get("post_link", "")))
    )

    return {
        "available": True,
        "registry_updated_at": str(registry.get("updated_at", "")),
        "summary": {
            "total_topics": len(topic_items),
            "fresh_count": sum(1 for item in topic_items if item["status"] == "FRESH"),
            "stale_count": sum(1 for item in topic_items if item["status"] == "STALE"),
            "static_count": sum(1 for item in topic_items if item["status"] == "STATIC"),
            "evergreen_gap_count": len(evergreen_gaps),
        },
        "topics": topic_items,
        "evergreen_gaps_top10": evergreen_gaps[:10],
    }


GSC_QUERY_COLUMN_ALIASES: Dict[str, Set[str]] = {
    "query": {"top queries", "query", "queries", "熱門查詢", "查詢", "搜尋字詞", "search query"},
    "clicks": {"clicks", "點擊次數", "點擊"},
    "impressions": {"impressions", "曝光次數", "曝光"},
    "ctr": {"ctr", "點閱率"},
    "position": {"position", "排名", "平均排名"},
}

INTENT_TRIGGER_RULES: Tuple[Tuple[str, re.Pattern[str]], ...] = (
    ("VS", re.compile(r"(\bvs\.?\b|比較|對比|對決|差異|差別|哪個好|優缺點)", re.IGNORECASE)),
    ("HOW TO", re.compile(r"(如何|怎麼|教學|步驟|指南|攻略|手冊|實戰|how\s+to|guide)", re.IGNORECASE)),
    ("WHAT IS", re.compile(r"(是什麼|何謂|意思|定義|原理|概念|入門|百科|what\s+is|meaning)", re.IGNORECASE)),
    ("WHY", re.compile(r"(為何|為什麼|原因|真相|暴跌|崩盤|大跌|why)", re.IGNORECASE)),
)

INTENT_ACTION_SUGGESTIONS: Dict[str, str] = {
    "WHAT IS": "新增 knowledge/ 詞條或 WHAT IS 定義錨點",
    "HOW TO": "撰寫 HOW TO 實戰指南 / 操作手冊",
    "VS": "補齊 VS 橫向比較 / 決策對決專文",
    "WHY": "新增 WHY 歸因分析或長青框架專文",
}

_STRIP_TRIGGER_RE = re.compile(
    r"(是什麼|何謂|什麼意思|意思|定義|原理|概念|入門|如何|怎麼買|怎麼做|怎麼用|怎麼|教學|步驟|指南|攻略|手冊|"
    r"為何|為什麼|原因|真相|\bvs\.?\b|比較|對比|對決|差異|差別|哪個好|優缺點|"
    r"what\s+is|how\s+to|why|meaning|guide|[\s\?\？\!\！,，。:：;；/／\-—_()（）\[\]【】]+)",
    re.IGNORECASE,
)


def _parse_gsc_int(raw: str) -> int:
    cleaned = re.sub(r"[^\d\-]", "", str(raw or "").strip())
    if not cleaned:
        return 0
    try:
        return int(cleaned)
    except ValueError:
        return 0


def _parse_gsc_float(raw: str) -> Optional[float]:
    cleaned = str(raw or "").strip().replace("%", "").replace(",", "")
    if not cleaned:
        return None
    try:
        return float(cleaned)
    except ValueError:
        return None


def _resolve_gsc_query_columns(headers: List[str]) -> Dict[str, int]:
    normalized = [h.strip().lower() for h in headers]
    mapping: Dict[str, int] = {}
    for field, aliases in GSC_QUERY_COLUMN_ALIASES.items():
        for idx, header in enumerate(normalized):
            if header in aliases:
                mapping[field] = idx
                break
    if "query" not in mapping or "clicks" not in mapping or "impressions" not in mapping:
        raise ValueError(
            f"無法辨識 GSC Queries 必要欄位（需包含 查詢、點擊、曝光）。偵測到的表頭為：{headers}"
        )
    return mapping


def _detect_query_intent(text: str) -> Optional[str]:
    for intent, pattern in INTENT_TRIGGER_RULES:
        if pattern.search(text):
            return intent
    return None


def _extract_core_subject(query: str) -> str:
    stripped = _STRIP_TRIGGER_RE.sub(" ", query).strip()
    return re.sub(r"\s+", " ", stripped)


def _normalize_match_text(text: str) -> str:
    return re.sub(r"[\s\-_/:：,，。？\?！!（）()【】\[\]]+", "", str(text or "").lower())


def _build_intent_opportunities(
    gsc_queries_path: Optional[Path] = None,
    min_impressions: int = 5,
    max_ctr: float = 5.0,
    top_n: int = 10,
) -> Dict[str, Any]:
    """解析選配 GSC Queries CSV/TSV，交叉比對既有標題與知識庫，產出 Top N 意圖缺口機會榜。"""
    if gsc_queries_path is None:
        return {
            "available": False,
            "source": None,
            "total_queries_scanned": 0,
            "intent_matched_count": 0,
            "gap_count": 0,
            "items": [],
        }

    if not gsc_queries_path.exists():
        raise FileNotFoundError(f"找不到指定的 GSC Queries 檔案：{gsc_queries_path}")

    raw_text = gsc_queries_path.read_text(encoding="utf-8-sig")
    lines = [line for line in raw_text.splitlines() if line.strip()]
    if len(lines) < 2:
        return {
            "available": True,
            "source": str(gsc_queries_path),
            "total_queries_scanned": 0,
            "intent_matched_count": 0,
            "gap_count": 0,
            "items": [],
        }

    sample = "\n".join(lines[:5])
    delimiter = "\t" if sample.count("\t") > sample.count(",") else ","
    reader = csv.reader(lines, delimiter=delimiter)
    headers = next(reader)
    col_map = _resolve_gsc_query_columns(headers)

    # 載入既有文章與知識卡語料（不解析 HTML，嚴守單一掃描器原則）
    articles = load_articles_js()
    knowledge_items = load_knowledge_js()

    article_corpus: List[Dict[str, Any]] = []
    for art in articles:
        title = str(art.get("title", "")).strip()
        link = str(art.get("link", "")).strip()
        if not title:
            continue
        article_corpus.append(
            {
                "title": title,
                "link": link,
                "norm": _normalize_match_text(title),
                "intent": _detect_query_intent(title),
                "is_playbook": str(art.get("category", "")) == "playbook-engineering",
            }
        )

    knowledge_corpus: List[Dict[str, Any]] = []
    for kb in knowledge_items:
        title = str(kb.get("title", "")).strip()
        kb_id = str(kb.get("id", "")).strip()
        link = str(kb.get("link", "")).strip()
        keywords = str(kb.get("keywords", "")).strip()
        if not (title or kb_id):
            continue
        knowledge_corpus.append(
            {
                "title": title or kb_id,
                "link": link,
                "norm": _normalize_match_text(f"{title} {kb_id} {keywords}"),
            }
        )

    total_scanned = 0
    intent_matched = 0
    candidates: List[Dict[str, Any]] = []

    for row in reader:
        if len(row) <= max(col_map["query"], col_map["clicks"], col_map["impressions"]):
            continue
        query = row[col_map["query"]].strip()
        if not query:
            continue
        total_scanned += 1

        intent = _detect_query_intent(query)
        if not intent:
            continue
        intent_matched += 1

        clicks = _parse_gsc_int(row[col_map["clicks"]])
        impressions = _parse_gsc_int(row[col_map["impressions"]])
        ctr_val = (
            _parse_gsc_float(row[col_map["ctr"]])
            if "ctr" in col_map and col_map["ctr"] < len(row)
            else None
        )
        if ctr_val is None:
            ctr_val = (clicks / impressions * 100.0) if impressions > 0 else 0.0
        pos_val = (
            _parse_gsc_float(row[col_map["position"]])
            if "position" in col_map and col_map["position"] < len(row)
            else None
        )

        # 高曝光低點擊門檻
        if impressions < min_impressions or ctr_val >= max_ctr:
            continue

        core_subject = _extract_core_subject(query)
        norm_query = _normalize_match_text(query)
        norm_subject = _normalize_match_text(core_subject)
        subject_tokens = [
            _normalize_match_text(tok)
            for tok in re.split(r"\s+", core_subject)
            if len(_normalize_match_text(tok)) >= 2
        ]

        # 1. 檢查知識庫覆蓋（特別針對 WHAT IS 意圖）
        matched_kb: Optional[Dict[str, str]] = None
        if norm_subject and len(norm_subject) >= 2:
            for kb in knowledge_corpus:
                if norm_subject in kb["norm"] or (
                    subject_tokens and all(tok in kb["norm"] for tok in subject_tokens)
                ):
                    matched_kb = {"title": kb["title"], "link": kb["link"]}
                    break

        if intent == "WHAT IS" and matched_kb is not None:
            continue

        # 2. 檢查既有文章標題覆蓋
        fully_covered = False
        matched_art: Optional[Dict[str, str]] = None
        for art in article_corpus:
            if norm_query and norm_query in art["norm"]:
                fully_covered = True
                break
            subject_hit = bool(
                norm_subject
                and len(norm_subject) >= 2
                and (
                    norm_subject in art["norm"]
                    or (subject_tokens and all(tok in art["norm"] for tok in subject_tokens))
                )
            )
            if subject_hit:
                if art["intent"] == intent or (intent == "HOW TO" and art["is_playbook"]):
                    fully_covered = True
                    break
                if matched_art is None:
                    matched_art = {"title": art["title"], "link": art["link"]}

        if fully_covered:
            continue

        matched_ref = matched_art or matched_kb
        coverage = "PARTIAL_COVERAGE" if matched_ref else "UNCOVERED"
        opp_score = round(impressions * max(0.0, 1.0 - (ctr_val / 100.0)), 1)

        candidates.append(
            {
                "query": query,
                "intent": intent,
                "impressions": impressions,
                "clicks": clicks,
                "ctr": round(ctr_val, 2),
                "position": round(pos_val, 1) if pos_val is not None else None,
                "opportunity_score": opp_score,
                "coverage": coverage,
                "core_subject": core_subject or query,
                "suggested_action": INTENT_ACTION_SUGGESTIONS.get(intent, "補齊對應意圖內容"),
                "matched_ref": matched_ref,
            }
        )

    candidates.sort(
        key=lambda item: (
            0 if item["coverage"] == "UNCOVERED" else 1,
            -item["opportunity_score"],
            -item["impressions"],
            item["ctr"],
            item["query"],
        )
    )

    return {
        "available": True,
        "source": str(gsc_queries_path),
        "total_queries_scanned": total_scanned,
        "intent_matched_count": intent_matched,
        "gap_count": len(candidates),
        "items": candidates[:top_n],
    }


def write_atlas_js(payload: Dict[str, Any], out_path: Path = DEFAULT_ATLAS_OUT) -> None:
    """輸出決定性格式的 window.__EVOLUTION_ATLAS__ JS 檔案。"""
    out_path.parent.mkdir(parents=True, exist_ok=True)
    serialized = json.dumps(payload, ensure_ascii=False, indent=2, sort_keys=True)
    content = (
        "// Auto-generated by apps/content-evolution-atlas/build_evolution_atlas.py\n"
        "// Do not edit manually.\n"
        f"window.__EVOLUTION_ATLAS__ = {serialized};\n"
    )
    out_path.write_text(content, encoding="utf-8", newline="\n")


def build_arg_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        description="Mason Yang Blog — Content Evolution Atlas 薄轉接資料產生器"
    )
    parser.add_argument("--gsc", type=Path, default=None, help="選配 GSC Pages CSV/TSV 檔案路徑（透傳至 analyzer）")
    parser.add_argument(
        "--gsc-queries",
        type=Path,
        default=None,
        help="選配 GSC Queries CSV/TSV 檔案路徑（產出高曝光低點擊意圖缺口 Top 10 機會榜）",
    )
    parser.add_argument("--gsc-base-url", default=DEFAULT_BASE_URL, help=f"網站根網址 (預設: {DEFAULT_BASE_URL})")
    parser.add_argument("--out", type=Path, default=DEFAULT_ATLAS_OUT, help="輸出 JS 檔案路徑")
    parser.add_argument("--quiet", action="store_true", help="僅寫入檔案，不輸出終端摘要")
    return parser


def main() -> int:
    parser = build_arg_parser()
    args = parser.parse_args()
    payload = build_atlas_payload(
        gsc_path=args.gsc,
        gsc_base_url=args.gsc_base_url,
        gsc_queries_path=args.gsc_queries,
    )
    write_atlas_js(payload, out_path=args.out)

    if not args.quiet:
        c = payload["meta"]["counts"]
        opp = payload["evolution"].get("intent_opportunities", {})
        opp_suffix = (
            f", IntentGaps={opp.get('gap_count', 0)} (Top {len(opp.get('items', []))})"
            if opp.get("available")
            else ""
        )
        print(
            f"[OK] Evolution Atlas Built -> {args.out} | "
            f"Nodes={c['total_nodes']}, RealEdges={c['real_edges']}, "
            f"GapEdges={c['gap_edges']}, Orphans={c['orphan_nodes']}{opp_suffix}"
        )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
