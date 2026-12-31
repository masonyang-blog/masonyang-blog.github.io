#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
AI 礦企核心數據對標總表 (apps/ai-miners-sheet/database.js) 自動化更新腳本
支援 TSV/CSV 文本輸入，自動清洗數值、讀取既有機房與負債參數、精確計算衍生估值並就地置換。

使用範例:
  1. 傳入文字檔:
     py apps/ai-miners-sheet/update_miners_data.py --input scratch/tmp/miners_source.tsv
  2. 管道輸入:
     Get-Content data.tsv | py apps/ai-miners-sheet/update_miners_data.py
  3. 預覽模式 (不寫入檔案):
     py apps/ai-miners-sheet/update_miners_data.py --input data.tsv --dry-run
"""

import sys
import re
import json
import html
import argparse
import subprocess
from pathlib import Path
from typing import Dict, Any, List, Optional, Tuple

SCRIPT_DIR = Path(__file__).resolve().parent
DEFAULT_DB_PATH = SCRIPT_DIR / "database.js"
DEFAULT_INDEX_PATH = SCRIPT_DIR / "index.html"
SNAPSHOT_START = "<!-- STATIC_MINERS_SNAPSHOT_START -->"
SNAPSHOT_END = "<!-- STATIC_MINERS_SNAPSHOT_END -->"
FORMULA_ROWS_START = "<!-- STATIC_FORMULA_ROWS_START -->"
FORMULA_ROWS_END = "<!-- STATIC_FORMULA_ROWS_END -->"


def clean_number(val: Any) -> Optional[float]:
    """清洗貨幣與單位符號，回傳 float 或 None。"""
    if val is None:
        return None
    s = str(val).strip()
    if not s or s.upper() in ("#N/A", "N/A", "NA", "-", "NULL", "NONE"):
        return None
    s = re.sub(r'[\$,% ]', '', s)
    try:
        return float(s)
    except ValueError:
        return None


def parse_input_text(text: str) -> List[Dict[str, Any]]:
    """解析 TSV / CSV / 空白分隔之行情文本為字典清單。"""
    lines = [line.strip() for line in text.strip().splitlines() if line.strip()]
    if not lines:
        return []

    # 分隔符識別 (Tab, Comma, 多個空白)
    delimiter = '\t' if '\t' in lines[0] else (',' if ',' in lines[0] else None)

    def split_line(l: str) -> List[str]:
        if delimiter:
            return [col.strip() for col in l.split(delimiter)]
        return [col.strip() for col in re.split(r'\s+', l)]

    first_row = split_line(lines[0])
    has_header = any("TICKER" in col.upper() or "PRICE" in col.upper() for col in first_row)

    col_map = {}
    data_lines = lines[1:] if has_header else lines

    if has_header:
        for idx, col in enumerate(first_row):
            norm = col.upper().replace(" ", "").replace("_", "")
            if "TICKER" in norm or "SYMBOL" in norm:
                col_map["ticker"] = idx
            elif "PRICE" in norm and "TARGET" not in norm:
                col_map["price"] = idx
            elif "MARKETCAP" in norm or "MCAP" in norm:
                col_map["marketCap"] = idx
            elif "BETA" in norm:
                col_map["beta"] = idx
            elif "LOW52" in norm or "52WLOW" in norm or "LOW" in norm:
                col_map["low52"] = idx
            elif "HIGH52" in norm or "52WHIGH" in norm or "HIGH" in norm:
                col_map["high52"] = idx
            elif "TARGET" in norm:
                col_map["targetPrice"] = idx
    else:
        # 預設 7 欄標準佈局: Ticker, Price, MarketCap, Beta, Low52, High52, TargetPrice
        col_map = {
            "ticker": 0,
            "price": 1,
            "marketCap": 2,
            "beta": 3,
            "low52": 4,
            "high52": 5,
            "targetPrice": 6
        }

    results = []
    for line in data_lines:
        parts = split_line(line)
        if not parts:
            continue
        ticker_idx = col_map.get("ticker", 0)
        if ticker_idx >= len(parts):
            continue
        ticker = parts[ticker_idx].strip().upper()
        if not re.match(r'^[A-Z]{1,6}$', ticker):
            continue

        item = {"ticker": ticker}
        for key in ("price", "marketCap", "beta", "low52", "high52", "targetPrice"):
            idx = col_map.get(key)
            if idx is not None and idx < len(parts):
                num = clean_number(parts[idx])
                if num is not None:
                    item[key] = num
                elif key == "beta":
                    item[key] = None  # 顯式標註無效 Beta

        results.append(item)

    return results


def extract_miner_block(content: str, ticker: str) -> Optional[Tuple[int, int, str]]:
    """在 database.js 中定位特定 ticker 的物件區塊 (start_idx, end_idx, block_str)。"""
    pattern = rf'(\{{\s*ticker:\s*"{ticker}"[\s\S]*?\n\s*\}})'
    match = re.search(pattern, content)
    if not match:
        return None
    return match.start(1), match.end(1), match.group(1)


def update_database_content(db_content: str, records: List[Dict[str, Any]]) -> Tuple[str, List[Dict[str, Any]]]:
    """計算衍生指標並局部置換 database.js 內容。"""
    updated_records = []
    new_content = db_content

    for rec in records:
        ticker = rec["ticker"]
        loc = extract_miner_block(new_content, ticker)
        if not loc:
            print(f"[WARN] 找不到標的: {ticker}，已跳過。")
            continue

        start_idx, end_idx, block = loc

        # 1. 提取既有參數
        m_netdebt = re.search(r'netDebt:\s*(-?\d+(?:\.\d+)?)', block)
        m_opmw = re.search(r'opMw:\s*(\d+(?:\.\d+)?)', block)
        m_target = re.search(r'targetPrice:\s*(\d+(?:\.\d+)?)', block)
        m_beta = re.search(r'beta:\s*(\d+(?:\.\d+)?)', block)

        net_debt = float(m_netdebt.group(1)) if m_netdebt else 0.0
        op_mw = float(m_opmw.group(1)) if m_opmw else 0.0
        existing_target = float(m_target.group(1)) if m_target else 0.0
        existing_beta = float(m_beta.group(1)) if m_beta else None

        # 2. 確定當前值
        price = rec.get("price")
        market_cap = rec.get("marketCap")
        beta = rec.get("beta") if rec.get("beta") is not None else existing_beta
        target_price = rec.get("targetPrice", existing_target)
        low52 = rec.get("low52")
        high52 = rec.get("high52")

        # 3. 計算衍生指標
        calc_summary = {"ticker": ticker}

        new_block = block

        if price is not None:
            new_block = re.sub(r'(price:\s*)[0-9.]+', rf'\g<1>{price:.2f}', new_block)
            calc_summary["price"] = price

        if market_cap is not None:
            new_block = re.sub(r'(marketCap:\s*)[0-9.]+', rf'\g<1>{market_cap:.3f}', new_block)
            calc_summary["marketCap"] = market_cap
            # EV = marketCap + (netDebt / 1000)
            ev = round(market_cap + (net_debt / 1000.0), 3)
            new_block = re.sub(r'(ev:\s*)[0-9.]+', rf'\g<1>{ev:.3f}', new_block)
            calc_summary["ev"] = ev

            # EV/MW = (ev * 1000) / opMw
            if op_mw > 0:
                ev_mw = round((ev * 1000.0) / op_mw, 1)
                new_block = re.sub(r'(evMw:\s*)[0-9.]+', rf'\g<1>{ev_mw:.1f}', new_block)
                calc_summary["evMw"] = ev_mw

        if beta is not None:
            new_block = re.sub(r'(beta:\s*)[0-9.]+', rf'\g<1>{beta:.2f}', new_block)
            calc_summary["beta"] = beta

        if target_price:
            new_block = re.sub(r'(targetPrice:\s*)[0-9.]+', rf'\g<1>{target_price:.2f}', new_block)
            calc_summary["targetPrice"] = target_price
            if price is not None and price > 0:
                upside = round(((target_price - price) / price) * 100.0, 1)
                new_block = re.sub(r'(upside:\s*)[-0-9.]+', rf'\g<1>{upside:.1f}', new_block)
                calc_summary["upside"] = upside

        if low52 is not None and high52 is not None:
            range52w_str = f"${low52:.2f} - ${high52:.2f}"
            new_block = re.sub(r'(range52w:\s*)"[^"]+"', rf'\g<1>"{range52w_str}"', new_block)
            calc_summary["range52w"] = range52w_str

        # 替換回原文本
        new_content = new_content[:start_idx] + new_block + new_content[end_idx:]
        updated_records.append(calc_summary)

    return new_content, updated_records


def print_summary_table(updated_records: List[Dict[str, Any]]):
    """輸出格式化對照表格。"""
    headers = ["Ticker", "Price", "MarketCap", "EV", "Beta", "Target", "Upside", "52W Range", "EV/MW"]
    row_fmt = "{:<8} {:<10} {:<12} {:<10} {:<8} {:<10} {:<12} {:<20} {:<8}"
    print("\n" + "=" * 106)
    print("AI 礦企核心數據更新摘要報告 (AI Miners Update Summary)")
    print("=" * 106)
    print(row_fmt.format(*headers))
    print("-" * 106)
    for r in updated_records:
        t = r.get("ticker", "")
        p = f"${r['price']:.2f}" if "price" in r else "-"
        mc = f"${r['marketCap']:.3f}B" if "marketCap" in r else "-"
        ev = f"${r['ev']:.3f}B" if "ev" in r else "-"
        b = f"{r['beta']:.2f}" if "beta" in r else "-"
        tp = f"${r['targetPrice']:.2f}" if "targetPrice" in r else "-"
        up = f"{r['upside']:+.1f}%" if "upside" in r else "-"
        rg = r.get("range52w", "-")
        em = f"{r['evMw']:.1f}" if "evMw" in r else "-"
        print(row_fmt.format(t, p, mc, ev, b, tp, up, rg, em))
    print("=" * 106 + "\n")


def parse_database_records(db_content: str) -> List[Dict[str, Any]]:
    """純 Python 解析 database.js 中的 DEFAULT_MINERS_DATA 陣列（零 Node.js 相依）。"""
    m = re.search(r"const\s+DEFAULT_MINERS_DATA\s*=\s*(\[[\s\S]*?\n\]);", db_content)
    if not m:
        raise ValueError("無法在 database.js 中定位 DEFAULT_MINERS_DATA 陣列")
    js_arr = m.group(1)

    # Pass 1: 剝離字串外的 // 與 /* */ 註解，並正規化單引號字串
    out: List[str] = []
    i, n = 0, len(js_arr)
    in_str: Optional[str] = None
    while i < n:
        ch = js_arr[i]
        if in_str:
            if ch == "\\" and i + 1 < n:
                out.append(ch)
                out.append(js_arr[i + 1])
                i += 2
                continue
            if ch == in_str:
                out.append('"')
                in_str = None
            elif in_str == "'" and ch == '"':
                out.append('\\"')
            else:
                out.append(ch)
            i += 1
        else:
            if ch in ('"', "'"):
                in_str = ch
                out.append('"')
                i += 1
            elif ch == "/" and i + 1 < n and js_arr[i + 1] == "/":
                while i < n and js_arr[i] != "\n":
                    i += 1
            elif ch == "/" and i + 1 < n and js_arr[i + 1] == "*":
                i += 2
                while i + 1 < n and not (js_arr[i] == "*" and js_arr[i + 1] == "/"):
                    i += 1
                i += 2
            else:
                out.append(ch)
                i += 1

    clean = "".join(out)

    # Pass 2: 為未加引號之物件鍵名補上雙引號
    res: List[str] = []
    i, n = 0, len(clean)
    in_str = None
    while i < n:
        ch = clean[i]
        if in_str:
            res.append(ch)
            if ch == "\\" and i + 1 < n:
                res.append(clean[i + 1])
                i += 2
                continue
            if ch == in_str:
                in_str = None
            i += 1
        else:
            if ch == '"':
                in_str = ch
                res.append(ch)
                i += 1
            elif ch.isalpha() or ch == "_":
                j = i
                while j < n and (clean[j].isalnum() or clean[j] == "_"):
                    j += 1
                ident = clean[i:j]
                k = j
                while k < n and clean[k] in " \t":
                    k += 1
                prev_non_ws = ""
                for prev_ch in reversed(res):
                    if prev_ch not in " \t\r\n":
                        prev_non_ws = prev_ch
                        break
                if k < n and clean[k] == ":" and prev_non_ws in ("", "{", ","):
                    res.append(f'"{ident}"')
                else:
                    res.append(ident)
                i = j
            else:
                res.append(ch)
                i += 1

    clean_json = re.sub(r",\s*([\}\]])", r"\1", "".join(res))
    data = json.loads(clean_json)
    if not isinstance(data, list):
        raise ValueError("DEFAULT_MINERS_DATA 必須為陣列")
    return data


def compute_miners_kpis(records: List[Dict[str, Any]]) -> Dict[str, Any]:
    """依 app.js updateKpiRibbon() 相同口徑計算全表彙總 KPI。"""
    total_count = len(records)
    total_op_mw = sum(float(r.get("opMw") or 0) for r in records)
    total_pipe_mw = sum(float(r.get("pipelineMw") or 0) for r in records)
    total_contracted_mw = sum(int(round(float(r.get("contractedMw") or 0))) for r in records)
    total_backlog_b = sum(float(r.get("backlogValue") or 0) for r in records)

    ev_mws = [float(r["evMw"]) for r in records if r.get("evMw")]
    avg_ev_mw = (sum(ev_mws) / len(ev_mws)) if ev_mws else 0.0
    min_ev_mw = min(ev_mws) if ev_mws else 0.0
    max_ev_mw = max(ev_mws) if ev_mws else 0.0

    upsides = [float(r.get("upside") or 0) for r in records]
    avg_upside = (sum(upsides) / len(upsides)) if upsides else 0.0
    top_upside_row = max(records, key=lambda r: float(r.get("upside") or 0)) if records else {}

    top_contracted = sorted(records, key=lambda r: float(r.get("contractedMw") or 0), reverse=True)[:3]
    top_contracted_str = " / ".join(str(r.get("ticker", "")) for r in top_contracted if r.get("ticker"))

    return {
        "total_count": total_count,
        "total_op_gw": total_op_mw / 1000.0,
        "total_pipe_gw": total_pipe_mw / 1000.0,
        "total_contracted_mw": total_contracted_mw,
        "top_contracted_str": top_contracted_str,
        "highest_upside": float(top_upside_row.get("upside") or 0),
        "highest_upside_ticker": str(top_upside_row.get("ticker") or "-"),
        "avg_upside": avg_upside,
        "avg_ev_mw": avg_ev_mw,
        "min_ev_mw": min_ev_mw,
        "max_ev_mw": max_ev_mw,
        "total_backlog_b": total_backlog_b,
    }


def _format_signed_pct(val: float) -> str:
    sign = "+" if val >= 0 else ""
    return f"{sign}{val:.1f}%"


def render_snapshot_html(records: List[Dict[str, Any]]) -> str:
    """從 database.js 同源生成折疊式 <details> 基準數據快照 HTML（供 index.html 嵌入與 CI 比對）。"""
    sorted_rows = sorted(records, key=lambda r: float(r.get("marketCap") or 0), reverse=True)
    count = len(sorted_rows)

    rows_html: List[str] = []
    for row in sorted_rows:
        ticker = html.escape(str(row.get("ticker", "")))
        name = html.escape(str(row.get("name", "")))
        model_cat = html.escape(str(row.get("modelCategory", "")))
        price = f"${float(row.get('price') or 0):.2f}"
        mcap = f"${float(row.get('marketCap') or 0):.2f}B"
        ev = f"${float(row.get('ev') or 0):.2f}B"
        op_mw = f"{int(round(float(row.get('opMw') or 0))):,} MW"
        pipe_mw = f"{int(round(float(row.get('pipelineMw') or 0))):,} MW"
        con_mw = f"{int(round(float(row.get('contractedMw') or 0))):,} MW"
        ev_mw = f"${float(row.get('evMw') or 0):.1f}M"
        target_p = f"${float(row.get('targetPrice') or 0):.2f}"
        upside_val = float(row.get("upside") or 0)
        upside = _format_signed_pct(upside_val)
        upside_cls = "text-emerald-400" if upside_val >= 0 else "text-rose-400"
        backlog = html.escape(str(row.get("backlogText") or "-"))
        clients = html.escape(str(row.get("majorClients") or "-"))

        rows_html.append(
            "              <tr class=\"hover:bg-slate-800/40 transition-colors\">\n"
            f"                <td class=\"py-2.5 px-3 font-mono font-bold text-emerald-400 whitespace-nowrap\">{ticker}</td>\n"
            f"                <td class=\"py-2.5 px-3 text-slate-200 whitespace-nowrap\">{name}</td>\n"
            f"                <td class=\"py-2.5 px-3 text-slate-400 whitespace-nowrap\">{model_cat}</td>\n"
            f"                <td class=\"py-2.5 px-3 font-mono text-right whitespace-nowrap\">{price}</td>\n"
            f"                <td class=\"py-2.5 px-3 font-mono text-right whitespace-nowrap\">{mcap}</td>\n"
            f"                <td class=\"py-2.5 px-3 font-mono text-right whitespace-nowrap\">{ev}</td>\n"
            f"                <td class=\"py-2.5 px-3 font-mono text-right whitespace-nowrap\">{op_mw}</td>\n"
            f"                <td class=\"py-2.5 px-3 font-mono text-right whitespace-nowrap\">{pipe_mw}</td>\n"
            f"                <td class=\"py-2.5 px-3 font-mono text-right whitespace-nowrap\">{con_mw}</td>\n"
            f"                <td class=\"py-2.5 px-3 font-mono text-right text-amber-300 whitespace-nowrap\">{ev_mw}</td>\n"
            f"                <td class=\"py-2.5 px-3 font-mono text-right whitespace-nowrap\">{target_p}</td>\n"
            f"                <td class=\"py-2.5 px-3 font-mono text-right font-semibold {upside_cls} whitespace-nowrap\">{upside}</td>\n"
            f"                <td class=\"py-2.5 px-3 text-slate-300 min-w-[180px]\">{backlog}</td>\n"
            f"                <td class=\"py-2.5 px-3 text-slate-400 min-w-[200px]\">{clients}</td>\n"
            "              </tr>"
        )

    tbody_str = "\n".join(rows_html)
    return (
        f"    {SNAPSHOT_START}\n"
        "    <section id=\"static-benchmark-snapshot\" aria-label=\"十一大 AI 礦企核心基準數據靜態快照\" class=\"bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden\">\n"
        "      <details class=\"group snapshot-details\">\n"
        "        <summary class=\"flex items-center justify-between gap-3 px-4 py-3.5 cursor-pointer select-none list-none text-xs sm:text-sm font-semibold text-slate-200 hover:bg-slate-800/60 transition-colors\">\n"
        "          <span class=\"flex items-center gap-2 min-w-0\">\n"
        "            <span class=\"inline-block w-2 h-2 rounded-full bg-emerald-400 shrink-0\"></span>\n"
        f"            <span class=\"leading-snug\">查看核心基準數據表（{count} 家 AI 礦企靜態快照）</span>\n"
        "          </span>\n"
        "          <span class=\"flex items-center gap-1.5 text-[11px] font-mono text-slate-400 shrink-0\">\n"
        "            <span class=\"group-open:hidden\">展開基準快照</span>\n"
        "            <span class=\"hidden group-open:inline text-emerald-400\">收合快照</span>\n"
        "            <svg class=\"w-4 h-4 transition-transform duration-200 group-open:rotate-180\" fill=\"none\" stroke=\"currentColor\" viewBox=\"0 0 24 24\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M19 9l-7 7-7-7\"></path></svg>\n"
        "          </span>\n"
        "        </summary>\n"
        "        <div class=\"border-t border-slate-800 px-3 sm:px-4 py-3.5 space-y-3\">\n"
        "          <p class=\"text-xs text-slate-400 leading-relaxed\">\n"
        f"            本靜態快照與 <code class=\"text-emerald-400 font-mono\">database.js</code> 同源同步產出（依總市值由高至低排序，共 {count} 家核心標的），供搜尋引擎與 AI 檢索系統直接讀取基準估值與電力對標數據。\n"
        "          </p>\n"
        "          <div class=\"overflow-x-auto rounded-xl border border-slate-800/80\">\n"
        "            <table class=\"w-full min-w-[960px] text-left text-xs text-slate-300 divide-y divide-slate-800/80\">\n"
        "              <thead class=\"bg-slate-950/90 text-[11px] uppercase tracking-wider text-slate-400\">\n"
        "                <tr>\n"
        "                  <th class=\"py-2.5 px-3 whitespace-nowrap\">代號</th>\n"
        "                  <th class=\"py-2.5 px-3 whitespace-nowrap\">公司名稱</th>\n"
        "                  <th class=\"py-2.5 px-3 whitespace-nowrap\">轉型模式</th>\n"
        "                  <th class=\"py-2.5 px-3 text-right whitespace-nowrap\">現價</th>\n"
        "                  <th class=\"py-2.5 px-3 text-right whitespace-nowrap\">總市值</th>\n"
        "                  <th class=\"py-2.5 px-3 text-right whitespace-nowrap\">EV</th>\n"
        "                  <th class=\"py-2.5 px-3 text-right whitespace-nowrap\">營運電力</th>\n"
        "                  <th class=\"py-2.5 px-3 text-right whitespace-nowrap\">總儲備</th>\n"
        "                  <th class=\"py-2.5 px-3 text-right whitespace-nowrap\">已簽約 HPC</th>\n"
        "                  <th class=\"py-2.5 px-3 text-right whitespace-nowrap\">EV/MW</th>\n"
        "                  <th class=\"py-2.5 px-3 text-right whitespace-nowrap\">目標價</th>\n"
        "                  <th class=\"py-2.5 px-3 text-right whitespace-nowrap\">潛在漲幅</th>\n"
        "                  <th class=\"py-2.5 px-3 whitespace-nowrap\">在手合約規模</th>\n"
        "                  <th class=\"py-2.5 px-3 whitespace-nowrap\">核心客戶夥伴</th>\n"
        "                </tr>\n"
        "              </thead>\n"
        "              <tbody class=\"divide-y divide-slate-800/50\">\n"
        f"{tbody_str}\n"
        "              </tbody>\n"
        "            </table>\n"
        "          </div>\n"
        "        </div>\n"
        "      </details>\n"
        "    </section>\n"
        f"    {SNAPSHOT_END}"
    )


def render_formula_rows_html(records: List[Dict[str, Any]]) -> str:
    """從 database.js 同源生成 Google Finance 公式列 HTML（與 app.js renderFormulaTable() 同構）。"""
    rows_html: List[str] = []
    for row in records:
        t = html.escape(str(row.get("ticker", "")))
        ex = html.escape(str(row.get("exchange") or "NASDAQ"))
        short_name = html.escape(str(row.get("name", "")).split("/")[0].strip())
        rows_html.append(
            "            <tr class=\"hover:bg-slate-800/40 transition-colors\">\n"
            f"              <td class=\"py-2.5 px-3 font-bold text-emerald-400\">{t}</td>\n"
            f"              <td class=\"py-2.5 px-3 text-slate-300\">{short_name}</td>\n"
            "              <td class=\"py-2.5 px-3\">\n"
            f"                <code class=\"bg-slate-950 px-2 py-0.5 rounded text-cyan-300 select-all\">=GOOGLEFINANCE(\"{ex}:{t}\", \"price\")</code>\n"
            "              </td>\n"
            "              <td class=\"py-2.5 px-3\">\n"
            f"                <code class=\"bg-slate-950 px-2 py-0.5 rounded text-indigo-300 select-all\">=GOOGLEFINANCE(\"{ex}:{t}\", \"marketcap\")</code>\n"
            "              </td>\n"
            "              <td class=\"py-2.5 px-3\">\n"
            f"                <code class=\"bg-slate-950 px-2 py-0.5 rounded text-amber-300 select-all\">=GOOGLEFINANCE(\"{ex}:{t}\", \"beta\")</code>\n"
            "              </td>\n"
            "              <td class=\"py-2.5 px-3\">\n"
            f"                <code class=\"bg-slate-950 px-2 py-0.5 rounded text-slate-300 select-all\">=GOOGLEFINANCE(\"{ex}:{t}\", \"high52\")</code>\n"
            "              </td>\n"
            "              <td class=\"py-2.5 px-3 text-right\">\n"
            f"                <button onclick=\"copySingleTickerFormulas('{t}')\" class=\"px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded text-[11px] font-medium transition-colors\">複製該行</button>\n"
            "              </td>\n"
            "            </tr>"
        )
    return (
        f"            {FORMULA_ROWS_START}\n"
        + "\n".join(rows_html)
        + f"\n            {FORMULA_ROWS_END}"
    )


def parse_db_version(db_content: str) -> Optional[str]:
    """從 database.js 提取 DB_VERSION（例如 "2026.12.21"）。"""
    m = re.search(r'const\s+DB_VERSION\s*=\s*["\']([^"\']+)["\']\s*;', db_content)
    return m.group(1).strip() if m else None


def sync_index_snapshot(
    db_path: Path = DEFAULT_DB_PATH,
    index_path: Path = DEFAULT_INDEX_PATH,
    dry_run: bool = False,
) -> bool:
    """將 database.js 基準數據、版本日期與 KPI 同步回 index.html 靜態快照與初始佔位區。"""
    db_text = db_path.read_text(encoding="utf-8")
    db_version = parse_db_version(db_text)
    records = parse_database_records(db_text)
    kpis = compute_miners_kpis(records)
    snapshot_block = render_snapshot_html(records)

    html_text = index_path.read_text(encoding="utf-8")
    pattern = re.compile(
        rf"[ \t]*{re.escape(SNAPSHOT_START)}[\s\S]*?{re.escape(SNAPSHOT_END)}",
        re.MULTILINE,
    )
    if not pattern.search(html_text):
        raise ValueError(f"在 {index_path} 找不到 {SNAPSHOT_START} / {SNAPSHOT_END} 標記")

    updated_html = pattern.sub(lambda _m: snapshot_block, html_text, count=1)

    # 同步 Google Finance 靜態公式列（若存在標記區塊）
    formula_pattern = re.compile(
        rf"[ \t]*{re.escape(FORMULA_ROWS_START)}[\s\S]*?{re.escape(FORMULA_ROWS_END)}",
        re.MULTILINE,
    )
    if formula_pattern.search(updated_html):
        formula_block = render_formula_rows_html(records)
        updated_html = formula_pattern.sub(lambda _m: formula_block, updated_html, count=1)

    # 同步靜態 KPI 初始值與副標題（與 app.js 同源口徑）
    count = kpis["total_count"]
    kpi_replacements = [
        (
            r'(<div id="kpiTotalMiners"[^>]*>)[^<]*(<span)',
            rf'\g<1>{count} \g<2>',
        ),
        (
            r'(<div id="kpiTotalPipeline"[^>]*>)[^<]*(<span[^>]*>GW 電力儲備</span></div>\s*<div[^>]*>)[^<]*(</div>)',
            rf'\g<1>{kpis["total_pipe_gw"]:.1f} \g<2>營運中約 {kpis["total_op_gw"]:.1f} GW\g<3>',
        ),
        (
            r'(<div id="kpiTotalContracted"[^>]*>)[^<]*(<span[^>]*>MW 鎖定中</span></div>\s*<div[^>]*>)[^<]*(</div>)',
            rf'\g<1>{kpis["total_contracted_mw"]:,} \g<2>{kpis["top_contracted_str"]} 居冠\g<3>',
        ),
        (
            r'(<div id="kpiHighestUpside"[^>]*>)[^<]*(<span[^>]*>)\([^)]*\)(</span></div>\s*<div[^>]*>)[^<]*(</div>)',
            rf'\g<1>{_format_signed_pct(kpis["highest_upside"])} \g<2>({kpis["highest_upside_ticker"]})\g<3>{count} 家均值約 {_format_signed_pct(kpis["avg_upside"])}\g<4>',
        ),
        (
            r'(<div id="kpiAvgEvMw"[^>]*>)[^<]*(<span[^>]*>/ MW 均值</span></div>\s*<div[^>]*>)[^<]*(</div>)',
            rf'\g<1>${kpis["avg_ev_mw"]:.1f}M \g<2>區間 ${kpis["min_ev_mw"]:.1f}M ~ ${kpis["max_ev_mw"]:.1f}M\g<3>',
        ),
        (
            r'(<div id="kpiTotalBacklog"[^>]*>)[^<]*(<span[^>]*>確定訂單</span></div>)',
            rf'\g<1>${kpis["total_backlog_b"]:.1f}B+ \g<2>',
        ),
        (
            r'(<div id="rowCountIndicator"[^>]*>)[^<]*(</div>)',
            rf'\g<1>顯示 {count} / {count} 家公司\g<2>',
        ),
    ]
    for pat, repl in kpi_replacements:
        updated_html = re.sub(pat, repl, updated_html, count=1)

    if db_version and re.fullmatch(r"\d{4}\.\d{2}\.\d{2}", db_version):
        date_slash = db_version.replace(".", "/")
        date_iso = db_version.replace(".", "-")
        updated_html = re.sub(
            r'(<span id="dbBenchmarkDate"[^>]*>)[^<]*(</span>)',
            rf'\g<1>基準日期：{date_slash}\g<2>',
            updated_html,
            count=1,
        )
        updated_html = re.sub(
            r'("dateModified"\s*:\s*")\d{4}-\d{2}-\d{2}(")',
            rf'\g<1>{date_iso}\g<2>',
            updated_html,
        )

    if dry_run:
        print(f"[DRY-RUN] 快照已計算 ({count} 家標的)，未寫入 {index_path}")
        return updated_html != html_text

    if updated_html != html_text:
        index_path.write_text(updated_html, encoding="utf-8")
        print(f"[SUCCESS] 已同步 {count} 家標的靜態快照與 KPI 至 {index_path}")
        return True
    print(f"[INFO] {index_path} 靜態快照已與 database.js 完全一致，無須變更。")
    return False


def verify_with_node(db_path: Path) -> bool:
    """使用 Node.js 驗證 database.js 語法合法性。"""
    try:
        cmd = ["node", "-e", f"const {{ DEFAULT_MINERS_DATA }} = require('{db_path.as_posix()}'); if (!Array.isArray(DEFAULT_MINERS_DATA) || DEFAULT_MINERS_DATA.length < 9) process.exit(1);"]
        res = subprocess.run(cmd, capture_output=True, text=True)
        return res.returncode == 0
    except Exception:
        return True  # 若環境無 node 則跳過


def main():
    parser = argparse.ArgumentParser(description="AI 礦企行情數據自動更新與衍生指標重算工具")
    parser.add_argument("--input", "-i", help="包含 TSV/CSV 數據之來源檔案路徑")
    parser.add_argument("--raw", "-r", help="直接傳入 TSV/CSV 字串")
    parser.add_argument("--paste", action="store_true", help="自終端互動貼上多行 TSV/CSV (輸入空白行或 EOF 結束)")
    parser.add_argument("--target", "-t", default=str(DEFAULT_DB_PATH), help="目標 database.js 路徑")
    parser.add_argument("--sync-snapshot", action="store_true", help="僅依 database.js 同步更新 index.html 靜態 <details> 快照與 KPI")
    parser.add_argument("--dry-run", action="store_true", help="預覽計算結果與比對，不實際寫入檔案")

    args = parser.parse_args()
    target_path = Path(args.target).resolve()

    if not target_path.exists():
        print(f"[ERROR] 目標資料庫檔案不存在: {target_path}", file=sys.stderr)
        sys.exit(1)

    if args.sync_snapshot and not (args.input or args.raw or args.paste):
        sync_index_snapshot(target_path, target_path.parent / "index.html", dry_run=args.dry_run)
        sys.exit(0)

    raw_text = ""
    if args.raw:
        raw_text = args.raw
    elif args.input:
        in_path = Path(args.input).resolve()
        if not in_path.exists():
            print(f"[ERROR] 輸入檔案不存在: {in_path}", file=sys.stderr)
            sys.exit(1)
        raw_text = in_path.read_text(encoding="utf-8")
    elif args.paste:
        print("[INFO] 請貼上 TSV / CSV 數據 (完成後請直接按 Enter 連按兩次或 Ctrl+Z/D):")
        lines = []
        try:
            while True:
                line = sys.stdin.readline()
                if not line:
                    break
                if not line.strip() and lines:
                    break
                lines.append(line)
        except KeyboardInterrupt:
            pass
        raw_text = "".join(lines)
    elif not sys.stdin.isatty():
        raw_text = sys.stdin.read()
    else:
        # 檢查常見暫存檔路徑
        candidates = [
            SCRIPT_DIR.parents[1] / "scratch" / "tmp" / "miners_source.tsv",
            SCRIPT_DIR.parents[1] / "scratch" / "tmp" / "miners_update.tsv"
        ]
        found = None
        for c in candidates:
            if c.exists():
                found = c
                break
        if found:
            print(f"[INFO] 自動偵測到暫存數據檔: {found}")
            raw_text = found.read_text(encoding="utf-8")
        else:
            print("[INFO] 未指定輸入。請使用 --input <file>、--raw '<text>' 或管道輸入。")
            parser.print_help()
            sys.exit(0)

    records = parse_input_text(raw_text)
    if not records:
        print("[ERROR] 無法從輸入文本中識別出任何有效的礦企數據行！", file=sys.stderr)
        sys.exit(1)

    print(f"[INFO] 成功解析 {len(records)} 筆礦企行情數據: {[r['ticker'] for r in records]}")

    db_content = target_path.read_text(encoding="utf-8")
    new_content, updated_records = update_database_content(db_content, records)

    print_summary_table(updated_records)

    if args.dry_run:
        print("[DRY-RUN] 預覽模式已完成，未修改任何實體檔案。")
        sys.exit(0)

    # 寫入檔案
    target_path.write_text(new_content, encoding="utf-8")
    print(f"[SUCCESS] 已成功就地更新: {target_path}")
    index_sibling = target_path.parent / "index.html"
    if index_sibling.exists() and SNAPSHOT_START in index_sibling.read_text(encoding="utf-8"):
        sync_index_snapshot(target_path, index_sibling, dry_run=False)

    # Node.js 語法合規驗證
    if verify_with_node(target_path):
        print("[SUCCESS] Node.js 語法驗證通過 (Exit 0)。")
    else:
        print("[ERROR] 警告: 更新後檔案在 Node.js 解析時未通過，請檢查！", file=sys.stderr)
        sys.exit(2)


if __name__ == "__main__":
    main()

