#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
BTC 歷史定投模擬器 (apps/dca-simulator/index.html) 靜態快照同源同步腳本

從 apps/dca-simulator/btc-offline-data.js 讀取離線價格序列，
以與 app-dca-simulator.js 完全一致的演算法計算 9 組頻率 × 策略基準績效，
並同步嵌入 index.html 的折疊式 <details> 靜態數據快照區間（供 SEO/AEO 與 CI 防漂移驗證）。

使用範例:
  py apps/dca-simulator/sync_dca_snapshot.py
  py apps/dca-simulator/sync_dca_snapshot.py --check
  py apps/dca-simulator/sync_dca_snapshot.py --dry-run
"""
from __future__ import annotations

import argparse
import html
import json
import re
import sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Dict, List, Sequence, Tuple

SCRIPT_DIR = Path(__file__).resolve().parent
DEFAULT_DATA_PATH = SCRIPT_DIR / "btc-offline-data.js"
DEFAULT_INDEX_PATH = SCRIPT_DIR / "index.html"

SNAPSHOT_START = "<!-- STATIC_DCA_SNAPSHOT_START -->"
SNAPSHOT_END = "<!-- STATIC_DCA_SNAPSHOT_END -->"

DEFAULT_AMOUNT_USD = 100.0
FREQUENCIES: Tuple[Tuple[int, str], ...] = (
    (1, "每日 (Daily)"),
    (7, "每週 (Weekly)"),
    (30, "每月 (Monthly)"),
)
STRATEGIES: Tuple[Tuple[str, str], ...] = (
    ("standard", "無腦定期定額 (Standard DCA)"),
    ("sma200", "跌破 200 日均線才買 (Below 200 SMA)"),
    ("dip20", "較歷史高點回落 20% 才買 (Dip > 20%)"),
)


def parse_offline_btc_data(js_text: str) -> List[Tuple[int, float]]:
    """純 Python 解析 btc-offline-data.js 中的 window.STATIC_BTC_DATA 陣列。"""
    match = re.search(r"STATIC_BTC_DATA\s*=\s*(?=\[)", js_text)
    if not match:
        raise ValueError("無法在 btc-offline-data.js 找到 STATIC_BTC_DATA 陣列定義")
    raw, _ = json.JSONDecoder().raw_decode(js_text, match.end())
    return [(int(row[0]), float(row[1])) for row in raw]


def build_klines(raw_points: Sequence[Tuple[int, float]]) -> List[Dict[str, Any]]:
    """依 app-dca-simulator.js 同源口徑建置日線序列、動態 ATH 與 200 日均線。"""
    klines: List[Dict[str, Any]] = []
    current_ath = 0.0
    close_prices: List[float] = []
    last_time = 0

    for ts_ms, price in raw_points:
        day_time = (int(ts_ms) // 1000 // 86400) * 86400
        if day_time <= last_time:
            continue
        last_time = day_time

        if price > current_ath:
            current_ath = price
        close_prices.append(price)

        sma200 = sum(close_prices[-200:]) / 200.0 if len(close_prices) >= 200 else None
        klines.append(
            {
                "time": day_time,
                "date": datetime.fromtimestamp(day_time, timezone.utc).strftime("%Y-%m-%d"),
                "price": price,
                "ath": current_ath,
                "sma200": sma200,
            }
        )

    if not klines:
        raise ValueError("btc-offline-data.js 未包含有效的日線價格序列")
    return klines


def simulate_dca(
    klines: Sequence[Dict[str, Any]],
    frequency: int,
    amount: float,
    strategy: str,
) -> Dict[str, Any]:
    """依 app-dca-simulator.js runSimulation() 同源邏輯執行回測。"""
    total_invested = 0.0
    total_coins = 0.0
    buy_count = 0
    days_since_last_buy = 0

    for index, day in enumerate(klines):
        should_buy = False
        if days_since_last_buy >= frequency or index == 0:
            if strategy == "standard":
                should_buy = True
            elif strategy == "sma200":
                should_buy = day["sma200"] is not None and day["price"] < day["sma200"]
            elif strategy == "dip20":
                should_buy = day["price"] < day["ath"] * 0.8
            else:
                raise ValueError(f"不支援的策略代碼: {strategy}")

        if should_buy:
            total_invested += amount
            total_coins += amount / day["price"]
            buy_count += 1
            days_since_last_buy = 1
        else:
            days_since_last_buy += 1

    final_price = klines[-1]["price"]
    final_value = total_coins * final_price
    roi = ((final_value - total_invested) / total_invested) * 100.0 if total_invested > 0 else 0.0
    avg_cost = (total_invested / total_coins) if total_coins > 0 else 0.0

    return {
        "buys": buy_count,
        "invested": total_invested,
        "coins": total_coins,
        "avg_cost": avg_cost,
        "final_value": final_value,
        "roi": roi,
    }


def _format_signed_pct(val: float) -> str:
    sign = "+" if val >= 0 else ""
    return f"{sign}{val:.2f}%"


def render_dca_snapshot_html(raw_points: Sequence[Tuple[int, float]]) -> str:
    """從 btc-offline-data.js 同源生成折疊式 <details> 歷史定投基準快照 HTML。"""
    klines = build_klines(raw_points)
    start_point = klines[0]
    end_point = klines[-1]
    min_point = min(klines, key=lambda d: d["price"])
    max_point = max(klines, key=lambda d: d["price"])
    latest_sma200 = end_point["sma200"]
    sma_text = f"${latest_sma200:,.2f}" if latest_sma200 is not None else "N/A"

    rows_html: List[str] = []
    for freq_days, freq_label in FREQUENCIES:
        for strat_key, strat_label in STRATEGIES:
            res = simulate_dca(klines, freq_days, DEFAULT_AMOUNT_USD, strat_key)
            roi_val = res["roi"]
            roi_cls = (
                "text-emerald-600 dark:text-emerald-400"
                if roi_val >= 0
                else "text-rose-600 dark:text-rose-400"
            )
            rows_html.append(
                "                            <tr class=\"hover:bg-slate-50 dark:hover:bg-slate-700/40 transition-colors\">\n"
                f"                                <td class=\"py-2.5 px-3 font-medium text-slate-900 dark:text-slate-100 whitespace-nowrap\">{html.escape(freq_label)}</td>\n"
                f"                                <td class=\"py-2.5 px-3 text-slate-700 dark:text-slate-200 whitespace-nowrap\">{html.escape(strat_label)}</td>\n"
                f"                                <td class=\"py-2.5 px-3 font-mono text-right whitespace-nowrap\">{res['buys']:,} 次</td>\n"
                f"                                <td class=\"py-2.5 px-3 font-mono text-right whitespace-nowrap\">${res['invested']:,.0f}</td>\n"
                f"                                <td class=\"py-2.5 px-3 font-mono text-right whitespace-nowrap\">{res['coins']:.4f} BTC</td>\n"
                f"                                <td class=\"py-2.5 px-3 font-mono text-right whitespace-nowrap\">${res['avg_cost']:,.0f}</td>\n"
                f"                                <td class=\"py-2.5 px-3 font-mono text-right whitespace-nowrap\">${res['final_value']:,.0f}</td>\n"
                f"                                <td class=\"py-2.5 px-3 font-mono text-right font-semibold {roi_cls} whitespace-nowrap\">{_format_signed_pct(roi_val)}</td>\n"
                "                            </tr>"
            )

    tbody_str = "\n".join(rows_html)
    return (
        f"        {SNAPSHOT_START}\n"
        "        <section id=\"static-dca-snapshot\" aria-label=\"BTC 歷史定投基準數據靜態快照\" class=\"mt-8 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-sm overflow-hidden\">\n"
        "            <details class=\"group snapshot-details\">\n"
        "                <summary class=\"flex items-center justify-between gap-3 px-6 py-4 cursor-pointer select-none list-none text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700/40 transition-colors\">\n"
        "                    <span class=\"flex items-center gap-2.5 min-w-0\">\n"
        "                        <span class=\"inline-block w-2 h-2 rounded-full bg-emerald-500 shrink-0\"></span>\n"
        "                        <span class=\"leading-snug\">查看歷史定投基準數據表（靜態快照）</span>\n"
        "                    </span>\n"
        "                    <span class=\"flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400 shrink-0\">\n"
        "                        <span class=\"group-open:hidden\">展開基準快照</span>\n"
        "                        <span class=\"hidden group-open:inline text-emerald-600 dark:text-emerald-400\">收合快照</span>\n"
        "                        <svg class=\"w-4 h-4 transition-transform duration-200 group-open:rotate-180\" fill=\"none\" stroke=\"currentColor\" viewBox=\"0 0 24 24\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" d=\"M19 9l-7 7-7-7\"></path></svg>\n"
        "                    </span>\n"
        "                </summary>\n"
        "                <div class=\"border-t border-slate-200 dark:border-slate-700 px-6 py-5 space-y-4\">\n"
        "                    <p class=\"text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed\">\n"
        f"                        本靜態快照與 <code class=\"text-emerald-600 dark:text-emerald-400 font-mono\">btc-offline-data.js</code> 同源同步產出（涵蓋 <strong>{start_point['date']}</strong> 至 <strong>{end_point['date']}</strong> 共 <strong>{len(klines):,}</strong> 個交易日；起始收盤價 ${start_point['price']:,.2f}、區間低點 ${min_point['price']:,.2f} [{min_point['date']}]、區間高點 ${max_point['price']:,.2f} [{max_point['date']}]、期末收盤價 ${end_point['price']:,.2f}、期末 200 日均線 {sma_text}），以單次扣款 <strong>${DEFAULT_AMOUNT_USD:,.0f} USD</strong> 依 <code class=\"text-emerald-600 dark:text-emerald-400 font-mono\">app-dca-simulator.js</code> 同源演算法回測各頻率與進場條件組合，供搜尋引擎與 AI 檢索系統直接讀取基準績效數據。\n"
        "                    </p>\n"
        "                    <div class=\"responsive-table-wrapper not-prose overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700/80\">\n"
        "                        <table class=\"not-prose w-full min-w-[760px] text-left text-xs text-slate-700 dark:text-slate-300 divide-y divide-slate-200 dark:divide-slate-700\">\n"
        "                            <thead class=\"bg-slate-50 dark:bg-slate-900/60 text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400\">\n"
        "                                <tr>\n"
        "                                    <th class=\"py-2.5 px-3 whitespace-nowrap\">定投頻率</th>\n"
        "                                    <th class=\"py-2.5 px-3 whitespace-nowrap\">進場策略</th>\n"
        "                                    <th class=\"py-2.5 px-3 text-right whitespace-nowrap\">買入次數</th>\n"
        "                                    <th class=\"py-2.5 px-3 text-right whitespace-nowrap\">總投入本金</th>\n"
        "                                    <th class=\"py-2.5 px-3 text-right whitespace-nowrap\">累積 BTC</th>\n"
        "                                    <th class=\"py-2.5 px-3 text-right whitespace-nowrap\">平均持倉成本</th>\n"
        "                                    <th class=\"py-2.5 px-3 text-right whitespace-nowrap\">期末總價值</th>\n"
        "                                    <th class=\"py-2.5 px-3 text-right whitespace-nowrap\">總報酬率 (ROI)</th>\n"
        "                                </tr>\n"
        "                            </thead>\n"
        "                            <tbody class=\"divide-y divide-slate-100 dark:divide-slate-700/60\">\n"
        f"{tbody_str}\n"
        "                            </tbody>\n"
        "                        </table>\n"
        "                    </div>\n"
        "                </div>\n"
        "            </details>\n"
        "        </section>\n"
        f"        {SNAPSHOT_END}"
    )


def sync_dca_snapshot(
    data_path: Path = DEFAULT_DATA_PATH,
    index_path: Path = DEFAULT_INDEX_PATH,
    dry_run: bool = False,
) -> bool:
    """將 btc-offline-data.js 基準數據同步寫入 apps/dca-simulator/index.html 靜態快照。"""
    raw_points = parse_offline_btc_data(data_path.read_text(encoding="utf-8"))
    snapshot_block = render_dca_snapshot_html(raw_points)

    html_text = index_path.read_text(encoding="utf-8")
    pattern = re.compile(
        rf"[ \t]*{re.escape(SNAPSHOT_START)}[\s\S]*?{re.escape(SNAPSHOT_END)}",
        re.MULTILINE,
    )
    if not pattern.search(html_text):
        raise ValueError(f"在 {index_path} 找不到 {SNAPSHOT_START} / {SNAPSHOT_END} 標記")

    updated_html = pattern.sub(lambda _m: snapshot_block, html_text, count=1)
    changed = updated_html != html_text

    if dry_run:
        status = "需更新" if changed else "已同步"
        print(f"[DRY-RUN] DCA 靜態快照檢查 ({status}): {index_path}")
        return changed

    if changed:
        index_path.write_text(updated_html, encoding="utf-8")
        print(f"[SYNC] 已更新 {index_path} 靜態快照（{len(raw_points)} 筆價格點）")
    else:
        print(f"[SYNC] {index_path} 靜態快照已是最新，無需寫入")
    return changed


def main() -> int:
    parser = argparse.ArgumentParser(description="Sync DCA simulator <details> static snapshot")
    parser.add_argument("--data", type=Path, default=DEFAULT_DATA_PATH, help="Path to btc-offline-data.js")
    parser.add_argument("--index", type=Path, default=DEFAULT_INDEX_PATH, help="Path to index.html")
    parser.add_argument("--dry-run", action="store_true", help="Preview without modifying index.html")
    parser.add_argument("--check", action="store_true", help="Exit 1 if index.html snapshot drifted")
    args = parser.parse_args()

    changed = sync_dca_snapshot(
        data_path=args.data,
        index_path=args.index,
        dry_run=args.dry_run or args.check,
    )
    if args.check and changed:
        print("[ERROR] DCA snapshot drifted from btc-offline-data.js", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
