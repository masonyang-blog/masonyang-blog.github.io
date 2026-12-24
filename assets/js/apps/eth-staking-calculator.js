/**
 * ETH 質押 ETF vs. 鏈上原生質押淨收益試算器 (Shadow DOM 封裝)
 * @class EthStakingCalculatorComponent
 * @description Zero-Build 原生 JS 互動元件，採 closed Shadow DOM 隔離樣式，
 *              支援質押率、ETH 價格、通道抽成、退出天數等滑桿試算、情境預設與費用漏斗拆解。
 */
(function (global) {
    'use strict';

    const TIPS_10Y_YIELD = 0.0273; // 站內 2026-11-28 校準區間下緣 2.73%
    const ETF_SETTLE_DAYS = 1;     // 美國現貨 / 質押 ETF T+1 申贖結算基準
    const DAILY_CHURN_ETH = 57600; // 共識層每日退出上限約 57,600 枚 ETH

    const PRESETS = {
        'ethb-base': {
            label: 'ETHB 基準',
            grossApr: 2.50,
            stakedRatio: 85,
            tauCut: 18.0,
            sponsorFee: 0.25,
            exitDays: 19,
            note: '貝萊德 ETHB 基礎費率 0.25%、85% 質押率、18% 抽成（對標正文壓力測試基準值 1.49%）。'
        },
        'ethb-promo': {
            label: 'ETHB 優惠滿載',
            grossApr: 2.50,
            stakedRatio: 95,
            tauCut: 18.0,
            sponsorFee: 0.12,
            exitDays: 19,
            note: 'ETHB 首年優惠費率 0.12%、95% 目標質押上緣、18% 抽成（對標正文 1.83%）。'
        },
        'ethb-mev': {
            label: '高 MEV 反彈',
            grossApr: 3.00,
            stakedRatio: 95,
            tauCut: 18.0,
            sponsorFee: 0.25,
            exitDays: 19,
            note: '假設主網手續費與 MEV 回溫至毛 APR 3.00%（基礎費率 0.25% 下為 2.09%）。'
        },
        'ethe-legacy': {
            label: '灰度 ETHE',
            grossApr: 2.50,
            stakedRatio: 85,
            tauCut: 19.0,
            sponsorFee: 2.50,
            exitDays: 19,
            note: '灰度 ETHE 2.50% 高費率信託，抽成區間 15%–23%（取中值 19%，淨殖利率為負值）。'
        },
        'feth-draft': {
            label: '富達 FETH 擬案',
            grossApr: 2.50,
            stakedRatio: 100,
            tauCut: 15.0,
            sponsorFee: 0.25,
            exitDays: 19,
            note: '擬定最高 100% 質押與 15% 抽成；此處暫代入 0.25% 贊助費作參考（扣費前 2.13%）。'
        }
    };

    const DEFAULT_STATE = {
        activePreset: 'ethb-base',
        grossApr: 2.50,     // 協議層毛 APR (%)
        stakedRatio: 85,    // ETF 實際質押比率 (%)
        tauCut: 18.0,       // ETF 通道抽成 (%)
        sponsorFee: 0.25,   // 固定贊助商管理費 (%)
        ethPrice: 1550,     // ETH 現貨價格 (USD，2026 年底區間 $1,460–$1,650)
        ethAmount: 32,      // 投入顆數 (ETH，基準對標單一獨立驗證者 32 ETH)
        exitDays: 19        // 鏈上驗證者退出佇列等待天數 (實測 14–24 天)
    };

    class EthStakingCalculatorComponent {
        constructor(hostElement) {
            this._hostElement = hostElement || null;
            this._shadow = null;
            this._config = { debug: false };
            this._state = { ...DEFAULT_STATE };
            this._listeners = [];
            this._hasTrackedInteract = false;
            this._dom = {};
        }

        // ================= Getter / Setter (Chainable API) =================

        get hostElement() {
            return this._hostElement;
        }

        setHost(hostElement) {
            this._hostElement = hostElement;
            return this;
        }

        get debug() {
            return this._config.debug;
        }

        setDebug(enabled) {
            this._config.debug = Boolean(enabled);
            return this;
        }

        getState() {
            return { ...this._state };
        }

        setState(partial) {
            if (partial && typeof partial === 'object') {
                this._state = { ...this._state, ...partial };
                if (this._shadow) {
                    this.syncControls();
                    this.renderResults();
                }
            }
            return this;
        }

        // ================= 生命週期 =================

        init() {
            if (!this._hostElement) {
                if (this._config.debug) console.warn('EthStakingCalculatorComponent: 找不到掛載容器');
                return this;
            }
            if (this._hostElement.dataset && this._hostElement.dataset.ethCalcMounted === '1') {
                return this;
            }

            this._shadow = this._hostElement.attachShadow({ mode: 'closed' });
            this._hostElement.dataset.ethCalcMounted = '1';

            this.renderShell();
            this.cacheRefs();
            this.bindEvents();
            this.syncControls();
            this.renderResults();

            if (this._config.debug) {
                console.log('EthStakingCalculatorComponent: 初始化完成', this._state);
            }
            return this;
        }

        destroy() {
            for (let i = 0; i < this._listeners.length; i++) {
                const entry = this._listeners[i];
                entry.target.removeEventListener(entry.event, entry.handler);
            }
            this._listeners = [];
            this._dom = {};
            if (this._hostElement && this._hostElement.dataset) {
                delete this._hostElement.dataset.ethCalcMounted;
            }
            return this;
        }

        // ================= 數學計算引擎 =================

        computeMetrics(state) {
            const s = state || this._state;
            const rGross = s.grossApr / 100;
            const sStaked = s.stakedRatio / 100;
            const tau = s.tauCut / 100;
            const fSponsor = s.sponsorFee / 100;

            const unStakedDrag = rGross * (1 - sStaked);
            const cutDrag = rGross * sStaked * tau;
            const etfNetYield = rGross * sStaked * (1 - tau) - fSponsor;
            const onchainNetYield = rGross; // 32 ETH 原生直押假設 100% 質押、0% 抽成與管理費

            const principalUsd = s.ethAmount * s.ethPrice;
            const etfAnnualUsd = principalUsd * etfNetYield;
            const onchainAnnualUsd = principalUsd * onchainNetYield;
            const annualGapUsd = onchainAnnualUsd - etfAnnualUsd;
            const annualGapBps = (onchainNetYield - etfNetYield) * 10000;
            const etfVsTipsBps = (etfNetYield - TIPS_10Y_YIELD) * 10000;
            const onchainVsTipsBps = (onchainNetYield - TIPS_10Y_YIELD) * 10000;
            const feeLeakagePct = rGross > 0 ? ((onchainNetYield - etfNetYield) / rGross) * 100 : 0;

            const extraLockDays = Math.max(0, s.exitDays - ETF_SETTLE_DAYS);
            const lockCostUsd = principalUsd * TIPS_10Y_YIELD * (extraLockDays / 365);
            const firstYearNetAdvUsd = annualGapUsd - lockCostUsd;
            const dailyAdvUsd = annualGapUsd / 365;
            const breakEvenDays = dailyAdvUsd > 0 && lockCostUsd > 0
                ? Math.ceil(lockCostUsd / dailyAdvUsd)
                : (dailyAdvUsd > 0 ? 0 : Infinity);
            const estQueueEth = s.exitDays * DAILY_CHURN_ETH;

            return {
                rGross,
                unStakedDrag,
                cutDrag,
                fSponsor,
                etfNetYield,
                onchainNetYield,
                principalUsd,
                etfAnnualUsd,
                onchainAnnualUsd,
                annualGapUsd,
                annualGapBps,
                etfVsTipsBps,
                onchainVsTipsBps,
                feeLeakagePct,
                extraLockDays,
                lockCostUsd,
                firstYearNetAdvUsd,
                breakEvenDays,
                estQueueEth
            };
        }

        // ================= 格式化輔助 =================

        formatPct(decimalVal, digits) {
            const d = typeof digits === 'number' ? digits : 2;
            const pct = decimalVal * 100;
            const fixed = Math.abs(pct) < 0.0005 ? '0.00' : pct.toFixed(d);
            return `${fixed}%`;
        }

        formatSignedBps(bpsVal) {
            const rounded = Math.round(bpsVal);
            if (rounded === 0) return '0 bps';
            return `${rounded > 0 ? '+' : ''}${rounded} bps`;
        }

        formatUsd(val, showSign) {
            const abs = Math.abs(val);
            const formatted = abs >= 100
                ? Math.round(abs).toLocaleString('en-US')
                : abs.toFixed(abs >= 10 ? 1 : 2);
            const sign = val < 0 ? '-' : (showSign && val > 0 ? '+' : '');
            return `${sign}$${formatted}`;
        }

        // ================= 介面渲染 =================

        createStyles() {
            return `
                :host {
                    display: block;
                    width: 100%;
                    max-width: 100%;
                    box-sizing: border-box;
                    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif;
                    color: #0f172a;
                    --bg-card: #ffffff;
                    --bg-subtle: #f8fafc;
                    --bg-muted: #f1f5f9;
                    --border: #e2e8f0;
                    --border-strong: #cbd5e1;
                    --text-main: #0f172a;
                    --text-sub: #475569;
                    --text-muted: #64748b;
                    --accent: #4f46e5;
                    --accent-soft: #eef2ff;
                    --accent-text: #4338ca;
                    --emerald: #059669;
                    --emerald-soft: #ecfdf5;
                    --rose: #e11d48;
                    --rose-soft: #fff1f2;
                    --amber: #d97706;
                    --amber-soft: #fffbeb;
                    --track-bg: #e2e8f0;
                    --shadow-card: 0 4px 20px -2px rgba(15, 23, 42, 0.06), 0 2px 6px -1px rgba(15, 23, 42, 0.04);
                }

                :host-context(html.dark),
                :host-context(.dark) {
                    color: #f1f5f9;
                    --bg-card: #1e293b;
                    --bg-subtle: #0f172a;
                    --bg-muted: #273549;
                    --border: #334155;
                    --border-strong: #475569;
                    --text-main: #f1f5f9;
                    --text-sub: #cbd5e1;
                    --text-muted: #94a3b8;
                    --accent: #818cf8;
                    --accent-soft: rgba(99, 102, 241, 0.16);
                    --accent-text: #a5b4fc;
                    --emerald: #34d399;
                    --emerald-soft: rgba(16, 185, 129, 0.14);
                    --rose: #fb7185;
                    --rose-soft: rgba(244, 63, 94, 0.14);
                    --amber: #fbbf24;
                    --amber-soft: rgba(245, 158, 11, 0.14);
                    --track-bg: #334155;
                    --shadow-card: 0 8px 24px -4px rgba(0, 0, 0, 0.35);
                }

                *, *::before, *::after {
                    box-sizing: border-box;
                }

                .calc-card {
                    width: 100%;
                    max-width: 100%;
                    background: var(--bg-card);
                    border: 1px solid var(--border);
                    border-radius: 16px;
                    box-shadow: var(--shadow-card);
                    overflow: hidden;
                }

                .calc-header {
                    padding: 18px 20px 14px;
                    background: var(--bg-subtle);
                    border-bottom: 1px solid var(--border);
                }

                .calc-eyebrow-row {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 8px;
                    flex-wrap: wrap;
                    margin-bottom: 6px;
                }

                .calc-badge {
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    font-size: 11px;
                    font-weight: 700;
                    letter-spacing: 0.06em;
                    text-transform: uppercase;
                    color: var(--accent-text);
                    background: var(--accent-soft);
                    padding: 3px 10px;
                    border-radius: 999px;
                }

                .calc-reset-btn {
                    appearance: none;
                    border: 1px solid var(--border-strong);
                    background: var(--bg-card);
                    color: var(--text-sub);
                    font-size: 12px;
                    font-weight: 600;
                    padding: 4px 10px;
                    border-radius: 8px;
                    cursor: pointer;
                    transition: border-color 0.15s ease, color 0.15s ease;
                }

                .calc-reset-btn:hover {
                    border-color: var(--accent);
                    color: var(--accent-text);
                }

                .calc-title {
                    margin: 0;
                    font-size: 18px;
                    font-weight: 800;
                    line-height: 1.35;
                    color: var(--text-main);
                    text-wrap: balance;
                }

                .calc-subtitle {
                    margin: 4px 0 0;
                    font-size: 13px;
                    line-height: 1.5;
                    color: var(--text-muted);
                }

                .preset-bar {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 6px;
                    margin-top: 12px;
                }

                .preset-btn {
                    appearance: none;
                    border: 1px solid var(--border);
                    background: var(--bg-card);
                    color: var(--text-sub);
                    font-size: 12px;
                    font-weight: 600;
                    padding: 6px 10px;
                    border-radius: 8px;
                    cursor: pointer;
                    transition: all 0.15s ease;
                }

                .preset-btn:hover {
                    border-color: var(--accent);
                    color: var(--accent-text);
                }

                .preset-btn.is-active {
                    background: var(--accent);
                    border-color: var(--accent);
                    color: #ffffff;
                }

                :host-context(html.dark) .preset-btn.is-active,
                :host-context(.dark) .preset-btn.is-active {
                    color: #0f172a;
                }

                .preset-note {
                    margin: 8px 0 0;
                    font-size: 12px;
                    line-height: 1.45;
                    color: var(--text-sub);
                }

                .calc-body {
                    display: grid;
                    grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
                    gap: 20px;
                    padding: 20px;
                }

                .controls-panel {
                    display: flex;
                    flex-direction: column;
                    gap: 16px;
                    min-width: 0;
                }

                .control-group {
                    display: flex;
                    flex-direction: column;
                    gap: 6px;
                }

                .control-label-row {
                    display: flex;
                    justify-content: space-between;
                    align-items: baseline;
                    gap: 8px;
                }

                .control-label {
                    font-size: 13px;
                    font-weight: 700;
                    color: var(--text-main);
                }

                .control-val {
                    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
                    font-size: 14px;
                    font-weight: 700;
                    color: var(--accent-text);
                    white-space: nowrap;
                }

                .slider-input {
                    -webkit-appearance: none;
                    appearance: none;
                    width: 100%;
                    height: 6px;
                    background: var(--track-bg);
                    border-radius: 999px;
                    outline: none;
                    cursor: pointer;
                    margin: 4px 0 2px;
                }

                .slider-input::-webkit-slider-thumb {
                    -webkit-appearance: none;
                    appearance: none;
                    width: 18px;
                    height: 18px;
                    border-radius: 50%;
                    background: var(--accent);
                    border: 2px solid var(--bg-card);
                    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);
                    cursor: pointer;
                }

                .slider-input::-moz-range-thumb {
                    width: 18px;
                    height: 18px;
                    border-radius: 50%;
                    background: var(--accent);
                    border: 2px solid var(--bg-card);
                    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);
                    cursor: pointer;
                }

                .control-hint-row {
                    display: flex;
                    flex-wrap: wrap;
                    justify-content: space-between;
                    gap: 2px 8px;
                    font-size: 11px;
                    color: var(--text-muted);
                }

                .advanced-box {
                    border: 1px solid var(--border);
                    border-radius: 12px;
                    background: var(--bg-subtle);
                    overflow: hidden;
                }

                .advanced-summary {
                    list-style: none;
                    padding: 10px 12px;
                    font-size: 12px;
                    font-weight: 700;
                    color: var(--text-sub);
                    cursor: pointer;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .advanced-summary::-webkit-details-marker {
                    display: none;
                }

                .advanced-summary::after {
                    content: '+';
                    font-size: 14px;
                    font-weight: 700;
                    color: var(--text-muted);
                }

                .advanced-box[open] .advanced-summary::after {
                    content: '−';
                }

                .advanced-content {
                    padding: 0 12px 12px;
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                    border-top: 1px solid var(--border);
                    padding-top: 12px;
                }

                .quick-eth-row {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 6px;
                    margin-top: 2px;
                }

                .chip-btn {
                    appearance: none;
                    border: 1px solid var(--border);
                    background: var(--bg-card);
                    color: var(--text-sub);
                    font-size: 11px;
                    font-weight: 600;
                    padding: 3px 8px;
                    border-radius: 6px;
                    cursor: pointer;
                }

                .chip-btn:hover {
                    border-color: var(--accent);
                    color: var(--accent-text);
                }

                /* 右側輸出區 */
                .results-panel {
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                    min-width: 0;
                }

                .kpi-grid {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 10px;
                }

                .kpi-card {
                    padding: 12px;
                    border-radius: 12px;
                    border: 1px solid var(--border);
                    background: var(--bg-subtle);
                    min-width: 0;
                }

                .kpi-card.is-etf {
                    background: var(--accent-soft);
                    border-color: rgba(79, 70, 229, 0.28);
                }

                .kpi-card.is-onchain {
                    background: var(--emerald-soft);
                    border-color: rgba(5, 150, 105, 0.28);
                }

                .kpi-label {
                    font-size: 11px;
                    font-weight: 700;
                    color: var(--text-muted);
                    margin-bottom: 4px;
                }

                .kpi-value {
                    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
                    font-size: 22px;
                    font-weight: 800;
                    line-height: 1.2;
                    color: var(--text-main);
                    word-break: break-word;
                }

                .kpi-card.is-etf .kpi-value {
                    color: var(--accent-text);
                }

                .kpi-card.is-onchain .kpi-value {
                    color: var(--emerald);
                }

                .kpi-value.is-negative {
                    color: var(--rose) !important;
                }

                .kpi-sub {
                    margin-top: 4px;
                    font-size: 11px;
                    line-height: 1.4;
                    color: var(--text-sub);
                }

                .kpi-sub.is-neg {
                    color: var(--rose);
                    font-weight: 600;
                }

                .kpi-sub.is-pos {
                    color: var(--emerald);
                    font-weight: 600;
                }

                .panel-box {
                    padding: 12px;
                    border-radius: 12px;
                    border: 1px solid var(--border);
                    background: var(--bg-subtle);
                }

                .panel-box-title {
                    display: flex;
                    flex-wrap: wrap;
                    justify-content: space-between;
                    align-items: center;
                    gap: 4px 8px;
                    font-size: 12px;
                    font-weight: 700;
                    color: var(--text-main);
                    margin-bottom: 8px;
                }

                #out-leakage,
                #out-principal {
                    white-space: nowrap;
                }

                .funnel-bar {
                    display: flex;
                    width: 100%;
                    height: 14px;
                    border-radius: 999px;
                    overflow: hidden;
                    background: var(--track-bg);
                }

                .funnel-seg {
                    height: 100%;
                    transition: width 0.2s ease;
                }

                .seg-net { background: #4f46e5; }
                .seg-buffer { background: #f59e0b; }
                .seg-cut { background: #f43f5e; }
                .seg-fee { background: #64748b; }

                :host-context(html.dark) .seg-net,
                :host-context(.dark) .seg-net { background: #818cf8; }

                .funnel-legend {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 4px 10px;
                    margin-top: 8px;
                    font-size: 11px;
                    color: var(--text-sub);
                }

                .legend-item {
                    display: flex;
                    align-items: center;
                    gap: 5px;
                    min-width: 0;
                }

                .legend-dot {
                    width: 8px;
                    height: 8px;
                    border-radius: 50%;
                    flex-shrink: 0;
                }

                .legend-num {
                    margin-left: auto;
                    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
                    font-weight: 700;
                    color: var(--text-main);
                }

                .delta-grid {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 8px;
                }

                .delta-item {
                    padding: 8px 10px;
                    border-radius: 8px;
                    background: var(--bg-card);
                    border: 1px solid var(--border);
                }

                .delta-k {
                    font-size: 11px;
                    color: var(--text-muted);
                }

                .delta-v {
                    margin-top: 2px;
                    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
                    font-size: 14px;
                    font-weight: 800;
                    color: var(--text-main);
                }

                .delta-v.is-pos { color: var(--emerald); }
                .delta-v.is-neg { color: var(--rose); }
                .delta-v.is-warn { color: var(--amber); }

                .summary-strip {
                    padding: 10px 12px;
                    border-radius: 10px;
                    background: var(--amber-soft);
                    border: 1px solid rgba(217, 119, 6, 0.28);
                    font-size: 12px;
                    line-height: 1.5;
                    color: var(--text-main);
                }

                .calc-footer {
                    padding: 10px 20px 14px;
                    border-top: 1px solid var(--border);
                    background: var(--bg-subtle);
                    font-size: 11px;
                    line-height: 1.5;
                    color: var(--text-muted);
                }

                @media (max-width: 720px) {
                    .calc-body {
                        grid-template-columns: minmax(0, 1fr);
                        padding: 14px;
                        gap: 16px;
                    }

                    .calc-header {
                        padding: 14px;
                    }

                    .calc-footer {
                        padding: 10px 14px 12px;
                    }

                    .calc-title {
                        font-size: 16px;
                    }
                }

                @media (max-width: 420px) {
                    .kpi-grid,
                    .delta-grid,
                    .funnel-legend {
                        grid-template-columns: minmax(0, 1fr);
                    }

                    .preset-btn {
                        padding: 5px 8px;
                        font-size: 11px;
                    }

                    .kpi-value {
                        font-size: 20px;
                    }
                }
            `;
        }

        renderShell() {
            const presetButtons = Object.keys(PRESETS).map((key) => {
                return `<button type="button" class="preset-btn" data-preset="${key}">${PRESETS[key].label}</button>`;
            }).join('');

            this._shadow.innerHTML = `
                <style>${this.createStyles()}</style>
                <section class="calc-card" aria-label="ETH 質押 ETF 與鏈上原生質押淨收益試算器">
                    <header class="calc-header">
                        <div class="calc-eyebrow-row">
                            <span class="calc-badge">Interactive Lab · MVP</span>
                            <button type="button" class="calc-reset-btn" id="btn-reset">重設基準</button>
                        </div>
                        <h3 class="calc-title">ETH 質押 ETF vs. 鏈上原生質押淨收益試算器</h3>
                        <p class="calc-subtitle">即時拖拉質押率、ETH 價格、通道抽成與解押天數，驗證三層費用漏斗與 T+1 流動性錯配成本。</p>
                        <div class="preset-bar" role="group" aria-label="產品情境預設">${presetButtons}</div>
                        <p class="preset-note" id="preset-note"></p>
                    </header>

                    <div class="calc-body">
                        <div class="controls-panel">
                            <div class="control-group">
                                <div class="control-label-row">
                                    <label class="control-label" for="slider-staked">ETF 實際質押率 (s)</label>
                                    <span class="control-val" id="val-staked">85%</span>
                                </div>
                                <input class="slider-input" id="slider-staked" type="range" min="50" max="100" step="1" value="85">
                                <div class="control-hint-row">
                                    <span>50%（高現金緩衝）</span>
                                    <span>100%（無緩衝滿載）</span>
                                </div>
                            </div>

                            <div class="control-group">
                                <div class="control-label-row">
                                    <label class="control-label" for="slider-price">ETH 現貨價格</label>
                                    <span class="control-val" id="val-price">$1,550</span>
                                </div>
                                <input class="slider-input" id="slider-price" type="range" min="800" max="8000" step="50" value="1550">
                                <div class="control-hint-row">
                                    <span>$800</span>
                                    <span>2026 年底區間 $1,460–$1,650</span>
                                    <span>$8,000</span>
                                </div>
                            </div>

                            <div class="control-group">
                                <div class="control-label-row">
                                    <label class="control-label" for="slider-cut">ETF 獎勵通道抽成 (τ)</label>
                                    <span class="control-val" id="val-cut">18.0%</span>
                                </div>
                                <input class="slider-input" id="slider-cut" type="range" min="0" max="30" step="0.5" value="18">
                                <div class="control-hint-row">
                                    <span>0%（無抽成）</span>
                                    <span>ETHB 18% / FETH 15%</span>
                                    <span>30%</span>
                                </div>
                            </div>

                            <div class="control-group">
                                <div class="control-label-row">
                                    <label class="control-label" for="slider-exit">鏈上驗證者退出天數</label>
                                    <span class="control-val" id="val-exit">19 天</span>
                                </div>
                                <input class="slider-input" id="slider-exit" type="range" min="1" max="45" step="1" value="19">
                                <div class="control-hint-row">
                                    <span>1 天（T+1 對等）</span>
                                    <span>實測 14–24 天</span>
                                    <span>45 天</span>
                                </div>
                            </div>

                            <details class="advanced-box">
                                <summary class="advanced-summary">進階參數：協議毛 APR、贊助費與 ETH 顆數</summary>
                                <div class="advanced-content">
                                    <div class="control-group">
                                        <div class="control-label-row">
                                            <label class="control-label" for="slider-gross">協議層毛 APR (r)</label>
                                            <span class="control-val" id="val-gross">2.50%</span>
                                        </div>
                                        <input class="slider-input" id="slider-gross" type="range" min="1.5" max="5.0" step="0.05" value="2.5">
                                    </div>

                                    <div class="control-group">
                                        <div class="control-label-row">
                                            <label class="control-label" for="slider-fee">贊助商年化管理費 (f)</label>
                                            <span class="control-val" id="val-fee">0.25%</span>
                                        </div>
                                        <input class="slider-input" id="slider-fee" type="range" min="0" max="2.5" step="0.01" value="0.25">
                                    </div>

                                    <div class="control-group">
                                        <div class="control-label-row">
                                            <label class="control-label" for="slider-amount">持有規模 (ETH)</label>
                                            <span class="control-val" id="val-amount">32 ETH</span>
                                        </div>
                                        <input class="slider-input" id="slider-amount" type="range" min="1" max="320" step="1" value="32">
                                        <div class="quick-eth-row">
                                            <button type="button" class="chip-btn" data-eth="10">10 ETH</button>
                                            <button type="button" class="chip-btn" data-eth="32">32 ETH（1 節點）</button>
                                            <button type="button" class="chip-btn" data-eth="100">100 ETH</button>
                                            <button type="button" class="chip-btn" data-eth="320">320 ETH</button>
                                        </div>
                                    </div>
                                </div>
                            </details>
                        </div>

                        <div class="results-panel">
                            <div class="kpi-grid">
                                <div class="kpi-card is-etf">
                                    <div class="kpi-label">質押型 ETF 實得淨年化</div>
                                    <div class="kpi-value" id="out-etf-yield">1.49%</div>
                                    <div class="kpi-sub" id="out-etf-usd">約 $740 / 年</div>
                                    <div class="kpi-sub" id="out-etf-tips">vs 10Y TIPS：-124 bps</div>
                                </div>

                                <div class="kpi-card is-onchain">
                                    <div class="kpi-label">鏈上原生直押（32 ETH 基準）</div>
                                    <div class="kpi-value" id="out-onchain-yield">2.50%</div>
                                    <div class="kpi-sub" id="out-onchain-usd">約 $1,240 / 年</div>
                                    <div class="kpi-sub" id="out-onchain-tips">vs 10Y TIPS：-23 bps</div>
                                </div>
                            </div>

                            <div class="panel-box">
                                <div class="panel-box-title">
                                    <span>ETF 收益漏斗拆解（佔毛 APR 比重）</span>
                                    <span id="out-leakage">流失 40.3%</span>
                                </div>
                                <div class="funnel-bar" aria-hidden="true">
                                    <div class="funnel-seg seg-net" id="seg-net"></div>
                                    <div class="funnel-seg seg-buffer" id="seg-buffer"></div>
                                    <div class="funnel-seg seg-cut" id="seg-cut"></div>
                                    <div class="funnel-seg seg-fee" id="seg-fee"></div>
                                </div>
                                <div class="funnel-legend">
                                    <div class="legend-item">
                                        <span class="legend-dot seg-net"></span>
                                        <span>投資人實得</span>
                                        <span class="legend-num" id="leg-net">1.49%</span>
                                    </div>
                                    <div class="legend-item">
                                        <span class="legend-dot seg-buffer"></span>
                                        <span>未質押緩衝損耗</span>
                                        <span class="legend-num" id="leg-buffer">0.38%</span>
                                    </div>
                                    <div class="legend-item">
                                        <span class="legend-dot seg-cut"></span>
                                        <span>通道抽成損耗</span>
                                        <span class="legend-num" id="leg-cut">0.38%</span>
                                    </div>
                                    <div class="legend-item">
                                        <span class="legend-dot seg-fee"></span>
                                        <span>贊助商管理費</span>
                                        <span class="legend-num" id="leg-fee">0.25%</span>
                                    </div>
                                </div>
                            </div>

                            <div class="panel-box">
                                <div class="panel-box-title">
                                    <span>年度本金差額與退出佇列摩擦</span>
                                    <span id="out-principal">本金 $49,600</span>
                                </div>
                                <div class="delta-grid">
                                    <div class="delta-item">
                                        <div class="delta-k">直押年度領先（未扣鎖倉）</div>
                                        <div class="delta-v is-pos" id="out-gap-usd">+$500 / 年</div>
                                    </div>
                                    <div class="delta-item">
                                        <div class="delta-k">單次退出鎖倉機會成本（Δt=<span id="out-lock-days">18</span> 天）</div>
                                        <div class="delta-v is-warn" id="out-lock-cost">-$66.8</div>
                                    </div>
                                    <div class="delta-item">
                                        <div class="delta-k">首年含單次退出淨差額</div>
                                        <div class="delta-v is-pos" id="out-first-year">+$434</div>
                                    </div>
                                    <div class="delta-item">
                                        <div class="delta-k">直押覆蓋退出成本所需天數</div>
                                        <div class="delta-v" id="out-breakeven">49 天</div>
                                    </div>
                                </div>
                            </div>

                            <div class="summary-strip" id="out-summary"></div>
                        </div>
                    </div>

                    <footer class="calc-footer">
                        模型口徑：ETF 淨殖利率 = r × s × (1 − τ) − f；無風險基準採站內 10 年期 TIPS 實質殖利率 2.73%（2026-11-28 校準區間下緣）。退出佇列機會成本係保守假設 Δt（退出天數 − ETF T+1）期間無法再配置資金、按 2.73% 折算之時間成本，尚未計入獨立節點維運成本、Slashing 罰沒、稅務差與 DEX 即時折價；本工具僅供量化推演教學，不構成投資建議。
                    </footer>
                </section>
            `;
        }

        cacheRefs() {
            const q = (sel) => this._shadow.querySelector(sel);
            this._dom = {
                btnReset: q('#btn-reset'),
                presetBtns: Array.from(this._shadow.querySelectorAll('.preset-btn')),
                ethChips: Array.from(this._shadow.querySelectorAll('.chip-btn')),
                presetNote: q('#preset-note'),

                sliderStaked: q('#slider-staked'),
                sliderPrice: q('#slider-price'),
                sliderCut: q('#slider-cut'),
                sliderExit: q('#slider-exit'),
                sliderGross: q('#slider-gross'),
                sliderFee: q('#slider-fee'),
                sliderAmount: q('#slider-amount'),

                valStaked: q('#val-staked'),
                valPrice: q('#val-price'),
                valCut: q('#val-cut'),
                valExit: q('#val-exit'),
                valGross: q('#val-gross'),
                valFee: q('#val-fee'),
                valAmount: q('#val-amount'),

                outEtfYield: q('#out-etf-yield'),
                outEtfUsd: q('#out-etf-usd'),
                outEtfTips: q('#out-etf-tips'),
                outOnchainYield: q('#out-onchain-yield'),
                outOnchainUsd: q('#out-onchain-usd'),
                outOnchainTips: q('#out-onchain-tips'),

                outLeakage: q('#out-leakage'),
                segNet: q('#seg-net'),
                segBuffer: q('#seg-buffer'),
                segCut: q('#seg-cut'),
                segFee: q('#seg-fee'),
                legNet: q('#leg-net'),
                legBuffer: q('#leg-buffer'),
                legCut: q('#leg-cut'),
                legFee: q('#leg-fee'),

                outPrincipal: q('#out-principal'),
                outGapUsd: q('#out-gap-usd'),
                outLockDays: q('#out-lock-days'),
                outLockCost: q('#out-lock-cost'),
                outFirstYear: q('#out-first-year'),
                outBreakeven: q('#out-breakeven'),
                outSummary: q('#out-summary')
            };
        }

        addListener(target, event, handler) {
            if (!target) return;
            target.addEventListener(event, handler);
            this._listeners.push({ target, event, handler });
        }

        trackFirstInteraction(action) {
            if (this._hasTrackedInteract) return;
            this._hasTrackedInteract = true;
            try {
                this._hostElement.dispatchEvent(new CustomEvent('eth-calc:interact', {
                    bubbles: true,
                    composed: true,
                    detail: { action }
                }));
                if (typeof global.gtag === 'function') {
                    global.gtag('event', 'eth_staking_calc_interact', { action });
                }
            } catch (_err) {
                // 追蹤事件不得阻斷主流程
            }
        }

        bindEvents() {
            const bindSlider = (el, stateKey, isCustom) => {
                this.addListener(el, 'input', () => {
                    const num = parseFloat(el.value);
                    if (!Number.isFinite(num)) return;
                    this._state[stateKey] = num;
                    if (isCustom) {
                        this._state.activePreset = 'custom';
                    }
                    this.trackFirstInteraction(stateKey);
                    this.syncLabels();
                    this.renderResults();
                });
            };

            bindSlider(this._dom.sliderStaked, 'stakedRatio', true);
            bindSlider(this._dom.sliderPrice, 'ethPrice', false);
            bindSlider(this._dom.sliderCut, 'tauCut', true);
            bindSlider(this._dom.sliderExit, 'exitDays', false);
            bindSlider(this._dom.sliderGross, 'grossApr', true);
            bindSlider(this._dom.sliderFee, 'sponsorFee', true);
            bindSlider(this._dom.sliderAmount, 'ethAmount', false);

            this._dom.presetBtns.forEach((btn) => {
                this.addListener(btn, 'click', () => {
                    const key = btn.dataset.preset;
                    const preset = PRESETS[key];
                    if (!preset) return;
                    this._state = {
                        ...this._state,
                        activePreset: key,
                        grossApr: preset.grossApr,
                        stakedRatio: preset.stakedRatio,
                        tauCut: preset.tauCut,
                        sponsorFee: preset.sponsorFee,
                        exitDays: preset.exitDays
                    };
                    this.trackFirstInteraction(`preset:${key}`);
                    this.syncControls();
                    this.renderResults();
                });
            });

            this._dom.ethChips.forEach((chip) => {
                this.addListener(chip, 'click', () => {
                    const val = parseInt(chip.dataset.eth, 10);
                    if (!Number.isFinite(val)) return;
                    this._state.ethAmount = val;
                    this.trackFirstInteraction(`eth:${val}`);
                    this.syncControls();
                    this.renderResults();
                });
            });

            this.addListener(this._dom.btnReset, 'click', () => {
                this._state = { ...DEFAULT_STATE };
                this.trackFirstInteraction('reset');
                this.syncControls();
                this.renderResults();
            });
        }

        syncControls() {
            const s = this._state;
            this._dom.sliderStaked.value = String(s.stakedRatio);
            this._dom.sliderPrice.value = String(s.ethPrice);
            this._dom.sliderCut.value = String(s.tauCut);
            this._dom.sliderExit.value = String(s.exitDays);
            this._dom.sliderGross.value = String(s.grossApr);
            this._dom.sliderFee.value = String(s.sponsorFee);
            this._dom.sliderAmount.value = String(s.ethAmount);
            this.syncLabels();
        }

        syncLabels() {
            const s = this._state;
            this._dom.valStaked.textContent = `${s.stakedRatio}%`;
            this._dom.valPrice.textContent = `$${Math.round(s.ethPrice).toLocaleString('en-US')}`;
            this._dom.valCut.textContent = `${s.tauCut.toFixed(1)}%`;
            this._dom.valExit.textContent = `${s.exitDays} 天`;
            this._dom.valGross.textContent = `${s.grossApr.toFixed(2)}%`;
            this._dom.valFee.textContent = `${s.sponsorFee.toFixed(2)}%`;
            this._dom.valAmount.textContent = `${s.ethAmount} ETH`;

            this._dom.presetBtns.forEach((btn) => {
                btn.classList.toggle('is-active', btn.dataset.preset === s.activePreset);
            });

            const preset = PRESETS[s.activePreset];
            this._dom.presetNote.textContent = preset
                ? preset.note
                : '自訂參數模式：可點擊上方按鈕快速切換產品基準，或按「重設基準」回到 ETHB 常態。';
        }

        renderResults() {
            const m = this.computeMetrics(this._state);

            this._dom.outEtfYield.textContent = this.formatPct(m.etfNetYield, 2);
            this._dom.outEtfYield.classList.toggle('is-negative', m.etfNetYield < 0);
            this._dom.outEtfUsd.textContent = `約 ${this.formatUsd(m.etfAnnualUsd, m.etfAnnualUsd < 0)} / 年`;
            this._dom.outEtfTips.textContent = `vs 10Y TIPS：${this.formatSignedBps(m.etfVsTipsBps)}`;
            this._dom.outEtfTips.classList.toggle('is-neg', m.etfVsTipsBps < 0);
            this._dom.outEtfTips.classList.toggle('is-pos', m.etfVsTipsBps >= 0);

            this._dom.outOnchainYield.textContent = this.formatPct(m.onchainNetYield, 2);
            this._dom.outOnchainUsd.textContent = `約 ${this.formatUsd(m.onchainAnnualUsd, false)} / 年`;
            this._dom.outOnchainTips.textContent = `vs 10Y TIPS：${this.formatSignedBps(m.onchainVsTipsBps)}`;
            this._dom.outOnchainTips.classList.toggle('is-neg', m.onchainVsTipsBps < 0);
            this._dom.outOnchainTips.classList.toggle('is-pos', m.onchainVsTipsBps >= 0);

            // 漏斗寬度（負淨殖利率時將實得設為 0，其餘三項依毛利率正規化）
            const totalBase = Math.max(m.rGross, m.unStakedDrag + m.cutDrag + m.fSponsor, 0.0001);
            const netClamped = Math.max(0, m.etfNetYield);
            this._dom.segNet.style.width = `${(netClamped / totalBase) * 100}%`;
            this._dom.segBuffer.style.width = `${(m.unStakedDrag / totalBase) * 100}%`;
            this._dom.segCut.style.width = `${(m.cutDrag / totalBase) * 100}%`;
            this._dom.segFee.style.width = `${(m.fSponsor / totalBase) * 100}%`;

            this._dom.outLeakage.textContent = `毛獎勵流失 ${m.feeLeakagePct.toFixed(1)}%`;
            this._dom.legNet.textContent = this.formatPct(m.etfNetYield, 2);
            this._dom.legBuffer.textContent = this.formatPct(m.unStakedDrag, 2);
            this._dom.legCut.textContent = this.formatPct(m.cutDrag, 2);
            this._dom.legFee.textContent = this.formatPct(m.fSponsor, 2);

            this._dom.outPrincipal.textContent = `本金 ${this.formatUsd(m.principalUsd, false)}`;
            this._dom.outGapUsd.textContent = `${this.formatUsd(m.annualGapUsd, true)} / 年`;
            this._dom.outGapUsd.classList.toggle('is-pos', m.annualGapUsd >= 0);
            this._dom.outGapUsd.classList.toggle('is-neg', m.annualGapUsd < 0);

            this._dom.outLockDays.textContent = String(m.extraLockDays);
            this._dom.outLockCost.textContent = m.lockCostUsd > 0 ? `-${this.formatUsd(m.lockCostUsd, false)}` : '$0';

            this._dom.outFirstYear.textContent = this.formatUsd(m.firstYearNetAdvUsd, true);
            this._dom.outFirstYear.classList.toggle('is-pos', m.firstYearNetAdvUsd >= 0);
            this._dom.outFirstYear.classList.toggle('is-neg', m.firstYearNetAdvUsd < 0);

            if (!Number.isFinite(m.breakEvenDays)) {
                this._dom.outBreakeven.textContent = '無利差優勢';
            } else if (m.breakEvenDays === 0) {
                this._dom.outBreakeven.textContent = '0 天（無鎖倉差）';
            } else {
                this._dom.outBreakeven.textContent = `${m.breakEvenDays} 天`;
            }

            const approxQueueWan = (m.estQueueEth / 10000).toFixed(1);
            if (m.etfNetYield < 0) {
                this._dom.outSummary.textContent =
                    `警示：當前參數下質押型 ETF 實得淨殖利率為負（${this.formatPct(m.etfNetYield, 2)}），固定管理費已完全吞噬質押獎勵；鏈上直押每年可避免約 ${this.formatUsd(m.annualGapUsd, false)} 淨損耗。`;
            } else if (Number.isFinite(m.breakEvenDays) && m.breakEvenDays > 0) {
                this._dom.outSummary.textContent =
                    `決策解讀：${this._state.exitDays} 天退出佇列約對應全網 ${approxQueueWan} 萬枚 ETH 排隊量。只要預計持有超過 ${m.breakEvenDays} 天，鏈上直押的 +${Math.round(m.annualGapBps)} bps 年化優勢即可覆蓋單次退出鎖倉的時間成本。`;
            } else {
                this._dom.outSummary.textContent =
                    `決策解讀：在目前設定下，兩者年化差額為 ${this.formatSignedBps(m.annualGapBps)}，ETF 較 10Y TIPS 實質殖利率 ${this.formatSignedBps(m.etfVsTipsBps)}。`;
            }
        }
    }

    function autoMount() {
        const hosts = document.querySelectorAll('#eth-staking-calculator-host, [data-app="eth-staking-calculator"]');
        hosts.forEach((host) => {
            if (host.dataset && host.dataset.ethCalcMounted === '1') return;
            const instance = new EthStakingCalculatorComponent(host).init();
            host._ethStakingCalc = instance;
        });
    }

    global.EthStakingCalculatorComponent = EthStakingCalculatorComponent;

    if (typeof document !== 'undefined') {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', autoMount);
        } else {
            autoMount();
        }
    }
})(typeof window !== 'undefined' ? window : global);
