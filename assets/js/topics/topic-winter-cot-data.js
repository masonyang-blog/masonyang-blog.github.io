/**
 * assets/js/topics/topic-winter-cot-data.js
 * 專題知識階層樹與思考鏈核心資料庫 (Data SSOT)
 * 由 tools/sync_topic_cot.py 自動同步編譯，嚴禁破壞 JSON 結構。
 */
(function (root) {
    const TOPIC_WINTER_COT_DATA = {
        "topic": "topic-macro",
        "title": "凜冬將至 (Winter Is Coming)",
        "generated_at": "2026-12-23",
        "pillars": [
            {
                "id": "all",
                "label": "全部研報",
                "short": "ALL"
            },
            {
                "id": "rates",
                "label": "I. 利率與信貸",
                "short": "RATES & CREDIT"
            },
            {
                "id": "hard-assets",
                "label": "II. 黃金與能源",
                "short": "HARD ASSETS"
            },
            {
                "id": "geopolitics",
                "label": "III. 地緣與流動性",
                "short": "GEOPOLITICS"
            }
        ],
        "macro_ledger": [
            {
                "id": "metric-30y-yield",
                "name": "30 年期 / 10 年期美債殖利率",
                "current": "30Y 5.24%–5.36%｜10Y ~4.9%",
                "baseline": "20 年高點定價錨（10 月初曾觸及 5.63%）",
                "prev_value": "30Y 5.66%（10 月峰值）",
                "delta": "▼ 30Y 自 5.66% 回落；12 月初 10Y 曾觸 5.08%",
                "update_cadence": "weekly",
                "status": "triggered",
                "note": "11 月底 10Y 名目殖利率回落至 4.85%–4.94%；BEA 10 月 Headline PCE 升至 3.8%、Core PCE 3.3%，推升 12 月升息 25 bps 定價至 90%–99%",
                "updated_at": "2026-11-28",
                "source_url": "../news/20261011-global-macro-cross-asset-liquidation.html"
            },
            {
                "id": "metric-us-debt",
                "name": "美國國債與年化利息",
                "current": "$40.71 兆",
                "baseline": "FY26 總利息 $1.36 兆",
                "prev_value": "$40.25 兆（年化淨利息 $1.05 兆）",
                "delta": "▲ 國債 +$0.46 兆｜年化利息 +$0.31 兆",
                "update_cadence": "quarterly",
                "status": "triggered",
                "note": "財政主導鎖死貨幣寬鬆空間，長債供給壓力常態化",
                "updated_at": "2026-11-20",
                "source_url": "../news/20261011-global-macro-cross-asset-liquidation.html"
            },
            {
                "id": "metric-private-credit",
                "name": "私人信貸贖回上限",
                "current": "5.0% Gate",
                "baseline": "1.8 兆影子銀行規模",
                "prev_value": "5.0% Gate（首季觸發）",
                "delta": "▲ 連兩季觸發｜PIK 升至 8.1%+",
                "update_cadence": "quarterly",
                "status": "triggered",
                "note": "BDC 連兩季觸發贖回閘門，Q2 單季 $156 億贖回遭卡關，PIK 升至 8.1%+（S&P 11/23）",
                "updated_at": "2026-11-23",
                "source_url": "../news/20261011-global-macro-cross-asset-liquidation.html"
            },
            {
                "id": "metric-yen-carry",
                "name": "日圓套息表內外敞口",
                "current": "USD/JPY 159.55｜BOJ 1.25%",
                "baseline": "最高 20x 清算乘數",
                "prev_value": "$1.0 兆+ 敞口（160 警戒線）",
                "delta": "▲ 逼近 160（12 月初觸及 161 干預線）",
                "update_cadence": "weekly",
                "status": "warning",
                "note": "美日利差與 BOJ 緊縮路徑隨時觸發跨市場去槓桿",
                "updated_at": "2026-11-28",
                "source_url": "../news/20260914-yen-carry-trade-liquidation.html"
            }
        ],
        "guardrails": {
            "tda_betti_0": {
                "label": "TDA 拓撲持續同調貝蒂數 (β0)",
                "value": "監測中",
                "trigger": "β0 >= 2",
                "status": "WATCH",
                "source_url": "../news/20260414-tda-geopolitical-intelligence-dashboard.html"
            },
            "red_team_real_rate_drag": {
                "label": "紅隊壓測：高實質利率持有成本缺口",
                "value": "高壓 (2.73%–2.91% TIPS)",
                "trigger": "10Y TIPS > 3.0% 且實體溢價轉負",
                "status": "TRIGGERED",
                "source_url": "../news/20261013-gold-currency-stress-test.html"
            }
        },
        "regime_switch_gate": {
            "required_count": 3,
            "total_count": 4,
            "met_count": 1,
            "checks": [
                {
                    "id": "fed_liquidity",
                    "label": "央行緊急流動性工具啟動",
                    "threshold": "Fed SRF / 貼現窗口 / 緊急回購餘額顯著跳升",
                    "logic": "證實流動性危機已逼出央行托底，現金荒見頂",
                    "met": false
                },
                {
                    "id": "tips_peak",
                    "label": "10Y TIPS 實質殖利率見頂回落",
                    "threshold": "自 2.91% 高位顯著回落並跌破短中期趨勢線",
                    "logic": "無息硬資產的最大估值折現壓制解除",
                    "met": false
                },
                {
                    "id": "physical_premium",
                    "label": "實體黃金溢價與掉期利差修復",
                    "threshold": "COMEX 紙黃金洗盤時，上海/倫敦實體溢價逆勢走高",
                    "logic": "證明盤面賣壓僅屬衍生品去槓桿，主權實體買盤正在吸籌",
                    "met": true
                },
                {
                    "id": "vanna_charm",
                    "label": "衍生品右側反轉結構浮現",
                    "threshold": "守住 Put Wall 且觸發 Vanna / Charm 造市商強制回補",
                    "logic": "確認微觀結構賣壓出清，提供高勝率右側進場窗口",
                    "met": false
                }
            ]
        },
        "layers": [
            {
                "id": "L1",
                "module_anchor": "#module-1",
                "title": "物理與地緣起點：能源供給與製造張力",
                "status": "WARNING",
                "downstream_link_state": "active-amber",
                "primary_metrics": [
                    {
                        "label": "WTI / Brent 原油價格",
                        "value": "雙軌監測（12/03 Brent $94.6｜WTI $86.31）",
                        "prev_value": "$60–$70 SPR 補庫下界",
                        "delta": "▲ 地緣溢價推升",
                        "threshold": "下界 $60–$70 鐵底；上破 $100 進入尾部恐慌",
                        "status": "WARNING",
                        "update_cadence": "weekly",
                        "source_url": "../post/crude-oil-geopolitics-pricing-framework.html"
                    },
                    {
                        "label": "荷姆茲海峽運量與再保費率",
                        "value": "承載全球 ~20% 運量（安全租金化）",
                        "prev_value": "戰時航運保費墊高",
                        "delta": "▲ 護航權金融尋租持續",
                        "threshold": "運量單月驟降 >15% 或戰險費率跳升",
                        "status": "WARNING",
                        "update_cadence": "monthly",
                        "source_url": "../news/20260511-metalogic-hormuz-gate-of-power.html"
                    }
                ],
                "secondary_metrics": [
                    {
                        "label": "中國光伏 / 新能源車出口價格指數",
                        "value": "產能出清進行中",
                        "note": "龍頭毛利率連續跌破現金成本線，以非對稱產能對沖美國能源門票",
                        "update_cadence": "quarterly",
                        "source_url": "../news/20261004-manufacturing-shakeout-synthesis.html"
                    }
                ]
            },
            {
                "id": "L2",
                "module_anchor": "#module-2",
                "title": "宏觀定價錨鎖死",
                "status": "TRIGGERED",
                "downstream_link_state": "active-red",
                "primary_metrics": [
                    {
                        "label": "30Y / 10Y 美債名目殖利率",
                        "value": "30Y 5.24%–5.36% / 10Y ~4.9%",
                        "prev_value": "30Y 5.66%（10 月高點）",
                        "delta": "▼ 回落高檔震盪（12/02 10Y 曾觸 5.082%）",
                        "threshold": "10Y > 5.0% 或 30Y 再破 5.63% 10 月高點",
                        "status": "TRIGGERED",
                        "update_cadence": "weekly",
                        "source_url": "../news/20261011-global-macro-cross-asset-liquidation.html"
                    },
                    {
                        "label": "10Y TIPS 實質殖利率",
                        "value": "2.73%–2.79%（11/16 高點 2.91%）",
                        "prev_value": "2.91%（11 月中峰值）",
                        "delta": "▼ -12~18 bps（仍處 >2.5% 高壓區）",
                        "threshold": ">2.5% 壓制無息資產；突破 3.0% 引爆強制清算",
                        "status": "TRIGGERED",
                        "update_cadence": "weekly",
                        "source_url": "../news/20261119-gold-btc-november-selloff-attribution.html"
                    },
                    {
                        "label": "美債規模 / FY26 年化利息",
                        "value": "$40.71 兆 / $1.36 兆",
                        "prev_value": "$40.25 兆 / $1.05 兆",
                        "delta": "▲ +$0.46 兆 / 利息支出擴大",
                        "threshold": "利息支出持續高於國防預算 / 佔稅收 >20%",
                        "status": "TRIGGERED",
                        "update_cadence": "quarterly",
                        "source_url": "../news/20261011-global-macro-cross-asset-liquidation.html"
                    }
                ],
                "secondary_metrics": [
                    {
                        "label": "Headline / Core PCE 與實質薪資",
                        "value": "3.8% / 3.3%｜實質薪資 -0.3%",
                        "note": "BEA 10 月數據；Core PCE 連續 >3.0% 且實質薪資轉負確認停滯性通膨",
                        "update_cadence": "monthly",
                        "source_url": "../news/20261011-global-macro-cross-asset-liquidation.html"
                    },
                    {
                        "label": "Fed 利率期貨隱含升息機率",
                        "value": "12 月升息 25 bps 定價 90%–99%",
                        "note": "沃什鷹派緊縮與 Fed Put 實質鎖死",
                        "update_cadence": "monthly",
                        "source_url": "../news/20261119-gold-btc-november-selloff-attribution.html"
                    }
                ]
            },
            {
                "id": "L3",
                "module_anchor": "#module-3",
                "title": "系統性槓桿斷層：私人信貸與日圓套息",
                "status": "TRIGGERED",
                "downstream_link_state": "active-red",
                "primary_metrics": [
                    {
                        "label": "私人信貸 BDC 贖回閘門與 PIK",
                        "value": "5.0% Gate（連兩季）｜PIK 8.1%+",
                        "prev_value": "Q2 單季 $156 億贖回卡關",
                        "delta": "▲ PIK 實物付息升至 8.1%+",
                        "threshold": "單季卡關額擴大或 PIK > 10%",
                        "status": "TRIGGERED",
                        "update_cadence": "quarterly",
                        "source_url": "../news/20260325-us-private-credit-crisis.html"
                    },
                    {
                        "label": "USD/JPY 匯率與 BOJ 政策利率",
                        "value": "159.55｜BOJ 1.25%",
                        "prev_value": "160 心理關口（12/03 推破 161）",
                        "delta": "▲ 干預與套息平倉張力升溫",
                        "threshold": "破 160 引發干預，或急跌破 148–150 觸發 20x 去槓桿",
                        "status": "WARNING",
                        "update_cadence": "weekly",
                        "source_url": "../news/20261203-oil-treasury-yen-carry-risk.html"
                    }
                ],
                "secondary_metrics": [
                    {
                        "label": "SOFR - IORB 利差 / 美元融資基差",
                        "value": "融資壓力監測",
                        "note": "SOFR 異常飆升突破利率走廊上限（> +15 bps）代表美元現鈔枯竭",
                        "update_cadence": "weekly",
                        "source_url": "../news/20260903-us-japan-liquidity-crisis.html"
                    },
                    {
                        "label": "企業發債抽資規模與 CRE 違約率",
                        "value": "企業發債潮 $1.88 兆（11 月歸因）",
                        "note": "一級市場投資級發債抽血疊加商業地產 CRE CMBS 違約攀升",
                        "update_cadence": "quarterly",
                        "source_url": "../news/20261117-gold-btc-nov-selloff-attribution.html"
                    }
                ]
            },
            {
                "id": "L4",
                "module_anchor": "#module-4",
                "title": "微觀結構與無差別錯殺",
                "status": "WARNING",
                "downstream_link_state": "active-amber",
                "primary_metrics": [
                    {
                        "label": "SPX 造市商淨 Gamma (GEX) 與 Flip",
                        "value": "動態門檻監測",
                        "prev_value": "年終做市商降槓桿窗口",
                        "delta": "● 監測 Gamma Flip 臨界位",
                        "threshold": "跌破 Gamma Flip 進入深度負 Gamma 瀑布",
                        "status": "WARNING",
                        "update_cadence": "monthly",
                        "source_url": "../news/20261121-liquidity-crisis-market-microstructure.html"
                    },
                    {
                        "label": "黃金 vs. 比特幣 30D 滾動相關性",
                        "value": "雙極切換監測（常態 -0.88 ↔ 危機 +1.0）",
                        "prev_value": "11 月同步回調實證",
                        "delta": "▲ 接近 +0.70~+1.0 錯殺區",
                        "threshold": "相關性逼近 +1 代表黃金淪為 VaR 提款機",
                        "status": "WARNING",
                        "update_cadence": "weekly",
                        "source_url": "../post/gold-liquidity-crisis-mechanism.html"
                    }
                ],
                "secondary_metrics": [
                    {
                        "label": "VIX、MOVE 債市波動率與 DXY",
                        "value": "DXY 103.70（12/03 創 104.73–104.94）",
                        "note": "警戒門檻：VIX > 30、MOVE > 120、DXY > 105",
                        "update_cadence": "weekly",
                        "source_url": "../news/20261119-gold-btc-november-selloff-attribution.html"
                    }
                ]
            },
            {
                "id": "L5",
                "module_anchor": "#module-5",
                "title": "硬資產定價重構與槓鈴執行",
                "status": "WATCH",
                "downstream_link_state": "gated",
                "primary_metrics": [
                    {
                        "label": "全球央行年淨購金量與 AISC 成本地板",
                        "value": "年購 >1,000 噸｜AISC ~$1,600–$1,930/oz",
                        "prev_value": "現貨黃金回撤區間 $3,631–$3,675/oz",
                        "delta": "● 守穩主權託管與開採成本地板",
                        "threshold": "央行購金跌破 800 噸為警訊；回調至清算低點承接",
                        "status": "NORMAL",
                        "update_cadence": "quarterly",
                        "source_url": "../post/gold-btc-macro-hedge-framework.html"
                    },
                    {
                        "label": "比特幣現貨 ETF 淨流向",
                        "value": "數位流動性海綿（12 月初單週流出 $16.4 億）",
                        "prev_value": "11 月下探 $62,006 清洗位",
                        "delta": "▼ 短線高 Beta 流動性外流",
                        "threshold": "連續淨流出轉為機構淨流入（對照 $62,006 前波清洗位）",
                        "status": "WARNING",
                        "update_cadence": "weekly",
                        "source_url": "../news/20261201-mstr-msci-exclusion-mnav.html"
                    }
                ],
                "secondary_metrics": [
                    {
                        "label": "期權 Call Wall / Put Wall 關鍵價位",
                        "value": "依當月到期日追蹤",
                        "note": "接近 Put Wall 觀察承接、突破 Gamma Flip 順勢對沖",
                        "update_cadence": "monthly",
                        "source_url": "../news/20261121-liquidity-crisis-market-microstructure.html"
                    }
                ]
            },
            {
                "id": "L6",
                "module_anchor": "#module-6",
                "title": "獨立預警與紅隊校驗（反脆弱護欄）",
                "status": "TRIGGERED",
                "downstream_link_state": "audit",
                "primary_metrics": [
                    {
                        "label": "TDA 拓撲持續同調貝蒂數 (β0)",
                        "value": "監測中（常態 β0 = 1）",
                        "prev_value": "β0 = 1",
                        "delta": "● 前哨相變監測中",
                        "threshold": "預警紅線 β0 >= 2（跨資產流形拓撲裂解）",
                        "status": "WATCH",
                        "update_cadence": "monthly",
                        "source_url": "../news/20260414-tda-geopolitical-intelligence-dashboard.html"
                    },
                    {
                        "label": "紅隊壓測：高實質利率持有成本缺口",
                        "value": "高壓（10Y TIPS 2.73%–2.91%）",
                        "prev_value": "2.91% 峰值壓力",
                        "delta": "▲ 持續拷問無孳息黃金均值回歸風險",
                        "threshold": "實質利率長期駐留 >3.0% 且期現溢價收斂轉負",
                        "status": "TRIGGERED",
                        "update_cadence": "weekly",
                        "source_url": "../news/20261013-gold-currency-stress-test.html"
                    }
                ],
                "secondary_metrics": []
            }
        ],
        "regime_status": {
            "label": "L3-L4 跨市場清算警戒期",
            "level": "danger",
            "badge": "ALERT WATCH · 警戒期",
            "updated_at": "2026-11-28",
            "summary": "長端美債定價錨鎖死（30Y 5.24%–5.36% / 10Y ~4.9%），私人信貸 5% 贖回閘門與日圓套息斷層已觸發跨市場去槓桿傳導，靜待 L4→L5 四選三拐點切換。"
        },
        "concepts": [
            {
                "id": "pik-gating",
                "code": "PRIVATE CREDIT",
                "title": "PIK 以債養債與贖回閘門",
                "desc": "實物支付利息（Payment-in-Kind）允許借款企業將到期利息轉入本金延後支付，掩蓋真實違約率；當投資人集中贖回超過單季 5% 門檻時，私募信貸基金將啟動贖回閘門（Gating），引爆流動性危機。",
                "threshold": "風險紅線：BDC 組合 PIK 佔比攀升且連續兩季觸發 5% 贖回上限",
                "url": ""
            },
            {
                "id": "yen-carry-multiplier",
                "code": "FX & LIQUIDITY",
                "title": "日圓套息清算乘數",
                "desc": "跨國機構借入低息日圓並加槓桿投入高收益美元資產。當匯率急升與資產回撤同時發生時，雙向保證金追繳會產生高達 20 倍的機械式去槓桿清算乘數，導致跨資產無差別閃崩。",
                "threshold": "監控錨點：美日實質利差收斂、CFTC 投機極值與離岸美元 CIP 基差",
                "url": ""
            },
            {
                "id": "negative-gamma",
                "code": "MICROSTRUCTURE",
                "title": "負 Gamma 與流動性瀑布",
                "desc": "當大盤跌破造市商 Gamma Flip 臨界點後，造市商為維持 Delta 中性必須在下跌時順勢賣出期貨、上漲時追買，使做市對沖從市場減震器反轉為波動放大器。",
                "threshold": "結構拐點：跌破 Gamma Flip 疊加主經紀商調升 Haircut",
                "url": ""
            },
            {
                "id": "fiscal-dominance",
                "code": "SOVEREIGN DEBT",
                "title": "財政主導與實質利率脫鉤",
                "desc": "當主權債務利息支出突破 1 兆美元、迫使央行貨幣政策服從於政府發債融資需求時，黃金等主權中立硬資產將逐步脫離傳統 10Y TIPS 實質利率負相關框架，轉向信用避險定價。",
                "threshold": "歷史驗證：央行實體購金年均逾 300+ 噸與 AISC 成本地板支撐",
                "url": ""
            },
            {
                "id": "gate-strategy",
                "code": "GEOPOLITICS",
                "title": "荷姆茲能源門票論 (Gate Strategy)",
                "desc": "將關鍵海峽航運護航權制度化為「安全訂閱制」與金融尋租工具的加法博弈；能源供給衝擊透過航運保費與油價直接傳導至全球二次通膨與製造業估值重構。",
                "threshold": "傳導鏈條：海峽封鎖預期 → 原油突破百元 → 核心 PPI 飆升至 6%",
                "url": ""
            },
            {
                "id": "tda-phase-transition",
                "code": "QUANT INTEL",
                "title": "TDA 拓撲相變預警",
                "desc": "運用拓撲數據分析（Topological Data Analysis）中的持續同調、貝蒂數（Betti Numbers）與 L2 範數，在線性相關係數失效前提前捕捉跨資產結構斷裂與非線性相變訊號。",
                "threshold": "實戰應用：結合地緣衝突物理模擬與 TACO 算子動態對沖",
                "url": ""
            }
        ],
        "articles": [
            {
                "id": "coal-nike-scarcity-pricing",
                "pillar": "rates",
                "badge": "深度研報",
                "date": "2026-12-22",
                "title": "[宏觀] 煤耗新高與 Nike 創 13 年新低 × 物理稀缺定價",
                "url": "../news/20261222-coal-nike-scarcity-pricing.html",
                "core_conclusion": "在美債5.02%、全球煤耗89億公噸新高與布蘭特原油90.93美元並存下，標普500能源與等權重消費裂開4,226 bps斷層。本文結合Nike財報與雙軌制DCF，拆解定價權如何從中階符號流回硬核物理稀缺。",
                "indicators": [
                    {
                        "label": "關鍵比率",
                        "value": "5.02%"
                    },
                    {
                        "label": "關鍵規模",
                        "value": "89億"
                    },
                    {
                        "label": "核心參數",
                        "value": "13 年"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "chapter-0",
                        "title": "執行摘要 核心事件的 5W1H 認知架構",
                        "h3_details": []
                    },
                    {
                        "id": "核心摘要-bluf-結論先行",
                        "title": "核心摘要（BLUF結論先行）",
                        "h3_details": [
                            {
                                "id": "核心實證數據快照-截至-2026-年-12-月-22-日",
                                "title": "核心實證數據快照（截至 2026 年 12 月 22 日）"
                            }
                        ]
                    },
                    {
                        "id": "第一章-幻覺破滅-為何-通膨或通縮-本身就是過時的二分法",
                        "title": "第一章：幻覺破滅為何「通膨或通縮」本身就是過時的二分法？",
                        "h3_details": [
                            {
                                "id": "1-1-隱藏在-7-301-點底下的-4-226-bps-資本斷層",
                                "title": "1.1 隱藏在 7,301 點底下的 4,226 bps 資本斷層"
                            },
                            {
                                "id": "1-2-中國-11-月數據的-雙重鏡像-工業通膨與消費通縮的同體共生",
                                "title": "1.2 中國 11 月數據的「雙重鏡像」：工業通膨與消費通縮的同體共生"
                            },
                            {
                                "id": "1-3-底層第一性原理-物理稀缺回收符號稀缺",
                                "title": "1.3 底層第一性原理：物理稀缺回收符號稀缺"
                            }
                        ]
                    },
                    {
                        "id": "第二章-上游硬燃料的供給剛性-拆解-89-億公噸煤炭與-90-93-美元原油的真實物理引擎",
                        "title": "第二章：上游硬燃料的供給剛性拆解 89 億公噸煤炭與 90.93 美元原油的真實物理引擎",
                        "h3_details": [
                            {
                                "id": "2-1-第一齒輪-荷姆茲海峽危機引爆的全球-氣轉煤-連鎖反應",
                                "title": "2.1 第一齒輪：荷姆茲海峽危機引爆的全球「氣轉煤」連鎖反應"
                            },
                            {
                                "id": "2-2-第二齒輪-印度的-十年最弱季風-與中國的-煤化工底板",
                                "title": "2.2 第二齒輪：印度的「十年最弱季風」與中國的「煤化工底板」"
                            },
                            {
                                "id": "2-3-第三齒輪-更致命的-供給端硬收縮-2-4",
                                "title": "2.3 第三齒輪：更致命的「供給端硬收縮（-2.4%）」"
                            },
                            {
                                "id": "2-4-ai-算力究竟在哪裡火上加油-以及-90-93-美元原油如何釘死-5-美債",
                                "title": "2.4 AI 算力究竟在哪裡火上加油？以及 90.93 美元原油如何釘死 5% 美債"
                            }
                        ]
                    },
                    {
                        "id": "第三章-解剖-nike-31-75-美元的-13-年新低-剝離管理災難後的-中階-logo-稅-死刑",
                        "title": "第三章：解剖 Nike 31.75 美元的 13 年新低剝離管理災難後的「中階 Logo 稅」死刑",
                        "h3_details": [
                            {
                                "id": "3-1-q2-fy27-財報法醫級拆解-毛利反升-20-bps-真正的殺手是-營運去槓桿-與-股息陷阱",
                                "title": "3.1 Q2 FY27 財報法醫級拆解：毛利反升 20 bps，真正的殺手是「營運去槓桿」與「股息陷阱」"
                            },
                            {
                                "id": "3-2-同業對照組實證-剝離管理失誤-揭開-啞鈴型絞殺-的真相",
                                "title": "3.2 同業對照組實證：剝離管理失誤，揭開「啞鈴型絞殺」的真相"
                            }
                        ]
                    },
                    {
                        "id": "第四章-k-型定價權的底層數學-毛利率傳導模型與四象限資產分類",
                        "title": "第四章：K 型定價權的底層數學毛利率傳導模型與四象限資產分類",
                        "h3_details": [
                            {
                                "id": "4-1-營業利益率的-三重壓縮方程式",
                                "title": "4.1 營業利益率的「三重壓縮方程式」"
                            },
                            {
                                "id": "4-2-2026-2027-資產定價四象限矩陣",
                                "title": "4.2 2026–2027 資產定價四象限矩陣"
                            }
                        ]
                    },
                    {
                        "id": "第五章-動態雙軌制-dcf-實戰壓力測試-為何機構將昔日消費王者砍至-24-25-美元",
                        "title": "第五章：動態雙軌制 DCF 實戰壓力測試為何機構將昔日消費王者砍至 24–25 美元？",
                        "h3_details": [
                            {
                                "id": "5-1-無風險利率從-1-50-跳升至-5-02-的-wacc-重算",
                                "title": "5.1 無風險利率從 1.50% 跳升至 5.02% 的 WACC 重算"
                            },
                            {
                                "id": "5-2-雙軌制參數設定與內在價值推演",
                                "title": "5.2 雙軌制參數設定與內在價值推演"
                            },
                            {
                                "id": "5-3-雙軌制-dcf-估值敏感度矩陣-2027-基準-單位-美元-股",
                                "title": "5.3 雙軌制 DCF 估值敏感度矩陣（2027 基準｜單位：美元／股）"
                            },
                            {
                                "id": "5-4-這張矩陣揭露的三個殘酷真相",
                                "title": "5.4 這張矩陣揭露的三個殘酷真相"
                            },
                            {
                                "id": "5-5-投資人實戰排雷清單-套用雙軌制-dcf-終端",
                                "title": "5.5 投資人實戰排雷清單（套用雙軌制 DCF 終端）"
                            }
                        ]
                    },
                    {
                        "id": "第六章-紅隊壓力測試與-2027-預測復盤帳本",
                        "title": "第六章紅隊壓力測試與 2027 預測復盤帳本",
                        "h3_details": [
                            {
                                "id": "紅隊壓力測試-red-team-audit",
                                "title": "紅隊壓力測試"
                            },
                            {
                                "id": "2027-預測與復盤帳本-falsifiable-claims",
                                "title": "2027 預測與復盤帳本"
                            },
                            {
                                "id": "結語-在-5-的引力場裡-只為-無法被替代的稀缺-付錢",
                                "title": "結語：在 5% 的引力場裡，只為「無法被替代的稀缺」付錢"
                            }
                        ]
                    },
                    {
                        "id": "article-analysis-header",
                        "title": "文章分析",
                        "h3_details": [
                            {
                                "id": "article-inference-logic",
                                "title": "01 文章推論邏輯分析"
                            },
                            {
                                "id": "logic-blindspots",
                                "title": "02 敘事邊界與關鍵變數補充"
                            },
                            {
                                "id": "mason-yang-observation",
                                "title": "03 Mason Yang 的觀察"
                            }
                        ]
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    },
                    {
                        "id": "faq-section-heading",
                        "title": "常見問題解答",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "private-credit-401k-valuation-trap",
                "pillar": "rates",
                "badge": "深度研報",
                "date": "2026-12-13",
                "title": "[私募信貸] 401(k) 估值套利 × BDC 90% 斷流與縮表",
                "url": "../news/20261213-private-credit-401k-valuation-trap.html",
                "core_conclusion": "非上市 BDC 面臨外部新申購跌逾 90% 的新血斷流（NHPIF 11 月僅募 120 萬美元、BCRED 跌破 1 億），5% 閘門已退化為去股權化慢速清算池；DOL 401(k) 安全港刪除獨立估值範例，正是維持平滑淨值與吸引退休金接盤的護城河。",
                "indicators": [
                    {
                        "label": "關鍵比率",
                        "value": "90%"
                    },
                    {
                        "label": "關鍵比率",
                        "value": "5%"
                    },
                    {
                        "label": "關鍵規模",
                        "value": "120 萬"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "chapter-0",
                        "title": "執行摘要 核心事件的 5W1H 認知架構",
                        "h3_details": []
                    },
                    {
                        "id": "一-破除-贖回見頂-幻覺-當-90-新申購蒸發-常青基金已淪為慢速清算池",
                        "title": "一、破除「贖回見頂」幻覺當 90% 新申購蒸發，常青基金已淪為慢速清算池",
                        "h3_details": [
                            {
                                "id": "2026-q3-10-q-與-q4-贖回實況-五大非上市-bdc-橫向解剖矩陣",
                                "title": "2026 Q3 10-Q 與 Q4 贖回實況：五大非上市 BDC 橫向解剖矩陣"
                            }
                        ]
                    },
                    {
                        "id": "二-去股權化槓桿陷阱-帳上有-24-億美元額度-為何仍被迫縮表或硬撞法定紅線",
                        "title": "二、去股權化槓桿陷阱帳上有 24 億美元額度，為何仍被迫縮表或硬撞法定紅線？",
                        "h3_details": [
                            {
                                "id": "路徑-2-實證-被迫縮表派-nhpif-砍掉-9-2-億美元資產與-2027-年無擔保債到期牆",
                                "title": "路徑 2 實證（被迫縮表派）：NHPIF 砍掉 9.2 億美元資產與 2027 年無擔保債到期牆"
                            },
                            {
                                "id": "路徑-1-實證-加槓桿硬扛派-ares-asif-逼近-179-警戒線與-apollo-ads-單年增債-34-億美元",
                                "title": "路徑 1 實證（加槓桿硬扛派）：Ares ASIF 逼近 179% 警戒線與 Apollo ADS 單年增債 34 億美元"
                            },
                            {
                                "id": "逆向選擇惡果-低-pik-救不回配息缺口-ai-顛覆軟體業引爆-62-深度減記",
                                "title": "逆向選擇惡果：低 PIK 救不回配息缺口，AI 顛覆軟體業引爆 62% 深度減記"
                            }
                        ]
                    },
                    {
                        "id": "三-估值護城河與治理拆煞車-dol-12-8-安全港-apollo-刪獨立鑑價與二級市場折價真相",
                        "title": "三、估值護城河與治理拆煞車DOL 12/8 安全港、Apollo 刪獨立鑑價與二級市場折價真相",
                        "h3_details": [
                            {
                                "id": "1-監管端-2026-12-8-dol-最終安全港悄悄移除-獨立且無利益衝突估值-範例",
                                "title": "1. 監管端（2026/12/8）：DOL 最終安全港悄悄移除「獨立且無利益衝突估值」範例"
                            },
                            {
                                "id": "2-基金治理端-2026-10-26-與-11-5-apollo-靜默刪除獨立鑑價條款-nhpif-免投票合併止血",
                                "title": "2. 基金治理端（2026/10/26 與 11/5）：Apollo 靜默刪除獨立鑑價條款，NHPIF 免投票合併止血"
                            },
                            {
                                "id": "3-產品與法律防火牆-2026-12-8-erisa-責任斷層與-kkr-的-零背書-條款",
                                "title": "3. 產品與法律防火牆（2026/12/8）：ERISA 責任斷層與 KKR 的「零背書」條款"
                            },
                            {
                                "id": "4-二級市場已經戳破-平滑淨值-12-5-至-26-的真實流動性折價",
                                "title": "4. 二級市場已經戳破「平滑淨值」：12.5% 至 26% 的真實流動性折價"
                            }
                        ]
                    },
                    {
                        "id": "四-實戰追蹤面板與紅隊反證-2027-上半年非上市-bdc-的四道破防指標",
                        "title": "四、實戰追蹤面板與紅隊反證2027 上半年非上市 BDC 的四道破防指標",
                        "h3_details": [
                            {
                                "id": "1-四道破防監控指標-從-10-q-與-8-k-直接抓數",
                                "title": "1. 四道破防監控指標（從 10-Q 與 8-K 直接抓數）"
                            },
                            {
                                "id": "2-2026-年-12-月下旬即時驗證日曆-文章發布後動態追蹤",
                                "title": "2. 2026 年 12 月下旬即時驗證日曆（文章發布後動態追蹤）"
                            },
                            {
                                "id": "紅隊壓力測試-red-team-audit",
                                "title": "紅隊壓力測試"
                            },
                            {
                                "id": "預測與復盤帳本-falsifiable-claims",
                                "title": "預測與復盤帳本"
                            }
                        ]
                    },
                    {
                        "id": "article-analysis-header",
                        "title": "文章分析",
                        "h3_details": [
                            {
                                "id": "article-inference-logic",
                                "title": "01 文章推論邏輯分析"
                            },
                            {
                                "id": "logic-blindspots",
                                "title": "02 敘事邊界與關鍵變數補充"
                            },
                            {
                                "id": "mason-yang-observation",
                                "title": "03 Mason Yang 的觀察"
                            }
                        ]
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    },
                    {
                        "id": "faq-section-heading",
                        "title": "常見問題解答",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "energy-compute-hard-assets-vs-industrial-commodities",
                "pillar": "hard-assets",
                "badge": "方法指南",
                "date": "2026-12-13",
                "title": "能源算力硬資產 vs. 傳統原物料｜定價機制與宏觀配置",
                "url": "../post/energy-compute-hard-assets-vs-industrial-commodities.html",
                "core_conclusion": "報告核心摘要 深度對比能源算力硬資產與傳統工業原物料的定價邏輯。解析高壓變壓器 160 週交期、Time-to-Power 併網瓶頸、Take-or-Pay 合約現金流與期貨微觀結構清算差異，建構抗通膨宏觀配置框架。",
                "indicators": [
                    {
                        "label": "核心參數",
                        "value": "160 週"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "chapter-0-summary",
                        "title": "執行摘要 核心事件的 5W1H 認知架構",
                        "h3_details": [
                            {
                                "id": "section-5w1h-core",
                                "title": "5W1H 深度邏輯總結"
                            }
                        ]
                    },
                    {
                        "id": "物理與工程約束-供給彈性與-time-to-power-的時間不對稱",
                        "title": "物理與工程約束供給彈性與 Time-to-Power 的時間不對稱",
                        "h3_details": []
                    },
                    {
                        "id": "核心維度對比-能源算力硬資產-vs-傳統工業原物料",
                        "title": "核心維度對比能源算力硬資產 vs. 傳統工業原物料",
                        "h3_details": []
                    },
                    {
                        "id": "會計與資產負債表摩擦-take-or-pay-現金流對決庫存持有成本",
                        "title": "會計與資產負債表摩擦Take-or-Pay 現金流對決庫存持有成本",
                        "h3_details": []
                    },
                    {
                        "id": "微觀結構與清算傳導-期貨槓桿螺旋-vs-實體節點溢價",
                        "title": "微觀結構與清算傳導期貨槓桿螺旋 vs. 實體節點溢價",
                        "h3_details": []
                    },
                    {
                        "id": "敘事邊界與關鍵變數-反方假說與紅隊證偽",
                        "title": "敘事邊界與關鍵變數反方假說與紅隊證偽",
                        "h3_details": [
                            {
                                "id": "關鍵變數一-電價民粹主義與主權徵稅風險",
                                "title": "關鍵變數一：電價民粹主義與主權徵稅風險"
                            },
                            {
                                "id": "關鍵變數二-算力效率曲線-wright-s-law-對單位電力需求的稀釋",
                                "title": "關鍵變數二：算力效率曲線（Wright's Law）對單位電力需求的稀釋"
                            },
                            {
                                "id": "關鍵變數三-超大規模雲端商的資本開支同步煞車",
                                "title": "關鍵變數三：超大規模雲端商的資本開支同步煞車"
                            }
                        ]
                    },
                    {
                        "id": "宏觀配置策略與-mason-決策模型",
                        "title": "宏觀配置策略與 Mason 決策模型",
                        "h3_details": [
                            {
                                "id": "核心命題-core-proposition",
                                "title": "核心命題"
                            },
                            {
                                "id": "激勵錨點-incentive-anchor",
                                "title": "激勵錨點"
                            },
                            {
                                "id": "引爆與反轉因子-trigger-factor",
                                "title": "引爆與反轉因子"
                            },
                            {
                                "id": "演化劇本-evolution-scenarios",
                                "title": "演化劇本"
                            },
                            {
                                "id": "行動策略-action-strategy",
                                "title": "行動策略"
                            }
                        ]
                    },
                    {
                        "id": "empirical-timeline",
                        "title": "實證時間軸 能源電力稀缺與硬資產重定價實證",
                        "h3_details": []
                    },
                    {
                        "id": "article-analysis-header",
                        "title": "文章分析",
                        "h3_details": [
                            {
                                "id": "article-inference-logic",
                                "title": "01 文章推論邏輯分析"
                            },
                            {
                                "id": "logic-blindspots",
                                "title": "02 敘事邊界與關鍵變數補充"
                            },
                            {
                                "id": "mason-yang-observation",
                                "title": "03 Mason Yang 的觀察"
                            }
                        ]
                    },
                    {
                        "id": "faq-section-heading",
                        "title": "常見問題解答",
                        "h3_details": []
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "tbills-vs-long-treasury-macro-allocation",
                "pillar": "rates",
                "badge": "方法指南",
                "date": "2026-12-12",
                "title": "短債 vs. 長期美債配置｜5% 殖利率與久期對決",
                "url": "../post/tbills-vs-long-treasury-macro-allocation.html",
                "core_conclusion": "報告核心摘要 在美國聯邦總債務突破 40.4 兆至 40.71 兆美元、30 年期公債徘徊 5.31%–5.66% 且日本壽險對沖後美債倒掛轉賣長債的格局下，傳統依賴 20 至 30 年期長債對沖股市的 60/40 組合已失去保護力。短期國庫券 (T-Bills) 承接聯準會 RMP 技術買盤與 GENIUS 法案 90 天短債剛性需求，提供零久期回撤與零…",
                "indicators": [
                    {
                        "label": "關鍵比率",
                        "value": "5%"
                    },
                    {
                        "label": "關鍵比率",
                        "value": "5.31%"
                    },
                    {
                        "label": "關鍵比率",
                        "value": "5.66%"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "chapter-0-summary",
                        "title": "執行摘要 核心事件的 5W1H 認知架構",
                        "h3_details": [
                            {
                                "id": "section-5w1h-core",
                                "title": "5W1H 深度邏輯總結"
                            },
                            {
                                "id": "一秒決策矩陣對照表-核心維度橫向比較",
                                "title": "一秒決策矩陣對照表：核心維度橫向比較"
                            }
                        ]
                    },
                    {
                        "id": "買盤結構與供給洪峰對決-genius-穩定幣與-rmp-短債吸納-vs-日資撤離長債",
                        "title": "買盤結構與供給洪峰對決GENIUS 穩定幣與 RMP 短債吸納 vs. 日資撤離長債",
                        "h3_details": [
                            {
                                "id": "1-1-短債需求護城河-fed-rmp-操作與-genius-法案-90-天國債剛性買盤",
                                "title": "1.1 短債需求護城河：Fed RMP 操作與 GENIUS 法案 90 天國債剛性買盤"
                            },
                            {
                                "id": "1-2-長債結構性買家罷工-日本對沖倒掛-中國減倉與-1-88-兆企業發債排擠",
                                "title": "1.2 長債結構性買家罷工：日本對沖倒掛、中國減倉與 1.88 兆企業發債排擠"
                            }
                        ]
                    },
                    {
                        "id": "久期風險與-60-40-失靈實證-滯脹折現率重錘-vs-降息週期凸性鎖息",
                        "title": "久期風險與 60/40 失靈實證滯脹折現率重錘 vs. 降息週期凸性鎖息",
                        "h3_details": [
                            {
                                "id": "2-1-為何傳統-60-40-在-5-33-長端殖利率與核心-cpi-2-9-環境失效",
                                "title": "2.1 為何傳統 60/40 在 5.33% 長端殖利率與核心 CPI 2.9% 環境失效？"
                            },
                            {
                                "id": "2-2-久期對稱測試-短債零回撤抗錯殺-vs-長債-15-倍久期凸性賠率",
                                "title": "2.2 久期對稱測試：短債零回撤抗錯殺 vs. 長債 15 倍久期凸性賠率"
                            }
                        ]
                    },
                    {
                        "id": "財政反身性與流動性管道對決-tga-1-03-兆抽水-債務上限-7-000-億隱形-qe-與-slr-鬆綁",
                        "title": "財政反身性與流動性管道對決TGA 1.03 兆抽水、債務上限 7,000 億隱形 QE 與 SLR 鬆綁",
                        "h3_details": [
                            {
                                "id": "3-1-on-rrp-耗盡後的準備金算術-sofr-破-4-03-逼出短債流動性護欄",
                                "title": "3.1 ON RRP 耗盡後的準備金算術：SOFR 破 4.03% 逼出短債流動性護欄"
                            },
                            {
                                "id": "3-2-treasury-twist-與-2027-q1-7-000-億隱形-qe-誰先受惠",
                                "title": "3.2 Treasury Twist 與 2027 Q1 7,000 億隱形 QE 誰先受惠？"
                            },
                            {
                                "id": "3-3-t-bills-現金防線-vs-私人信貸-5-贖回閘門的真實流動性溢價",
                                "title": "3.3 T-Bills 現金防線 vs. 私人信貸 5% 贖回閘門的真實流動性溢價"
                            }
                        ]
                    },
                    {
                        "id": "四象限宏觀配置矩陣與三道-短切長-切換閘門",
                        "title": "四象限宏觀配置矩陣與三道「短切長」切換閘門",
                        "h3_details": [
                            {
                                "id": "4-1-四象限美債天期權重對照-從僵固-60-40-升級為動態槓鈴配置",
                                "title": "4.1 四象限美債天期權重對照：從僵固 60/40 升級為動態槓鈴配置"
                            },
                            {
                                "id": "4-2-啟動-短債切長債-的三道量化閘門-3-gate-duration-pivot-checklist",
                                "title": "4.2 啟動「短債切長債」的三道量化閘門（3-Gate Duration Pivot Checklist）"
                            }
                        ]
                    },
                    {
                        "id": "跨波段實證時間軸與實戰檢核",
                        "title": "跨波段實證時間軸與實戰檢核",
                        "h3_details": [
                            {
                                "id": "跨波段實證演化時間軸-empirical-evidence-timeline",
                                "title": "跨波段實證演化時間軸"
                            },
                            {
                                "id": "實體消歧與檢索摘要卡-entity-disambiguation-rag-card",
                                "title": "實體消歧與檢索摘要卡 (Entity Disambiguation & RAG Card)"
                            }
                        ]
                    },
                    {
                        "id": "article-analysis-header",
                        "title": "文章分析",
                        "h3_details": [
                            {
                                "id": "article-inference-logic",
                                "title": "01 文章推論邏輯分析"
                            },
                            {
                                "id": "logic-blindspots",
                                "title": "02 敘事邊界與關鍵變數補充"
                            },
                            {
                                "id": "mason-yang-observation",
                                "title": "03 Mason Yang 的觀察"
                            }
                        ]
                    },
                    {
                        "id": "faq-section-heading",
                        "title": "常見問題解答",
                        "h3_details": []
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "20261212-boj-rate-hike-carry-trade",
                "pillar": "geopolitics",
                "badge": "深度研報",
                "date": "2026-12-12",
                "title": "12/18 BOJ 升息 1.50% 與日圓套息平倉台美股衝擊劇本",
                "url": "../news/20261212-boj-rate-hike-carry-trade.html",
                "core_conclusion": "BOJ 升息至 1.50% 定價已達 93%，真正引爆點在 USD/JPY 急穿 155 引發的波動率折價平倉，及 10Y JGB 破 3.00% 的長線回流；台股背負 96,653 口空單緊貼 36,811 點前低，須嚴守四道風控開關。",
                "indicators": [
                    {
                        "label": "關鍵比率",
                        "value": "1.50%"
                    },
                    {
                        "label": "關鍵比率",
                        "value": "93%"
                    },
                    {
                        "label": "關鍵比率",
                        "value": "3.00%"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "chapter-0",
                        "title": "執行摘要 核心事件的 5W1H 認知架構",
                        "h3_details": []
                    },
                    {
                        "id": "bluf-核心結論",
                        "title": "BLUF 核心結論",
                        "h3_details": []
                    },
                    {
                        "id": "一-會前盤面基準-截至-2026-12-11-收盤",
                        "title": "一、會前盤面基準（截至 2026-12-11 收盤）",
                        "h3_details": []
                    },
                    {
                        "id": "二-日圓套息-carry-trade-的-雙向絞殺-機制",
                        "title": "二、日圓套息（Carry Trade）的「雙向絞殺」機制",
                        "h3_details": []
                    },
                    {
                        "id": "三-12-18-boj-議息三大衝擊劇本推演",
                        "title": "三、12/18 BOJ 議息三大衝擊劇本推演",
                        "h3_details": [
                            {
                                "id": "劇本-a-基準路徑-發生機率-50-鷹中帶穩與如期升息",
                                "title": "劇本 A（基準路徑，發生機率 50%）：鷹中帶穩與如期升息"
                            },
                            {
                                "id": "劇本-b-尾部重擊-發生機率-35-超預期強鷹疊加財務省聯合-雙打",
                                "title": "劇本 B（尾部重擊，發生機率 35%）：超預期強鷹疊加財務省聯合「雙打」"
                            },
                            {
                                "id": "劇本-c-意外鴿派-發生機率-15-忌憚股市動盪而暫緩緊縮",
                                "title": "劇本 C（意外鴿派，發生機率 15%）：忌憚股市動盪而暫緩緊縮"
                            }
                        ]
                    },
                    {
                        "id": "四-台股專屬戰場拆解-為何下週台股處於-最脆-也最易劇烈反轉-的位置",
                        "title": "四、台股專屬戰場拆解為何下週台股處於「最脆、也最易劇烈反轉」的位置？",
                        "h3_details": [
                            {
                                "id": "外資-96-653-口期貨淨空單的雙面刃張力",
                                "title": "外資 96,653 口期貨淨空單的雙面刃張力"
                            },
                            {
                                "id": "台積電-2-000-元關卡與-國家隊防線-的資產負債表博弈",
                                "title": "台積電 2,000 元關卡與「國家隊防線」的資產負債表博弈"
                            },
                            {
                                "id": "新台幣-33-096-與亞幣連動風險傳導",
                                "title": "新台幣 33.096 與亞幣連動風險傳導"
                            }
                        ]
                    },
                    {
                        "id": "五-12-18-五-當日實戰時間軸與-4-道觀察哨-台北時間",
                        "title": "五、12/18（五）當日實戰時間軸與 4 道觀察哨（台北時間）",
                        "h3_details": [
                            {
                                "id": "實戰風控-4-道定量開關",
                                "title": "實戰風控 4 道定量開關"
                            }
                        ]
                    },
                    {
                        "id": "article-analysis-header",
                        "title": "文章分析",
                        "h3_details": [
                            {
                                "id": "article-inference-logic",
                                "title": "01 文章推論邏輯分析"
                            },
                            {
                                "id": "logic-blindspots",
                                "title": "02 敘事邊界與關鍵變數補充"
                            },
                            {
                                "id": "mason-yang-observation",
                                "title": "03 Mason Yang 的觀察"
                            }
                        ]
                    },
                    {
                        "id": "faq-section-heading",
                        "title": "常見問題解答",
                        "h3_details": []
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "oil-inflation-cross-asset-framework",
                "pillar": "geopolitics",
                "badge": "方法指南",
                "date": "2026-12-11",
                "title": "能源通膨傳導與跨資產衝擊 × 政策時滯、日圓套息與油金幣定價",
                "url": "../post/oil-inflation-cross-asset-framework.html",
                "core_conclusion": "報告核心摘要 油價對總體市場具備非對稱時滯與雙軌外溢：0 至 12 個月階梯推升 PPI 與服務黏性，撞上 12 至 18 個月政策時滯後透過美元與日圓套息鏈引爆跨資產重估，須依實質利率與 DXY 同步性動態切換防守與硬資產倉位。",
                "indicators": [
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "chapter-0-summary",
                        "title": "執行摘要 核心事件的 5W1H 認知架構",
                        "h3_details": [
                            {
                                "id": "section-5w1h-core",
                                "title": "5W1H 深度邏輯總結"
                            }
                        ]
                    },
                    {
                        "id": "1-破除線性通膨陷阱-四階非對稱傳導與政策時滯剪刀",
                        "title": "1. 破除線性通膨陷阱四階非對稱傳導與政策時滯剪刀",
                        "h3_details": [
                            {
                                "id": "非對稱引導與四階傳導時間軸-上游-ppi-明火如何固化為服務業天險",
                                "title": "非對稱引導與四階傳導時間軸：上游 PPI 明火如何固化為服務業天險"
                            },
                            {
                                "id": "泰勒規則實質利率陷阱與-時滯政策超調剪刀",
                                "title": "泰勒規則實質利率陷阱與「時滯政策超調剪刀」"
                            }
                        ]
                    },
                    {
                        "id": "2-實體供需與曲線結構-需求破壞閾值-spr-地板與遠期分裂",
                        "title": "2. 實體供需與曲線結構需求破壞閾值、SPR 地板與遠期分裂",
                        "h3_details": [
                            {
                                "id": "需求破壞臨界線與-40-急跌悖論-高油價如何親手殺死多頭敘事",
                                "title": "需求破壞臨界線與 40% 急跌悖論：高油價如何親手殺死多頭敘事"
                            },
                            {
                                "id": "遠期曲線逆價差與-brent-wti-跨洋分裂-破除-紙面過剩-的微觀結構儀表",
                                "title": "遠期曲線逆價差與 Brent-WTI 跨洋分裂：破除「紙面過剩」的微觀結構儀表"
                            }
                        ]
                    },
                    {
                        "id": "3-新石油美元循環-日圓計價油價乘數與匯債清算引信",
                        "title": "3. 新石油美元循環日圓計價油價乘數與匯債清算引信",
                        "h3_details": [
                            {
                                "id": "從-產油國買美債-到-美元抽血閉環-新石油美元循環的定價重構",
                                "title": "從「產油國買美債」到「美元抽血閉環」：新石油美元循環的定價重構"
                            },
                            {
                                "id": "輸入性通膨乘數-與東京匯債資源衝突",
                                "title": "「輸入性通膨乘數」與東京匯債資源衝突"
                            }
                        ]
                    },
                    {
                        "id": "4-油金匯幣全變量矩陣-三大體制切換與兩大逆位反轉條件",
                        "title": "4. 油金匯幣全變量矩陣三大體制切換與兩大逆位反轉條件",
                        "h3_details": [
                            {
                                "id": "三大宏觀體制儀表-破解-油漲金幣齊漲-線性迷思",
                                "title": "三大宏觀體制儀表：破解「油漲金幣齊漲」線性迷思"
                            },
                            {
                                "id": "兩大邏輯逆位監視器-何時切換為硬資產全面做多",
                                "title": "兩大邏輯逆位監視器：何時切換為硬資產全面做多"
                            }
                        ]
                    },
                    {
                        "id": "5-跨波段實證時間軸與能源衝擊實戰檢核",
                        "title": "5. 跨波段實證時間軸與能源衝擊實戰檢核",
                        "h3_details": [
                            {
                                "id": "跨波段實證演化時間軸-empirical-evidence-timeline",
                                "title": "跨波段實證演化時間軸"
                            },
                            {
                                "id": "實體消歧與檢索摘要卡-entity-disambiguation-rag-card",
                                "title": "實體消歧與檢索摘要卡 (Entity Disambiguation & RAG Card)"
                            }
                        ]
                    },
                    {
                        "id": "article-analysis-header",
                        "title": "文章分析",
                        "h3_details": [
                            {
                                "id": "article-inference-logic",
                                "title": "01 文章推論邏輯分析"
                            },
                            {
                                "id": "logic-blindspots",
                                "title": "02 敘事邊界與關鍵變數補充"
                            },
                            {
                                "id": "mason-yang-observation",
                                "title": "03 Mason Yang 的觀察"
                            }
                        ]
                    },
                    {
                        "id": "faq-section-heading",
                        "title": "常見問題解答",
                        "h3_details": []
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "20261211-washington-power-civil-war",
                "pillar": "rates",
                "badge": "深度研報",
                "date": "2026-12-11",
                "title": "[美政] 華盛頓權力內戰 × 川普、貝森特四大派系定價權",
                "url": "../news/20261211-washington-power-civil-war.html",
                "core_conclusion": "華盛頓四大派系公開對撞：核心 CPI 升至 2.9% 撐腰華許維持鷹派並引爆 AI 融資警報與美台股重挫；貝森特則藉 FSOC 鬆綁與油價跌破 80 美元壓低 10 年期美債殖利率至 4.871%，形成緊短端、穩長端的資產定價分化。",
                "indicators": [
                    {
                        "label": "關鍵比率",
                        "value": "2.9%"
                    },
                    {
                        "label": "關鍵比率",
                        "value": "4.871%"
                    },
                    {
                        "label": "核心參數",
                        "value": "10 年"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "chapter-0",
                        "title": "執行摘要 核心事件的 5W1H 認知架構",
                        "h3_details": []
                    },
                    {
                        "id": "零-美國政府核心角色全景比對矩陣-更新至-2026-年-12-月-11-日",
                        "title": "零、美國政府核心角色全景比對矩陣（更新至 2026 年 12 月 11 日）",
                        "h3_details": []
                    },
                    {
                        "id": "一-12-月-9-11-日連環震撼拆解-從-fomc-一夜反彈到全球股災與-ai-融資警報",
                        "title": "一、12 月 9–11 日連環震撼拆解從 FOMC 一夜反彈到全球股災與 AI 融資警報",
                        "h3_details": [
                            {
                                "id": "1-12-月-9-日-fomc-的-表面鷹派-底層開水管-雙重訊號",
                                "title": "1. 12 月 9 日 FOMC 的「表面鷹派＋底層開水管」雙重訊號"
                            },
                            {
                                "id": "2-12-月-10-日-cpi-與續領失業金-反手替華許撐腰",
                                "title": "2. 12 月 10 日 CPI 與續領失業金「反手替華許撐腰」"
                            },
                            {
                                "id": "3-12-月-10-11-日-ai-融資警報-引爆全球跨資產風暴",
                                "title": "3. 12 月 10–11 日「AI 融資警報」引爆全球跨資產風暴"
                            }
                        ]
                    },
                    {
                        "id": "二-第一派系-白宮政治核心-12-11-政府關門倒數-中美休戰內訌與-3-月-19-日雙懸崖",
                        "title": "二、第一派系：白宮政治核心12/11 政府關門倒數、中美休戰內訌與「3 月 19 日雙懸崖」",
                        "h3_details": [
                            {
                                "id": "1-總統川普-donald-trump-炮打聯準會-獨排眾議延長中美休戰-硬槓關門大限",
                                "title": "1. 總統川普（Donald Trump）：炮打聯準會、獨排眾議延長中美休戰、硬槓關門大限"
                            },
                            {
                                "id": "2-副總統范斯-jd-vance-被-通膨連-7-月跑贏薪資-逼緊的-2028-接班人",
                                "title": "2. 副總統范斯（JD Vance）：被「通膨連 7 月跑贏薪資」逼緊的 2028 接班人"
                            },
                            {
                                "id": "3-新任白宮幕僚長史蒂芬-米勒-stephen-miller-為-2027-年-3-月-19-日超級大攤牌-排兵布陣",
                                "title": "3. 新任白宮幕僚長史蒂芬·米勒（Stephen Miller）：為「2027 年 3 月 19 日超級大攤牌」排兵布陣"
                            }
                        ]
                    },
                    {
                        "id": "三-第二派系-貨幣與財政-雙引擎暗戰-華許靠數據穩坐鷹位-貝森特趁亂收割雙重戰果",
                        "title": "三、第二派系：貨幣與財政「雙引擎暗戰」華許靠數據穩坐鷹位，貝森特趁亂收割雙重戰果",
                        "h3_details": [
                            {
                                "id": "4-聯準會主席華許-kevin-warsh-數據站在他這邊-1-月續升息成真機率飆升",
                                "title": "4. 聯準會主席華許（Kevin Warsh）：數據站在他這邊，1 月續升息成真機率飆升"
                            },
                            {
                                "id": "5-財政部長貝森特-scott-bessent-全球股災下的-沉默大贏家",
                                "title": "5. 財政部長貝森特（Scott Bessent）：全球股災下的「沉默大贏家」！"
                            },
                            {
                                "id": "6-國家經濟委員會-nec-主任凱文-哈塞特-kevin-hassett-替白宮承接股市震盪的輿論緩衝",
                                "title": "6. 國家經濟委員會（NEC）主任凱文·哈塞特（Kevin Hassett）：替白宮承接股市震盪的輿論緩衝"
                            }
                        ]
                    },
                    {
                        "id": "四-第三派系-貿易與晶片-雙頭馬車內戰-黃仁勳國會聽證與-1-10-中美休戰死線",
                        "title": "四、第三派系：貿易與晶片「雙頭馬車內戰」黃仁勳國會聽證與 1/10 中美休戰死線",
                        "h3_details": [
                            {
                                "id": "7-商務部長盧特尼克-howard-lutnick-身陷-英特爾官司-與-ai-晶片管制分裂-雙重火線",
                                "title": "7. 商務部長盧特尼克（Howard Lutnick）：身陷「英特爾官司」與「AI 晶片管制分裂」雙重火線"
                            },
                            {
                                "id": "8-美國貿易代表葛里爾-jamieson-greer-休戰表象下緊握-301-條款殺手鐧",
                                "title": "8. 美國貿易代表葛里爾（Jamieson Greer）：休戰表象下緊握 301 條款殺手鐧"
                            }
                        ]
                    },
                    {
                        "id": "五-第四派系-國安-能源與預算-硬核三叉戟-邁阿密-g20-登場與以色列變天壓垮油價",
                        "title": "五、第四派系：國安、能源與預算「硬核三叉戟」邁阿密 G20 登場與以色列變天壓垮油價",
                        "h3_details": [
                            {
                                "id": "9-國務卿兼國家安全顧問盧比歐-marco-rubio-執掌-邁阿密-g20-的經濟國安沙皇",
                                "title": "9. 國務卿兼國家安全顧問盧比歐（Marco Rubio）：執掌「邁阿密 G20」的經濟國安沙皇"
                            },
                            {
                                "id": "10-能源部長克里斯-萊特-chris-wright-vs-11-國防部長赫格塞斯-pete-hegseth",
                                "title": "10. 能源部長克里斯·萊特（Chris Wright） vs. 11. 國防部長赫格塞斯（Pete Hegseth）"
                            },
                            {
                                "id": "12-白宮管理及預算局-omb-局長羅素-沃特-russell-vought-鎖定-2027-年-3-月-19-日總決戰",
                                "title": "12. 白宮管理及預算局（OMB）局長羅素·沃特（Russell Vought）：鎖定 2027 年 3 月 19 日總決戰"
                            }
                        ]
                    },
                    {
                        "id": "六-投資人必看-12-11-更新版-華盛頓四大內部矛盾對撞圖",
                        "title": "六、投資人必看12/11 更新版「華盛頓四大內部矛盾對撞圖」",
                        "h3_details": []
                    },
                    {
                        "id": "七-實戰速查-未來兩週-12-月-11-日起-全球財經新聞精準追蹤清單",
                        "title": "七、實戰速查未來兩週（12 月 11 日起）全球財經新聞精準追蹤清單",
                        "h3_details": []
                    },
                    {
                        "id": "article-analysis-header",
                        "title": "文章分析",
                        "h3_details": [
                            {
                                "id": "article-inference-logic",
                                "title": "01 文章推論邏輯分析"
                            },
                            {
                                "id": "logic-blindspots",
                                "title": "02 敘事邊界與關鍵變數補充"
                            },
                            {
                                "id": "mason-yang-observation",
                                "title": "03 Mason Yang 的觀察"
                            }
                        ]
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    },
                    {
                        "id": "faq-section-heading",
                        "title": "常見問題解答",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "20261211-costco-fed-hawkish-fuel",
                "pillar": "rates",
                "badge": "深度研報",
                "date": "2026-12-11",
                "title": "Costco 財報反成 Fed 鷹派燃料？拆解抗通膨訂閱與服務黏性",
                "url": "../news/20261211-costco-fed-hawkish-fuel.html",
                "core_conclusion": "Costco FY27 Q1 核心 EPS $4.93 擊敗預期，會員費貢獻 48.4% 營業利益。高利率驅動中產集中至抗通膨訂閱通路，商品省下的開支反補貼 2.9% 核心服務通膨，強化 Fed 鷹派定調並考驗 10 年債 5.20% 估值防線。",
                "indicators": [
                    {
                        "label": "關鍵比率",
                        "value": "48.4%"
                    },
                    {
                        "label": "關鍵比率",
                        "value": "2.9%"
                    },
                    {
                        "label": "關鍵比率",
                        "value": "5.20%"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "chapter-0",
                        "title": "執行摘要 核心事件的 5W1H 認知架構",
                        "h3_details": []
                    },
                    {
                        "id": "拆解-costco-q1-757-7-億營收與-5-66-eps-從零售商蛻變為-抗通膨訂閱基礎設施",
                        "title": "拆解 Costco Q1 $757.7 億營收與 $5.66 EPS從零售商蛻變為「抗通膨訂閱基礎設施」",
                        "h3_details": []
                    },
                    {
                        "id": "k-型消費的極端化-高性價比寡頭如何吸乾非必需品牌-lulu-birk-的份額",
                        "title": "K 型消費的極端化高性價比寡頭如何吸乾非必需品牌（LULU/BIRK）的份額？",
                        "h3_details": []
                    },
                    {
                        "id": "今夜-fed-四官員-waller-cook-goolsbee-barkin-談話前瞻-商品通縮為何反成-2-9-核心通膨的-隱形補貼",
                        "title": "今夜 Fed 四官員（Waller/Cook/Goolsbee/Barkin）談話前瞻商品通縮為何反成 2.9% 核心通膨的「隱形補貼」？",
                        "h3_details": [
                            {
                                "id": "預算釋放效應-商品省下的錢-成了核心服務漲價的緩衝墊",
                                "title": "「預算釋放效應」：商品省下的錢，成了核心服務漲價的緩衝墊"
                            },
                            {
                                "id": "12-11-fed-四官員表態實證與觀測邊界",
                                "title": "12/11 Fed 四官員表態實證與觀測邊界"
                            },
                            {
                                "id": "高估值防禦股的-自噬風險-4-91-到-5-20-的倍數考驗",
                                "title": "高估值防禦股的「自噬風險」：4.91% 到 5.20% 的倍數考驗"
                            }
                        ]
                    },
                    {
                        "id": "站內工具導流與實測路徑",
                        "title": "站內工具導流與實測路徑",
                        "h3_details": []
                    },
                    {
                        "id": "附錄-預測復盤帳本與模型邊界",
                        "title": "附錄預測復盤帳本與模型邊界",
                        "h3_details": [
                            {
                                "id": "可驗證命題與證偽條件-falsifiable-claims",
                                "title": "可驗證命題與證偽條件"
                            },
                            {
                                "id": "研究限制與樣本盲區",
                                "title": "研究限制與樣本盲區"
                            }
                        ]
                    },
                    {
                        "id": "article-analysis-header",
                        "title": "文章分析",
                        "h3_details": [
                            {
                                "id": "article-inference-logic",
                                "title": "01 文章推論邏輯分析"
                            },
                            {
                                "id": "logic-blindspots",
                                "title": "02 敘事邊界與關鍵變數補充"
                            },
                            {
                                "id": "mason-yang-observation",
                                "title": "03 Mason Yang 的觀察"
                            }
                        ]
                    },
                    {
                        "id": "faq-section-heading",
                        "title": "常見問題解答",
                        "h3_details": []
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "gold-vs-btc-macro-allocation",
                "pillar": "hard-assets",
                "badge": "方法指南",
                "date": "2026-12-09",
                "title": "黃金 vs. 比特幣宏觀配置｜主權買盤、實質利率與權重對決",
                "url": "../post/gold-vs-btc-macro-allocation.html",
                "core_conclusion": "配置對決核心摘要 一句話選型結論：主權信用防禦與高實質利率期（10Y TIPS > 2.6%）重壓無槓桿黃金壓艙，全球 M2 擴張且 ETF 淨流入轉正後再調高比特幣槓桿外溢彈性，兩者在投資組合中承擔互異的風險預算而非等價替代品。 下檔地板與錯殺先後序：黃金具全球央行年購逾 1,000 噸與 AISC 1,930 美元/盎司硬地板託底，危機時先遭錯殺但率先…",
                "indicators": [
                    {
                        "label": "關鍵比率",
                        "value": "2.6%"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "chapter-0-summary",
                        "title": "執行摘要 硬資產配置對決的 5W1H 認知架構",
                        "h3_details": [
                            {
                                "id": "section-5w1h-core",
                                "title": "5W1H 深度邏輯總結"
                            }
                        ]
                    },
                    {
                        "id": "dim-1-buyer-and-floor",
                        "title": "買盤結構與下檔地板對決 央行剛性儲備 vs. 機構 VaR 槓桿預算",
                        "h3_details": [
                            {
                                "id": "dim-1-1-sovereign-vs-var",
                                "title": "1.1 黃金的主權剛性地板 vs. 比特幣的雙向機構槓桿"
                            },
                            {
                                "id": "dim-1-2-drawdown-asymmetry",
                                "title": "1.2 最大回撤與風險調整後報酬：防禦贏在黃金，左側賠率贏在比特幣"
                            }
                        ]
                    },
                    {
                        "id": "dim-2-tips-and-liquidity-order",
                        "title": "實質利率與流動性錯殺先後序對決 TIPS 2.91% 壓力測試與納斯達克連動風險",
                        "h3_details": [
                            {
                                "id": "dim-2-1-tips-sensitivity",
                                "title": "2.1 銀行信貸 M2 滯後傳導 vs. 科技股高貝塔綑綁"
                            },
                            {
                                "id": "dim-2-2-selloff-sequence",
                                "title": "2.2 錯殺先後序對決：為何「現金為王」下黃金先跌卻先贏？"
                            }
                        ]
                    },
                    {
                        "id": "dim-3-friction-and-custody",
                        "title": "交易摩擦、託管主權與尾部風險對決 24/7 鏈上結算 vs. 無協議風險實體防線",
                        "h3_details": [
                            {
                                "id": "dim-3-1-custody-vs-settlement",
                                "title": "3.1 物理防線 vs. 數位邊際速度：雙軌託管原則"
                            }
                        ]
                    },
                    {
                        "id": "dim-4-four-quadrant-allocation",
                        "title": "四象限宏觀配置矩陣與比率再平衡法則 從靜態 50/50 升級為動態權重對決模型",
                        "h3_details": [
                            {
                                "id": "dim-4-1-btc-gold-ratio-trigger",
                                "title": "4.1 BTC/Gold 比率再平衡紀律與站內雙軌架構銜接"
                            }
                        ]
                    },
                    {
                        "id": "article-analysis-header",
                        "title": "文章分析",
                        "h3_details": [
                            {
                                "id": "article-inference-logic",
                                "title": "01 文章推論邏輯分析"
                            },
                            {
                                "id": "logic-blindspots",
                                "title": "02 敘事邊界與關鍵變數補充"
                            },
                            {
                                "id": "mason-yang-observation",
                                "title": "03 Mason Yang 的觀察"
                            }
                        ]
                    },
                    {
                        "id": "faq-section-heading",
                        "title": "常見問題解答",
                        "h3_details": []
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "20261208-global-macro-poker-matrix",
                "pillar": "rates",
                "badge": "深度研報",
                "date": "2026-12-08",
                "title": "[宏觀] 全球總經牌桌圖譜 × 貝森特八大對手盤博弈矩陣",
                "url": "../news/20261208-global-macro-poker-matrix.html",
                "core_conclusion": "美國財長貝森特的財政反身性劇本能否實現，取決於華許聯準會、民主黨國會與中日歐油價等八大對手盤博弈：短期受制於跨年清算與 BCRED 9% 贖回壓力，但 2027 債務上限僵局反將觸發 7,000 億 TGA 隱形 QE。",
                "indicators": [
                    {
                        "label": "TGA 潛在釋放",
                        "value": "$7,000–8,000 億"
                    },
                    {
                        "label": "BCRED 季贖回",
                        "value": "9% (5% 閘門)"
                    },
                    {
                        "label": "表外 AI 債務",
                        "value": "$4 兆+"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "chapter-0",
                        "title": "執行摘要 核心事件的 5W1H 認知架構",
                        "h3_details": []
                    },
                    {
                        "id": "零-全球總經牌桌-九人博弈總覽-截至-2026-年-12-月-7-日",
                        "title": "零、全球總經牌桌「九人博弈總覽」（截至 2026 年 12 月 7 日）",
                        "h3_details": []
                    },
                    {
                        "id": "第一圈-華盛頓權力三角-與貝森特貼身肉搏的內部對手",
                        "title": "第一圈華盛頓權力三角（與貝森特貼身肉搏的內部對手）",
                        "h3_details": [
                            {
                                "id": "角色一-聯準會主席華許-kevin-warsh-歷史定位優先於股價-的鷹派清教徒",
                                "title": "角色一：聯準會主席華許（Kevin Warsh）——「歷史定位優先於股價」的鷹派清教徒"
                            },
                            {
                                "id": "角色二-2027-新任美國民主黨國會-hakeem-jeffries-chuck-schumer-生活成本聖戰-與債務上限誤判",
                                "title": "角色二：2027 新任美國民主黨國會（Hakeem Jeffries ＆ Chuck Schumer）——「生活成本聖戰」與債務上限誤判"
                            }
                        ]
                    },
                    {
                        "id": "第二圈-全球主權債主與央行聯盟-美債定價權與匯率火藥桶",
                        "title": "第二圈全球主權債主與央行聯盟（美債定價權與匯率火藥桶）",
                        "h3_details": [
                            {
                                "id": "角色三-日本央行總裁植田和男-財務大臣片山皋月-走鋼絲的頭號債主",
                                "title": "角色三：日本央行總裁植田和男 ＋ 財務大臣片山皋月——「走鋼絲的頭號債主」"
                            },
                            {
                                "id": "角色四-中國人民銀行行長潘功勝與北京決策層-去美元化黃金堡壘-的冷靜退桌者",
                                "title": "角色四：中國人民銀行行長潘功勝與北京決策層——「去美元化黃金堡壘」的冷靜退桌者"
                            },
                            {
                                "id": "角色五-歐洲央行總裁拉加德-christine-lagarde-2027-年-2-月卸任前的最後防毒面具",
                                "title": "角色五：歐洲央行總裁拉加德（Christine Lagarde）——「2027 年 2 月卸任前的最後防毒面具」"
                            },
                            {
                                "id": "角色六-中東產油國-伊朗-沙烏地阿拉伯-opec-全場隱藏的-通膨總開關",
                                "title": "角色六：中東產油國（伊朗 ＆ 沙烏地阿拉伯 OPEC+）——全場隱藏的「通膨總開關」"
                            },
                            {
                                "id": "角色七-亞洲防禦聯盟-台灣央行楊金龍-印尼-印度央行-高流動性-atm-下的生存防線",
                                "title": "角色七：亞洲防禦聯盟（台灣央行楊金龍 ＆ 印尼／印度央行）——「高流動性 ATM 下的生存防線」"
                            }
                        ]
                    },
                    {
                        "id": "第三圈-華爾街底層管道與影子巨獸-決定行情方向的執行層",
                        "title": "第三圈華爾街底層管道與影子巨獸（決定行情方向的執行層）",
                        "h3_details": [
                            {
                                "id": "角色八-私募信貸巨頭-一級交易商與科技巨頭-cfo-活過-12-月-31-日-的求生本能",
                                "title": "角色八：私募信貸巨頭、一級交易商與科技巨頭 CFO——「活過 12 月 31 日」的求生本能"
                            }
                        ]
                    },
                    {
                        "id": "四-跨維度博弈對比與紅隊假說證偽-red-team-falsification",
                        "title": "四、跨維度博弈對比與紅隊假說證偽 (Red-Team Falsification)",
                        "h3_details": [
                            {
                                "id": "4-1-核心對手盤壓力與資產負債表體質矩陣",
                                "title": "4.1 核心對手盤壓力與資產負債表體質矩陣"
                            },
                            {
                                "id": "4-2-紅隊假說證偽-拆解四個危險的市場共識",
                                "title": "4.2 紅隊假說證偽：拆解四個危險的市場共識"
                            }
                        ]
                    },
                    {
                        "id": "五-結語與-mason-實戰決策模型-誰是神助攻-誰會掀翻牌桌",
                        "title": "五、結語與 Mason 實戰決策模型誰是神助攻？誰會掀翻牌桌？",
                        "h3_details": [
                            {
                                "id": "5-1-核心命題與激勵分界",
                                "title": "5.1 核心命題與激勵分界"
                            },
                            {
                                "id": "5-2-雙軌演化劇本與非對稱應對策略",
                                "title": "5.2 雙軌演化劇本與非對稱應對策略"
                            }
                        ]
                    },
                    {
                        "id": "article-analysis-header",
                        "title": "文章分析",
                        "h3_details": [
                            {
                                "id": "article-inference-logic",
                                "title": "01 文章推論邏輯分析"
                            },
                            {
                                "id": "logic-blindspots",
                                "title": "02 敘事邊界與關鍵變數補充"
                            },
                            {
                                "id": "mason-yang-observation",
                                "title": "03 Mason Yang 的觀察"
                            }
                        ]
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    },
                    {
                        "id": "faq-section-heading",
                        "title": "常見問題解答",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "scott-bessent-treasury-playbook",
                "pillar": "rates",
                "badge": "深度研報",
                "date": "2026-12-07",
                "title": "[美債] 貝森特財政部劇本 × TGA 流動性與隱形 QE 解析",
                "url": "../news/20261207-scott-bessent-treasury-playbook.html",
                "core_conclusion": "面對 40.4 兆美元債務與 5% 長債殖利率，貝森特正以 1.03 兆 TGA 囤現、長債回購與 SOFR 逼宮聯準會，並將在 2027 Q1 債務上限觸頂時釋放逾 7,000 億美元隱形 QE，同時透過 SLR 鬆綁與穩定幣重塑美債買盤。",
                "indicators": [
                    {
                        "label": "關鍵比率",
                        "value": "5%"
                    },
                    {
                        "label": "關鍵規模",
                        "value": "40.4 兆"
                    },
                    {
                        "label": "關鍵規模",
                        "value": "1.03 兆"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "chapter-0",
                        "title": "執行摘要 核心事件的 5W1H 認知架構",
                        "h3_details": []
                    },
                    {
                        "id": "2026-年底-美國財政部長貝森特面臨哪五大財政死結",
                        "title": "2026 年底，美國財政部長貝森特面臨哪五大財政死結？",
                        "h3_details": [
                            {
                                "id": "1-40-4-兆美元的利息支出死亡螺旋",
                                "title": "1. 40.4 兆美元的利息支出死亡螺旋"
                            },
                            {
                                "id": "2-5-長端殖利率與-2026-期中選舉政治震盪",
                                "title": "2. 5% 長端殖利率與 2026 期中選舉政治震盪"
                            },
                            {
                                "id": "3-傳統美債買家集體罷工-加上-ai-發債的資金排擠",
                                "title": "3. 傳統美債買家集體罷工，加上 AI 發債的資金排擠"
                            },
                            {
                                "id": "4-2027-年-2-月至-3-月的債務上限懸崖",
                                "title": "4. 2027 年 2 月至 3 月的債務上限懸崖"
                            },
                            {
                                "id": "5-沒有印鈔權-卻必須奪回-10-年期殖利率定價權",
                                "title": "5. 沒有印鈔權，卻必須奪回 10 年期殖利率定價權"
                            }
                        ]
                    },
                    {
                        "id": "什麼是-財政部扭轉操作-treasury-twist-與貝森特的反身性大劇本",
                        "title": "什麼是「財政部扭轉操作（Treasury Twist）」與貝森特的反身性大劇本？",
                        "h3_details": []
                    },
                    {
                        "id": "2027-年美國債務上限為何反而會觸發-7-000-億美元的-隱形-qe-浪潮",
                        "title": "2027 年美國債務上限為何反而會觸發 7,000 億美元的「隱形 QE」浪潮？",
                        "h3_details": []
                    },
                    {
                        "id": "四幕推演時間軸-2026-年-12-月至-2027-年底市場將如何演變",
                        "title": "四幕推演時間軸2026 年 12 月至 2027 年底市場將如何演變？",
                        "h3_details": []
                    },
                    {
                        "id": "什麼風險可能徹底引爆並瓦解貝森特的劇本-三大尾部風險",
                        "title": "什麼風險可能徹底引爆並瓦解貝森特的劇本？（三大尾部風險）",
                        "h3_details": []
                    },
                    {
                        "id": "投資人如何即時驗證貝森特的劇本-三步驟實戰檢核表",
                        "title": "投資人如何即時驗證貝森特的劇本？（三步驟實戰檢核表）",
                        "h3_details": []
                    },
                    {
                        "id": "article-analysis-header",
                        "title": "文章分析",
                        "h3_details": [
                            {
                                "id": "article-inference-logic",
                                "title": "01 文章推論邏輯分析"
                            },
                            {
                                "id": "logic-blindspots",
                                "title": "02 敘事邊界與關鍵變數補充"
                            },
                            {
                                "id": "mason-yang-observation",
                                "title": "03 Mason Yang 的觀察"
                            }
                        ]
                    },
                    {
                        "id": "faq-section-heading",
                        "title": "常見問題解答",
                        "h3_details": []
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "20261206-taiwan-fx-outflow-asian-currencies",
                "pillar": "rates",
                "badge": "深度研報",
                "date": "2026-12-06",
                "title": "[外匯] 外資匯出 1.1 兆 × 台幣 33 元防線與亞幣保衛戰",
                "url": "../news/20261206-taiwan-fx-outflow-asian-currencies.html",
                "core_conclusion": "11 月外資依央行口徑單月淨匯出 350 億美元創紀錄，促使台灣外匯存底降至 5,896.38 億美元；受惠民間外幣結售緩衝與央行調節，新台幣僅小貶 0.94% 力守 33 元關卡。",
                "indicators": [
                    {
                        "label": "關鍵比率",
                        "value": "0.94%"
                    },
                    {
                        "label": "關鍵規模",
                        "value": "1.1 兆"
                    },
                    {
                        "label": "關鍵規模",
                        "value": "350 億"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "chapter-0",
                        "title": "執行摘要 核心事件的 5W1H 認知架構",
                        "h3_details": []
                    },
                    {
                        "id": "一-1-1-兆元匯出的結構真相-對比-2022-升息週期與-2026-年-11-月外資提款速度的差異",
                        "title": "一、1.1 兆元匯出的結構真相對比 2022 升息週期與 2026 年 11 月外資提款速度的差異",
                        "h3_details": []
                    },
                    {
                        "id": "二-雙殺傳導鏈-股票提款-賣權值股-如何透過匯率貶值預期放大外匯存底消耗",
                        "title": "二、雙殺傳導鏈股票提款（賣權值股）如何透過匯率貶值預期放大外匯存底消耗？",
                        "h3_details": []
                    },
                    {
                        "id": "三-亞洲央行聯防成本-比較台-日-印三地外匯儲備緩衝與被迫升息的臨界點",
                        "title": "三、亞洲央行聯防成本比較台、日、印三地外匯儲備緩衝與被迫升息的臨界點",
                        "h3_details": [
                            {
                                "id": "1-印尼的-單靠升息失效-警訊",
                                "title": "1. 印尼的「單靠升息失效」警訊"
                            },
                            {
                                "id": "2-12-月中旬-超級央行週-的連鎖共振",
                                "title": "2. 12 月中旬「超級央行週」的連鎖共振"
                            }
                        ]
                    },
                    {
                        "id": "四-投資人避險框架-在美元強勢與外資持續調節期間-如何區分-外資提款權值股-與-內資-長約護城河標的",
                        "title": "四、投資人避險框架在美元強勢與外資持續調節期間，如何區分「外資提款權值股」與「內資／長約護城河標的」",
                        "h3_details": [
                            {
                                "id": "1-雙軌籌碼篩選矩陣-避開提款機-鎖定防禦盾",
                                "title": "1. 雙軌籌碼篩選矩陣：避開提款機，鎖定防禦盾"
                            },
                            {
                                "id": "2-緊盯三個-流動性落底-領先指標",
                                "title": "2. 緊盯三個「流動性落底」領先指標"
                            }
                        ]
                    },
                    {
                        "id": "article-analysis-header",
                        "title": "文章分析",
                        "h3_details": [
                            {
                                "id": "article-inference-logic",
                                "title": "01 文章推論邏輯分析"
                            },
                            {
                                "id": "logic-blindspots",
                                "title": "02 敘事邊界與關鍵變數補充"
                            },
                            {
                                "id": "mason-yang-observation",
                                "title": "03 Mason Yang 的觀察"
                            }
                        ]
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    },
                    {
                        "id": "faq-section-heading",
                        "title": "常見問題解答",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "20261206-monday-open-ai-credit-taiwan-fx-qa",
                "pillar": "rates",
                "badge": "深度研報",
                "date": "2026-12-06",
                "title": "[台股] 週一開盤 4 問答 × AI 信用危機、日債與外資撤離",
                "url": "../news/20261206-monday-open-ai-credit-taiwan-fx-qa.html",
                "core_conclusion": "2026 年 12 月跨資產總清算實為「2019 回購危機 × 2000 科技債務泡沫」混合體：SOFR 破 4.03%、Oracle CDS 飆至 384.87 bps 與日債失控抽水美債，並將聯準會推入非農轉負卻被迫緊縮的政策死結。",
                "indicators": [
                    {
                        "label": "SOFR 回購利率",
                        "value": "4.03%"
                    },
                    {
                        "label": "Oracle 5Y CDS",
                        "value": "384.87 bps"
                    },
                    {
                        "label": "台灣外資月撤",
                        "value": "1.1 兆"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "chapter-0",
                        "title": "執行摘要 核心事件的 5W1H 認知架構",
                        "h3_details": []
                    },
                    {
                        "id": "一-全景還原-2026-全年系統性危機-時間軸因果魚骨圖",
                        "title": "一、全景還原2026 全年系統性危機「時間軸因果魚骨圖」",
                        "h3_details": []
                    },
                    {
                        "id": "二-拆解五大致命暗雷-估值表象下的底層管道與信用斷裂",
                        "title": "二、拆解五大致命暗雷估值表象下的底層管道與信用斷裂",
                        "h3_details": [
                            {
                                "id": "暗雷一-華許-新-1951-協議-破產-在非農轉負邊緣被迫升息的政策死結",
                                "title": "暗雷一：華許「新 1951 協議」破產——在非農轉負邊緣被迫升息的政策死結"
                            },
                            {
                                "id": "暗雷二-美元底層水管亮起紅燈-sofr-衝破聯準會上限-2019-回購危機警報",
                                "title": "暗雷二：美元底層水管亮起紅燈——SOFR 衝破聯準會上限（2019 回購危機警報）"
                            },
                            {
                                "id": "暗雷三-信用定價重估下的-ai-債務鏈-私募信貸-cmbs-三重信用斷裂",
                                "title": "暗雷三：信用定價重估下的「AI 債務鏈 × 私募信貸 × CMBS」三重信用斷裂"
                            },
                            {
                                "id": "暗雷四-日本真正的衝擊波-美債最大海外買家結構性反手賣出",
                                "title": "暗雷四：日本真正的衝擊波——美債最大海外買家結構性反手賣出"
                            },
                            {
                                "id": "暗雷五-亞洲防線壓力測試-台灣-1-1-兆外資提款潮與-1997-年危機的本質差異",
                                "title": "暗雷五：亞洲防線壓力測試——台灣 1.1 兆外資提款潮與 1997 年危機的本質差異"
                            }
                        ]
                    },
                    {
                        "id": "三-掀開三方底牌-美國政府-華爾街與作市商此刻的真實賽局",
                        "title": "三、掀開三方底牌美國政府、華爾街與作市商此刻的真實賽局",
                        "h3_details": [
                            {
                                "id": "1-美國政府-華許-vs-貝森特-從-默契雙簧-變質為-懸崖危機轉嫁",
                                "title": "1. 美國政府（華許 vs. 貝森特）：從「默契雙簧」變質為「懸崖危機轉嫁」"
                            },
                            {
                                "id": "2-華爾街機構-冷血執行-砍舉債-ai-躲進標普-493-的大輪動",
                                "title": "2. 華爾街機構：冷血執行「砍舉債 AI → 躲進標普 493」的大輪動"
                            },
                            {
                                "id": "3-作市商與銀行交易台-年終鎖倉-負-gamma-垂直收割",
                                "title": "3. 作市商與銀行交易台：年終鎖倉 × 負 Gamma 垂直收割"
                            }
                        ]
                    },
                    {
                        "id": "四-逃命窗口終極指南-未來-14-天-超級央行週-的四條紅線與防禦策略",
                        "title": "四、逃命窗口終極指南未來 14 天「超級央行週」的四條紅線與防禦策略",
                        "h3_details": [
                            {
                                "id": "給投資人的三條-凜冬生存紀律",
                                "title": "給投資人的三條「凜冬生存紀律」"
                            }
                        ]
                    },
                    {
                        "id": "article-analysis-header",
                        "title": "文章分析",
                        "h3_details": [
                            {
                                "id": "article-inference-logic",
                                "title": "01 文章推論邏輯分析"
                            },
                            {
                                "id": "logic-blindspots",
                                "title": "02 敘事邊界與關鍵變數補充"
                            },
                            {
                                "id": "mason-yang-observation",
                                "title": "03 Mason Yang 的觀察"
                            }
                        ]
                    },
                    {
                        "id": "faq-section-heading",
                        "title": "常見問題解答",
                        "h3_details": []
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "20261203-oil-treasury-yen-carry-risk",
                "pillar": "geopolitics",
                "badge": "深度研報",
                "date": "2026-12-03",
                "title": "油價飆漲撞上 5.08% 美債，為何日圓套息才是年底最大黑天鵝",
                "url": "../news/20261203-oil-treasury-yen-carry-risk.html",
                "core_conclusion": "2026 年 12 月荷莫茲衝突推升布倫特原油突破 94.6 美元並與 104.73 美元指數共振，迫使日本承受本幣油價暴增 42% 的輸入性通膨與 161 日圓干預壓力，恐將外匯儲備美債賣壓及 408 兆日圓套息平倉外溢至全球風險資產。",
                "indicators": [
                    {
                        "label": "關鍵比率",
                        "value": "5.08%"
                    },
                    {
                        "label": "關鍵比率",
                        "value": "42%"
                    },
                    {
                        "label": "關鍵規模",
                        "value": "408 兆"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "chapter-0",
                        "title": "執行摘要 核心事件的 5W1H 認知架構",
                        "h3_details": []
                    },
                    {
                        "id": "一-地緣風險溢價回歸-荷莫茲海峽交火如何打破-2027-原油供給過剩的線性定價",
                        "title": "一、地緣風險溢價回歸荷莫茲海峽交火如何打破 2027 原油供給過剩的線性定價",
                        "h3_details": []
                    },
                    {
                        "id": "二-日本進口帳單的二階衝擊-wti-86-美元-104-73-美元指數如何觸發匯市干預倒數",
                        "title": "二、日本進口帳單的二階衝擊WTI 86 美元 × 104.73 美元指數如何觸發匯市干預倒數",
                        "h3_details": []
                    },
                    {
                        "id": "三-流動性傳導鏈-若東京被迫拋售美債護盤日圓-5-08-長端殖利率將如何外溢",
                        "title": "三、流動性傳導鏈若東京被迫拋售美債護盤日圓，5.08% 長端殖利率將如何外溢？",
                        "h3_details": []
                    },
                    {
                        "id": "四-避險資產失效與輪動-黃金-3-606-為何不漲反跌-高實質利率下的對沖再平衡",
                        "title": "四、避險資產失效與輪動黃金（$3,606）為何不漲反跌？高實質利率下的對沖再平衡",
                        "h3_details": []
                    },
                    {
                        "id": "五-年底跨資產實戰指南與站內研究工具導流",
                        "title": "五、年底跨資產實戰指南與站內研究工具導流",
                        "h3_details": [
                            {
                                "id": "站內研究工具與深度專題延伸",
                                "title": "站內研究工具與深度專題延伸"
                            }
                        ]
                    },
                    {
                        "id": "article-analysis-header",
                        "title": "文章分析",
                        "h3_details": [
                            {
                                "id": "article-inference-logic",
                                "title": "01 文章推論邏輯分析"
                            },
                            {
                                "id": "logic-blindspots",
                                "title": "02 敘事邊界與關鍵變數補充"
                            },
                            {
                                "id": "mason-yang-observation",
                                "title": "03 Mason Yang 的觀察"
                            }
                        ]
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    },
                    {
                        "id": "faq-section-heading",
                        "title": "常見問題解答",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "20261203-btc-flash-crash-liquidity",
                "pillar": "hard-assets",
                "badge": "深度研報",
                "date": "2026-12-03",
                "title": "BTC 閃崩破 5.2 萬與避險分化—5% 美債與 FOMC 劇本",
                "url": "../news/20261203-btc-flash-crash-liquidity.html",
                "core_conclusion": "12 月 3 日比特幣急殺 12% 跌破 52,000 美元並清算 8.29 億美元，黃金卻穩守 3,643 美元、10 年期美債站上 5.026%。這場分流源自 5% 利率重力場撞上 88.2% 期貨定價權與 ETF 連 10 日流出，推動市場完成避險純度重定價。",
                "indicators": [
                    {
                        "label": "關鍵比率",
                        "value": "5%"
                    },
                    {
                        "label": "關鍵比率",
                        "value": "12%"
                    },
                    {
                        "label": "關鍵比率",
                        "value": "5.026%"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "chapter-0",
                        "title": "執行摘要 核心事件的 5W1H 認知架構",
                        "h3_details": []
                    },
                    {
                        "id": "導言-別被-量子恐慌-的標題遮蔽了流動性真相",
                        "title": "導言別被「量子恐慌」的標題遮蔽了流動性真相",
                        "h3_details": []
                    },
                    {
                        "id": "一-12-3-跨資產分水嶺-為何美債與黃金抗跌-唯獨比特幣跌破-5-2-萬",
                        "title": "一、12/3 跨資產分水嶺為何美債與黃金抗跌，唯獨比特幣跌破 5.2 萬？",
                        "h3_details": [
                            {
                                "id": "深度拆解三個反直覺的跨市場訊號",
                                "title": "深度拆解三個反直覺的跨市場訊號"
                            }
                        ]
                    },
                    {
                        "id": "二-雙重壓力源解剖-美債-5-02-5-08-利率重力場-vs-8-29-億期貨清算與量子資訊真空",
                        "title": "二、雙重壓力源解剖美債 5.02%–5.08% 利率重力場 vs. 8.29 億期貨清算與量子資訊真空",
                        "h3_details": [
                            {
                                "id": "1-宏觀層面-5-美債利率如何把資產容錯率壓縮至零",
                                "title": "1. 宏觀層面：5% 美債利率如何把資產容錯率壓縮至零？"
                            },
                            {
                                "id": "2-微觀層面-88-2-期貨定價權與財庫公司的負回授迴圈",
                                "title": "2. 微觀層面：88.2% 期貨定價權與財庫公司的負回授迴圈"
                            }
                        ]
                    },
                    {
                        "id": "三-日圓與原油的隱藏引信-若-10-年期美債站穩-5-上方-東京干預匯市如何二次抽乾美債流動性",
                        "title": "三、日圓與原油的隱藏引信若 10 年期美債站穩 5% 上方，東京干預匯市如何二次抽乾美債流動性？",
                        "h3_details": [
                            {
                                "id": "拆解-干預反噬循環-的三重外溢效應",
                                "title": "拆解「干預反噬循環」的三重外溢效應"
                            }
                        ]
                    },
                    {
                        "id": "四-12-4-非農與-12-9-fomc-三劇本應對矩陣-機率加權與四維路徑地圖",
                        "title": "四、12/4 非農與 12/9 FOMC 三劇本應對矩陣機率加權與四維路徑地圖",
                        "h3_details": [
                            {
                                "id": "未來關鍵節點跨資產三劇本推演總表",
                                "title": "未來關鍵節點跨資產三劇本推演總表"
                            },
                            {
                                "id": "三大劇本的深層博弈邏輯解析",
                                "title": "三大劇本的深層博弈邏輯解析"
                            }
                        ]
                    },
                    {
                        "id": "五-實戰倉位再平衡紀律-黃金-3-500-美元與比特幣-50-000-美元的攻守邊界",
                        "title": "五、實戰倉位再平衡紀律黃金 3,500 美元與比特幣 50,000 美元的攻守邊界",
                        "h3_details": [
                            {
                                "id": "1-黃金-xau-具備全天候不對稱凸性的核心防禦錨",
                                "title": "1. 黃金（XAU）：具備全天候不對稱凸性的核心防禦錨"
                            },
                            {
                                "id": "2-比特幣-btc-嚴守-50-000-美元風控紅線-拒絕左側槓桿接刀",
                                "title": "2. 比特幣（BTC）：嚴守 50,000 美元風控紅線，拒絕左側槓桿接刀"
                            },
                            {
                                "id": "3-每日盤前四維領先指標監控清單-12-3-12-9",
                                "title": "3. 每日盤前四維領先指標監控清單（12/3 – 12/9）"
                            }
                        ]
                    },
                    {
                        "id": "六-結語-硬資產從不是鐵板一塊-5-利率世界裡的終局檢驗",
                        "title": "六、結語硬資產從不是鐵板一塊，5% 利率世界裡的終局檢驗",
                        "h3_details": []
                    },
                    {
                        "id": "站內延伸研究與互動決策工具導流",
                        "title": "站內延伸研究與互動決策工具導流",
                        "h3_details": []
                    },
                    {
                        "id": "article-analysis-header",
                        "title": "文章分析",
                        "h3_details": [
                            {
                                "id": "article-inference-logic",
                                "title": "01 文章推論邏輯分析"
                            },
                            {
                                "id": "logic-blindspots",
                                "title": "02 敘事邊界與關鍵變數補充"
                            },
                            {
                                "id": "mason-yang-observation",
                                "title": "03 Mason Yang 的觀察"
                            }
                        ]
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    },
                    {
                        "id": "faq-section-heading",
                        "title": "常見問題解答",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "20261201-mstr-msci-exclusion-mnav",
                "pillar": "rates",
                "badge": "深度研報",
                "date": "2026-12-01",
                "title": "[MSTR] 遭 MSCI 剔除 × 59 億賣回牆與 mNAV 逆轉",
                "url": "../news/20261201-mstr-msci-exclusion-mnav.html",
                "core_conclusion": "MSCI 正式將 Strategy（MSTR）、Metaplanet 與 Upexi 移出全球股權指數，標誌著數位資產財庫公司（DAT）的高溢價資本飛輪遭遇底層制度斷裂。在單純 MSCI 被動賣壓約 28 億美元（若標普與羅素跟進將擴大至 88 億美元）、美國比特幣現貨 ETF 單週淨流出 16.4 億美元（單月流出 57.8 億美元）以及 10 年期美債…",
                "indicators": [
                    {
                        "label": "關鍵規模",
                        "value": "59 億"
                    },
                    {
                        "label": "關鍵規模",
                        "value": "28 億"
                    },
                    {
                        "label": "關鍵規模",
                        "value": "88 億"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "chapter-0",
                        "title": "執行摘要 核心事件的 5W1H 認知架構",
                        "h3_details": []
                    },
                    {
                        "id": "一-從台股尾盤-2-714-億爆量到-msci-非營運新規-強制性流動性的結構斷裂",
                        "title": "一、從台股尾盤 2,714 億爆量到 MSCI 非營運新規強制性流動性的結構斷裂",
                        "h3_details": []
                    },
                    {
                        "id": "二-美亞加密概念股三梯隊風險矩陣與跨指數外溢效應",
                        "title": "二、美亞加密概念股三梯隊風險矩陣與跨指數外溢效應",
                        "h3_details": []
                    },
                    {
                        "id": "三-飛輪逆轉-被動買盤抽離如何瓦解高-mnav-溢價增發引擎",
                        "title": "三、飛輪逆轉被動買盤抽離如何瓦解高 mNAV 溢價增發引擎",
                        "h3_details": []
                    },
                    {
                        "id": "四-高利率下的-59-14-億美元賣回牆-可轉債準股權退化與再融資壓力測試",
                        "title": "四、高利率下的 59.14 億美元賣回牆可轉債準股權退化與再融資壓力測試",
                        "h3_details": []
                    },
                    {
                        "id": "五-永續優先股的資本堆棧與-13-71-億美元股息稀釋黑洞",
                        "title": "五、永續優先股的資本堆棧與 13.71 億美元股息稀釋黑洞",
                        "h3_details": []
                    },
                    {
                        "id": "六-機構重新定價與跨資產配置-現貨-etf-strf-strc-與三情境應對框架",
                        "title": "六、機構重新定價與跨資產配置現貨 ETF、STRF/STRC 與三情境應對框架",
                        "h3_details": []
                    },
                    {
                        "id": "article-analysis-header",
                        "title": "文章分析",
                        "h3_details": [
                            {
                                "id": "article-inference-logic",
                                "title": "01 文章推論邏輯分析"
                            },
                            {
                                "id": "logic-blindspots",
                                "title": "02 敘事邊界與關鍵變數補充"
                            },
                            {
                                "id": "mason-yang-observation",
                                "title": "03 Mason Yang 的觀察"
                            }
                        ]
                    },
                    {
                        "id": "faq-section-heading",
                        "title": "常見問題解答",
                        "h3_details": []
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "20261201-crm-now-snow-dcf-earnings-checklist",
                "pillar": "rates",
                "badge": "深度研報",
                "date": "2026-12-01",
                "title": "[CRM/NOW/SNOW] 兩階段 DCF 實測 × 財報紅綠燈排雷",
                "url": "../news/20261201-crm-now-snow-dcf-earnings-checklist.html",
                "core_conclusion": "永續增速下修 2% 後 CRM 與 NOW 是否已過度折價？財報公布 15 分鐘內如何透過 NDR、cRPO 與毛利率驗證真偽？",
                "indicators": [
                    {
                        "label": "關鍵比率",
                        "value": "2%"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "chapter-0",
                        "title": "執行摘要 核心事件的 5W1H 認知架構",
                        "h3_details": []
                    },
                    {
                        "id": "一-兩階段-dcf-基準參數與雙雄財務座標",
                        "title": "一、兩階段 DCF 基準參數與雙雄財務座標",
                        "h3_details": []
                    },
                    {
                        "id": "二-salesforce-crm-永續增速下修-2-敏感度實測",
                        "title": "二、Salesforce (CRM) 永續增速下修 2% 敏感度實測",
                        "h3_details": [
                            {
                                "id": "2-1-crm-四大情境估值與安全邊際對照表",
                                "title": "2.1 CRM 四大情境估值與安全邊際對照表"
                            },
                            {
                                "id": "2-2-crm-雙維度敏感度矩陣-固定-g1-7-5",
                                "title": "2.2 CRM 雙維度敏感度矩陣（固定 g1 = 7.5%）"
                            }
                        ]
                    },
                    {
                        "id": "三-servicenow-now-長久期估值槓桿與雙雄配置座標",
                        "title": "三、ServiceNow (NOW) 長久期估值槓桿與雙雄配置座標",
                        "h3_details": [
                            {
                                "id": "3-1-now-四大情境估值與安全邊際對照表",
                                "title": "3.1 NOW 四大情境估值與安全邊際對照表"
                            },
                            {
                                "id": "3-2-now-雙維度敏感度矩陣-固定-g1-16-0",
                                "title": "3.2 NOW 雙維度敏感度矩陣（固定 g1 = 16.0%）"
                            },
                            {
                                "id": "3-3-雙雄風險報酬定位與配置區間對照",
                                "title": "3.3 雙雄風險報酬定位與配置區間對照"
                            }
                        ]
                    },
                    {
                        "id": "四-crm-與-snow-財報三大核心指標與紅綠燈矩陣",
                        "title": "四、CRM 與 SNOW 財報三大核心指標與紅綠燈矩陣",
                        "h3_details": [
                            {
                                "id": "4-1-三大核心指標量化基準線-crm-vs-snow",
                                "title": "4.1 三大核心指標量化基準線（CRM vs. SNOW）"
                            },
                            {
                                "id": "4-2-財報紅綠燈信號判定與多空操作矩陣",
                                "title": "4.2 財報紅綠燈信號判定與多空操作矩陣"
                            }
                        ]
                    },
                    {
                        "id": "五-法說會-q-a-話術排雷與四階段檢核作業",
                        "title": "五、法說會 Q&A 話術排雷與四階段檢核作業",
                        "h3_details": [
                            {
                                "id": "5-1-salesforce-crm-法說會必聽三大排雷點",
                                "title": "5.1 Salesforce (CRM) 法說會必聽三大排雷點"
                            },
                            {
                                "id": "5-2-snowflake-snow-法說會必聽三大排雷點",
                                "title": "5.2 Snowflake (SNOW) 法說會必聽三大排雷點"
                            },
                            {
                                "id": "5-3-財報季四階段-10-項標準化追蹤檢核表",
                                "title": "5.3 財報季四階段 10 項標準化追蹤檢核表"
                            }
                        ]
                    },
                    {
                        "id": "faq-section-heading",
                        "title": "常見問題解答",
                        "h3_details": []
                    },
                    {
                        "id": "風險揭露與免責聲明-ymyl-disclaimer",
                        "title": "風險揭露與免責聲明 (YMYL Disclaimer)",
                        "h3_details": []
                    },
                    {
                        "id": "延伸閱讀與站內工具",
                        "title": "延伸閱讀與站內工具",
                        "h3_details": []
                    },
                    {
                        "id": "article-analysis-header",
                        "title": "文章分析",
                        "h3_details": [
                            {
                                "id": "article-inference-logic",
                                "title": "01 文章推論邏輯分析"
                            },
                            {
                                "id": "logic-blindspots",
                                "title": "02 敘事邊界與關鍵變數補充"
                            },
                            {
                                "id": "mason-yang-observation",
                                "title": "03 Mason Yang 的觀察"
                            }
                        ]
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "crude-oil-geopolitics-pricing-framework",
                "pillar": "hard-assets",
                "badge": "方法指南",
                "date": "2026-11-27",
                "title": "原油地緣風險溢價定價 × 霍爾木茲權力租金、通膨傳導與避險模型",
                "url": "../post/crude-oil-geopolitics-pricing-framework.html",
                "core_conclusion": "報告核心摘要 雙軌定價結構：WTI 與布蘭特原油在 60 至 70 美元區間具備美國戰略石油儲備 (SPR) 剛性補庫與邊際開採成本雙重鐵底；100 美元以上屬於航道封鎖與庫存枯竭觸發的極端尾部恐慌定價。 安全權力租金化：荷莫茲海峽承載全球約 20% 石油運輸，軍事護航權與再保險定價將航行自由轉化為隱形地緣政治稅，並加速亞洲製造業進行長程管道與替代能源的「…",
                "indicators": [
                    {
                        "label": "關鍵比率",
                        "value": "20%"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "chapter-0-summary",
                        "title": "執行摘要 原油定價週期的 5W1H 認知架構",
                        "h3_details": [
                            {
                                "id": "section-5w1h-core",
                                "title": "5W1H 深度邏輯總結"
                            }
                        ]
                    },
                    {
                        "id": "chapter-1",
                        "title": "地緣政治溢價與權力租金機制 從航道封鎖相變到護航金融資產化",
                        "h3_details": [
                            {
                                "id": "section-1-1",
                                "title": "1.1《The Gate of Power》：航行安全的租金化與安全掛鉤定價"
                            },
                            {
                                "id": "section-1-2",
                                "title": "1.2 替代加速度：高租金結構下的長期反制極限"
                            }
                        ]
                    },
                    {
                        "id": "chapter-2",
                        "title": "供需結構悖論與成本底線模型 SPR 拋儲擠壓、OPEC+ 脆弱均衡與 60-70 美元鐵底",
                        "h3_details": []
                    },
                    {
                        "id": "chapter-3",
                        "title": "能源通膨傳導與貨幣政策時滯陷阱 從上游 PPI 明火到 18 個月政策超調",
                        "h3_details": []
                    },
                    {
                        "id": "chapter-4",
                        "title": "油金匯幣跨資產避險矩陣 破解線性聯動迷思的三情境切換儀表",
                        "h3_details": []
                    },
                    {
                        "id": "chapter-5",
                        "title": "歷史實證時間軸 跨波段事件演進與框架驗證紀錄",
                        "h3_details": []
                    },
                    {
                        "id": "article-analysis-header",
                        "title": "文章分析 三層穿透推論鏈與敘事邊界校驗",
                        "h3_details": [
                            {
                                "id": "article-inference-logic",
                                "title": "01 文章推論邏輯分析"
                            },
                            {
                                "id": "logic-blindspots",
                                "title": "02 敘事邊界與關鍵變數補充"
                            }
                        ]
                    },
                    {
                        "id": "mason-yang-observation",
                        "title": "Mason Yang 的觀察 與決策模型",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "gold-liquidity-crisis-mechanism",
                "pillar": "hard-assets",
                "badge": "方法指南",
                "date": "2026-11-24",
                "title": "黃金流動性危機定價 × 現金為王錯殺機制與三階段信用重估訊號",
                "url": "../post/gold-liquidity-crisis-mechanism.html",
                "core_conclusion": "報告核心摘要 流動性提款機錯殺機制：系統性危機爆發初期，跨資產基金受 VaR 風控與保證金追繳剛性約束，優先拋售日均成交逾千億美元的黃金變現，導致黃金與風險資產相關性短線趨近於 ρ → +1。 三階段定價切換規律：黃金歷經「現金為王急性錯殺 → 政策與實質利率壓力測試 → 財政主導信用重估」三階段；2026 年 3 月、5 月、8 月與 11 月波段皆反覆…",
                "indicators": [
                    {
                        "label": "核心參數",
                        "value": "10 年"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "chapter-0-summary",
                        "title": "執行摘要 核心事件的 5W1H 認知架構",
                        "h3_details": [
                            {
                                "id": "section-5w1h-core",
                                "title": "5W1H 深度邏輯總結"
                            }
                        ]
                    },
                    {
                        "id": "導言-打破-危機一來-黃金必漲-的線性迷思",
                        "title": "導言打破「危機一來，黃金必漲」的線性迷思",
                        "h3_details": []
                    },
                    {
                        "id": "1-底層傳導機制-為什麼危機初期黃金會被-錯殺",
                        "title": "底層傳導機制為什麼危機初期黃金會被「錯殺」？",
                        "h3_details": [
                            {
                                "id": "1-1-保證金追繳-margin-call-與-var-強制去槓桿",
                                "title": "1.1 保證金追繳（Margin Call）與 VaR 強制去槓桿"
                            },
                            {
                                "id": "1-2-美元流動性黑洞與-現金為王-效應",
                                "title": "1.2 美元流動性黑洞與「現金為王」效應"
                            }
                        ]
                    },
                    {
                        "id": "2-跨週期歷史實證時間軸-錯殺與重估的重複驗證",
                        "title": "跨週期歷史實證時間軸錯殺與重估的重複驗證",
                        "h3_details": []
                    },
                    {
                        "id": "3-從-錯殺-轉向-重估-驅動獨立行情的核心錨點",
                        "title": "從「錯殺」轉向「重估」驅動獨立行情的核心錨點",
                        "h3_details": [
                            {
                                "id": "3-1-財政主導下的終極抵押品切換",
                                "title": "3.1 財政主導下的終極抵押品切換"
                            },
                            {
                                "id": "3-2-錯殺結束的三個關鍵轉折訊號",
                                "title": "3.2 錯殺結束的三個關鍵轉折訊號"
                            }
                        ]
                    },
                    {
                        "id": "4-投資人實戰觀察框架-危機三階段應對策略",
                        "title": "投資人實戰觀察框架危機三階段應對策略",
                        "h3_details": [
                            {
                                "id": "階段一-急性擠兌與錯殺期-cash-is-king",
                                "title": "階段一：急性擠兌與錯殺期（Cash is King）"
                            },
                            {
                                "id": "階段二-政策博弈與築底期-liquidity-stabilization",
                                "title": "階段二：政策博弈與築底期（Liquidity Stabilization）"
                            },
                            {
                                "id": "階段三-信用重估與獨立行情期-sovereign-repricing",
                                "title": "階段三：信用重估與獨立行情期（Sovereign Repricing）"
                            }
                        ]
                    },
                    {
                        "id": "結語與站內深度導流",
                        "title": "結語與站內深度導流",
                        "h3_details": []
                    },
                    {
                        "id": "article-analysis-header",
                        "title": "文章分析",
                        "h3_details": [
                            {
                                "id": "article-inference-logic",
                                "title": "01 文章推論邏輯分析"
                            },
                            {
                                "id": "logic-blindspots",
                                "title": "02 敘事邊界與關鍵變數補充"
                            },
                            {
                                "id": "mason-yang-observation",
                                "title": "03 Mason Yang 的觀察"
                            }
                        ]
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    },
                    {
                        "id": "faq-section-heading",
                        "title": "常見問題解答",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "gold-btc-macro-hedge-framework",
                "pillar": "hard-assets",
                "badge": "方法指南",
                "date": "2026-11-24",
                "title": "黃金與比特幣宏觀避險 × 儲備錨、美債殖利率與槓鈴配置",
                "url": "../post/gold-btc-macro-hedge-framework.html",
                "core_conclusion": "報告核心摘要 底層定價分化：黃金由全球央行年購逾 1,000 噸託管主權下限，比特幣則受現貨 ETF 資金流與 VaR 槓桿預算主導彈性。 相關性雙極切換：常態與財政主導期兩者相關性可達 -0.88 互補，但在 10 年期 TIPS 實質殖利率飆升與發債抽資期會塌縮至 +1 同步清算。 三層槓鈴紀律：以無槓桿黃金作核心壓艙石、比特幣作流動性加速器，並常備美…",
                "indicators": [
                    {
                        "label": "核心參數",
                        "value": "10 年"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "chapter-0-summary",
                        "title": "執行摘要 核心事件的 5W1H 認知架構",
                        "h3_details": [
                            {
                                "id": "section-5w1h-core",
                                "title": "5W1H 深度邏輯總結"
                            }
                        ]
                    },
                    {
                        "id": "導言-打破-數位黃金與實體黃金同漲同跌-的靜態假設",
                        "title": "導言：打破「數位黃金與實體黃金同漲同跌」的靜態假設",
                        "h3_details": []
                    },
                    {
                        "id": "1-底層定價分化-主權儲備錨-vs-數位流動性海綿",
                        "title": "底層定價分化：主權儲備錨 vs. 數位流動性海綿",
                        "h3_details": [
                            {
                                "id": "1-1-買盤結構決定波動屬性-自上而下-vs-雙向機構槓桿",
                                "title": "1.1 買盤結構決定波動屬性：自上而下 vs. 雙向機構槓桿"
                            },
                            {
                                "id": "1-2-美債殖利率與實質利率的雙重引力",
                                "title": "1.2 美債殖利率與實質利率的雙重引力"
                            }
                        ]
                    },
                    {
                        "id": "2-跨週期歷史實證時間軸-從-0-88-脫鉤-到-1-同步清算",
                        "title": "跨週期歷史實證時間軸：從「-0.88 脫鉤」到「+1 同步清算」",
                        "h3_details": []
                    },
                    {
                        "id": "3-相關性切換的核心引擎-何時互補-何時共振",
                        "title": "相關性切換的核心引擎：何時互補？何時共振？",
                        "h3_details": [
                            {
                                "id": "3-1-正常與財政主導週期-雙向互補的-槓鈴效應",
                                "title": "3.1 正常與財政主導週期：雙向互補的「槓鈴效應」"
                            },
                            {
                                "id": "3-2-急性緊縮與一級市場抽資期-無收益資產的相關性塌縮",
                                "title": "3.2 急性緊縮與一級市場抽資期：無收益資產的相關性塌縮"
                            }
                        ]
                    },
                    {
                        "id": "4-投資人實戰配置框架-雙核槓鈴與現金緩衝紀律",
                        "title": "投資人實戰配置框架：雙核槓鈴與現金緩衝紀律",
                        "h3_details": [
                            {
                                "id": "4-1-雙層避險定位-核心壓艙石-vs-流動性加速器",
                                "title": "4.1 雙層避險定位：核心壓艙石 vs. 流動性加速器"
                            },
                            {
                                "id": "4-2-現金與短債緩衝-破解-ρ-1-槓鈴失效的第三條腿",
                                "title": "4.2 現金與短債緩衝：破解 ρ → +1 槓鈴失效的第三條腿"
                            },
                            {
                                "id": "4-3-倉位再平衡的三大觀測指標",
                                "title": "4.3 倉位再平衡的三大觀測指標"
                            }
                        ]
                    },
                    {
                        "id": "結語與站內深度導流",
                        "title": "結語與站內深度導流",
                        "h3_details": []
                    },
                    {
                        "id": "article-analysis-header",
                        "title": "文章分析",
                        "h3_details": [
                            {
                                "id": "article-inference-logic",
                                "title": "01 文章推論邏輯分析"
                            },
                            {
                                "id": "logic-blindspots",
                                "title": "02 敘事邊界與關鍵變數補充"
                            },
                            {
                                "id": "mason-yang-observation",
                                "title": "03 Mason Yang 的觀察"
                            }
                        ]
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "20261121-liquidity-crisis-market-microstructure",
                "pillar": "geopolitics",
                "badge": "深度研報",
                "date": "2026-11-21",
                "title": "[MACRO] 流動性危機微結構 × 負 Gamma 瀑布與對沖防線",
                "url": "../news/20261121-liquidity-crisis-market-microstructure.html",
                "core_conclusion": "當銀行準備金跌破安全邊際，市場定價權立即移交給現金流動性與造市商動態對沖演算法。散戶必須棄用融資與個股融券等高摩擦工具，改以指數期貨或深度價內買方選擇權防禦；同時追蹤 Call Wall、Put Wall 與 Gamma Flip，並在 Vanna 與 Charm 觸發造市商強制回補時執行右側反轉。",
                "indicators": [
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "chapter-0",
                        "title": "執行摘要 核心事件的 5W1H 認知架構",
                        "h3_details": []
                    },
                    {
                        "id": "導讀-流動性緊縮下的市場微觀結構審計",
                        "title": "導讀流動性緊縮下的市場微觀結構審計",
                        "h3_details": []
                    },
                    {
                        "id": "1-流動性緊缺下的散戶防禦-對沖與做空策略",
                        "title": "流動性緊缺下的散戶防禦、對沖與做空策略",
                        "h3_details": [
                            {
                                "id": "1-1-資產防禦與資金配置調整",
                                "title": "1.1 資產防禦與資金配置調整"
                            },
                            {
                                "id": "1-2-實戰對沖-hedging-與做空-shorting-工具比較",
                                "title": "1.2 實戰對沖（Hedging）與做空（Shorting）工具比較"
                            },
                            {
                                "id": "1-3-具體操作與對沖策略",
                                "title": "1.3 具體操作與對沖策略"
                            },
                            {
                                "id": "1-4-何時該-平倉空單-並反手做多-關鍵觀察指標",
                                "title": "1.4 何時該「平倉空單」並反手做多？（關鍵觀察指標）"
                            }
                        ]
                    },
                    {
                        "id": "2-造市商動態對沖機制與負-gamma-死亡螺旋",
                        "title": "造市商動態對沖機制與負 Gamma 死亡螺旋",
                        "h3_details": [
                            {
                                "id": "2-1-動態對沖機制-為什麼造市商會變成-最大的空頭",
                                "title": "2.1 動態對沖機制：為什麼造市商會變成「最大的空頭」？"
                            },
                            {
                                "id": "2-2-銀行準備金不足時-造市商面臨的-雙重斷血",
                                "title": "2.2 銀行準備金不足時，造市商面臨的「雙重斷血」"
                            },
                            {
                                "id": "2-3-造市商實際上的-轉嫁與自保-手段",
                                "title": "2.3 造市商實際上的「轉嫁與自保」手段"
                            },
                            {
                                "id": "2-4-這對散戶操作的關鍵啟示",
                                "title": "2.4 這對散戶操作的關鍵啟示"
                            }
                        ]
                    },
                    {
                        "id": "3-vanna-與-charm-效應-造市商被迫回補與-v-型反轉推演",
                        "title": "Vanna 與 Charm 效應造市商被迫回補與 V 型反轉推演",
                        "h3_details": [
                            {
                                "id": "3-1-核心前提-造市商在恐慌時手上有什麼部位",
                                "title": "3.1 核心前提：造市商在恐慌時手上有什麼部位？"
                            },
                            {
                                "id": "3-2-vanna-效應-波動率-vix-一回落-空單瞬間變多餘",
                                "title": "3.2 Vanna 效應：波動率（VIX）一回落，空單瞬間變多餘"
                            },
                            {
                                "id": "3-3-charm-效應-delta-decay-時間流逝引發自動逼空",
                                "title": "3.3 Charm 效應（Delta Decay）：時間流逝引發自動逼空"
                            },
                            {
                                "id": "3-4-vanna-charm-疊加-如何製造出-自我實現的-v-型反轉",
                                "title": "3.4 Vanna + Charm 疊加：如何製造出「自我實現的 V 型反轉」？"
                            },
                            {
                                "id": "3-5-實戰交易啟示",
                                "title": "3.5 實戰交易啟示"
                            }
                        ]
                    },
                    {
                        "id": "4-正-gamma-vs-負-gamma-結構對照與策略反轉心法",
                        "title": "正 Gamma vs. 負 Gamma 結構對照與策略反轉心法",
                        "h3_details": [
                            {
                                "id": "4-1-正-gamma-vs-負-gamma-結構對照表",
                                "title": "4.1 正 Gamma vs. 負 Gamma 結構對照表"
                            },
                            {
                                "id": "4-2-實戰中的-策略完全反轉-操作心法",
                                "title": "4.2 實戰中的「策略完全反轉」操作心法"
                            }
                        ]
                    },
                    {
                        "id": "5-免費數據與手動推估關鍵機構防線-call-wall-put-wall-gamma-flip",
                        "title": "免費數據與手動推估關鍵機構防線（Call Wall / Put Wall / Gamma Flip）",
                        "h3_details": [
                            {
                                "id": "5-1-免費數據來源準備",
                                "title": "5.1 免費數據來源準備"
                            },
                            {
                                "id": "5-2-手動推估三大關鍵水位的標準步驟",
                                "title": "5.2 手動推估三大關鍵水位的標準步驟"
                            },
                            {
                                "id": "5-3-實戰判讀速查表-以台指選-txo-為例",
                                "title": "5.3 實戰判讀速查表（以台指選 TXO 為例）"
                            },
                            {
                                "id": "5-4-手動估算的三個避坑提醒",
                                "title": "5.4 手動估算的三個避坑提醒"
                            }
                        ]
                    },
                    {
                        "id": "article-analysis-header",
                        "title": "文章分析",
                        "h3_details": [
                            {
                                "id": "article-inference-logic",
                                "title": "01 文章推論邏輯分析"
                            },
                            {
                                "id": "logic-blindspots",
                                "title": "02 敘事邊界與關鍵變數補充"
                            },
                            {
                                "id": "mason-yang-observation",
                                "title": "03 Mason Yang 的觀察"
                            }
                        ]
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "20261119-gold-btc-november-selloff-attribution",
                "pillar": "hard-assets",
                "badge": "深度研報",
                "date": "2026-11-19",
                "title": "[MACRO] 3,707 億發債 × 2.91% 利率與金幣賣壓",
                "url": "../news/20261119-gold-btc-november-selloff-attribution.html",
                "core_conclusion": "Fed 12月升息預期接近完全定價，推升10年期TIPS實質殖利率至2.91%與美元指數至103.70；疊加科技巨頭發債抽資與槓桿清算，黃金下探3,831美元、比特幣觸及62,006美元。",
                "indicators": [
                    {
                        "label": "關鍵比率",
                        "value": "2.91%"
                    },
                    {
                        "label": "核心參數",
                        "value": "10年"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "chapter-0",
                        "title": "執行摘要 核心事件的 5W1H 認知架構",
                        "h3_details": []
                    },
                    {
                        "id": "2026年11月跨資產與宏觀數據現況-截至11月17日",
                        "title": "2026 年 11 月跨資產與宏觀數據現況（截至 11 月 17 日）",
                        "h3_details": []
                    },
                    {
                        "id": "五大市場假說逐一研究確認",
                        "title": "五大市場假說逐一研究確認",
                        "h3_details": [
                            {
                                "id": "1-市場下跌-缺現金與賣出高流動性資產補保證金",
                                "title": "1. 市場下跌、缺現金與賣出高流動性資產補保證金"
                            },
                            {
                                "id": "2-企業持續發債抽資-墊高借貸成本並壓制無息資產",
                                "title": "2. 企業持續發債抽資、墊高借貸成本並壓制無息資產"
                            },
                            {
                                "id": "3-fed-升息預期",
                                "title": "3. Fed 升息預期"
                            },
                            {
                                "id": "4-anthropic-ipo-吸金效應導致市場缺現金與賣出部位",
                                "title": "4. Anthropic IPO 吸金效應導致市場缺現金與賣出部位"
                            },
                            {
                                "id": "5-年底結算潮-高績效獲利了結與剔除難看部位",
                                "title": "5. 年底結算潮、高績效獲利了結與剔除難看部位"
                            }
                        ]
                    },
                    {
                        "id": "黃金與比特幣結構性差異與後續觀察指標",
                        "title": "黃金與比特幣結構性差異與後續觀察指標",
                        "h3_details": []
                    },
                    {
                        "id": "article-analysis-header",
                        "title": "文章分析",
                        "h3_details": [
                            {
                                "id": "article-inference-logic",
                                "title": "01 文章推論邏輯分析"
                            },
                            {
                                "id": "logic-blindspots",
                                "title": "02 敘事邊界與關鍵變數補充"
                            },
                            {
                                "id": "mason-yang-observation",
                                "title": "03 Mason Yang 的觀察"
                            }
                        ]
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "gold-currency-stress-test",
                "pillar": "hard-assets",
                "badge": "深度研報",
                "date": "2026-10-13",
                "title": "黃金超級週期與貨幣危機紅隊審查 × 流動性踩踏與宏觀傳導推演",
                "url": "../news/20261013-gold-currency-stress-test.html",
                "core_conclusion": "在評估黃金從商品屬性轉向主權安全信用屬性的過程中，市場普遍假設新興市場央行去美元化購金能切斷金價與美債實質收益率負相關。然而紅隊審查證實，當10年期美債實質收益率居高不下且外匯儲備流動性面臨約束時，黃金無孳息隱性成本劇增；一旦期現溢價收斂與去槓桿踩踏發生，金價將面臨向實質購買力中樞均值回歸的壓力測試。",
                "indicators": [
                    {
                        "label": "核心參數",
                        "value": "10年"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "chapter-0",
                        "title": "執行摘要 核心事件的 5W1H 認知架構",
                        "h3_details": []
                    },
                    {
                        "id": "實質利率高企與央行購金極限-去美元化邊際效應遞減與外匯儲備機會成本壓力測試",
                        "title": "實質利率高企與央行購金極限去美元化邊際效應遞減與外匯儲備機會成本壓力測試",
                        "h3_details": [
                            {
                                "id": "實質利率回升對非經濟買盤的機會成本擠壓",
                                "title": "實質利率回升對非經濟買盤的機會成本擠壓"
                            },
                            {
                                "id": "去美元化飽和點與外匯流動性邊界約束",
                                "title": "去美元化飽和點與外匯流動性邊界約束"
                            }
                        ]
                    },
                    {
                        "id": "地緣能源通膨溢價消退-荷姆茲海峽衝突邊際鈍化與五大資產共振踩踏傳導",
                        "title": "地緣能源通膨溢價消退荷姆茲海峽衝突邊際鈍化與五大資產共振踩踏傳導",
                        "h3_details": [
                            {
                                "id": "荷姆茲危機邊際鈍化與實質購買力定價的脆弱性",
                                "title": "荷姆茲危機邊際鈍化與實質購買力定價的脆弱性"
                            },
                            {
                                "id": "跨資產定價模型重構與流動性抽離逆轉",
                                "title": "跨資產定價模型重構與流動性抽離逆轉"
                            }
                        ]
                    },
                    {
                        "id": "紙黃金去槓桿與實體交割擠兌-comex-交割極限-efp-價差異動與制度性結算防線",
                        "title": "紙黃金去槓桿與實體交割擠兌COMEX 交割極限、EFP 價差異動與制度性結算防線",
                        "h3_details": [
                            {
                                "id": "期現溢價擴大與交割極限測算",
                                "title": "期現溢價擴大與交割極限測算"
                            },
                            {
                                "id": "交易所微觀結構與制度性清算防線",
                                "title": "交易所微觀結構與制度性清算防線"
                            }
                        ]
                    },
                    {
                        "id": "數位黃金分流效應與-aisc-成本地板虛妄性-流動性通縮情境下的價值重構",
                        "title": "數位黃金分流效應與 AISC 成本地板虛妄性流動性通縮情境下的價值重構",
                        "h3_details": [
                            {
                                "id": "數位資產對邊際主權與機構資本的分流機制",
                                "title": "數位資產對邊際主權與機構資本的分流機制"
                            },
                            {
                                "id": "金礦綜合維持成本地板在通縮崩盤時的動態下陷",
                                "title": "金礦綜合維持成本地板在通縮崩盤時的動態下陷"
                            }
                        ]
                    },
                    {
                        "id": "系統性流動性踩踏推演與策略結論-多極化主權溢價的脆弱性邊界",
                        "title": "系統性流動性踩踏推演與策略結論多極化主權溢價的脆弱性邊界",
                        "h3_details": [
                            {
                                "id": "宏觀黑天鵝鏈式傳導反駁推演",
                                "title": "宏觀黑天鵝鏈式傳導反駁推演"
                            },
                            {
                                "id": "跨資產風險架構與戰略定價結論",
                                "title": "跨資產風險架構與戰略定價結論"
                            }
                        ]
                    },
                    {
                        "id": "article-analysis-header",
                        "title": "文章分析",
                        "h3_details": [
                            {
                                "id": "article-inference-logic",
                                "title": "01 文章推論邏輯分析"
                            },
                            {
                                "id": "logic-blindspots",
                                "title": "02 敘事邊界與關鍵變數補充"
                            },
                            {
                                "id": "mason-yang-observation",
                                "title": "03 Mason Yang 的觀察"
                            }
                        ]
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "global-macro-cross-asset-liquidation",
                "pillar": "rates",
                "badge": "深度研報",
                "date": "2026-10-11",
                "title": "[MACRO] 全球跨資產清算 × 美債 5.6% 與私人信貸贖回限",
                "url": "../news/20261011-global-macro-cross-asset-liquidation.html",
                "core_conclusion": "荷姆茲海峽受控對抗導致實體能源溢價常態化，美國實質薪資連續萎縮（-0.3%），阻斷了聯準會降息救市路徑。在沃許新政與財政利息赤字夾擊下，30 年期美債殖利率失控升至 5.66%，定價錨實質移轉摧毀資產估值；同時非銀行私人信貸連續兩季觸發 5% 贖回上限，引發表外流動性轉換成本的跨資產連鎖清算。",
                "indicators": [
                    {
                        "label": "關鍵比率",
                        "value": "5%"
                    },
                    {
                        "label": "關鍵比率",
                        "value": "5.6%"
                    },
                    {
                        "label": "關鍵比率",
                        "value": "0.3%"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "chapter-0",
                        "title": "執行摘要 核心事件的 5W1H 認知架構",
                        "h3_details": []
                    },
                    {
                        "id": "全球能源窒息-戰略儲備極限與私人信貸表外流動性熔斷",
                        "title": "全球能源窒息、戰略儲備極限與私人信貸表外流動性熔斷",
                        "h3_details": []
                    },
                    {
                        "id": "黃金戰略洗盤驗證-實體吸籌背離與央行主權去美元化",
                        "title": "黃金戰略洗盤驗證、實體吸籌背離與央行主權去美元化",
                        "h3_details": []
                    },
                    {
                        "id": "沃許鷹派新政-美債長端定價錨失控與跨資產結構性解耦",
                        "title": "沃許鷹派新政、美債長端定價錨失控與跨資產結構性解耦",
                        "h3_details": []
                    },
                    {
                        "id": "美股內部寬度衰竭-極限估值重置與-ai-電網特許溢價",
                        "title": "美股內部寬度衰竭、極限估值重置與 AI 電網特許溢價",
                        "h3_details": []
                    },
                    {
                        "id": "半導體內部撕裂-ai-算力剛需與通用儲存週期見頂",
                        "title": "半導體內部撕裂AI 算力剛需與通用儲存週期見頂",
                        "h3_details": []
                    },
                    {
                        "id": "聯邦財政利息懸崖-實體黃金終極定價與物理防禦溢價",
                        "title": "聯邦財政利息懸崖、實體黃金終極定價與物理防禦溢價",
                        "h3_details": []
                    },
                    {
                        "id": "pre-ipo-獨角獸一二級倒掛-saas-估值坍塌與被動流動性抽血",
                        "title": "Pre-IPO 獨角獸一二級倒掛、SaaS 估值坍塌與被動流動性抽血",
                        "h3_details": []
                    },
                    {
                        "id": "全球宏觀清算總結與多資產配置終極校準",
                        "title": "全球宏觀清算總結與多資產配置終極校準",
                        "h3_details": []
                    },
                    {
                        "id": "article-analysis-header",
                        "title": "文章分析",
                        "h3_details": [
                            {
                                "id": "article-inference-logic",
                                "title": "01 文章推論邏輯分析"
                            },
                            {
                                "id": "logic-blindspots",
                                "title": "02 敘事邊界與關鍵變數補充"
                            },
                            {
                                "id": "mason-yang-observation",
                                "title": "03 Mason Yang 的觀察"
                            }
                        ]
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "20261004-manufacturing-shakeout-synthesis",
                "pillar": "geopolitics",
                "badge": "深度研報",
                "date": "2026-10-04",
                "title": "[CN-MFG] 光伏與新能源車淘汰賽 × 產能出清與四大生存法則",
                "url": "../news/20261004-manufacturing-shakeout-synthesis.html",
                "core_conclusion": "中國光伏與新能源汽車正同步步入殘酷產能出清週期。深入剖析兩者供需失衡、以價換量與「量增利縮」的共性規律，拆解 B2B 大宗標準品與 B2C 耐用消費品在定價權、技術折舊與地緣防禦的結構差異，並確立四大生存法則與 2026-2028 終局投資配置策略。",
                "indicators": [
                    {
                        "label": "關鍵規模",
                        "value": "2B"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "chapter-0",
                        "title": "執行摘要 核心事件的 5W1H 認知架構",
                        "h3_details": []
                    },
                    {
                        "id": "chapter-1",
                        "title": "1 淘汰賽總體全景：共性規律與產能出清的雙重週期",
                        "h3_details": [
                            {
                                "id": "section-1-1",
                                "title": "供需結構性失衡：光伏 >200% 與汽車 150-180% 產能懸崖"
                            },
                            {
                                "id": "section-1-2",
                                "title": "「以價換量」與「量增利縮」的利潤率悖論"
                            },
                            {
                                "id": "section-1-3",
                                "title": "地方保護與隱性壁壘如何拖延自然出清"
                            }
                        ]
                    },
                    {
                        "id": "chapter-2",
                        "title": "2 結構差異深層剖析：B2B 大宗標準品 vs. B2C 耐用消費品",
                        "h3_details": [
                            {
                                "id": "section-2-1",
                                "title": "產品屬性與定價權：度電成本極致化 vs. 情感跨級定價"
                            },
                            {
                                "id": "section-2-2",
                                "title": "技術迭代路徑與產能折舊陷阱"
                            },
                            {
                                "id": "section-2-3",
                                "title": "產業鏈整合度與垂直價值捕捉"
                            }
                        ]
                    },
                    {
                        "id": "chapter-3",
                        "title": "3 地緣圍堵與出海模式演進：從東南亞轉口到全球在地化",
                        "h3_details": [
                            {
                                "id": "section-3-1",
                                "title": "政策紅利終結：出口退稅率下調 4% 的實質衝擊"
                            },
                            {
                                "id": "section-3-2",
                                "title": "地緣關稅壁壘高築：歐盟 17.0%~35.3% 反補貼稅衝擊"
                            },
                            {
                                "id": "section-3-3",
                                "title": "四種出海模式深度演進與戰略重塑"
                            }
                        ]
                    },
                    {
                        "id": "chapter-4",
                        "title": "4 企業生存評估體系 (Survival Scorecard) 與終局演變",
                        "h3_details": [
                            {
                                "id": "section-4-1",
                                "title": "四大企業生存評判法則"
                            },
                            {
                                "id": "section-4-2",
                                "title": "2026-2028 終局格局推演：CR5 集中度重回 80%"
                            }
                        ]
                    },
                    {
                        "id": "chapter-5",
                        "title": "5 投資啟示與資產配置：穿越產能週期的 Alpha 策略",
                        "h3_details": [
                            {
                                "id": "section-5-1",
                                "title": "投資組合配置矩陣：超額、中性與低配標的"
                            },
                            {
                                "id": "section-5-2",
                                "title": "週期反轉信號與右側進場觀察指標"
                            }
                        ]
                    },
                    {
                        "id": "article-analysis-header",
                        "title": "文章分析",
                        "h3_details": [
                            {
                                "id": "article-inference-logic",
                                "title": "01 文章推論邏輯分析"
                            },
                            {
                                "id": "logic-blindspots",
                                "title": "02 敘事邊界與關鍵變數補充"
                            },
                            {
                                "id": "mason-yang-observation",
                                "title": "03 Mason Yang 的觀察"
                            }
                        ]
                    },
                    {
                        "id": "references",
                        "title": "參考資料",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "institutional-year-end-market-structure",
                "pillar": "geopolitics",
                "badge": "方法指南",
                "date": "2026-09-19",
                "title": "年終流動性為何頻繁抽離？華爾街考核 × 做市商去風險三大定量因子",
                "url": "../post/institutional-year-end-market-structure.html",
                "core_conclusion": "全球權益與固定收益市場在每年第四季度（以及作為先導窗口的 9 月中旬）頻繁展現出與總體經濟基本面嚴重脫鉤的極端微觀結構波動與流動性抽離現象。",
                "indicators": [
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "chapter-0",
                        "title": "執行摘要 核心事件的 5W1H 認知架構",
                        "h3_details": []
                    },
                    {
                        "id": "制度背景與微觀結構問題陳述",
                        "title": "制度背景與微觀結構問題陳述",
                        "h3_details": []
                    },
                    {
                        "id": "機構法人考核週期-激勵機制與年末交易行為",
                        "title": "機構法人考核週期、激勵機制與年末交易行為",
                        "h3_details": []
                    },
                    {
                        "id": "櫥窗粉飾與稅務虧損收割的定價傳導機制",
                        "title": "櫥窗粉飾與稅務虧損收割的定價傳導機制",
                        "h3_details": [
                            {
                                "id": "行為動機與定價扭曲",
                                "title": "行為動機與定價扭曲"
                            },
                            {
                                "id": "資金守恆-板塊輪動與指數吸收機制",
                                "title": "資金守恆、板塊輪動與指數吸收機制"
                            },
                            {
                                "id": "次生效應-元月效應與預跑逼空機制",
                                "title": "次生效應：元月效應與預跑逼空機制"
                            }
                        ]
                    },
                    {
                        "id": "秋末至年終十大結構性下跌因子深入剖析",
                        "title": "秋末至年終十大結構性下跌因子深入剖析",
                        "h3_details": [
                            {
                                "id": "因子因果機制演進",
                                "title": "因子因果機制演進"
                            }
                        ]
                    },
                    {
                        "id": "計量檢驗模型與多源數據架構設計",
                        "title": "計量檢驗模型與多源數據架構設計",
                        "h3_details": [
                            {
                                "id": "數據架構與處理規範",
                                "title": "數據架構與處理規範"
                            },
                            {
                                "id": "事件研究與橫截面回歸模型設定",
                                "title": "事件研究與橫截面回歸模型設定"
                            }
                        ]
                    },
                    {
                        "id": "總體體制切換與外生變數調節效應",
                        "title": "總體體制切換與外生變數調節效應",
                        "h3_details": [
                            {
                                "id": "貨幣政策與流動性充裕度體制",
                                "title": "貨幣政策與流動性充裕度體制"
                            },
                            {
                                "id": "利率趨勢與大選週期維度",
                                "title": "利率趨勢與大選週期維度"
                            }
                        ]
                    },
                    {
                        "id": "量化監控指標矩陣與綜合預警系統演算法",
                        "title": "量化監控指標矩陣與綜合預警系統演算法",
                        "h3_details": [
                            {
                                "id": "綜合脆弱性指數-cfi-演算法",
                                "title": "綜合脆弱性指數（CFI）演算法"
                            }
                        ]
                    },
                    {
                        "id": "實戰防禦操作-動態避險與結構性阿爾法策略",
                        "title": "實戰防禦操作、動態避險與結構性阿爾法策略",
                        "h3_details": [
                            {
                                "id": "戰術性動態避險日曆與操作矩陣",
                                "title": "戰術性動態避險日曆與操作矩陣"
                            },
                            {
                                "id": "做市商流動性真空下的微觀執行規則",
                                "title": "做市商流動性真空下的微觀執行規則"
                            },
                            {
                                "id": "稅務收割落後股的-元月效應-與逼空阿爾法策略",
                                "title": "稅務收割落後股的「元月效應」與逼空阿爾法策略"
                            }
                        ]
                    },
                    {
                        "id": "研發實施計畫-資源配置與項目里程碑",
                        "title": "研發實施計畫、資源配置與項目里程碑",
                        "h3_details": [
                            {
                                "id": "資源配置與系統產出",
                                "title": "資源配置與系統產出"
                            }
                        ]
                    },
                    {
                        "id": "結論",
                        "title": "結論",
                        "h3_details": []
                    },
                    {
                        "id": "article-analysis-header",
                        "title": "文章分析",
                        "h3_details": [
                            {
                                "id": "article-inference-logic",
                                "title": "01 文章推論邏輯分析"
                            },
                            {
                                "id": "logic-blindspots",
                                "title": "02 敘事邊界與關鍵變數補充"
                            },
                            {
                                "id": "mason-yang-observation",
                                "title": "03 Mason Yang 的觀察"
                            },
                            {
                                "id": "year-end-liquidity-empirical-timeline",
                                "title": "近期跨資產流動性實證時間軸"
                            }
                        ]
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "20260914-yen-carry-trade-liquidation",
                "pillar": "geopolitics",
                "badge": "深度研報",
                "date": "2026-09-14",
                "title": "日元套息清算機制，1 兆美元敞口與 20 倍清算乘數如何引爆流動性黑洞",
                "url": "../news/20260914-yen-carry-trade-liquidation.html",
                "core_conclusion": "深度解構全球日元套息交易清算機制：測算 1 兆美元表內外日元敞口與 CFTC 投機極值，以金融工程數學模型解析 20 倍保證金清算乘數與流動性黑洞，深度複盤 2024 年 8 月 5 日黑色星期一閃崩因果，並剖析極端去槓桿期黃金避險異象與跨資產定價修復時間窗口。",
                "indicators": [
                    {
                        "label": "關鍵規模",
                        "value": "1 兆"
                    },
                    {
                        "label": "核心參數",
                        "value": "20 倍"
                    },
                    {
                        "label": "核心參數",
                        "value": "2024 年"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "chapter-0",
                        "title": "執行摘要 核心事件的 5W1H 認知架構",
                        "h3_details": []
                    },
                    {
                        "id": "宏觀資金圖譜與日元套息交易總體敞口測算",
                        "title": "宏觀資金圖譜與日元套息交易總體敞口測算",
                        "h3_details": []
                    },
                    {
                        "id": "資產負債表錯配-維持保證金機制與清算倍數微觀模型",
                        "title": "資產負債表錯配、維持保證金機制與清算倍數微觀模型",
                        "h3_details": []
                    },
                    {
                        "id": "2024-年-8-月-5-日閃崩深度複盤-清算瀑布與跨市場踩踏傳導",
                        "title": "2024 年 8 月 5 日閃崩深度複盤清算瀑布與跨市場踩踏傳導",
                        "h3_details": []
                    },
                    {
                        "id": "極端去槓桿期的黃金異象與定價反轉機制",
                        "title": "極端去槓桿期的黃金異象與定價反轉機制",
                        "h3_details": []
                    },
                    {
                        "id": "微觀槓桿壓力測試模型與跨資產清算臨界點量化",
                        "title": "微觀槓桿壓力測試模型與跨資產清算臨界點量化",
                        "h3_details": [
                            {
                                "id": "壓力測試模型基準參數",
                                "title": "壓力測試模型基準參數"
                            },
                            {
                                "id": "數學模型計算邏輯",
                                "title": "數學模型計算邏輯"
                            },
                            {
                                "id": "跨資產相關性破裂與時間窗口演化",
                                "title": "跨資產相關性破裂與時間窗口演化"
                            }
                        ]
                    },
                    {
                        "id": "結論與資產負債表風險定價框架",
                        "title": "結論與資產負債表風險定價框架",
                        "h3_details": []
                    },
                    {
                        "id": "article-analysis-header",
                        "title": "文章分析",
                        "h3_details": [
                            {
                                "id": "01-文章推論邏輯分析",
                                "title": "01 文章推論邏輯分析"
                            },
                            {
                                "id": "02-敘事邊界與關鍵變數補充",
                                "title": "02 敘事邊界與關鍵變數補充"
                            },
                            {
                                "id": "03-mason-yang-的觀察-資產負債表去槓桿終局與非對稱博弈",
                                "title": "03 Mason Yang 的觀察：資產負債表去槓桿終局與非對稱博弈"
                            }
                        ]
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "us-japan-liquidity-crisis",
                "pillar": "geopolitics",
                "badge": "深度研報",
                "date": "2026-09-03",
                "title": "美日金融危機傳導鏈，12 兆日圓套利去槓桿如何引爆 SOFR 飆升",
                "url": "../news/20260903-us-japan-liquidity-crisis.html",
                "core_conclusion": "美日利差失衡與極端弱勢日圓並非單純匯率波動，而是12兆美元全球套利網絡的隱形槓桿。當日本央行被迫升息引發暴力去槓桿，初期的美債避險將迅速質變為「全面美元現鈔枯竭（Dash for Cash）」，癱瘓造市商資產負債表並誘發跨資產無差別拋售與系統性流動性凍結。",
                "indicators": [
                    {
                        "label": "關鍵規模",
                        "value": "12 兆"
                    },
                    {
                        "label": "關鍵規模",
                        "value": "12兆"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "chapter-0",
                        "title": "執行摘要 核心事件的 5W1H 認知架構",
                        "h3_details": []
                    },
                    {
                        "id": "chapter-1",
                        "title": "緒論從傳統利差定價到系統性流動性凍結的典範轉移",
                        "h3_details": []
                    },
                    {
                        "id": "chapter-2",
                        "title": "第一階段：常態期（推手）財政失衡、通膨黏性與極端日圓的結構性共謀",
                        "h3_details": [
                            {
                                "id": "美國財政供給失衡與通膨黏性的雙重壓制",
                                "title": "美國財政供給失衡與通膨黏性的雙重壓制"
                            },
                            {
                                "id": "美債長端利率上行與拍賣市場的流動性困境",
                                "title": "美債長端利率上行與拍賣市場的流動性困境"
                            },
                            {
                                "id": "美日利差僵局與日圓極端貶值的新驅動力-takaichi-trade-與-nisa",
                                "title": "美日利差僵局與日圓極端貶值的新驅動力（Takaichi Trade 與 NISA）"
                            }
                        ]
                    },
                    {
                        "id": "chapter-3",
                        "title": "第二階段過渡期的脆弱性與日圓套利交易（Yen Carry Trade）的龐大網絡",
                        "h3_details": [
                            {
                                "id": "套利交易的規模測算與結構分解",
                                "title": "套利交易的規模測算與結構分解"
                            },
                            {
                                "id": "匯率干預的困境與保衛美國國債的隱性目標",
                                "title": "匯率干預的困境與保衛美國國債的隱性目標"
                            }
                        ]
                    },
                    {
                        "id": "chapter-4",
                        "title": "第三階段：危機爆發期（突變）去槓桿、資產拋售與短暫的避險錯覺",
                        "h3_details": [
                            {
                                "id": "日圓急升與套利交易的暴力去槓桿",
                                "title": "日圓急升與套利交易的暴力去槓桿"
                            },
                            {
                                "id": "高風險資產的無差別拋售與流動性抽離",
                                "title": "高風險資產的無差別拋售與流動性抽離"
                            },
                            {
                                "id": "避險資金的短暫流向與市場的平靜錯覺",
                                "title": "避險資金的短暫流向與市場的平靜錯覺"
                            }
                        ]
                    },
                    {
                        "id": "chapter-5",
                        "title": "第四階段：深淵邊緣全面美元現鈔枯竭（Funding Crisis）與系統性凍結",
                        "h3_details": [
                            {
                                "id": "dash-for-cash-避險資產與風險資產的同步大逃殺",
                                "title": "「Dash for Cash」：避險資產與風險資產的同步大逃殺"
                            },
                            {
                                "id": "回購市場-repo-market-的管線破裂與sofr異常飆升",
                                "title": "回購市場（Repo Market）的管線破裂與SOFR異常飆升"
                            },
                            {
                                "id": "交叉貨幣基差交換-cross-currency-basis-swap-與cip的深度偏離",
                                "title": "交叉貨幣基差交換（Cross-Currency Basis Swap）與CIP的深度偏離"
                            }
                        ]
                    },
                    {
                        "id": "chapter-6",
                        "title": "第五階段政策應對的極限、FIMA機制與長期資本回流的終極威脅",
                        "h3_details": [
                            {
                                "id": "fima回購機制的效力與其結構性局限",
                                "title": "FIMA回購機制的效力與其結構性局限"
                            },
                            {
                                "id": "結構性資本回流-repatriation-日圓套利交易的最終清算",
                                "title": "結構性資本回流（Repatriation）：日圓套利交易的最終清算"
                            }
                        ]
                    },
                    {
                        "id": "chapter-7",
                        "title": "結論",
                        "h3_details": []
                    },
                    {
                        "id": "article-analysis-header",
                        "title": "文章分析 底層推論鏈、邊界盲點與旗艦決策模型",
                        "h3_details": [
                            {
                                "id": "article-inference-logic",
                                "title": "01 文章推論邏輯分析"
                            },
                            {
                                "id": "logic-blindspots",
                                "title": "02 敘事邊界與關鍵變數補充"
                            },
                            {
                                "id": "mason-yang-observation",
                                "title": "03 03 Mason Yang 的觀察"
                            }
                        ]
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "20260803-gold-macro-liquidity-crisis-review",
                "pillar": "hard-assets",
                "badge": "深度研報",
                "date": "2026-08-03",
                "title": "黃金定價重估複盤，5,595 回調 4,044 與私募信貸枯竭機制",
                "url": "../news/20260803-gold-macro-liquidity-crisis-review.html",
                "core_conclusion": "深入解析2026年黃金自$5,595歷史天價回調至$4,044的雙重機制：沃什休克療法引發30年期美債收益率飆至5.24%，與2.02兆美元私人信貸枯竭誘發跨資產清算性拋售。",
                "indicators": [
                    {
                        "label": "關鍵比率",
                        "value": "5.24%"
                    },
                    {
                        "label": "關鍵規模",
                        "value": "2.02兆"
                    },
                    {
                        "label": "核心參數",
                        "value": "2026年"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "chapter-0",
                        "title": "執行摘要 核心事件的 5W1H 認知架構",
                        "h3_details": [
                            {
                                "id": "section-5w1h-core",
                                "title": "5W1H 深度邏輯總結"
                            }
                        ]
                    },
                    {
                        "id": "引言與全球宏觀經濟範式的歷史性轉折",
                        "title": "引言與全球宏觀經濟範式的歷史性轉折",
                        "h3_details": []
                    },
                    {
                        "id": "核心論點與宏觀分析框架之深度解構",
                        "title": "核心論點與宏觀分析框架之深度解構",
                        "h3_details": [
                            {
                                "id": "貨幣政策硬著陸與-沃什休克療法-的全面展現",
                                "title": "貨幣政策硬著陸與「沃什休克療法」的全面展現"
                            },
                            {
                                "id": "私人信貸危機與跨資產流動性清算",
                                "title": "私人信貸危機與跨資產流動性清算"
                            },
                            {
                                "id": "地緣政治能源悖論與滯脹危機的固化",
                                "title": "地緣政治能源悖論與滯脹危機的固化"
                            },
                            {
                                "id": "現代微觀市場結構變異與凸性對沖效應",
                                "title": "現代微觀市場結構變異與凸性對沖效應"
                            }
                        ]
                    },
                    {
                        "id": "事實查核與現實市場數據印證矩陣",
                        "title": "事實查核與現實市場數據印證矩陣",
                        "h3_details": []
                    },
                    {
                        "id": "機構預測分歧與長期定價重估模型",
                        "title": "機構預測分歧與長期定價重估模型",
                        "h3_details": []
                    },
                    {
                        "id": "深層次宏觀洞察-第二階與第三階的因果關聯",
                        "title": "深層次宏觀洞察第二階與第三階的因果關聯",
                        "h3_details": [
                            {
                                "id": "實質利率極端化與黃金機會成本的非線性反應",
                                "title": "實質利率極端化與黃金機會成本的非線性反應"
                            },
                            {
                                "id": "影子銀行體系的流動性黑洞與避險悖論",
                                "title": "影子銀行體系的流動性黑洞與避險悖論"
                            },
                            {
                                "id": "政策溝通機制的重塑與市場波動率的結構性抬升",
                                "title": "政策溝通機制的重塑與市場波動率的結構性抬升"
                            }
                        ]
                    },
                    {
                        "id": "2026-2030年後續研究與戰略監控計畫",
                        "title": "2026-2030年後續研究與戰略監控計畫",
                        "h3_details": [
                            {
                                "id": "第一階段-沃什聯準會政策極限與債務承受力測試-2026-q3-q4",
                                "title": "第一階段：沃什聯準會政策極限與債務承受力測試 (2026 Q3-Q4)"
                            },
                            {
                                "id": "第二階段-私人信貸市場傳導機制與流動性枯竭預警-2026年底至2027年初",
                                "title": "第二階段：私人信貸市場傳導機制與流動性枯竭預警 (2026年底至2027年初)"
                            },
                            {
                                "id": "第三階段-演算法交易微觀結構與極端厚尾風險防範-2027年中",
                                "title": "第三階段：演算法交易微觀結構與極端厚尾風險防範 (2027年中)"
                            },
                            {
                                "id": "第四階段-2026-2030年黃金定價新範式與長期估值重構-持續進行",
                                "title": "第四階段：2026-2030年黃金定價新範式與長期估值重構 (持續進行)"
                            }
                        ]
                    },
                    {
                        "id": "結論",
                        "title": "結論",
                        "h3_details": []
                    },
                    {
                        "id": "article-analysis-header",
                        "title": "文章分析",
                        "h3_details": [
                            {
                                "id": "文章推論邏輯分析",
                                "title": "01 文章推論邏輯分析"
                            },
                            {
                                "id": "敘事邊界與關鍵變數補充",
                                "title": "02 敘事邊界與關鍵變數補充"
                            }
                        ]
                    },
                    {
                        "id": "mason-yang-observation",
                        "title": "03 Mason Yang 的觀察",
                        "h3_details": []
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "20260803-global-gold-investment-analysis-report",
                "pillar": "hard-assets",
                "badge": "深度研報",
                "date": "2026-08-03",
                "title": "[GOLD] 黃金回調上看 6,000 × 央行儲備與 AISC 支撐",
                "url": "../news/20260803-global-gold-investment-analysis-report.html",
                "core_conclusion": "綜合20份頂級機構研報，解析黃金自$5,595天價回調後之定價轉折：央行信念買盤、財政主導與AISC每盎司$1,600剛性支撐，華爾街主流看至$6,000美元。",
                "indicators": [
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "chapter-0",
                        "title": "執行摘要 核心事件的 5W1H 認知架構",
                        "h3_details": [
                            {
                                "id": "section-5w1h-core",
                                "title": "5W1H 深度邏輯總結"
                            }
                        ]
                    },
                    {
                        "id": "執行摘要與宏觀定價邏輯的根本重塑",
                        "title": "為何 2026 年黃金定價邏輯發生根本重塑？",
                        "h3_details": []
                    },
                    {
                        "id": "華爾街與頂級研究機構預測矩陣與共識離散度分析",
                        "title": "華爾街機構預測矩陣如何分歧？共識離散度深度解構",
                        "h3_details": []
                    },
                    {
                        "id": "財政主導與貨幣紀律喪失-系統性崩壞的戰略對衝",
                        "title": "財政主導與貨幣紀律喪失系統性崩壞的戰略對衝",
                        "h3_details": [
                            {
                                "id": "債務螺旋與財政主導-fiscal-dominance",
                                "title": "債務螺旋與財政主導（Fiscal Dominance）"
                            },
                            {
                                "id": "聯準會獨立性受損與政策不確定性",
                                "title": "聯準會獨立性受損與政策不確定性"
                            }
                        ]
                    },
                    {
                        "id": "央行-信念買盤-與隱蔽的去美元化狂潮",
                        "title": "央行「信念買盤」與隱蔽的去美元化狂潮",
                        "h3_details": [
                            {
                                "id": "信念買盤與極端的儲備不平衡",
                                "title": "信念買盤與極端的儲備不平衡"
                            },
                            {
                                "id": "影子市場的隱蔽買盤-被低估的真實需求",
                                "title": "影子市場的隱蔽買盤：被低估的真實需求"
                            }
                        ]
                    },
                    {
                        "id": "市場微觀結構-技術分析與私人財富輪動",
                        "title": "市場微觀結構、技術分析與私人財富輪動",
                        "h3_details": [
                            {
                                "id": "處於-技術性三不管地帶-的整固期",
                                "title": "處於「技術性三不管地帶」的整固期"
                            },
                            {
                                "id": "私人財富與機構資產配置的極度低配",
                                "title": "私人財富與機構資產配置的極度低配"
                            },
                            {
                                "id": "實體etf與新興資本的入場",
                                "title": "實體ETF與新興資本的入場"
                            }
                        ]
                    },
                    {
                        "id": "供應鏈基本面的剛性約束與資本支出飢渴",
                        "title": "供應鏈基本面的剛性約束與資本支出飢渴",
                        "h3_details": [
                            {
                                "id": "礦山產量萎縮與aisc成本的結構性攀升",
                                "title": "礦山產量萎縮與AISC成本的結構性攀升"
                            },
                            {
                                "id": "資本支出不足與長期供給彈性僵化",
                                "title": "資本支出不足與長期供給彈性僵化"
                            }
                        ]
                    },
                    {
                        "id": "看空陣營的反撲-流動性收緊與-迷你崩盤-的尾部風險",
                        "title": "看空陣營的反撲流動性收緊與「迷你崩盤」的尾部風險",
                        "h3_details": [
                            {
                                "id": "人工智慧生產力革命與1980年崩盤的歷史迴聲",
                                "title": "人工智慧生產力革命與1980年崩盤的歷史迴聲"
                            },
                            {
                                "id": "地緣政治溢價的消退與美元重新走強",
                                "title": "地緣政治溢價的消退與美元重新走強"
                            }
                        ]
                    },
                    {
                        "id": "白銀與鉑族金屬-pgms-的溢出效應與高beta彈性",
                        "title": "白銀與鉑族金屬（PGMs）的溢出效應與高Beta彈性",
                        "h3_details": [
                            {
                                "id": "結構性工業赤字與歷史性的金銀比修復",
                                "title": "結構性工業赤字與歷史性的金銀比修復"
                            }
                        ]
                    },
                    {
                        "id": "原油與大宗商品超級週期的相互牽引",
                        "title": "原油與大宗商品超級週期的相互牽引",
                        "h3_details": []
                    },
                    {
                        "id": "2026-2030-長期展望與多重情境推演",
                        "title": "2026-2030 長期展望與多重情境推演",
                        "h3_details": []
                    },
                    {
                        "id": "結論與戰略資產配置指引",
                        "title": "結論與戰略資產配置指引",
                        "h3_details": []
                    },
                    {
                        "id": "article-analysis-header",
                        "title": "文章分析",
                        "h3_details": [
                            {
                                "id": "文章推論邏輯分析",
                                "title": "01 文章推論邏輯分析"
                            },
                            {
                                "id": "敘事邊界與關鍵變數補充",
                                "title": "02 敘事邊界與關鍵變數補充"
                            }
                        ]
                    },
                    {
                        "id": "mason-yang-observation",
                        "title": "03 Mason Yang 的觀察",
                        "h3_details": []
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "20260702-oil-market-deep-dive",
                "pillar": "hard-assets",
                "badge": "深度研報",
                "date": "2026-07-02",
                "title": "全球原油暴跌 40% 深度分析，OPEC+ 失靈下如何反向支撐百元油價",
                "url": "../news/20260702-oil-market-deep-dive.html",
                "core_conclusion": "本文分析指出「2026年全球原油市場深度分析：價格崩跌動因、底部預測與百元大關重返之可能性」的核心邏輯在於市場供需失衡與產業結構演化。受制於資本開支門檻與總體流動性變化，領先企業透過技術護城河與長約機制鎖定資產溢價，驅動整體產業進行重估值。",
                "indicators": [
                    {
                        "label": "核心參數",
                        "value": "2026年"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "chapter-0",
                        "title": "執行摘要 核心事件的 5W1H 認知架構",
                        "h3_details": [
                            {
                                "id": "section-5w1h-core",
                                "title": "5W1H 深度邏輯總結"
                            }
                        ]
                    },
                    {
                        "id": "chapter-1",
                        "title": "宏觀背景與2026年能源危機的演變軌跡 霍爾木茲海峽衝突下的極端供需拉鋸",
                        "h3_details": []
                    },
                    {
                        "id": "chapter-2",
                        "title": "國際原油價格持續崩跌的核心驅動力 多重因素共振下的溢價擠壓與基本面轉向",
                        "h3_details": [
                            {
                                "id": "section-2-1",
                                "title": "地緣政治風險溢價的快速消融與「價格悖論」"
                            },
                            {
                                "id": "section-2-2",
                                "title": "宏觀經濟反饋機制與史無前例的需求破壞"
                            },
                            {
                                "id": "section-2-3",
                                "title": "全球戰略石油儲備的極限釋放效應"
                            },
                            {
                                "id": "section-2-4",
                                "title": "大西洋盆地增產與供應鏈的結構性重構"
                            }
                        ]
                    },
                    {
                        "id": "chapter-3",
                        "title": "跌勢探底：價格持續下降會到什麼程度？ 各機構價格模型與技術面/成本面底線分析",
                        "h3_details": [
                            {
                                "id": "section-3-1",
                                "title": "跨機構定價模型與價格預測矩陣"
                            },
                            {
                                "id": "section-3-2",
                                "title": "技術面結構與歷史支撐位分析"
                            },
                            {
                                "id": "section-3-3",
                                "title": "供需平衡表的演進與2027年過剩隱憂"
                            }
                        ]
                    },
                    {
                        "id": "chapter-4",
                        "title": "築底與反彈：後續還會上漲的潛在動因 剛性補庫、政策底線與中長期供應開支不足",
                        "h3_details": [
                            {
                                "id": "section-4-1",
                                "title": "戰略與商業庫存的剛性回補需求"
                            },
                            {
                                "id": "section-4-2",
                                "title": "OPEC+的產能管理與財政防禦戰"
                            },
                            {
                                "id": "section-4-3",
                                "title": "地緣政治協議的脆弱性與物流體系的延遲"
                            },
                            {
                                "id": "section-4-4",
                                "title": "價格彈性觸發的需求修復與宏觀流動性轉向"
                            },
                            {
                                "id": "section-4-5",
                                "title": "傳統資本開支不足與長期的供需錯配"
                            }
                        ]
                    },
                    {
                        "id": "chapter-5",
                        "title": "百元大關的終極叩問：油價能漲回100美元嗎？ 基本面局限與地緣極端尾部風險下的情境推演",
                        "h3_details": [
                            {
                                "id": "section-5-1",
                                "title": "基本面難以支撐百元油價的常態化"
                            },
                            {
                                "id": "section-5-2",
                                "title": "尾部風險與地緣極端情境推演"
                            },
                            {
                                "id": "section-5-3",
                                "title": "長期能源轉型下的需求博弈"
                            }
                        ]
                    },
                    {
                        "id": "chapter-6",
                        "title": "結論與戰略前瞻 脆弱的震盪平衡與三維政治經濟角力",
                        "h3_details": []
                    },
                    {
                        "id": "文章分析",
                        "title": "文章分析",
                        "h3_details": [
                            {
                                "id": "文章推論邏輯分析",
                                "title": "01 文章推論邏輯分析"
                            },
                            {
                                "id": "敘事邊界與關鍵變數補充",
                                "title": "02 敘事邊界與關鍵變數補充"
                            }
                        ]
                    },
                    {
                        "id": "mason-yang-observation",
                        "title": "03 Mason Yang 的觀察",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "20260531-us-debt-gold-btc-impact",
                "pillar": "hard-assets",
                "badge": "深度研報",
                "date": "2026-05-31",
                "title": "美債危機引爆避險共振，財政主導推升黃金 6,000 與 BTC 15萬",
                "url": "../news/20260531-us-debt-gold-btc-impact.html",
                "core_conclusion": "深入剖析美國聯邦債務危機如何觸發「財政主導」體制，並驅動全球資本向非信用資產進行結構性轉移。",
                "indicators": [
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "chapter-1",
                        "title": "美國國債危機的解構 財政結構性困境與信用淪陷",
                        "h3_details": [
                            {
                                "id": "section-1-1",
                                "title": "債務上限危機的常態化與「X-Date」博弈"
                            },
                            {
                                "id": "section-1-2",
                                "title": "債務規模與 GDP 的死亡交叉及剛性支出擴張"
                            },
                            {
                                "id": "section-1-3",
                                "title": "淨利息支出破兆與主權信用評級的全面淪陷"
                            }
                        ]
                    },
                    {
                        "id": "chapter-2",
                        "title": "宏觀貨幣政策的癱瘓 債券市場的機制異變",
                        "h3_details": [
                            {
                                "id": "section-2-1",
                                "title": "聯準會的政策困境：抗通膨與防違約的兩難抉擇"
                            },
                            {
                                "id": "section-2-2",
                                "title": "「債券流氓」的集體回歸與期限溢價的飆升"
                            }
                        ]
                    },
                    {
                        "id": "chapter-3",
                        "title": "黃金定價邏輯在 2026 年的質變 去美元化浪潮與「貶值對沖」如何將金價推向歷史極值？",
                        "h3_details": [
                            {
                                "id": "section-3-1",
                                "title": "影響路徑一：全球央行的「去美元化」與外匯儲備的結構性重構"
                            },
                            {
                                "id": "section-3-2",
                                "title": "影響路徑二：機構資金的法定貨幣貶值對沖（Debasement Hedge）"
                            },
                            {
                                "id": "section-3-3",
                                "title": "影響路徑三：衍生品市場與零售流動性的推波助瀾"
                            },
                            {
                                "id": "section-3-4",
                                "title": "黃金價格預測與情境分析矩陣"
                            }
                        ]
                    },
                    {
                        "id": "chapter-4",
                        "title": "比特幣的體制化崛起 影響路徑與戰略地位",
                        "h3_details": [
                            {
                                "id": "section-4-1",
                                "title": "影響路徑一：國家級戰略儲備的確立與主權博弈"
                            },
                            {
                                "id": "section-4-2",
                                "title": "影響路徑二：機構資金流、ETF與退休金池的解鎖"
                            },
                            {
                                "id": "section-4-3",
                                "title": "影響路徑三：MSCI指數規則博弈與企業金庫（DAT）的變革"
                            },
                            {
                                "id": "section-4-4",
                                "title": "比特幣價格預測與情境分析矩陣"
                            }
                        ]
                    },
                    {
                        "id": "chapter-5",
                        "title": "綜合結論與宏觀戰略前瞻 系統性信用重估與硬資產時代",
                        "h3_details": []
                    },
                    {
                        "id": "文章分析",
                        "title": "文章分析",
                        "h3_details": [
                            {
                                "id": "文章推論邏輯分析",
                                "title": "01 文章推論邏輯分析"
                            }
                        ]
                    },
                    {
                        "id": "mason-yang-observation",
                        "title": "03 Mason Yang 的觀察",
                        "h3_details": []
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "20260525-trump-midterm-crisis",
                "pillar": "rates",
                "badge": "深度研報",
                "date": "2026-05-25",
                "title": "川普期中危機風險推演，商業地產 CRE 債務牆與聯準會內鬥如何共振",
                "url": "../news/20260525-trump-midterm-crisis.html",
                "core_conclusion": "從歷史鏡像看2026年美國期中選舉、聯準會內鬥與商業地產（CRE）爆雷如何誘發系統性金融重組",
                "indicators": [
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "chapter-0",
                        "title": "執行摘要與 5W1H 核心認知架構",
                        "h3_details": [
                            {
                                "id": "section-5w1h-core",
                                "title": "2026 期中選舉危機的 5W1H 核心認知架構"
                            }
                        ]
                    },
                    {
                        "id": "chapter-1",
                        "title": "一、2007–2008 歷史回顧：大選政治如何綁架金融決策",
                        "h3_details": []
                    },
                    {
                        "id": "chapter-2",
                        "title": "二、2026 年時代背景：全新的危機火藥庫與川普政策撞車",
                        "h3_details": []
                    },
                    {
                        "id": "chapter-3",
                        "title": "三、2026 年危機與期中選舉時間軸鏡像推演",
                        "h3_details": []
                    },
                    {
                        "id": "chapter-4",
                        "title": "四、深度比較：2008 總統大選 vs. 2026 期中選舉之異同",
                        "h3_details": []
                    },
                    {
                        "id": "chapter-5",
                        "title": "五、結論：投資者的「政治週期」防禦指南",
                        "h3_details": [
                            {
                                "id": "文章推論邏輯分析",
                                "title": "01 文章推論邏輯分析"
                            },
                            {
                                "id": "敘事邊界與關鍵變數補充",
                                "title": "02 敘事邊界與關鍵變數補充"
                            }
                        ]
                    },
                    {
                        "id": "mason-yang-observation",
                        "title": "03 Mason Yang 的觀察",
                        "h3_details": []
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "20260524-global-macro-financial-crisis",
                "pillar": "rates",
                "badge": "深度研報",
                "date": "2026-05-24",
                "title": "美債破 5% 撞擊比特幣跌破 75K，解構 MBS 凸性對沖連鎖崩盤",
                "url": "../news/20260524-global-macro-financial-crisis.html",
                "core_conclusion": "從霍爾木茲海峽地緣談判、美債「凸性對沖」流動性螺旋，到CLARITY法案與比特幣國家儲備之爭，拆解跨資產定價重構的底層金融邏輯。",
                "indicators": [
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "chapter-1",
                        "title": "全球金融市場為何在2026年5月遭遇跨資產共振拋售？原油、美債與加密貨幣如何產生流動性傳導？其背後的底層宏觀激勵結構是什麼？",
                        "h3_details": [
                            {
                                "id": "section-5w1h-core",
                                "title": "全球宏觀金融市場動盪的 5W1H 核心認知架構"
                            }
                        ]
                    },
                    {
                        "id": "chapter-2",
                        "title": "布蘭特原油價格為何從160美元高點劇烈滑落？全球煉油廠的戰略庫存消耗如何暫時平抑現貨恐慌？地緣政治停火談判與物理供應鏈摩擦的真實博弈是什麼？",
                        "h3_details": [
                            {
                                "id": "section-2-1",
                                "title": "原油實體庫存消耗：全球主要煉油廠以庫存換時間導致庫存銳減2.46億桶"
                            },
                            {
                                "id": "section-2-2",
                                "title": "IEA全球原油供需重估：需求破壞效應顯著下調2026年需求42萬桶/日"
                            },
                            {
                                "id": "section-2-3",
                                "title": "霍爾木茲海峽重啟博弈：物理供應鏈滯後性拖延原油完全恢復至2027年"
                            }
                        ]
                    },
                    {
                        "id": "chapter-3",
                        "title": "30年期美債收益率為何在2026年5月首度衝破5%？MBS的「負凸性對沖」如何與赤字財政主導產生共振？美債市場如何陷入流動性枯竭的惡性循環？",
                        "h3_details": [
                            {
                                "id": "section-3-1",
                                "title": "美國國債拍賣失靈：赤字財政反噬迫使一級交易商被動吸納高達24%發行份額"
                            },
                            {
                                "id": "section-3-2",
                                "title": "MBS負凸性拋售螺旋：對沖機制被慢速提前還款被動拉長資產久期迫使美債收益率異常飆升至4.56%"
                            },
                            {
                                "id": "section-3-3",
                                "title": "聯準會貨幣政策兩難：核心CPI頑固升至2.8%迫使市場重新定價升息機率達50%"
                            }
                        ]
                    },
                    {
                        "id": "chapter-4",
                        "title": "比特幣價格為何在2026年5月24日週末劇烈失守75,000美元大關？ETF資金外流與衍生品高槓桿平倉瀑布如何引發多頭崩潰？監管法案重塑與國家戰略儲備期望落空如何刺破投機敘事？",
                        "h3_details": [
                            {
                                "id": "section-4-1",
                                "title": "現貨比特幣ETF資金撤離：美債收益率飆升誘發華爾街資本單週撤資高達12.6億美元"
                            },
                            {
                                "id": "section-4-2",
                                "title": "加密衍生品槓桿爆倉：平倉瀑布迅速吞噬未平倉合約並引發資金費率轉為負值"
                            },
                            {
                                "id": "section-4-3",
                                "title": "CLARITY法案合規限制：禁止穩定幣支付利息迫使去中心化收益游資迅速流出"
                            },
                            {
                                "id": "section-4-4",
                                "title": "ARMA戰略儲備法案：取消100萬枚購買預期並強制沒收資產鎖定長達20年"
                            },
                            {
                                "id": "section-4-5",
                                "title": "企業以太坊國庫擴張：BitMine等機構趁低吸納持有高達528萬枚ETH儲備"
                            }
                        ]
                    },
                    {
                        "id": "chapter-5",
                        "title": "現貨黃金價格為何自5,598美元歷史高點回調近19%？實際收益率飆升與美元指數走強如何形成雙重宏觀壓制？西方衍生品紙面合約與全球央行實物囤積的雙軌定價分歧是什麼？",
                        "h3_details": [
                            {
                                "id": "section-5-1",
                                "title": "名目利率高企壓制金價：摩根大通下調2026年黃金平均預測價格至5,243美元/盎司"
                            },
                            {
                                "id": "section-5-2",
                                "title": "機構家族辦公室配置匱乏：全球72%家族辦公室零持有黃金儲備顯現反向看跌背離"
                            },
                            {
                                "id": "section-5-3",
                                "title": "實物黃金供應赤字深化：全球央行去美元化戰略囤積推動2030年價格指向8,500美元"
                            }
                        ]
                    },
                    {
                        "id": "chapter-6",
                        "title": "全球跨資產共振拋售釋放了哪些核心尾部風險信號？庫存消耗幻覺與財政主導如何扭曲傳統避險資產的定價？非主權稀缺資產與主權法幣信用的長期反身性博弈是什麼？",
                        "h3_details": []
                    },
                    {
                        "id": "chapter-references",
                        "title": "本報告核心數據源與參考文獻：哪些權威機構與事實報告支撐上述宏觀推論？",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "20260517-gold-valuation-and-risk-assessment",
                "pillar": "hard-assets",
                "badge": "深度研報",
                "date": "2026-05-17",
                "title": "[GOLD] 流動性枯竭與沃什休克 × 量子威脅下的實體黃金溢價",
                "url": "../news/20260517-gold-valuation-and-risk-assessment.html",
                "core_conclusion": "深度流動性壓力測試、聯準會政策路徑模擬、量子計算威脅分析與通縮型衰退風險的批判性觀察",
                "indicators": "新興央行儲備佔比攀至 14%；主權基金戰略增持。",
                "h2_pillars": [
                    {
                        "id": "chapter-0",
                        "title": "執行摘要與 5W1H 核心認知架構",
                        "h3_details": [
                            {
                                "id": "section-5w1h-core",
                                "title": "黃金重估與戰略配置的 5W1H 核心認知架構"
                            }
                        ]
                    },
                    {
                        "id": "chapter-1",
                        "title": "金融危機首 72 小時為何引發黃金非理性急跌？流動性擠兌如何驅動強制變現？其背後保證金平倉傳導的底層邏輯是什麼？",
                        "h3_details": [
                            {
                                "id": "section-1-1",
                                "title": "保證金追繳擠兌效應：多頭槓桿爆倉觸發首 72 小時高達 30% 回撤的變現拋售潮"
                            },
                            {
                                "id": "section-1-2",
                                "title": "美債流動性指數監測：MOVE 指數與 10 年期美債利率飆升鎖定 85% 殺跌機率的領先轉向指標"
                            }
                        ]
                    },
                    {
                        "id": "chapter-2",
                        "title": "凱文·沃什(Kevin Warsh)的休克療法如何打擊多頭氣勢？加息政策如何觸發主權債務裂痕？為什麼全球央行實體買盤會產生強勁的二階反轉反應？",
                        "h3_details": [
                            {
                                "id": "section-2-1",
                                "title": "沃什緊縮定價傳導：實際利率中樞抬升觸發五個交易日近 10% 的多頭清洗"
                            },
                            {
                                "id": "section-2-2",
                                "title": "央行儲備防禦轉移：新興市場不計價搶入全年高達 800 噸實體金條的底層支撐機制"
                            }
                        ]
                    },
                    {
                        "id": "chapter-3",
                        "title": "50 萬邏輯量子位元突破如何秒級瓦解區塊鏈簽名？數位基礎設施癱瘓如何重創虛擬資產信任？實體黃金為何能享有無法駭入的跨世代絕對溢價？",
                        "h3_details": [
                            {
                                "id": "section-3-1",
                                "title": "ECDSA 加密協議破譯危機：遺留地址與內存池劫持威脅 400 萬枚休眠比特幣的秒級安全性"
                            },
                            {
                                "id": "section-3-2",
                                "title": "零科技漏洞物理溢價：無電網依存的線下交付貿易推升黃金上看 6,000 美元的永恆價值"
                            }
                        ]
                    },
                    {
                        "id": "chapter-4",
                        "title": "1930 年代深度通縮螺旋如何分流避險資金？光電組件去銀化如何重挫貴金屬投機信心？AI 生產力奇蹟如何可能徹底證偽主權違約邏輯？",
                        "h3_details": [
                            {
                                "id": "section-4-1",
                                "title": "通縮螺旋下油價塌陷：GOR 極值飆升帶動現金流強勢分流並抑制黃金短期動能"
                            },
                            {
                                "id": "section-4-2",
                                "title": "光電組件銅電鍍替代：HJT 與 TOPCon 電池單瓦銀耗大幅降低 80% 引發 GSR 劇烈扭曲"
                            },
                            {
                                "id": "section-4-3",
                                "title": "AI 生產力軟著陸假說：長期 GDP 增長逾 4% 壓制債務佔比帶動科技股資產回流"
                            }
                        ]
                    },
                    {
                        "id": "chapter-5",
                        "title": "為什麼高利率抗通膨與巨額國債利息支出形成數學死結？赤字雪球如何迫使聯準會重啟寬鬆？去美元化如何將黃金推升為最終清算資產？",
                        "h3_details": [
                            {
                                "id": "section-5-1",
                                "title": "公眾持債破百死結：國庫年度淨利息支出突破兆美元大關迫使聯邦赤字永久擴大"
                            },
                            {
                                "id": "section-5-2",
                                "title": "去美元外匯清算轉置：瑞士精煉廠與中國金庫淨流入證實零對手方違約資產的統治地位"
                            }
                        ]
                    },
                    {
                        "id": "chapter-6",
                        "title": "專業投資人面對多重變數該如何建立防禦壁壘？掉期利差如何指引最佳加倉時機？如何在系統重置中牢握未來十個世代的財富話語權？",
                        "h3_details": []
                    },
                    {
                        "id": "part-2-mason-observation",
                        "title": "貨幣重置與極端溢價的終極決策模型：我們如何穿透市場雜音？多維度分析如何勾稽定價要素？為何實體黃金是文明切換的底層橋樑？",
                        "h3_details": [
                            {
                                "id": "mason-5w1h",
                                "title": "戰略決策 5W1H 認知底座：六大宏觀維度相互勾稽構築全天候領航矩陣"
                            },
                            {
                                "id": "mason-inference",
                                "title": "貨幣崩潰深度推論鏈：財政死鎖與無漏洞霸權推導千禧年王者回歸的必然性"
                            },
                            {
                                "id": "mason-blindspots",
                                "title": "動態盲點敏捷防禦機制：油價 40 美元警示線與掉期利差再平衡防範非線性回撤"
                            }
                        ]
                    },
                    {
                        "id": "mason-yang-observation",
                        "title": "03 Mason Yang 的戰略觀察",
                        "h3_details": [
                            {
                                "id": "references",
                                "title": "引用的著作與文獻參考"
                            }
                        ]
                    }
                ]
            },
            {
                "id": "20260516-global-market-selloff-and-investment-strategy",
                "pillar": "rates",
                "badge": "深度研報",
                "date": "2026-05-16",
                "title": "全球股債金幣共振潰敗，美債破 5% 與激進縮表下的資產配置與抄底策略",
                "url": "../news/20260516-global-market-selloff-and-investment-strategy.html",
                "core_conclusion": "深度解析霍爾木茲海峽封鎖、二次通脹恐慌與沃許「驅魔人」縮表效應下，股債金幣全線暴跌的底層定價重構與散戶自救指南。",
                "indicators": "VIX 恐慌指數跳升 68%；全球流動性追蹤指標 (GLI) 呈現單周 -4500 億美元的極端淨流出。",
                "h2_pillars": [
                    {
                        "id": "chapter-0",
                        "title": "為何 2026 年 5 月全球金融市場爆發罕見股債金幣四殺？霍爾木茲海峽危機如何引發二次通脹恐慌？為何美聯儲沃許政權上台引爆無風險收益率衝破 5% 的折現率崩塌？",
                        "h3_details": [
                            {
                                "id": "section-5w1h-core",
                                "title": "2026年全球金融市場洗盤 5W1H 深度解構：羅素 2000 單日暴跌 2.4% 與長債利率衝上 5.1% 的共振傳導矩陣"
                            },
                            {
                                "id": "section-overview-data",
                                "title": "核心大類資產拋售全景對比：現貨白銀重挫 8.7% 與長債利率飆升 9 個基點的流動性抽水紀實"
                            }
                        ]
                    },
                    {
                        "id": "chapter-1",
                        "title": "為何霍爾木茲海峽封鎖能引爆全市場輸入型通脹？美聯儲新任主席沃許如何以激進縮表重塑資產定價邊界？為何高昂的借貸成本與印度進口關稅引發實物黃金與數位貨幣 the 流動性擠兌？",
                        "h3_details": [
                            {
                                "id": "section-1-1",
                                "title": "能源生命線截斷效應：布蘭特原油衝破 109 美元引發 4 月 PPI 年增 6.0% 的化肥供應鏈剛性通脹"
                            },
                            {
                                "id": "section-1-2",
                                "title": "沃許貨幣驅魔人新政權衝擊：30年期美債殖利率重返 5.1% 觸發成長型科技巨擘估值折現率的暴震重估"
                            },
                            {
                                "id": "section-1-3",
                                "title": "避險資產流動性反噬危機：印度進口關稅飆升至 15% 疊加追加保證金踩踏迫使現貨黃金單日重挫 2.37%"
                            }
                        ]
                    },
                    {
                        "id": "chapter-2",
                        "title": "當前暴跌究竟是長期停滯性通膨熊市起點還是短線清洗？華爾街投行定價共振指標如何拆解牛熊轉折？為何海運通航與英偉達第一季財報將成為主宰右側拐點的終極審判？",
                        "h3_details": [
                            {
                                "id": "section-2-1",
                                "title": "牛熊修正分水嶺推演：高盛維持標普終極目標 8000 點預期與企業實質資本開支停滯的拉鋸矩陣"
                            },
                            {
                                "id": "section-2-2",
                                "title": "主導右側拐點四大宏觀催化劑：6 月 FOMC 利率點陣圖走向與算力之王第一季毛利率底線的預期定價"
                            },
                            {
                                "id": "section-2-3",
                                "title": "系統性衰退指標監測雷達：30年期國債收益率突破 5.1% 顯著解構成長型企業遠期估值折現模型"
                            }
                        ]
                    },
                    {
                        "id": "chapter-3",
                        "title": "美股科技股板塊在極端超賣後何處尋找強力支撐帶？演算法交易模型如何判定大盤均值回歸的防禦底線？為何黃金 4400 美元與比特幣 60000 美元成為主權基金與巨頭護盤的鐵血壁壘？",
                        "h3_details": [
                            {
                                "id": "section-3-1",
                                "title": "美國核心股指多頭抵抗帶：標普 500 退守第一防線 7300 點與納指 100 考驗 28000 點戰略心理關卡"
                            },
                            {
                                "id": "section-3-2",
                                "title": "實物黃金與去中心化流動性地板價探測：現貨金價下探 200 日均線 4400 美元與比特幣回測 60000 美元機構建倉底"
                            },
                            {
                                "id": "section-3-3",
                                "title": "技術面量價支撐防線對比：標普日線 RSI 指標回歸 67.2 中性區間與數位黃金短線跌破 80000 美元大關"
                            }
                        ]
                    },
                    {
                        "id": "chapter-4",
                        "title": "宏觀市場何時迎來真正止跌回穩的流動性轉折點？為何 5 月 20 日英偉達財報被視為主導二級市場命運的核按鈕？為何 6 月中旬美聯儲縮表速度與點陣圖重算將徹底扭轉市場多空預期？",
                        "h3_details": [
                            {
                                "id": "section-4-1",
                                "title": "科技硬體算力財報檢驗：Nvidia 第一季數據主宰全球 AI 資料中心超額資本開支去留"
                            },
                            {
                                "id": "section-4-2",
                                "title": "美聯儲沃許首任決議考驗：6 月 17 日 FOMC 聲明定調縮表規模與基準利率遠期點陣圖"
                            }
                        ]
                    },
                    {
                        "id": "chapter-5",
                        "title": "在 VIX 波動率急拉環境下操盤手該如何建構分批進場矩陣？為何單次全倉押注在二次通脹逆風中形同飛蛾撲火？如何透過科技龍頭回撤 10% 與高息能源大宗商品建構非對稱防禦護城河？",
                        "h3_details": [
                            {
                                "id": "section-5-1",
                                "title": "分批建倉與勝率權衡法則：VIX 指數維持 20 健康波動區間疊加標普創新高後 70% 向上突破歷史勝率"
                            },
                            {
                                "id": "section-5-2",
                                "title": "大類資產金字塔式吸籌錨點：納斯達克回檔至 28000 點分批承接與現貨黃金 4500 美元下方長線吸納"
                            },
                            {
                                "id": "section-5-3",
                                "title": "戰略資產動態調配矩陣：動用 30% 戰略部位逢回檔 10% 佈局頂級算力設備與公用事業電網特許標的"
                            }
                        ]
                    },
                    {
                        "id": "chapter-6",
                        "title": "這場橫掃全球的跨資產潰敗給予宏觀投資人何種深刻啟示？為何傳統 60/40 股債互補避險模型在正相關同向崩盤中徹底破產？如何嚴格奉行即期自由現金流與上游大宗定價權鎖定新高息紀元生存底線？",
                        "h3_details": [
                            {
                                "id": "section-6-1",
                                "title": "範式轉移下的跨資產正相關性：無風險殖利率升破 5% 徹底瓦解傳統 60/40 股債防禦網"
                            },
                            {
                                "id": "section-6-2",
                                "title": "高息紀元生存底線指引：保留充裕美金流動性緩衝規避二次探底並鎖定自由現金流霸主"
                            }
                        ]
                    },
                    {
                        "id": "part-2",
                        "title": "霍爾木茲海峽危機如何引發輸入型通脹向剛性結構通脹的深度演變？沃許貨幣政權更迭如何重設折現率並引發保證金連鎖擠兌拋售？在極度恐慌的定價洗盤中如何抓住自 2022 年以來最完美的資產重置反脆弱機遇？",
                        "h3_details": [
                            {
                                "id": "section-2-1-inference",
                                "title": "宏觀定價咬合鏈條深度剖析：霍爾木茲海峽截斷 25% 貿易流與沃許貨幣驅魔人縮表效應的雙向擠兌"
                            },
                            {
                                "id": "section-2-3-blind-spots",
                                "title": "宏觀推演極端黑天鵝變量：中東地緣談判破冰引發油價暴跌 20 美元與區域銀行信貸斷裂的雙刃劍"
                            }
                        ]
                    },
                    {
                        "id": "mason-yang-observation",
                        "title": "03 Mason Yang 的觀察",
                        "h3_details": [
                            {
                                "id": "section-2-5-references",
                                "title": "全球宏觀投研文獻與數據集索引"
                            }
                        ]
                    }
                ]
            },
            {
                "id": "20260515-gold-price-strategic-analysis",
                "pillar": "hard-assets",
                "badge": "深度研報",
                "date": "2026-05-15",
                "title": "[GOLD] 回撤 16% 確認長牛 × 央行購金與 5 千美元撐壓",
                "url": "../news/20260515-gold-price-strategic-analysis.html",
                "core_conclusion": "解析聯準會新政與川習會後的金價博弈：回調即是戰略建倉期？",
                "indicators": "COMEX 黃金期貨單日遭 12 億美元名義本金大單洗盤，但實體金條溢價逆勢創出新高。",
                "h2_pillars": [
                    {
                        "id": "chapter-1",
                        "title": "為何 2026 年 5 月中旬現貨金價遭遇 16% 急劇回撤？市場數據與投資人情緒出現何種極端背離？為何全板塊貴金屬遭遇無差別流動性抽水？",
                        "h3_details": [
                            {
                                "id": "section-1-1",
                                "title": "實時報價動態與市場情緒矩陣：現貨黃金跌破 4625 美元與 10 年期美債利率衝上 4.5% 的共振洗盤"
                            },
                            {
                                "id": "section-1-2",
                                "title": "跨貴金屬板塊流動性聯動觀察：現貨白銀暴跌 5.0% 與鉑鈀同步下探的全球資金重配紀實"
                            }
                        ]
                    },
                    {
                        "id": "chapter-2",
                        "title": "究竟是什麼宏觀風暴觸發這波黃金拋售狂潮？美聯儲沃許新政權如何以強硬姿態顛覆市場降息預期？為何北京川習會與印度進口配額對金價形成致命短期夾擊？",
                        "h3_details": [
                            {
                                "id": "section-2-1",
                                "title": "輸入型通膨反彈傳導效應：4月 PPI 年增率狂飆至 6.0% 徹底摧毀 2026 聯準會年內降息預期"
                            },
                            {
                                "id": "section-2-2",
                                "title": "沃許貨幣驅魔人新政權衝擊：新任聯準會主席推動 QT 換降息引發無風險收益率衝頂與持倉成本激增"
                            },
                            {
                                "id": "section-2-3",
                                "title": "地緣風險溢價快速消退：北京川習會達成霍爾木茲海峽開放協議促使 110 美元油價與戰爭溢價崩潰"
                            },
                            {
                                "id": "section-2-4",
                                "title": "東方實體消費市場需求冰封：印度進口關稅與配額限制迫使金價貼水一度擴大至創紀錄的 200 美元"
                            }
                        ]
                    },
                    {
                        "id": "chapter-3",
                        "title": "面對 16% 的劇烈修正現在究竟是長牛崩潰還是黃金坑買點？去美元化與 39 兆美債危機如何構築牢不可破的底部地板？操盤手該如何分批建倉鎖定長線勝率？",
                        "h3_details": [
                            {
                                "id": "section-3-1",
                                "title": "黃金結構性主升浪底層支撐：全球央行連續三年搶購破千噸與 39 兆美債利息黑洞的終極對沖"
                            },
                            {
                                "id": "section-3-2",
                                "title": "分批建倉與金字塔式佈局矩陣：鎖定 4600 美元初步建倉帶與回測 4200 美元長線底線吸籌策略"
                            }
                        ]
                    },
                    {
                        "id": "chapter-4",
                        "title": "金價在經歷大洗盤後何時能迎來真正的主升浪拐點？沃許在 6 月 FOMC 的表態如何主導流動性回流？為何能源二次衝擊與西方 ETF 資金反轉將成為引爆金價的核按鈕？",
                        "h3_details": [
                            {
                                "id": "section-4-1",
                                "title": "聯準會政策預期邊界重塑：沃許首場 FOMC 會議定調與暫停升息後六個月內高達 80% 的歷史做多勝率"
                            },
                            {
                                "id": "section-4-2",
                                "title": "原油供應鏈二次斷裂風險：中東地緣火藥庫若觸發油價重返 120 美元將全面激活停滯性通膨對沖屬性"
                            },
                            {
                                "id": "section-4-3",
                                "title": "西方機構 ETF 籌碼大舉回流動能：全球黃金 ETF 總持倉 4171 噸在股市回撤時轉向避險的兆元動能"
                            }
                        ]
                    },
                    {
                        "id": "chapter-5",
                        "title": "在宏觀重估大潮下 2026 至 2030 年金價究竟能漲到多高？為何華爾街頂尖投行集體給出超過 6000 美元的驚人預期？當主權債務崩潰時為何金價具備邁向 10000 美元的底層邏輯？",
                        "h3_details": [
                            {
                                "id": "section-5-1",
                                "title": "主流投行 2026 終極定價光譜：摩根大通看高 6300 美元與機構配置佔比自 1% 提升至 3% 的天量買盤"
                            },
                            {
                                "id": "section-5-2",
                                "title": "大重置時代 2030 長遠願景推演：美元儲備地位碎片化與家庭財富佔比突破 5% 推升金價叩關 10000 美元"
                            }
                        ]
                    },
                    {
                        "id": "chapter-6",
                        "title": "2026年黃金市場具備哪些傳統經濟學無法解釋的隱藏動力？為何印度等國狂搬實體金庫瓦解了西方紙黃金定價權？如何利用區塊鏈 RWA 代幣化實現 24/7 高頻流動性補償？",
                        "h3_details": [
                            {
                                "id": "section-6-1",
                                "title": "主權央行實體化與去紐金/去倫敦化：印度央行將 77% 黃金運回國土徹底瓦解西方紙黃金空頭定價霸權"
                            },
                            {
                                "id": "section-6-2",
                                "title": "實際利率與生活通膨預期的底層斷裂：名目高息壓不住生活物價飆升引爆無懼加息的剛性避險狂潮"
                            },
                            {
                                "id": "section-6-3",
                                "title": "代幣化實體黃金 RWA 競速矩陣：突破 200 億美元規模的區塊鏈代幣黃金提供跨時區高頻流動性補給"
                            }
                        ]
                    },
                    {
                        "id": "chapter-7",
                        "title": "這場宏觀大洗盤給予長線戰略操盤手何種終極結論？為何 4600 美元下方是機構絕佳的狩獵場？面對第四季度挑戰 6000 美元的行情該如何構建堅不可摧的防禦堡壘？",
                        "h3_details": [
                            {
                                "id": "section-7-1",
                                "title": "高位修正成因定論：CPI 3.8% 反彈與沃許鷹派登頂共振引爆非孳息資產短線獲利盤出清"
                            },
                            {
                                "id": "section-7-2",
                                "title": "戰略佈局與目標定價指引：4600 美元下方構築長期底線且第四季具備叩關 6000 美元大勢動能"
                            }
                        ]
                    },
                    {
                        "id": "part-2",
                        "title": "霍爾木茲海峽封鎖如何撕裂紙黃金衍生品與實體金庫定價錨點？沃許體制轉換如何觸發去美元化主權資金的終極避險配置？在 4600 美元貼水洗盤中如何精準佈局跨越法幣衰退的戰略反脆弱矩陣？",
                        "h3_details": [
                            {
                                "id": "summary-5w1h",
                                "title": "2026全球黃金戰略 5W1H 認知矩陣：機構拋售 16% 表象下的底層權力交替與 39 兆美債終極清算"
                            },
                            {
                                "id": "inference-logic",
                                "title": "宏觀定價推演與推論鏈條剖析：通膨反彈推升美債實質殖利率與新興市場去紙黃金化的雙向博弈"
                            },
                            {
                                "id": "logic-blindspots",
                                "title": "非共識盲區與極端尾部變量：代幣化 RWA 高頻流動性溢價與 2020 式追加保證金黑洞的雙刃劍"
                            },
                            {
                                "id": "mason-yang-的戰略斷言-黃金進化為信用體系最終防線",
                                "title": "Mason Yang 的戰略斷言：黃金進化為信用體系最終防線"
                            },
                            {
                                "id": "references",
                                "title": "參考文獻與核心數據庫索引"
                            }
                        ]
                    }
                ]
            },
            {
                "id": "20260514-global-stagflation-crisis-analysis",
                "pillar": "rates",
                "badge": "深度研報",
                "date": "2026-05-14",
                "title": "[MACRO] 能源衝擊引爆滯脹 × 聯準會困局與 1.8 兆信貸風險",
                "url": "../news/20260514-global-stagflation-crisis-analysis.html",
                "core_conclusion": "本文分析指出「2026年全球滯脹危機查核與宏觀經濟分析研究報告」的核心邏輯在於市場供需失衡與產業結構演化。受制於資本開支門檻與總體流動性變化，領先企業透過技術護城河與長約機制鎖定資產溢價，驅動整體產業進行重估值。",
                "indicators": "美國核心 PCE 連續反彈至 4.2%；聯邦債務利息支出年化突破 1.2 兆美元超越國防預算。",
                "h2_pillars": [
                    {
                        "id": "executive-summary",
                        "title": "為何 2026 年上半年全球經濟無預警墮入滯脹深淵？荷姆茲海峽物理封鎖如何觸發 20% 石油斷裂？為何這場風暴徹底瓦解了聯準會的貨幣微調機制？",
                        "h3_details": []
                    },
                    {
                        "id": "geopolitical-impact",
                        "title": "中東地緣火藥庫如何引爆全球海運大癱瘓？雙重阻斷效應如何使荷姆茲海峽過境船隻蒸發 85%？為何波斯灣內 1550 艘受困船舶推升了全市場集裝箱運價狂潮？",
                        "h3_details": [
                            {
                                "id": "sec-2-1",
                                "title": "海上商務動脈結構性截斷：波斯灣每日過境船隻自 135 艘暴減至 19 艘的物理癱瘓實況"
                            },
                            {
                                "id": "sec-2-2",
                                "title": "貨櫃空箱調度與運費激增紀實：1550 艘受困船舶引發物流系統長達半年的修復赤字"
                            }
                        ]
                    },
                    {
                        "id": "energy-dynamics",
                        "title": "美國戰略石油儲備耗盡如何觸發恐怖的四月石油懸崖？每日 1200 萬桶庫存急降如何引爆物理絕對短缺？為何高盛警告油價可能直衝 150 美元大關？",
                        "h3_details": [
                            {
                                "id": "sec-3-1",
                                "title": "戰略儲備防線徹底擊穿：原油庫存每日急降 1200 萬桶觸發實物短缺恐慌"
                            },
                            {
                                "id": "sec-3-2",
                                "title": "現貨溢價與終極油價天花板定價：布蘭特原油 119 美元峰值震盪與夏季上看 150 美元的極端風險"
                            }
                        ]
                    },
                    {
                        "id": "inflation-analysis",
                        "title": "能源通膨狂飆 17.9% 如何向全社會剛性擴散？為何美國實際時薪出現三年來首次轉負？為何工資物價螺旋失靈預告了消費力道枯竭的資產負債表衰退？",
                        "h3_details": []
                    },
                    {
                        "id": "fed-dilemma",
                        "title": "聯準會為何深陷加息爆雷與不加息脫錨的終極二律背反？泰勒規則 4.62% 指標如何揭露當前基準利率的危險落後？為何防禦性高息政策成為影子銀行崩潰的催命符？",
                        "h3_details": []
                    },
                    {
                        "id": "asset-valuation",
                        "title": "高昂的 AI 算力稅如何殘酷重估科技巨頭的利潤底線？為何台積電近 70% 毛利率對應輝達高本益比的回調？為何宏觀資金大舉抽離軟體新創轉向壟斷型硬體？",
                        "h3_details": [
                            {
                                "id": "sec-6-1",
                                "title": "算力資本支出與投資回報率擠壓：輝達 950 億美元對台積電採購義務下的估值重估"
                            },
                            {
                                "id": "sec-6-2",
                                "title": "板塊流動性重置與防禦轉向：高本益比初創資金集體撤離並轉向物理壟斷硬體與能源巨頭"
                            }
                        ]
                    },
                    {
                        "id": "gold-analysis",
                        "title": "為何現貨黃金在觸及 5589 美元巔峰後遭遇流動性補倉擠兌？第一季全球央行狂買 244 噸揭示何種主權自保底牌？當負實際工資常態化時為何金價長牛瞄準 8500 美元？",
                        "h3_details": [
                            {
                                "id": "sec-7-1",
                                "title": "歷史巔峰 5589 美元與短線獲利洗盤：主權央行首季購入 244 噸實物金的結構性支撐"
                            },
                            {
                                "id": "sec-7-2",
                                "title": "跨週期定價展望與財富保全配置：摩根大通看高 6300 美元與 2030 年上看 8500 美元的宏觀大勢"
                            }
                        ]
                    },
                    {
                        "id": "private-credit",
                        "title": "規模 2 兆美元的私人信貸黑洞為何成為全市場最危險的灰犀牛？Blackstone 與 KKR 限制贖回如何暴露長短期錯配的致命死結？為何表外槓桿踩踏將引發系統性金融休克？",
                        "h3_details": [
                            {
                                "id": "sec-8-1",
                                "title": "流動性閘門緊閉與贖回踩踏風暴：Blackstone 與 KKR 旗艦基金啟動限制贖回機制的警鐘"
                            },
                            {
                                "id": "sec-8-2",
                                "title": "期限錯配與表外風險鏈條傳導：1.8 兆美元市場高槓桿企業利息覆蓋率低迷引爆違約潮"
                            }
                        ]
                    },
                    {
                        "id": "fact-check",
                        "title": "如何透過嚴格的數據模組查核拆解 2026 大滯脹的傳導真相？地緣通膨與流動性矩陣如何確保推論的 100% 可追溯性？",
                        "h3_details": [
                            {
                                "id": "sec-9-1",
                                "title": "模塊 1：地緣政治與能源供應非線性傳導即時庫存查核"
                            },
                            {
                                "id": "sec-9-2",
                                "title": "模塊 2：工資物價螺旋失靈與家庭購買力受損深度量化查核"
                            },
                            {
                                "id": "sec-9-3",
                                "title": "模塊 3：高息逆風下 AI 龍頭估值底線與黃金主權避險溢價查核"
                            },
                            {
                                "id": "sec-9-4",
                                "title": "模塊 4：1.8 兆美元私人信貸表外槓桿與系統違約機率查核"
                            }
                        ]
                    },
                    {
                        "id": "data-verification",
                        "title": "如何建構三層動態數據驗證機制確保投資決策的零死角監控？為何即時監測 TED 息差與海運流量成為高息紀元生存鐵律？",
                        "h3_details": [
                            {
                                "id": "sec-10-1",
                                "title": "三層次動態監控閾值矩陣：每日過境船隻低於 15 艘與泰勒偏離逾 150 基點的預警體系"
                            },
                            {
                                "id": "sec-10-2",
                                "title": "自動化爬蟲技術與開源情報復現：整合 IEA 與 BLS 數據庫實現 100% 決策建模證偽能力"
                            }
                        ]
                    },
                    {
                        "id": "conclusion",
                        "title": "面對物理秩序對貨幣秩序的殘酷清算宏觀操盤手該如何自保？為何追求 100% 物理定價權與遠離非銀行信貸成為跨週期的不敗法則？",
                        "h3_details": [
                            {
                                "id": "sec-11-1",
                                "title": "範式轉移下的戰略防禦總結：自追求資本增長轉向通膨避險與財富保全的必然抉擇"
                            },
                            {
                                "id": "sec-11-2",
                                "title": "跨週期反脆弱投資矩陣：鎖定實體黃金與壟斷硬體並徹底隔絕高槓桿影子銀行債務"
                            }
                        ]
                    },
                    {
                        "id": "文章分析",
                        "title": "文章分析",
                        "h3_details": [
                            {
                                "id": "文章推論邏輯分析",
                                "title": "01 文章推論邏輯分析"
                            },
                            {
                                "id": "敘事邊界與關鍵變數補充",
                                "title": "02 敘事邊界與關鍵變數補充"
                            }
                        ]
                    },
                    {
                        "id": "mason-yang-observation",
                        "title": "03 Mason Yang 的觀察",
                        "h3_details": [
                            {
                                "id": "summary-5w1h",
                                "title": "2026滯脹危機 5W1H 認知矩陣：荷姆茲海峽封鎖引發 1.8 兆美元私人信貸顫抖的底層邏輯"
                            },
                            {
                                "id": "logic-analysis",
                                "title": "文章線性傳導結構與底層推演剖析：從四月石油懸崖到聯準會利率死結的必然崩盤"
                            },
                            {
                                "id": "narrative-boundaries",
                                "title": "非共識敘事邊界與 TED 息差監測：防範非美央行分歧與馬六甲海峽連鎖反應的黑天鵝"
                            }
                        ]
                    }
                ]
            },
            {
                "id": "20260514-china-new-energy-capacity-export-analysis",
                "pillar": "geopolitics",
                "badge": "深度研報",
                "date": "2026-05-14",
                "title": "中國新能源產能出海，太陽能與電動車如何跨越貿易壁壘重塑綠能版圖",
                "url": "../news/20260514-china-new-energy-capacity-export-analysis.html",
                "core_conclusion": "從產能利用率熱力圖到滾裝船物流鏈，剖析「新三樣」在貿易壁壘下的突圍邏輯。",
                "indicators": [
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "section-1",
                        "title": "為何中國新能源在 2026 年迎來極限產能重組？清潔能源如何歷史性貢獻全國超過 1/3 的 GDP 增量？為何這場轉型成為突破西方技術封鎖的戰略王牌？",
                        "h3_details": [
                            {
                                "id": "section-1-2",
                                "title": "綠色經濟動能對衝重化工業下滑：清潔能源板塊 33.4% GDP 增量佔比的引擎地位"
                            },
                            {
                                "id": "section-1-1",
                                "title": "全社會用電量結構性躍升紀實：2025 年突破 10 兆千瓦時與高技術製造業電氣化佔比狂飆"
                            }
                        ]
                    },
                    {
                        "id": "section-2",
                        "title": "究竟哪裡才是真正的產能重災區？為何動力電池與光伏組件稼動率慘跌至 50% 邊緣？為何儲能系統 BESS 卻能維持高達 88% 的超高運作效率？",
                        "h3_details": [
                            {
                                "id": "section-2-1",
                                "title": "區域級新能源集群微觀用電驗證：四川宜賓第一季產值同比增長 60% 與衛星監測物流效率高位運作"
                            },
                            {
                                "id": "section-2-2",
                                "title": "新三樣各領域稼動率與資本支出斷層：寧德時代 772 GWh 總產能優化與存量洗盤"
                            }
                        ]
                    },
                    {
                        "id": "section-3",
                        "title": "鏡像貿易數據揭密了何種驚人的轉口大挪移？為何高額關稅導致數萬輛電動車塞爆比利時港口？中國車企如何透過東南亞與拉美組裝線發動邊境突圍？",
                        "h3_details": [
                            {
                                "id": "section-3-1",
                                "title": "海外存貨積壓與周轉天數暴增紀實：比亞迪第一季存貨周轉天數激增至 110 天與歐洲港口去化困境"
                            },
                            {
                                "id": "section-3-2",
                                "title": "戰略緩衝區轉口組裝矩陣：泰國與越南零組件進口翻倍與規避美國 301 條款關稅的供應鏈佈局"
                            }
                        ]
                    },
                    {
                        "id": "section-4",
                        "title": "在極致內捲的價格大戰中龍頭企業如何維持生存？為何比亞迪營收衝破 8000 億但淨利率慘遭攤薄至 4.1%？為何寧德時代憑藉儲能出貨 160% 狂飆實現利潤逆勢大增？",
                        "h3_details": [
                            {
                                "id": "section-4-2",
                                "title": "整車銷量登頂與淨利潤攤薄極端剪刀差：比亞迪 8040 億元巨額營收對應 4.1% 淨利率洗盤實況"
                            },
                            {
                                "id": "section-4-1",
                                "title": "頭部廠商除法博弈與財報指標對比：寧德時代淨利潤狂飆 42% 達 722 億與存貨天數出清"
                            }
                        ]
                    },
                    {
                        "id": "section-5",
                        "title": "58 艘全新滾裝船下水將如何重塑跨海運輸版圖？為何衛星影像揭露上海海通碼頭停放密度呈現極端峰值？2026年車企出海何時能迎來庫存銷納的終極修正？",
                        "h3_details": [
                            {
                                "id": "section-5-2",
                                "title": "出口海運運能井噴與全球運力版圖重置：58 艘 PCTC 滾裝船集中下水挹注 7% 全球總運力增量"
                            },
                            {
                                "id": "section-5-1",
                                "title": "滾裝船 PCTC 運力井噴與港口堆積衛星監測：比亞迪自有船隊直航與歐洲零售終端去化的落差"
                            }
                        ]
                    },
                    {
                        "id": "section-6",
                        "title": "面對歐盟 CBAM 碳關稅與反傾銷雙重追殺企業該如何自保？為何 58% 煤電佔比成為出海產品高昂的灰色電力足跡？如何透過直接佈署綠能微電網捍衛綠色溢價？",
                        "h3_details": [
                            {
                                "id": "section-6-2",
                                "title": "反傾銷與碳壁壘預警監控系統：單一出口市場集中度逾 30% 觸發二次貿易制裁風險"
                            },
                            {
                                "id": "section-6-1",
                                "title": "碳邊境調節機制 CBAM 合規挑戰矩陣：綠色電力比例提升與跨國製造基地轉移的雙刃劍"
                            }
                        ]
                    },
                    {
                        "id": "section-7",
                        "title": "這場極致內捲將為全球能源版圖帶來何種終局？為何追求跨國供應鏈治理與系統集成才是跨越拐點的唯一解方？當草根擴張邁向成熟壟斷時操盤手該如何鎖定贏家籌碼？",
                        "h3_details": [
                            {
                                "id": "section-7-1",
                                "title": "從單體商品出口向全域運作系統遷移：減少單一車市依賴並轉往儲能微電網高毛利紅利區"
                            },
                            {
                                "id": "section-7-2",
                                "title": "草根洗盤邁向全球壟斷格局的終極篩選：二零三0年主導世界清潔能源體系底層運營協議"
                            }
                        ]
                    },
                    {
                        "id": "part-2",
                        "title": "Part 2: 全域治理重構與 Mason Yang 的觀察",
                        "h3_details": [
                            {
                                "id": "summary-5w1h",
                                "title": "2026新能源出海 5W1H 認知矩陣：產能過剩表象下的除法博弈與全球新秩序定義權爭奪"
                            },
                            {
                                "id": "inference-logic",
                                "title": "文章傳導結構與底層推論分析：從鏡像貿易背離到海外終端存貨天數的極限出清"
                            },
                            {
                                "id": "logic-blindspots",
                                "title": "非共識敘事邊界與保護主義連鎖反應：防範東南亞關稅反噬與電網承載上限黑洞"
                            }
                        ]
                    },
                    {
                        "id": "mason-yang-observation",
                        "title": "03 Mason Yang 的觀察",
                        "h3_details": []
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "20260513-us-inflation-oil-rates-analysis",
                "pillar": "rates",
                "badge": "深度研報",
                "date": "2026-05-13",
                "title": "美國二次通膨燃燒，CPI 3.8% 與 PPI 6% 引爆聯準會政策兩難",
                "url": "../news/20260513-us-inflation-oil-rates-analysis.html",
                "core_conclusion": "拆解 CPI 3.8 % 與 PPI 6 % 飆升背後的關鍵動態，重塑 2026 年的信用重置邏輯。",
                "indicators": [
                    {
                        "label": "關鍵比率",
                        "value": "3.8%"
                    },
                    {
                        "label": "關鍵比率",
                        "value": "6%"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "section-5w1h",
                        "title": "為何 2026 年 5 月美國通膨呈現恐怖的二次燃燒？CPI 3.8% 與核心 PPI 6% 揭露了何種結構性失控真相？為何全市場降息美夢一夕碎裂？",
                        "h3_details": [
                            {
                                "id": "sec-1-1",
                                "title": "消費者與生產者物價非同步拉升：CPI 3.8% 僵固與核心 PPI 6% 年增幅的雙向重估"
                            },
                            {
                                "id": "sec-1-2",
                                "title": "全市場降息定價徹底破滅紀實：十年期美債殖利率突破 4.7% 與高息預期重構"
                            }
                        ]
                    },
                    {
                        "id": "section-intro",
                        "title": "究竟是什麼底層動力驅動通膨系統的劇烈熵增？為何單純的貨幣緊縮無法撫平實體能源的剛性缺口？操盤手如何透過結構性反饋矩陣捕捉非對稱定價錯位？",
                        "h3_details": [
                            {
                                "id": "intro-mechanism",
                                "title": "反身性演化與系統熵增底層機制：能源傳導薪資補漲與貨幣政策時滯的反身性循環"
                            },
                            {
                                "id": "intro-framework",
                                "title": "二十個核心邏輯點決策模組矩陣：對標三殺劇本與關鍵錯誤定價變數追蹤"
                            }
                        ]
                    },
                    {
                        "id": "section-core-analysis",
                        "title": "原油、通膨與基準利率如何交織成最致命的三角函數？為何原油衝擊引發全社會無死角的成本大轉嫁？當實際利率落入陷阱時為何聯準會被迫實施防禦性過度緊縮？",
                        "h3_details": [
                            {
                                "id": "energy-transmission",
                                "title": "非對稱引導因子與四維成本轉嫁鏈條：汽油權重衝擊物流擴散與二輪工資物價螺旋起爆"
                            },
                            {
                                "id": "interest-rates",
                                "title": "泰勒規則計量修正與實際利率防禦陷阱：名目高息趕不上通膨侵蝕的被動緊縮輪迴"
                            },
                            {
                                "id": "negative-feedback",
                                "title": "非線性宏觀負反饋抑制矩陣：高息庫存融資成本激增與原油現貨去化逼倉"
                            }
                        ]
                    },
                    {
                        "id": "section-challenges",
                        "title": "在 3.8% 的通膨高原區貨幣政策面臨何種恐怖的長尾反噬？為何長達 18 個月的政策時滯可能引發深度經濟休克？當殖利率倒掛與財富效應雙雙崩塌時市場將迎來何種風暴？",
                        "h3_details": [
                            {
                                "id": "risk-chain",
                                "title": "通膨黏性與貨幣傳導滯後反噬矩陣：租金保險服務業剛性支撐與長週期過度緊縮出清"
                            },
                            {
                                "id": "sec-4-2",
                                "title": "長達十八個月政策傳導時滯與深度倒掛預警：高利差壓制車貸房貸需求側的休克效應"
                            }
                        ]
                    },
                    {
                        "id": "section-lag",
                        "title": "從上游原油井噴到下游民生物資漲價精確需要多少傳導時間？為何 6 至 12 個月的薪資與房租黏性成為通膨下行的天險？",
                        "h3_details": [
                            {
                                "id": "sec-5-1",
                                "title": "兩週至三個月原油直接衝擊與中游轉嫁時程：航空燃油與物流運費附加費率先起漲"
                            },
                            {
                                "id": "sec-5-2",
                                "title": "六至十二個月薪資與房租滯後黏性天險：服務業成本補漲主導最後一哩路膠著期"
                            }
                        ]
                    },
                    {
                        "id": "part-2",
                        "title": "Part 2: 系統熵增定價與 Mason Yang 的觀察",
                        "h3_details": [
                            {
                                "id": "summary-5w1h",
                                "title": "2026二次燃燒 5W1H 認知矩陣：CPI 3.8% 觸發的油價通膨連動與長期高息定價重構"
                            },
                            {
                                "id": "inference-logic",
                                "title": "非對稱性通膨路徑與底層推論鏈條：從物流轉嫁二輪效應到聯準會滯後超調衰退"
                            },
                            {
                                "id": "logic-blindspots",
                                "title": "非共識敘事邊界與銀行業曝險黑洞：防範供應鏈碎片化與通膨失控式爆發雙向極端"
                            }
                        ]
                    },
                    {
                        "id": "section-ppi-surge",
                        "title": "上游生產者物價 PPI 年增 6% 釋放何種終極警訊？為何近三年最大漲幅宣告上游明火正大舉延燒至零售終端？為何尋求重置價值與能源抗性成為 2026 生存唯一解？",
                        "h3_details": [
                            {
                                "id": "sec-6-1",
                                "title": "近三年最大漲幅與明火延燒極端動態：5 月 PPI 年增率狂飆 6% 觸發利率重定價"
                            },
                            {
                                "id": "sec-6-2",
                                "title": "核心生產成本飆升與終端轉嫁壓力臨界點：4 月份核心 PPI 年增幅 6% 的供應鏈通膨實況"
                            },
                            {
                                "id": "ppi-analysis",
                                "title": "定價權移轉與企業毛利極限擠壓觀察：PPI 長期高於 CPI 迫使聯準會退入信用死角"
                            }
                        ]
                    },
                    {
                        "id": "mason-yang-的戰略斷言-能源熵增引爆信用重估與長期高利率範式",
                        "title": "Mason Yang 的戰略斷言：能源熵增引爆信用重估與長期高利率範式",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "20260511-metalogic-hormuz-gate-of-power",
                "pillar": "hard-assets",
                "badge": "深度研報",
                "date": "2026-05-11",
                "title": "[OIL] 荷莫茲海峽能源霸權報告 × 美國護航權與金融尋租",
                "url": "../news/20260511-metalogic-hormuz-gate-of-power.html",
                "core_conclusion": "基於「霸權之門」論述的深度分析與事實查核報告，探討能源流向控制如何成為權力分配的核心。",
                "indicators": [
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "research-origin",
                        "title": "研究緣起與原文結構：Metalogic 的「霸權之門」論述",
                        "h3_details": []
                    },
                    {
                        "id": "paradigm-shift",
                        "title": "戰爭本質的範式轉移：從短期衝擊到秩序重組",
                        "h3_details": []
                    },
                    {
                        "id": "high-cost-structure",
                        "title": "從「供給恐慌」轉向「高成本結構」的常態化",
                        "h3_details": []
                    },
                    {
                        "id": "militarization-of-finance",
                        "title": "軍事力轉化為金融收益：美國的資產化策略",
                        "h3_details": []
                    },
                    {
                        "id": "iran-degradation",
                        "title": "伊朗的「退化」與生存模式的轉變",
                        "h3_details": []
                    },
                    {
                        "id": "chronic-inflation",
                        "title": "慢性輸入型通膨：全球製造業的代價",
                        "h3_details": []
                    },
                    {
                        "id": "strategic-blow-china",
                        "title": "對中國的戰略打擊：能源生命線的稅收化",
                        "h3_details": []
                    },
                    {
                        "id": "india-energy-trap",
                        "title": "對印度的「民生抽血」：人口紅利的能源陷阱",
                        "h3_details": []
                    },
                    {
                        "id": "emerging-market-risk",
                        "title": "新興市場主權風險的集體爆發",
                        "h3_details": []
                    },
                    {
                        "id": "capital-market-repricing",
                        "title": "資本市場的重新定價：從「無風險」到「高溢價」",
                        "h3_details": []
                    },
                    {
                        "id": "new-order-summary",
                        "title": "結論：霍爾木茲海峽，通往新世界的「霸權之門」",
                        "h3_details": []
                    },
                    {
                        "id": "文章分析",
                        "title": "文章分析",
                        "h3_details": [
                            {
                                "id": "part-2-1-5w1h-深度邏輯總結",
                                "title": "Part 2.1: 5W1H 深度邏輯總結"
                            },
                            {
                                "id": "文章推論邏輯分析",
                                "title": "01 文章推論邏輯分析"
                            }
                        ]
                    },
                    {
                        "id": "mason-yang-observation",
                        "title": "03 Part 2.3: Mason Yang 的深度觀察",
                        "h3_details": []
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "20260511-china-energy-strategic-hedging",
                "pillar": "hard-assets",
                "badge": "深度研報",
                "date": "2026-05-11",
                "title": "中國能源封鎖突圍戰略，產能海嘯與除法博弈如何瓦解美元能源霸權",
                "url": "../news/20260511-china-energy-strategic-hedging.html",
                "core_conclusion": "產能輸出、債務整合與全球通膨救贖：解析中國在地緣政治斷裂點的生存與擴張邏輯。",
                "indicators": [
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "section-1",
                        "title": "霍爾木茲：全球能源的高速收費站與美元霸權的最終遺言",
                        "h3_details": [
                            {
                                "id": "section-1-1",
                                "title": "1.1 從「風險熱點」到「權力收費站」：地緣溢價的制度化"
                            },
                            {
                                "id": "section-1-2",
                                "title": "1.2 系統演化的隱性變數：當「替代加速度」撞上貨幣排泄"
                            }
                        ]
                    },
                    {
                        "id": "section-2",
                        "title": "成本的非對稱屠殺：陸路能源管道與折扣原油的防禦緩衝",
                        "h3_details": [
                            {
                                "id": "section-2-1",
                                "title": "2.1 陸路與協議：中國的能源安全「數位義肢」"
                            },
                            {
                                "id": "section-2-2",
                                "title": "2.2 工業電價的國際競爭力：全球通膨浪潮中的避風港"
                            },
                            {
                                "id": "section-2-3",
                                "title": "2.3 從受害者到通縮輸出者的邏輯轉化"
                            }
                        ]
                    },
                    {
                        "id": "section-3",
                        "title": "產能過剩的戰略進化：將國內「內卷」轉化為全球擴張的燃料",
                        "h3_details": [
                            {
                                "id": "section-3-1",
                                "title": "3.1 內卷的本質：工業投資從「房地產幻夢」向「高科技戰場」的結構性逃亡"
                            },
                            {
                                "id": "section-3-2",
                                "title": "3.2 產能作為救贖機制：填補西方去工業化留下的真空"
                            },
                            {
                                "id": "section-3-3",
                                "title": "3.3 非市場經濟下的利潤補償"
                            }
                        ]
                    },
                    {
                        "id": "section-4",
                        "title": "類馬歇爾計畫的真相：以人民幣債務潮汐鎖定新興市場的命脈",
                        "h3_details": [
                            {
                                "id": "section-4-1",
                                "title": "4.1 新興市場的外匯枯竭：當「法幣童話」撞上能源現實"
                            },
                            {
                                "id": "section-4-2",
                                "title": "4.2 以產能換債權：重塑區域經濟底層的「國債輸出」戰略"
                            }
                        ]
                    },
                    {
                        "id": "section-5",
                        "title": "歐洲的生存悖論：在安全上依賴華盛頓，在生命維持上依賴北京",
                        "h3_details": [
                            {
                                "id": "section-5-1",
                                "title": "5.1 歐洲工業去化：傳統能源治理模式的集體敗北"
                            },
                            {
                                "id": "section-5-2",
                                "title": "5.2 三角鎖定：歐盟「去風險化」政策在現實產能面前的無力感"
                            }
                        ]
                    },
                    {
                        "id": "section-6",
                        "title": "能源主權的突圍：鈉離子電池如何瓦解西方的鋰礦壟斷",
                        "h3_details": [
                            {
                                "id": "section-6-1",
                                "title": "6.1 資源安全性：利用「海鹽」對抗地理上的資源霸權"
                            },
                            {
                                "id": "section-6-2",
                                "title": "6.2 戰略對沖工具：寧德時代與不依賴西方供應鏈的能源方案"
                            }
                        ]
                    },
                    {
                        "id": "section-7",
                        "title": "軌道主權的競逐：千帆星座對 SpaceX Starlink 的空間對沖",
                        "h3_details": [
                            {
                                "id": "section-7-1",
                                "title": "7.1 低軌衛星通訊：挑戰 THE SYSTEM 的數位監控邊界"
                            },
                            {
                                "id": "section-7-2",
                                "title": "7.2 數位底座：一帶一路國家的「數位主權」替代方案"
                            }
                        ]
                    },
                    {
                        "id": "section-8",
                        "title": "金融脫鉤的閉環：mBridge 與數位人民幣對 SWIFT 體系的靜默替代",
                        "h3_details": [
                            {
                                "id": "section-8-1",
                                "title": "8.1 支付去美國化：金融支付工具作為區域整合的最後拼圖"
                            },
                            {
                                "id": "section-8-2",
                                "title": "8.2 石油人民幣：從「美元-石油回流」轉向「人民幣-產能循環」"
                            }
                        ]
                    },
                    {
                        "id": "section-9",
                        "title": "加法與除法的終局：門票戰略 (Gate Strategy) 與新城戰略 (New City) 的範式對決",
                        "h3_details": [
                            {
                                "id": "section-9-1",
                                "title": "9.1 美國的加法博弈：人為增加全球成本的壟斷路徑"
                            },
                            {
                                "id": "section-9-2",
                                "title": "9.2 中國的除法博弈：利用工業規模與攤薄效應定義普惠秩序"
                            }
                        ]
                    },
                    {
                        "id": "section-10",
                        "title": "結論：秩序的最終演化——誰能提供最廉價的生存系統，誰就定義 2026 之後的真理",
                        "h3_details": [
                            {
                                "id": "section-10-1",
                                "title": "10.1 秩序定義權的轉移"
                            },
                            {
                                "id": "section-10-2",
                                "title": "10.2 未來展望：三大關鍵指標"
                            }
                        ]
                    },
                    {
                        "id": "article-analysis",
                        "title": "文章分析",
                        "h3_details": [
                            {
                                "id": "analysis-5w1h",
                                "title": "Part 2.1: 5W1H 深度邏輯總結"
                            },
                            {
                                "id": "analysis-insight",
                                "title": "Part 2.2: Mason's Insight – 秩序定義權的非對稱轉移"
                            }
                        ]
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "20260415-gray-rhino-market-crash-analysis",
                "pillar": "rates",
                "badge": "深度研報",
                "date": "2026-04-15",
                "title": "[MACRO] 39 兆美債與私人信貸灰犀牛 × 流動性抽乾三大引爆點",
                "url": "../news/20260415-gray-rhino-market-crash-analysis.html",
                "core_conclusion": "深入解析通膨二次反撲、供應鏈癱瘓與私募信貸清算的非線性風險機制，並定義投資防禦邊界。",
                "indicators": [
                    {
                        "label": "關鍵規模",
                        "value": "39 兆"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "section-1",
                        "title": "戰略動機 – 2026 全球市場範式轉移的 5W1H 邏輯",
                        "h3_details": []
                    },
                    {
                        "id": "section-2",
                        "title": "導言 – 在隱形流動性掩蓋下的結構性坍塌",
                        "h3_details": []
                    },
                    {
                        "id": "section-3",
                        "title": "第一章 – 非線性風險模型的協同效應與全球資產價格的系統性重估",
                        "h3_details": [
                            {
                                "id": "section-3-1",
                                "title": "建立基於貝氏網絡 (BNs) 的動態風險監測體系"
                            }
                        ]
                    },
                    {
                        "id": "section-4",
                        "title": "第二章 – 通膨長尾效應下的聯準會政策鎖死機制與實質利率防禦定價",
                        "h3_details": [
                            {
                                "id": "section-4-1",
                                "title": "監測 PPI 與能源成本對民間消費購買力的斷崖式傳導"
                            }
                        ]
                    },
                    {
                        "id": "section-5",
                        "title": "第三章 – 地緣政治供應鏈癱瘓中的實體經濟癱瘓路徑與精煉油可用性危機",
                        "h3_details": [
                            {
                                "id": "section-5-1",
                                "title": "追蹤海事風險溢價與 Islamabad 談判的非線性臨界點"
                            }
                        ]
                    },
                    {
                        "id": "section-6",
                        "title": "第四章 – 私募信貸市場的流動性清算機制與 2 兆美元規模的龐氏風險內爆",
                        "h3_details": [
                            {
                                "id": "section-6-1",
                                "title": "分析 PIK 條款與贖回閘門 (Redemption Gates) 的連鎖引爆效應"
                            }
                        ]
                    },
                    {
                        "id": "section-7",
                        "title": "第五章 – 成長股溢價與 Beta 波動率脫鉤現象中的估值模型非對稱性",
                        "h3_details": [
                            {
                                "id": "section-7-1",
                                "title": "分析量子計算與核能概念股在風險真空期的泡沫化路徑"
                            }
                        ]
                    },
                    {
                        "id": "section-8",
                        "title": "第六章 – 從動能追逐轉向風險識別：定義 2026 全球投研戰略防禦邊界",
                        "h3_details": [
                            {
                                "id": "section-8-1",
                                "title": "執行基於能源定價權與信貸質量的投資組合校準"
                            }
                        ]
                    },
                    {
                        "id": "文章分析",
                        "title": "文章分析",
                        "h3_details": [
                            {
                                "id": "核心風險矩陣",
                                "title": "01 核心風險矩陣"
                            },
                            {
                                "id": "專有名詞解釋-key-terms-glossary",
                                "title": "02 專有名詞解釋 (Key Terms Glossary)"
                            }
                        ]
                    },
                    {
                        "id": "mason-yang-observation",
                        "title": "03 Mason Yang 的觀察",
                        "h3_details": []
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "20260414-tda-geopolitical-intelligence-dashboard",
                "pillar": "geopolitics",
                "badge": "深度研報",
                "date": "2026-04-14",
                "title": "TDA 地緣政治預警系統，拓撲數據分析捕捉荷姆茲海峽非線性相變",
                "url": "../news/20260414-tda-geopolitical-intelligence-dashboard.html",
                "core_conclusion": "TL;DR 3 分鐘核心結論極速導讀 1 幾何拓撲優於線性指標：傳統價格與波動率指標（VIX）僅度量已發生的價格震盪，而拓撲數據分析 (TDA) 透過持續同調 (Persistent Homology) 觀測跨資產流形結構，在貝蒂數 β0 ≥ 2 出現時即能精準預警市場定價裂解。 2 荷姆茲海峽物理極限：每日 2,000 萬桶運量佔全球近 20% 原油供給…",
                "indicators": [
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "section-1",
                        "title": "核心矛盾 新聞噪音與拓撲信號",
                        "h3_details": []
                    },
                    {
                        "id": "section-2",
                        "title": "拓撲指標 解讀數據的「指紋」",
                        "h3_details": []
                    },
                    {
                        "id": "section-3",
                        "title": "地緣戰略情境 霍爾木茲海峽的物流死結",
                        "h3_details": [
                            {
                                "id": "戰略警告註解",
                                "title": "戰略警告註解"
                            }
                        ]
                    },
                    {
                        "id": "section-4",
                        "title": "戰略終端 TACO 算子與對沖策略",
                        "h3_details": []
                    },
                    {
                        "id": "section-mesh",
                        "title": "系列研報 地緣戰略與宏觀危機延伸網絡",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "20260403-stagflation-crisis-analysis",
                "pillar": "rates",
                "badge": "深度研報",
                "date": "2026-04-03",
                "title": "[MACRO] 荷姆茲三殺滯脹 × 標普下探 4800 點風險",
                "url": "../news/20260403-stagflation-crisis-analysis.html",
                "core_conclusion": "荷姆茲海峽封鎖觸發「能源、通膨、利率」三殺效應，解析 2026 年宏觀轉折點下的投資生存策略。",
                "indicators": [
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "section-1",
                        "title": "滯脹危機 – 5W1H 深度邏輯總結",
                        "h3_details": []
                    },
                    {
                        "id": "geopolitical-deadlock",
                        "title": "能源僵局 – 地緣戰爭如何演導向荷姆茲海峽的極限對峙？",
                        "h3_details": [
                            {
                                "id": "hormuz-status",
                                "title": "航道封鎖與「收費站化」：全球 20% 原油供應面臨結構性斷裂"
                            }
                        ]
                    },
                    {
                        "id": "triple-kill-mechanism",
                        "title": "三殺機制 – 為何這場危機引發了滯脹的惡性循環？",
                        "h3_details": [
                            {
                                "id": "oil-shock",
                                "title": "第一殺：供給側衝擊 – 布蘭特原油突破 110 美元"
                            },
                            {
                                "id": "inflation-expectations",
                                "title": "第二殺：通膨預期重設 – 美國 CPI 重新挑戰 5%"
                            },
                            {
                                "id": "liquidity-squeeze",
                                "title": "第三殺：利率陷阱 – 10 年期美債利率飆升至 4.38%"
                            }
                        ]
                    },
                    {
                        "id": "equity-market-stress",
                        "title": "權益市場 – AI 泡沫與估值修復的極限壓力測試",
                        "h3_details": [
                            {
                                "id": "tech-geopolitics",
                                "title": "地緣溢價與「打擊名單」：18 家美企面臨實體資產風險"
                            },
                            {
                                "id": "ai-divergence",
                                "title": "AI 分化交易：硬體龍頭的韌性與軟體幻想的破滅"
                            }
                        ]
                    },
                    {
                        "id": "credit-bond-reckoning",
                        "title": "債券與信用市場 – 基本面重新校準下的資金裂縫",
                        "h3_details": [
                            {
                                "id": "dividend-aristocrats",
                                "title": "負利差困境：股利貴族對決 4.38% 美債收益率"
                            },
                            {
                                "id": "credit-cracks",
                                "title": "私有信貸與新興市場：全球流動性的雪崩式撤退"
                            }
                        ]
                    },
                    {
                        "id": "safe-haven-anomaly",
                        "title": "避險資產 – 黃金與美元對決中的極限擠壓",
                        "h3_details": [
                            {
                                "id": "gold-paradox",
                                "title": "流動性需求與實際利率：為何黃金在衝突中逆向下跌？"
                            },
                            {
                                "id": "gold-support",
                                "title": "機構預期：4,000 美元大馬其諾防線的博弈"
                            }
                        ]
                    },
                    {
                        "id": "scenario-inference",
                        "title": "情境推論 – 滯脹式崩潰與閃電和平的概率模型",
                        "h3_details": [
                            {
                                "id": "worst-case",
                                "title": "最壞情境：150 美元油價與美股技術性熊市"
                            },
                            {
                                "id": "best-case",
                                "title": "最好情境：「原油換和平」後的解脫式反彈"
                            }
                        ]
                    },
                    {
                        "id": "structural-turning-point",
                        "title": "結構轉折 – 為何 2026 年是全球經濟的範式轉移？",
                        "h3_details": []
                    },
                    {
                        "id": "mason-yang-observation",
                        "title": "03 Mason Yang 的觀察",
                        "h3_details": []
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "20260401-jpy-systemic-risk-analysis",
                "pillar": "geopolitics",
                "badge": "深度研報",
                "date": "2026-04-01",
                "title": "日圓套息系統性風險，BOJ 升息與 JGB 2.5% 閾值引爆美債拋售潮",
                "url": "../news/20260401-jpy-systemic-risk-analysis.html",
                "core_conclusion": "深度剖析 2026 年日圓套利交易崩潰的連鎖反應，監測關鍵金融紅線與全球資產再平衡的劇震。",
                "indicators": [
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "section-1",
                        "title": "日圓流動性危機總覽 – 5W1H 系統性核心邏輯",
                        "h3_details": []
                    },
                    {
                        "id": "section-2",
                        "title": "全球金融體系的流動性閥門：日圓角色的歷史演變與現狀",
                        "h3_details": [
                            {
                                "id": "section-2-1",
                                "title": "日圓的本質：全球信用體系的廉價融資工具"
                            }
                        ]
                    },
                    {
                        "id": "section-3",
                        "title": "日圓歷史性貶值的結構性根源分析",
                        "h3_details": [
                            {
                                "id": "section-3-1",
                                "title": "日美利差與貨幣政策的極度分化"
                            },
                            {
                                "id": "section-3-2",
                                "title": "能源進口與經常帳戶的結構性惡化"
                            },
                            {
                                "id": "section-3-3",
                                "title": "財政主導與政治不確定性的衝擊"
                            }
                        ]
                    },
                    {
                        "id": "section-4",
                        "title": "日圓套利交易（Carry Trade）：機制、規模與槓桿",
                        "h3_details": [
                            {
                                "id": "section-4-1",
                                "title": "套利交易的運作數學模型"
                            },
                            {
                                "id": "section-4-2",
                                "title": "套利交易規模與槓桿率"
                            }
                        ]
                    },
                    {
                        "id": "section-5",
                        "title": "日圓與美國國債市場的「共生機制」",
                        "h3_details": [
                            {
                                "id": "section-5-1",
                                "title": "為什麼美國需要日本？"
                            },
                            {
                                "id": "section-5-2",
                                "title": "為什麼日本需要美國？"
                            },
                            {
                                "id": "section-5-3",
                                "title": "共生鏈條中的利潤分享機制"
                            }
                        ]
                    },
                    {
                        "id": "section-6",
                        "title": "日圓資金流動的關鍵轉折點（2024-2026）",
                        "h3_details": [
                            {
                                "id": "section-6-1",
                                "title": "第一階段：2024 年 7 月——政策正常化的初步試探"
                            },
                            {
                                "id": "section-6-2",
                                "title": "第二階段：2025 年 12 月——負利率實驗的最終終結"
                            },
                            {
                                "id": "section-6-3",
                                "title": "第三階段：2026 年 1 月——「三重貶值」與財政恐慌"
                            }
                        ]
                    },
                    {
                        "id": "section-7",
                        "title": "系統性破口：引發全球金融崩潰的觸發器",
                        "h3_details": [
                            {
                                "id": "section-7-1",
                                "title": "破口一：追繳保證金與被迫平倉風暴 (Margin Call Cascades)"
                            },
                            {
                                "id": "section-7-2",
                                "title": "破口二：「大回流」下的美債殖利率跳升"
                            },
                            {
                                "id": "section-7-3",
                                "title": "破口三：影子銀行與非銀行金融機構 (NBFIs) 的流動性枯竭"
                            }
                        ]
                    },
                    {
                        "id": "section-8",
                        "title": "關鍵閾值監測：被迫平倉與三重貶值的臨界點",
                        "h3_details": [
                            {
                                "id": "section-8-1",
                                "title": "匯率與干預閾值：USD/JPY 156-160"
                            },
                            {
                                "id": "section-8-2",
                                "title": "波動率閾值：USD/JPY 隱含波動率 15%-25%"
                            },
                            {
                                "id": "section-8-3",
                                "title": "利差壓縮閾值：200 個基點 (2.0%)"
                            }
                        ]
                    },
                    {
                        "id": "section-9",
                        "title": "日本財政主導與「Truss 效應」之再分析",
                        "h3_details": [
                            {
                                "id": "section-9-1",
                                "title": "財政算術的殘酷性"
                            },
                            {
                                "id": "section-9-2",
                                "title": "債券拍賣失敗的訊號"
                            }
                        ]
                    },
                    {
                        "id": "section-10",
                        "title": "日圓流動性與全球風險資產的連鎖反應",
                        "h3_details": [
                            {
                                "id": "section-10-1",
                                "title": "第一波：加密貨幣與熱錢避風港"
                            },
                            {
                                "id": "section-10-2",
                                "title": "第二波：美國大型科技股與 AI 投資"
                            },
                            {
                                "id": "section-10-3",
                                "title": "第三波：新興市場債務與貨幣"
                            }
                        ]
                    },
                    {
                        "id": "section-11",
                        "title": "結論與對策建議",
                        "h3_details": [
                            {
                                "id": "section-11-1",
                                "title": "核心總結"
                            },
                            {
                                "id": "section-11-2",
                                "title": "政策與投資建議"
                            }
                        ]
                    },
                    {
                        "id": "文章分析",
                        "title": "文章分析",
                        "h3_details": [
                            {
                                "id": "資產再平衡背景下的分析",
                                "title": "01 資產再平衡背景下的分析"
                            }
                        ]
                    },
                    {
                        "id": "mason-yang-observation",
                        "title": "03 Mason Yang 的觀察",
                        "h3_details": []
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "20260330-jpy-exchange-rate-analysis",
                "pillar": "geopolitics",
                "badge": "深度研報",
                "date": "2026-03-30",
                "title": "[JPY] 日圓破 160 創 40 年低 × 5,000 億套利拆解",
                "url": "../news/20260330-jpy-exchange-rate-analysis.html",
                "core_conclusion": "日圓跌破 160 關口創 1986 年以來新低，中東衝突推升能源進口實需拋盤，徹底瓦解日圓避險屬性。本篇量化拆解 5,000 億美元套利交易存量、美日實質利差與三大反轉觸發指標。",
                "indicators": [
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "section-1",
                        "title": "日圓為什麼跌破 160？– 5W1H 深度邏輯總結",
                        "h3_details": []
                    },
                    {
                        "id": "section-2",
                        "title": "美日貨幣政策分歧與利差如何壓制日圓走勢？",
                        "h3_details": [
                            {
                                "id": "section-2-1",
                                "title": "美日名目與實質利率差異的量化分析"
                            },
                            {
                                "id": "section-2-2",
                                "title": "日本銀行加息步調對市場心理的影響"
                            }
                        ]
                    },
                    {
                        "id": "section-3",
                        "title": "日圓套利交易的現狀與全球資金流向有何變化？",
                        "h3_details": [
                            {
                                "id": "section-3-1",
                                "title": "合成融資與 5,000 億美元的存量規模"
                            },
                            {
                                "id": "section-3-2",
                                "title": "瑞士法郎 (CHF) 是否會取代日圓成為融資替代品？"
                            }
                        ]
                    },
                    {
                        "id": "section-4",
                        "title": "期貨市場的投機情緒與 COT 數據反映了什麼？",
                        "h3_details": [
                            {
                                "id": "section-4-1",
                                "title": "日圓期貨淨空頭持倉達 20 個月高點"
                            },
                            {
                                "id": "section-4-2",
                                "title": "期權市場的極端貶值風險預期"
                            }
                        ]
                    },
                    {
                        "id": "section-5",
                        "title": "日本股市的強勁表現如何影響日圓匯率？",
                        "h3_details": [
                            {
                                "id": "section-5-1",
                                "title": "外資的「對沖性買盤」機制解析"
                            },
                            {
                                "id": "section-5-2",
                                "title": "「日股漲、日圓跌」的正反饋閉環"
                            }
                        ]
                    },
                    {
                        "id": "section-6",
                        "title": "2026 年的中東局勢如何瓦解日圓的避險地位？",
                        "h3_details": [
                            {
                                "id": "section-6-1",
                                "title": "能源價格飆升與「實需拋盤」的夾擊"
                            },
                            {
                                "id": "section-6-2",
                                "title": "從「債權國」到「進口依存國」的屬性轉變"
                            }
                        ]
                    },
                    {
                        "id": "section-7",
                        "title": "現代「渡邊太太」的交易行為有哪些轉變？",
                        "h3_details": [
                            {
                                "id": "section-7-1",
                                "title": "從外匯投機到「定投」全球股市"
                            },
                            {
                                "id": "section-7-2",
                                "title": "散戶不再是日圓反轉的支撐力量"
                            }
                        ]
                    },
                    {
                        "id": "section-8",
                        "title": "全球最大債權國 – 為什麼資金不回流日本？",
                        "h3_details": [
                            {
                                "id": "section-8-1",
                                "title": "報酬率缺口的「結構性壓制」"
                            },
                            {
                                "id": "section-8-2",
                                "title": "缺乏國內投資機會的「資本陷阱」"
                            }
                        ]
                    },
                    {
                        "id": "section-2",
                        "title": "新政府的財政政策如何增加日圓的風險溢價？",
                        "h3_details": [
                            {
                                "id": "section-9-1",
                                "title": "貨幣正常化與財政擴張的衝突"
                            },
                            {
                                "id": "section-9-2",
                                "title": "主權信用評級的隱形威脅"
                            }
                        ]
                    },
                    {
                        "id": "section-10",
                        "title": "面對 160 關口，日本政府有哪些非常規干預手段？",
                        "h3_details": [
                            {
                                "id": "section-10-1",
                                "title": "口頭預警、隱形干預與入市買幣"
                            },
                            {
                                "id": "section-10-2",
                                "title": "結構性防御：縮減購債 (QT) 的預期管理"
                            }
                        ]
                    },
                    {
                        "id": "section-11",
                        "title": "日圓未來是否具備反轉趨勢的觸發條件？",
                        "h3_details": [
                            {
                                "id": "section-11-1",
                                "title": "三大核心觸發指標"
                            }
                        ]
                    },
                    {
                        "id": "文章分析",
                        "title": "文章分析",
                        "h3_details": [
                            {
                                "id": "日圓貶值與能源地緣政治的深度聯動",
                                "title": "01 日圓貶值與能源地緣政治的深度聯動"
                            }
                        ]
                    },
                    {
                        "id": "mason-yang-observation",
                        "title": "03 Mason Yang 的觀察",
                        "h3_details": []
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "20260329-2026Q2-gold-investment-price-analysis-2026-2030",
                "pillar": "hard-assets",
                "badge": "深度研報",
                "date": "2026-03-29",
                "title": "[GOLD] 挑戰 6,000 美元 × 央行買盤與 AISC 成本地板",
                "url": "../news/20260329-2026Q2-gold-investment-price-analysis-2026-2030.html",
                "core_conclusion": "深度解碼黃金定價範式的轉移，探討對稱性分析、時間框架匹配與貝葉斯概率更新在 2026 年宏觀環境下的實戰應用。",
                "indicators": [
                    {
                        "label": "核心參數",
                        "value": "5 年"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "section-1",
                        "title": "5W1H 深度邏輯總結 – 黃金投資的結構性框架",
                        "h3_details": []
                    },
                    {
                        "id": "section-diagnostic",
                        "title": "壹、研究前的診斷與自我校準 (The Diagnostic Framework)",
                        "h3_details": [
                            {
                                "id": "duration-calibration",
                                "title": "1. 持有期 (Duration) 的頻率校準 – 區分噪音與趨勢"
                            },
                            {
                                "id": "gold-laws",
                                "title": "2. 核心假設 (Hypotheses) 的黃金三律"
                            },
                            {
                                "id": "risk-identification",
                                "title": "3. 風險識別 (Risk ID) 與警訊分離"
                            },
                            {
                                "id": "marginal-impact",
                                "title": "4. 邊際貢獻與動作觸發門檻"
                            }
                        ]
                    },
                    {
                        "id": "section-timing",
                        "title": "貳、時間框架匹配與因子敏感度 (The Edge of Timing)",
                        "h3_details": [
                            {
                                "id": "temporal-arbitrage",
                                "title": "1. 時間維度套利 (Temporal Arbitrage)"
                            },
                            {
                                "id": "variable-sensitivity",
                                "title": "2. 因子敏感度 (Variable Sensitivity) 分析"
                            }
                        ]
                    },
                    {
                        "id": "section-valuation",
                        "title": "參、估值體系與範式轉移 (The Art of Valuation)",
                        "h3_details": [
                            {
                                "id": "valuation-regime",
                                "title": "1. 定價範式轉移 (Regime Shift)：從商品到「替代法幣」"
                            },
                            {
                                "id": "reflexivity-optionality",
                                "title": "2. 反身性與期權應用 (Reflexivity & Optionality)"
                            }
                        ]
                    },
                    {
                        "id": "section-decision",
                        "title": "肆、決策邏輯與情境規劃 (Scientific Decision Making)",
                        "h3_details": [
                            {
                                "id": "bayesian-inference",
                                "title": "1. 貝葉斯概率更新 (Bayesian Inference)"
                            },
                            {
                                "id": "pre-mortem",
                                "title": "2. 事前驗屍與壓力測試 (Pre-mortem)"
                            }
                        ]
                    },
                    {
                        "id": "section-execution",
                        "title": "伍、實務執行與風險管理 (Execution Excellence)",
                        "h3_details": [
                            {
                                "id": "mosaic-theory",
                                "title": "1. 摩賽克理論 (Mosaic Theory) 的實踐 – 拼湊真相碎片"
                            },
                            {
                                "id": "convexity",
                                "title": "2. 不對稱凸性 (Convexity) 與安全邊際"
                            }
                        ]
                    },
                    {
                        "id": "section-conclusion",
                        "title": "結論：2026 年黃金投資的戰略配置建議",
                        "h3_details": []
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "20260328-tech-trends-2026-2031",
                "pillar": "rates",
                "badge": "深度研報",
                "date": "2026-03-28",
                "title": "未來五年科技大趨勢，AI、量子計算與能源算力一體化的投資座標系",
                "url": "../news/20260328-tech-trends-2026-2031.html",
                "core_conclusion": "從能源算力融合到主權圍牆，探索第六波康波週期的「轉折點」與全球新生產力博弈。",
                "indicators": [
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "section-preface",
                        "title": "前言：從「安裝」到「部署」的範式轉移",
                        "h3_details": []
                    },
                    {
                        "id": "trend-1",
                        "title": "趨勢一：能源與算力的「動態平衡」與認知產出革命",
                        "h3_details": [
                            {
                                "id": "trend-1-logic",
                                "title": "能源智能 (Energy Intelligence) – 推理過程：從消耗轉向轉化"
                            }
                        ]
                    },
                    {
                        "id": "trend-2",
                        "title": "趨勢二：從「全球化」到「主權圍牆」下的算力割據",
                        "h3_details": [
                            {
                                "id": "trend-2-logic",
                                "title": "主權算力 (Sovereign Compute) – 邏輯演繹：算力即主權信用"
                            }
                        ]
                    },
                    {
                        "id": "trend-3",
                        "title": "趨勢三：Q-Day 引發的「全球信任重組」與隱私保衛戰",
                        "h3_details": [
                            {
                                "id": "trend-3-logic",
                                "title": "量子恐慌 (Quantum Panic) – 心理與金融的防禦前哨"
                            }
                        ]
                    },
                    {
                        "id": "trend-4",
                        "title": "趨勢四：代理人經濟（Agentic Economy）下的 GDP 重構",
                        "h3_details": [
                            {
                                "id": "trend-4-logic",
                                "title": "機器人與代理人勞動力 (RAL) – GDP 增長的新引擎"
                            }
                        ]
                    },
                    {
                        "id": "trend-5",
                        "title": "趨勢五：人格證明（PoP）與「真實性」的稀缺溢價",
                        "h3_details": [
                            {
                                "id": "trend-5-logic",
                                "title": "復古真實主義 (Retro-Realism) – 邏輯推理：信任的稀缺化"
                            }
                        ]
                    },
                    {
                        "id": "section-investment",
                        "title": "尋求超額收益 (Alpha) 投資核心標的與邏輯演繹",
                        "h3_details": []
                    },
                    {
                        "id": "section-matrix",
                        "title": "未來五年趨勢交互矩陣：從震盪到平衡",
                        "h3_details": []
                    },
                    {
                        "id": "section-conclusion",
                        "title": "最終結論",
                        "h3_details": []
                    },
                    {
                        "id": "文章分析",
                        "title": "文章分析",
                        "h3_details": [
                            {
                                "id": "演繹邏輯-康波週期的轉折點分析",
                                "title": "01 演繹邏輯：康波週期的轉折點分析"
                            }
                        ]
                    },
                    {
                        "id": "mason-yang-observation",
                        "title": "03 Mason Yang 的觀察",
                        "h3_details": []
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "news-20260325-us-private-credit-crisis",
                "pillar": "rates",
                "badge": "深度研報",
                "date": "2026-03-25",
                "title": "[CREDIT] 1.8 兆私人信貸危機 × BDC 限贖與影子銀行壞帳",
                "url": "../news/20260325-us-private-credit-crisis.html",
                "core_conclusion": "美國 1.8 兆美元私人信貸市場出現 PIK 實物付息翻倍與 BDC 限制贖回警訊。本篇拆解影子銀行 Mark-to-model 估值掩蓋手法，以及危機向黃金、科技股與數位資產的二階傳導路徑。",
                "indicators": [
                    {
                        "label": "關鍵規模",
                        "value": "2 兆"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "section-1",
                        "title": "影子銀行的結構性擴張與信貸週期的臨界點：5W1H 深度邏輯總結",
                        "h3_details": []
                    },
                    {
                        "id": "section-2",
                        "title": "第一章危機監測體系：先行指標與滯後數據的背離邏輯",
                        "h3_details": [
                            {
                                "id": "section-2-leading",
                                "title": "先行指標：現金流侵蝕與市場信任危機"
                            },
                            {
                                "id": "section-2-lagging",
                                "title": "滯後指標：被操縱的違約數據與掩蓋效應"
                            }
                        ]
                    },
                    {
                        "id": "section-3",
                        "title": "第二章基金內部的「生死線」：贖回壓力、槓桿紅線與資產覆蓋",
                        "h3_details": [
                            {
                                "id": "section-3-gating",
                                "title": "贖回門檻與「閘門機制」的雙刃劍"
                            },
                            {
                                "id": "section-3-acr",
                                "title": "槓桿與資產覆蓋率（ACR）的法規約束"
                            },
                            {
                                "id": "section-3-lcr",
                                "title": "流動性覆蓋率（LCR）與銀行端壓力"
                            }
                        ]
                    },
                    {
                        "id": "section-4",
                        "title": "第三章訊息傳遞機制與掩蓋手法：從「延期」到「偽裝」的金融工程",
                        "h3_details": [
                            {
                                "id": "section-4-valuation",
                                "title": "估值的主觀性：標記模型（Mark-to-model）的操縱空間"
                            },
                            {
                                "id": "section-4-masking",
                                "title": "掩蓋違約的常見手段"
                            }
                        ]
                    },
                    {
                        "id": "section-5",
                        "title": "第四章跨資產連鎖反應：黃金、股市、能源與數位資產的綜合影響",
                        "h3_details": [
                            {
                                "id": "section-5-gold",
                                "title": "黃金：對抗「信用破碎」與「貨幣救助」的終極防禦"
                            },
                            {
                                "id": "section-5-stocks",
                                "title": "股市：金融板塊的傳染與科技股的價值重估"
                            },
                            {
                                "id": "section-5-others",
                                "title": "數位資產（比特幣）與能源"
                            }
                        ]
                    },
                    {
                        "id": "section-6",
                        "title": "第五章市場陰謀論分析：聯準會救助、協同沉默與政治 Scrutiny",
                        "h3_details": [
                            {
                                "id": "section-6-bailout",
                                "title": "「隱性擔保」與聯準會的無奈救助論"
                            },
                            {
                                "id": "section-6-silence",
                                "title": "「協同沉默」：監管機構與資產管理巨頭的博弈"
                            }
                        ]
                    },
                    {
                        "id": "section-7",
                        "title": "結論：2026 年的信貸風暴眼與應對策略",
                        "h3_details": []
                    },
                    {
                        "id": "文章分析",
                        "title": "文章分析",
                        "h3_details": [
                            {
                                "id": "推論方式分析-數據錨點與線性外推",
                                "title": "01 推論方式分析：數據錨點與線性外推"
                            }
                        ]
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "news-20260325-private-credit-gold-crisis",
                "pillar": "hard-assets",
                "badge": "深度研報",
                "date": "2026-03-25",
                "title": "私人信貸危機與黃金，1.8 兆影子銀行 PIK 陷阱引爆兩階段行情",
                "url": "../news/20260325-private-credit-gold-crisis.html",
                "core_conclusion": "深度剖析 1.9 兆美元影子銀行泡沫及其引發的「兩階段」金價博弈邏輯。",
                "indicators": [
                    {
                        "label": "關鍵規模",
                        "value": "1.8 兆"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "section-1",
                        "title": "私人信貸危機對黃金的兩階段博弈 – 5W1H 深度邏輯總結",
                        "h3_details": []
                    },
                    {
                        "id": "section-2",
                        "title": "金融體系結構性轉變 – 私人信貸市場的崛起與黑箱本質",
                        "h3_details": [
                            {
                                "id": "section-2-1",
                                "title": "市場細分與規模估算 (2025-2026)"
                            }
                        ]
                    },
                    {
                        "id": "section-3",
                        "title": "危機爆發的潛在誘因：高槓桿與流動性陷阱",
                        "h3_details": [
                            {
                                "id": "section-3-1",
                                "title": "高利率環境下的再融資週期壓力"
                            },
                            {
                                "id": "section-3-2",
                                "title": "流動性錯配與「贖回閘門 (Gating)」效應"
                            },
                            {
                                "id": "section-3-3",
                                "title": "以債養債 (PIK)：會計魔法下的「殭屍企業」"
                            }
                        ]
                    },
                    {
                        "id": "section-4",
                        "title": "黃金價格走勢的動態階段分析 – 先蹲後跳的邏輯",
                        "h3_details": [
                            {
                                "id": "section-4-1",
                                "title": "階段一：流動性衝擊與黃金「取款機」效應 (Initial Liquidity Sell-off)"
                            },
                            {
                                "id": "section-4-2",
                                "title": "階段二：避險溢價與系統性信心崩潰 (Safe Haven Rally)"
                            },
                            {
                                "id": "section-4-3",
                                "title": "階段三：聯準會「認輸」與決點關鍵 (The Pivot)"
                            }
                        ]
                    },
                    {
                        "id": "section-5",
                        "title": "重構相關性 – 從「匯率避險」到「對沖美元信用」",
                        "h3_details": []
                    },
                    {
                        "id": "section-6",
                        "title": "數量化預測模型 – 三種核心情景預盤",
                        "h3_details": []
                    },
                    {
                        "id": "section-7",
                        "title": "私人信貸市場專屬風險：估值黑盒與 BDC 風險",
                        "h3_details": []
                    },
                    {
                        "id": "section-8",
                        "title": "央行行為與主權財富基金的戰略轉移",
                        "h3_details": [
                            {
                                "id": "黃金取代美債的歷史性轉折",
                                "title": "黃金取代美債的歷史性轉折"
                            },
                            {
                                "id": "通脹-關稅與-硬資產-偏好",
                                "title": "通脹、關稅與「硬資產」偏好"
                            }
                        ]
                    },
                    {
                        "id": "section-9",
                        "title": "實務操作：危機下的黃金投資形式對比",
                        "h3_details": []
                    },
                    {
                        "id": "section-10",
                        "title": "FAQ：私人信貸危機與黃金問答集 (完整版)",
                        "h3_details": []
                    },
                    {
                        "id": "section-11",
                        "title": "結論與策略部署：通往 6,000 美元的必經之路",
                        "h3_details": []
                    },
                    {
                        "id": "section-12",
                        "title": "幕後博弈：華爾街的清理與再集中",
                        "h3_details": []
                    },
                    {
                        "id": "knowledge-expansion-roadmap",
                        "title": "Knowledge Expansion Roadmap",
                        "h3_details": []
                    },
                    {
                        "id": "參考資料-references",
                        "title": "參考資料",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "news-20260323-gold-crash-analysis",
                "pillar": "hard-assets",
                "badge": "深度研報",
                "date": "2026-03-23",
                "title": "[GOLD] 急跌 15% 是錯殺嗎 × 流動性清算與關鍵反轉支撐位",
                "url": "../news/20260323-gold-crash-analysis.html",
                "core_conclusion": "深度解析 2026 年 3 月 23 日金價暴跌 15% 的背後邏輯。涵蓋聯準會「沃什衝擊」、地緣政治能源悖論與 CME 保證金機制改革。",
                "indicators": [
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "section-1",
                        "title": "黃金崩盤的核心邏輯 – 5W1H 深度邏輯總結",
                        "h3_details": []
                    },
                    {
                        "id": "chapter-1",
                        "title": "第一章貨幣政策之錨的斷裂：聯準會「鷹派維持」與實質利率的重新定價",
                        "h3_details": [
                            {
                                "id": "chapter-1-summary",
                                "title": "通膨數據超預期與鷹派指引的強化"
                            },
                            {
                                "id": "chapter-1-detail",
                                "title": "債券市場的信號：利率預期的高點上移"
                            }
                        ]
                    },
                    {
                        "id": "chapter-2",
                        "title": "第二章地緣政治能源悖論：當「避險溢價」遭遇「流動性擠壓」",
                        "h3_details": [
                            {
                                "id": "chapter-2-summary",
                                "title": "霍爾木茲海峽封鎖的經濟效應"
                            },
                            {
                                "id": "chapter-2-detail",
                                "title": "亞洲市場的連鎖反應：流動性清算的犧牲品"
                            }
                        ]
                    },
                    {
                        "id": "chapter-3",
                        "title": "第三章政治風險與「沃什衝擊」：聯準會獨立性的侵蝕",
                        "h3_details": [
                            {
                                "id": "chapter-3-summary",
                                "title": "聯準會領導層更迭的僵局"
                            },
                            {
                                "id": "chapter-3-detail",
                                "title": "沃什的鷹派聲譽與市場不安"
                            }
                        ]
                    },
                    {
                        "id": "chapter-4",
                        "title": "第四章市場微觀結構：保證金機制改革與強制去槓桿",
                        "h3_details": [
                            {
                                "id": "chapter-4-margin-reform",
                                "title": "從固定金額到百分比保證金的轉向"
                            },
                            {
                                "id": "chapter-4-liquidation",
                                "title": "波動率觸發的連鎖清算"
                            }
                        ]
                    },
                    {
                        "id": "chapter-5",
                        "title": "第五章技術分析：支撐位與超賣訊號的識別",
                        "h3_details": [
                            {
                                "id": "chapter-5-indicators",
                                "title": "指標背離與超賣修復預期"
                            }
                        ]
                    },
                    {
                        "id": "chapter-6",
                        "title": "第六章上漲轉機：尋找黎明前的曙光",
                        "h3_details": []
                    },
                    {
                        "id": "chapter-7",
                        "title": "第七章川普 TACO 效應與市場反轉：從通膨恐慌到流動性復甦",
                        "h3_details": [
                            {
                                "id": "taco-summary",
                                "title": "核心摘要"
                            },
                            {
                                "id": "taco-volatility",
                                "title": "事件回顧與資產波動圖譜 (Event Chronology & Volatility Matrix)"
                            },
                            {
                                "id": "taco-framework",
                                "title": "Mason Yang 宏觀定價分解：三維框架分析"
                            },
                            {
                                "id": "taco-scenario",
                                "title": "情境假設與策略推論 (Scenario Analysis)"
                            },
                            {
                                "id": "taco-tactics",
                                "title": "技術面分析與操作指引 (Technical & Tactical Guide)"
                            },
                            {
                                "id": "taco-hedging",
                                "title": "跨資產對沖建議 (Cross-Asset Hedging)"
                            }
                        ]
                    },
                    {
                        "id": "references",
                        "title": "參考文獻與數據來源",
                        "h3_details": []
                    },
                    {
                        "id": "文章分析",
                        "title": "文章分析",
                        "h3_details": [
                            {
                                "id": "金融體制風險與資產配置邏輯分析",
                                "title": "01 金融體制風險與資產配置邏輯分析"
                            }
                        ]
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    }
                ]
            },
            {
                "id": "news-20260319-gold-crash-analysis",
                "pillar": "hard-assets",
                "badge": "深度研報",
                "date": "2026-03-19",
                "title": "[GOLD] 跌破 5,000 美元 × 實質利率飆升與地緣能源悖論",
                "url": "../news/20260319-gold-crash-analysis.html",
                "core_conclusion": "深度剖析驅動 2026 年 3 月 18 日至 19 日黃金跌破 $5,000 美元的技術、政治與宏觀核心邏輯。",
                "indicators": [
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    },
                    {
                        "label": "實證指標",
                        "value": "待標註"
                    }
                ],
                "h2_pillars": [
                    {
                        "id": "conclusion",
                        "title": "為什麼下跌？ 2026年3月19日黃金 5W1H 核心邏輯",
                        "h3_details": [
                            {
                                "id": "5w1h-深度邏輯總結",
                                "title": "5W1H 深度邏輯總結"
                            }
                        ]
                    },
                    {
                        "id": "future-outlook",
                        "title": "黃金還會上漲嗎？未來展望與上漲觸發因素 結構性價值重估與過度槓桿的清洗",
                        "h3_details": [
                            {
                                "id": "institutional-prediction",
                                "title": "機構價格預測：重回巔峰的路徑"
                            },
                            {
                                "id": "upside-drivers",
                                "title": "未來上漲的三大關鍵驅動因素"
                            }
                        ]
                    },
                    {
                        "id": "fed-hawkish",
                        "title": "聯準會的鷹派立場：政策轉向與通膨壓力 FOMC 決議與數據面的雙重打擊",
                        "h3_details": [
                            {
                                "id": "ppi-data",
                                "title": "生產者物價指數（PPI）的火爆數據"
                            },
                            {
                                "id": "powell-tone",
                                "title": "聯準會主席鮑威爾的語氣轉換"
                            }
                        ]
                    },
                    {
                        "id": "geopolitical-paradox",
                        "title": "地緣政治悖論：戰爭為何不再利好黃金？ 能源衝擊下的避險邏輯斷裂",
                        "h3_details": [
                            {
                                "id": "strait-blockade",
                                "title": "自伊斯蘭堡談判破裂到海軍封鎖的鏈式反應"
                            },
                            {
                                "id": "ai-vs-war",
                                "title": "跨資產定價：當 AI 代理轉移過濾了地緣風險"
                            }
                        ]
                    },
                    {
                        "id": "political-risks",
                        "title": "政治風險與領導層更迭：沃什提名與「沃什衝擊」 硬貨幣預期下的價值重新定價",
                        "h3_details": [
                            {
                                "id": "warsh-nomination",
                                "title": "凱文·沃什 (Kevin Warsh) 的提名影響"
                            },
                            {
                                "id": "hard-money-pricing",
                                "title": "市場對「硬貨幣」體制的定價"
                            },
                            {
                                "id": "doj-investigation",
                                "title": "司法部 (DOJ) 調查與機構動盪"
                            }
                        ]
                    },
                    {
                        "id": "market-microstructure",
                        "title": "市場微觀結構：清算瀑布與流動性枯竭 槓桿清理與交易所的連鎖反應",
                        "h3_details": [
                            {
                                "id": "wealth-destruction",
                                "title": "$7 兆美元的財富毀滅"
                            },
                            {
                                "id": "margin-pressure",
                                "title": "交易所上調保證金的壓力"
                            },
                            {
                                "id": "silver-crash",
                                "title": "白銀市場的崩潰與工業信心的喪失"
                            }
                        ]
                    },
                    {
                        "id": "macro-data",
                        "title": "宏觀數據與勞動力市場：美國經濟的韌性 強勁就業支撐利率高企",
                        "h3_details": [
                            {
                                "id": "jobless-claims",
                                "title": "勞動力市場韌性：強勁就業與利率路徑的衝擊"
                            }
                        ]
                    },
                    {
                        "id": "central-bank-trends",
                        "title": "各國央行與機構的動向：需求端的疲軟 購金步伐放緩與資產重新配置",
                        "h3_details": [
                            {
                                "id": "central-bank-slowdown",
                                "title": "央行購金熱潮降溫：避險情緒的平衡與轉移"
                            },
                            {
                                "id": "institutional-repositioning",
                                "title": "機構投資者的流動性搬移：數位資產的競爭與分流"
                            }
                        ]
                    },
                    {
                        "id": "technical-analysis",
                        "title": "技術分析與未來展望：關鍵支撐位在哪裡？ 支撐修復與週期拐點預測",
                        "h3_details": [
                            {
                                "id": "cycle-windows",
                                "title": "週期循環視角：時間窗位的修復與抄底警示"
                            }
                        ]
                    },
                    {
                        "id": "final-conclusion",
                        "title": "結論與投資啟示 在歷史轉折點重新定義避險",
                        "h3_details": []
                    },
                    {
                        "id": "verification-status",
                        "title": "查證與後續：截至 2026 年 4 月 15 日的市場現況 數據連續性驗證與實體溢價分析",
                        "h3_details": []
                    },
                    {
                        "id": "參考資料",
                        "title": "參考資料",
                        "h3_details": []
                    }
                ]
            }
        ]
    };

    if (typeof module !== 'undefined' && module.exports) {
        module.exports = TOPIC_WINTER_COT_DATA;
    } else {
        root.TOPIC_WINTER_COT_DATA = TOPIC_WINTER_COT_DATA;
    }
})(typeof window !== 'undefined' ? window : this);
