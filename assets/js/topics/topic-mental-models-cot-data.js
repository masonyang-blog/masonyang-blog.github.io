/**
 * assets/js/topics/topic-mental-models-cot-data.js
 * 心智模型與決策認知專題資料庫 (Layer 1C Sub-Hub SSOT)
 * Zero-Build / Pure Vanilla JS UMD / SSOT Data Module
 */
(function (root) {
    const TOPIC_MENTAL_MODELS_COT_DATA = {
        "topic": "topic-personal",
        "sub_hub": "topic-mental-models",
        "title": "心智模型與決策認知架構",
        "generated_at": "2026-12-27",
        "pillars": [
            {
                "id": "all",
                "label": "全部心智模型",
                "short": "ALL"
            },
            {
                "id": "math-systems",
                "label": "I. 數學與系統底層",
                "short": "MATH & SYSTEMS"
            },
            {
                "id": "prob-game-theory",
                "label": "II. 機率賽局與投研",
                "short": "PROB & GAME THEORY"
            },
            {
                "id": "neuro-cognitive",
                "label": "III. 認知防護與神經硬體",
                "short": "NEURO & COGNITIVE"
            },
            {
                "id": "crowd-reflexivity",
                "label": "IV. 群體心理與反共識",
                "short": "CROWD & REFLEXIVITY"
            }
        ],
        "macro_ledger": [
            {
                "id": "metric-math-dimensions",
                "name": "數學心智模型矩陣",
                "current": "21 條核心曲線",
                "baseline": "基礎 10 條 + 進階 11 條",
                "status": "normal",
                "note": "涵蓋指數、S曲線、對數、導數、非凸優化、貝氏、期望值、冪律、凸性、香農資訊熵，以及凱利、UCB、梅特卡夫、SIR、傅立葉、偏差變異、PID、洛特卡-沃爾泰拉、排隊論、阿姆達爾定律與雙曲折現",
                "updated_at": "2026-12-27",
                "source_url": "../apps/topic-knowledge/topic-knowledge.html"
            },
            {
                "id": "metric-pfc-bandwidth",
                "name": "前額葉思考腦頻寬",
                "current": "~40 bits / s",
                "baseline": "高壓皮質醇抑制執行煞車",
                "status": "warning",
                "note": "思考腦頻寬遠低於基底核自動化系統；連續虧損或熬夜將觸發前額葉決策煞車失靈",
                "updated_at": "2026-11-19",
                "source_url": "../post/docs-dual-system-life-reset-handbook.html"
            },
            {
                "id": "metric-glymphatic-window",
                "name": "夜間神經膠淋巴排毒",
                "current": "細胞縮小 ~60%",
                "baseline": "18–20°C 全黑深層慢波睡眠",
                "status": "normal",
                "note": "微光或熬夜盯盤阻斷視交叉上核褪黑激素分泌，顯著推升隔日腦霧與胰島素阻抗",
                "updated_at": "2026-12-06",
                "source_url": "../knowledge/glymphatic-system.html"
            },
            {
                "id": "metric-risk-guardrail",
                "name": "凸性配置與硬熔斷",
                "current": "1R = 0.5% · -2.5R",
                "baseline": "鎖死下檔 × 保留凸性上檔",
                "status": "triggered",
                "note": "以單筆 0.5% 基準風險與 -2.5R 單日硬熔斷鎖死破產尾端，對沖平均斯坦線性外推盲點",
                "updated_at": "2026-12-09",
                "source_url": "../post/trading-strategies-vwap-microstructure-strategies.html"
            }
        ],
        "concepts": [
            {
                "id": "knl-power-law",
                "code": "DISTRIBUTION",
                "title": "冪律分佈與極端斯坦 (Power Law)",
                "desc": "與鐘型常態分佈（平均斯坦）不同，冪律分佈下極少數 1%–5% 的代表作、資產或黑天鵝事件貢獻了絕大多數回報或毀滅性風險，算術平均數在此不具代表性。",
                "threshold": "決策紀律：停止平均分配精力或槓桿，以低成本高上檔的凸性探索捕捉長尾贏家",
                "url": "../knowledge/knl-power-law.html"
            },
            {
                "id": "kynurenine-bdnf-anhedonia",
                "code": "NEUROBIOLOGY",
                "title": "犬尿氨酸路徑與 BDNF 神經可塑性",
                "desc": "慢性低度發炎會活化 IDO 酵素，將合成血清素的色胺酸劫持至神經毒性喹啉酸路徑並抑制 BDNF 表達，造成高壓研究員與交易者出現腦霧、快感缺失 (Anhedonia) 與斷崖失能。",
                "threshold": "修復次序：第 1–3 週代謝滅火控糖 → 第 4–8 週 Zone 2 有氧與 EPA 提升 BDNF → 第 9 週重構",
                "url": "../knowledge/kynurenine-bdnf-anhedonia.html"
            },
            {
                "id": "cortisol-prefrontal-dysregulation",
                "code": "DECISION BRAKE",
                "title": "皮質醇抑制前額葉煞車機制",
                "desc": "連續虧損、熬夜或高壓不確定性會過度活化 HPA 軸，長期偏高的皮質醇直接削弱前額葉皮質 (PFC) 的執行控制與風險評估能力，讓杏仁核與基底核接管並誘發報復性加碼。",
                "threshold": "生理止損：觸發情緒失控或連續回撤達 -2.5R 時強制物理離席，禁止僅憑意志力硬撐",
                "url": "../knowledge/cortisol-prefrontal-dysregulation.html"
            },
            {
                "id": "glymphatic-system",
                "code": "SLEEP ARCHITECTURE",
                "title": "神經膠淋巴系統排毒 (Glymphatic)",
                "desc": "大腦僅在深層慢波睡眠期間讓腦膠質細胞縮小約 60%，引導腦脊髓液沖刷神經毒性蛋白與發炎廢物；微弱藍光或熬夜會直接切斷視交叉上核褪黑激素訊號並摧毀夜間排毒窗口。",
                "threshold": "硬體規範：維持 18–20°C 全黑零光害睡眠環境與晨間 10–20 分鐘自然光節律校準",
                "url": "../knowledge/glymphatic-system.html"
            },
            {
                "id": "inference-economics",
                "code": "COMPUTE TCO",
                "title": "推論經濟學與算力瓶頸思維",
                "desc": "AI 商業化的核心不再是單次訓練驚豔度，而是每百萬 Token 的邊際推論成本、模型算力利用率 (MFU) 與 70% 稼動率獲利死線——典型展現「系統瓶頸、S 曲線與邊際成本」思維。",
                "threshold": "系統檢核：評估任何技術飛輪時，必先追蹤實體電力、TCO 與稼動率等底層約束條件",
                "url": "../knowledge/inference-economics.html"
            },
            {
                "id": "5w1h-logic",
                "code": "CAUSAL CHAIN",
                "title": "5W1H 深度邏輯因果鏈",
                "desc": "強制將零散事件拆解為 Who（激勵與主體）、What（本質變化）、When（時序與拐點）、Where（傳導管道）、Why（第一性原理因果）與 How（執行與對沖邊界），避免跳步下結論。",
                "threshold": "分析原則：在看圖表或新聞情緒前，先寫清「誰有動機、誰承擔尾端風險、如何證偽」",
                "url": "../news/20260326-investment-research-guide.html#section-1"
            },
            {
                "id": "queuing-theory",
                "code": "SYSTEM UTILIZATION",
                "title": "排隊論與延遲爆炸曲線 (Queuing Theory)",
                "desc": "M/M/1 模型 Wq ∝ ρ / (1 - ρ) 揭示：負載率從 70% 拉升至 95% 時，平均等待延遲不是增加 25%，而是暴增約 8.1 倍；隨機抵達下系統一旦貼近滿載便會因分母趨零而癱瘓。",
                "threshold": "餘裕紀律：隨機排程系統須保留 20%–30% 緩衝 (Slack)，若確定性極高或合併共用池則可提高利用率",
                "url": "../knowledge/queuing-theory.html"
            },
            {
                "id": "amdahls-law",
                "code": "SERIAL BOTTLENECK",
                "title": "阿姆達爾定律與加速上限 (Amdahl's Law)",
                "desc": "公式 S = 1 / ((1 - p) + p / s) 證明：即使將佔比 50% 的環節加速 100 倍，整體加速仍被其餘未改變的串行瓶頸鎖死在 1.98 倍上限，揭穿 AI 局部優化的資源錯配陷阱。",
                "threshold": "投資次序：優先砍除高佔比串行環節 (1 - p)，或以古斯塔夫森邏輯同步放大可解問題規模",
                "url": "../knowledge/amdahls-law.html"
            },
            {
                "id": "hyperbolic-discounting",
                "code": "TIME INCONSISTENCY",
                "title": "雙曲折現與偏好反轉 (Hyperbolic Discounting)",
                "desc": "曲線 V = A / (1 + kD) 在延遲 D 趨近零時陡峭下墜，造成遠看理性選大獎勵、臨近卻被眼前誘惑翻盤的拖延與衝動消費，刻畫真實人類的時間不一致性。",
                "threshold": "防護機制：於 D 仍遠、理性佔優時部署預先承諾與自動隔離，勿靠當下意志力硬扛誘惑",
                "url": "../knowledge/hyperbolic-discounting.html"
            }
        ],
        "articles": [
            {
                "id": "20261202-spacex-nvidia-value-investing",
                "pillar": "math-systems",
                "badge": "深度研報",
                "date": "2026-12-02",
                "title": "[美股] 巴菲特謝幕後的新世代價值投資 × 輝達與SpaceX軌道算力",
                "url": "../news/20261202-spacex-nvidia-value-investing.html",
                "core_conclusion": "以 MECE 四維護城河與自由現金流折現尺規檢視，價值投資的複利內核從未終結，改變的僅是收費站物理載體——壟斷 AI 算力的 NVIDIA（逾 70% 毛利）與近地軌道基建 SpaceX 構成當代特許權載體。",
                "indicators": [
                    { "label": "分析尺規", "value": "MECE 四維檢驗" },
                    { "label": "護城河毛利", "value": "NVDA 70%+" },
                    { "label": "底層邏輯", "value": "複利與瓶頸壟斷" }
                ],
                "h2_pillars": [
                    { "id": "chapter-0", "title": "執行摘要：核心事件的 5W1H 認知架構", "h3_details": [] },
                    { "id": "二-為何是-nvidia-與-spacex-用-mece-四維尺規檢驗新世代護城河", "title": "用 MECE 四維尺規檢驗新世代護城河", "h3_details": [] },
                    { "id": "四-致敬先知的最好方式-用巴菲特的-懷疑精神-劃定新世代價值投資的風險邊界", "title": "用懷疑精神劃定新世代價值投資的風險邊界", "h3_details": [] }
                ]
            },
            {
                "id": "trading-strategies-technical-analysis-strategies",
                "pillar": "math-systems",
                "badge": "方法指南",
                "date": "2026-05-19",
                "title": "投資策略｜技術分析與統計套利：量化多因子動能、布林帶體制切換與通縮夏普實戰框架",
                "url": "../post/trading-strategies-technical-analysis-strategies.html",
                "core_conclusion": "從機率分佈與動態優化視角拆解技術指標體制切換：結合 OU 過程協整配對、分數階差分元標籤、通縮夏普比率 (DSR) 回測防過擬合與凱利公式資金管理，建立抗噪訊的統計決策框架。",
                "indicators": [
                    { "label": "過擬合防護", "value": "DSR 通縮夏普" },
                    { "label": "均值回歸", "value": "OU 協整過程" },
                    { "label": "倉位模型", "value": "分數凱利公式" }
                ],
                "h2_pillars": [
                    { "id": "chapter-1", "title": "動能因子與風格輪動機制", "h3_details": [] },
                    { "id": "chapter-4", "title": "逆勢策略與 Whipsaw 減緩機制", "h3_details": [] },
                    { "id": "chapter-5", "title": "配對交易與統計套利體系", "h3_details": [] }
                ]
            },
            {
                "id": "news-20260327-invest-research-handbook",
                "pillar": "prob-game-theory",
                "badge": "深度研報",
                "date": "2026-03-27",
                "title": "機構級投資研究實戰手冊，建立可重複 Alpha 挖掘系統與貝葉斯決策",
                "url": "../news/20260327-invest-research-handbook.html",
                "core_conclusion": "建立機構級可重複 Alpha 挖掘系統：從研究前自我診斷與時間框架匹配出發，將心智模型庫與貝葉斯機率更新嵌入估值與情境規劃，對沖認知偏誤並優化長期期望值。",
                "indicators": [
                    { "label": "核心模型", "value": "貝葉斯決策樹" },
                    { "label": "研究架構", "value": "五力與情境模擬" },
                    { "label": "系統目標", "value": "可重複 Alpha" }
                ],
                "h2_pillars": [
                    { "id": "section-diagnostic", "title": "壹、研究前的診斷與自我校準", "h3_details": [] },
                    { "id": "section-decision-logic", "title": "肆、決策邏輯與情境規劃", "h3_details": [] },
                    { "id": "section-execution", "title": "伍、實務執行與風險管理", "h3_details": [] }
                ]
            },
            {
                "id": "news-20260326-investment-research-guide",
                "pillar": "prob-game-theory",
                "badge": "深度研報",
                "date": "2026-03-26",
                "title": "高價值投資研究操作指南，跳脫資訊堆砌建立機構級 Alpha 決策框架",
                "url": "../news/20260326-investment-research-guide.html",
                "core_conclusion": "思維邊界決定分析深度上限。透過 5W1H 深度邏輯總結、五力自我診斷與三大操作模塊，協助研究者跳脫資訊通脹與情緒追蹤，建立具備風險收益比優勢的決策流水線。",
                "indicators": [
                    { "label": "邏輯底座", "value": "5W1H + 五力檢查" },
                    { "label": "流程結構", "value": "三大操作模塊" },
                    { "label": "產出指標", "value": "風險收益比優化" }
                ],
                "h2_pillars": [
                    { "id": "section-1", "title": "5W1H 深度邏輯總結：核心研究架構", "h3_details": [] },
                    { "id": "diagnosis", "title": "研究前的自我診斷（五力檢查表）", "h3_details": [] },
                    { "id": "core-workflow", "title": "核心操作流程（三大模塊）", "h3_details": [] }
                ]
            },
            {
                "id": "20261208-taiwan-market-nash-equilibrium",
                "pillar": "prob-game-theory",
                "badge": "深度研報",
                "date": "2026-12-08",
                "title": "台股融資斷頭與外資空單真相：官股護盤陷阱 × 機構賽局與落底五指標",
                "url": "../news/20261208-taiwan-market-nash-equilibrium.html",
                "core_conclusion": "以賽局納什均衡拆解外資、投信、22 兆元海外壽險、財團、主力與官股六大勢力目標函數：證明市場「隱性合謀」不需要密室串通，僅需各參與者在激勵約束下各自最佳化即必然發生。",
                "indicators": [
                    { "label": "賽局模型", "value": "六方納什均衡" },
                    { "label": "貨幣訊號", "value": "M1B-M2 -0.03%" },
                    { "label": "實戰監控", "value": "落底五維儀表板" }
                ],
                "h2_pillars": [
                    { "id": "chapter-0-summary", "title": "執行摘要：核心事件的 5W1H 認知架構", "h3_details": [] },
                    { "id": "導論-為何-犧牲散戶-不需要密室合謀", "title": "導論：為何「犧牲散戶」不需要密室合謀？", "h3_details": [] },
                    { "id": "第一章-六大勢力的目標函數與收割工具箱", "title": "第一章：六大勢力的目標函數與收割工具箱", "h3_details": [] },
                    { "id": "第二章-無需串通的-隱性合謀-四幕式博弈劇本全推演", "title": "第二章：無需串通的「隱性合謀」四幕式博弈劇本", "h3_details": [] }
                ]
            },
            {
                "id": "20261208-global-macro-poker-matrix",
                "pillar": "prob-game-theory",
                "badge": "深度研報",
                "date": "2026-12-08",
                "title": "全球總經牌桌全圖譜 貝森特八大對手盤激勵與博弈矩陣",
                "url": "../news/20261208-global-macro-poker-matrix.html",
                "core_conclusion": "將宏觀政策視作九人多方博弈牌桌：拆解美國財長貝森特與聯準會、國會、主權債主及華爾街影子巨獸的激勵約束與反身性劇本，從對手盤目標函數推演流動性拐點。",
                "indicators": [
                    { "label": "博弈視角", "value": "九人牌桌矩陣" },
                    { "label": "流動性觸發", "value": "7,000 億 TGA 推演" },
                    { "label": "分析方法", "value": "激勵與對手盤追蹤" }
                ],
                "h2_pillars": [
                    { "id": "chapter-0", "title": "執行摘要：核心事件的 5W1H 認知架構", "h3_details": [] },
                    { "id": "零-全球總經牌桌-九人博弈總覽-截至-2026-年-12-月-7-日", "title": "零、全球總經牌桌「九人博弈總覽」", "h3_details": [] },
                    { "id": "第一圈-華盛頓權力三角-與貝森特貼身肉搏的內部對手", "title": "第一圈：華盛頓權力三角內部對手", "h3_details": [] }
                ]
            },
            {
                "id": "trading-strategies-vwap-microstructure-strategies",
                "pillar": "prob-game-theory",
                "badge": "方法指南",
                "date": "2026-12-09",
                "title": "VWAP 微結構交易策略：CVD 訂單流、GEX 體制與動態風控指南",
                "url": "../post/trading-strategies-vwap-microstructure-strategies.html",
                "core_conclusion": "把期望值與不對稱凸性轉化為微結構紀律：透過標準差通道、CVD 訂單流吸收驗證與 GEX 體制辨識區分趨勢與盤整，並以帳戶淨值 0.5% 為基準風險 1R 及 -2.5R 單日硬熔斷鎖死下檔。",
                "indicators": [
                    { "label": "單筆風險", "value": "1R = 淨值 0.5%" },
                    { "label": "日硬熔斷", "value": "-2.5R 強制停機" },
                    { "label": "體制濾網", "value": "CVD + GEX 通道" }
                ],
                "h2_pillars": [
                    { "id": "chapter-0-summary", "title": "執行摘要：核心事件的 5W1H 認知架構", "h3_details": [] },
                    { "id": "一-vwap-四大核心交易方法", "title": "一、VWAP 四大核心交易方法", "h3_details": [] },
                    { "id": "四-結構與週期進階-修正傳統-vwap-的盲區", "title": "四、結構與週期進階：修正傳統 VWAP 盲區", "h3_details": [] }
                ]
            },
            {
                "id": "docs-dual-system-life-reset-handbook",
                "pillar": "neuro-cognitive",
                "badge": "方法指南",
                "date": "2026-11-19",
                "title": "雙系統人生重啟與神經行為重塑 × 身分認同與目標切換實戰手冊",
                "url": "../post/docs-dual-system-life-reset-handbook.html",
                "core_conclusion": "從第一性原理拆解為何目標設定常在 14 天內崩潰：前額葉思考腦頻寬僅約 40 bits/s 且不掌管習慣執行；必須透過身分重塑引擎、環境破壞與神經行為協議對接基底核自動化迴路。",
                "indicators": [
                    { "label": "思考腦頻寬", "value": "~40 bits / s" },
                    { "label": "系統耦合", "value": "身分 × 環境線索" },
                    { "label": "崩潰臨界", "value": "14 天認知耗竭點" }
                ],
                "h2_pillars": [
                    { "id": "chapter-0-summary", "title": "執行摘要：雙系統行為重塑的 5W1H 認知架構", "h3_details": [] },
                    { "id": "chapter-1-diagnosis", "title": "第一性原理診斷：為何傳統目標設定在 14 天內崩潰", "h3_details": [] },
                    { "id": "chapter-2-identity-goal-engine", "title": "核心樞紐：身分與目標重塑引擎", "h3_details": [] }
                ]
            },
            {
                "id": "20261124-depression-neuro-rehab-guide",
                "pillar": "neuro-cognitive",
                "badge": "深度研報",
                "date": "2026-11-24",
                "title": "[NEURO] 高效工作者大腦復健路線圖 × 三部曲系統自癒總覽",
                "url": "../news/20261124-depression-neuro-rehab-guide.html",
                "core_conclusion": "統整高效工作者的臨床鑑別、大腦硬體代謝修復與心理身份重塑三大工程，將大腦視作高能耗決策硬體進行分階段除錯，協助決策者依生理狀態精準定位介入切入點。",
                "indicators": [
                    { "label": "核心架構", "value": "鑑別→硬體→心智" },
                    { "label": "防護節律", "value": "25+3 低耗工作流" },
                    { "label": "專題定位", "value": "三部曲總覽" }
                ],
                "h2_pillars": [
                    { "id": "chapter-0", "title": "執行摘要：核心事件的 5W1H 認知架構", "h3_details": [] },
                    { "id": "第一章-基礎鑑別與臨床分級", "title": "第一章：基礎鑑別與臨床分級", "h3_details": [] },
                    { "id": "第三章-大腦硬體復健與日常介入工程", "title": "第三章：大腦硬體復健與日常介入工程", "h3_details": [] }
                ]
            },
            {
                "id": "20261124-depression-neurobiology-inflammation-anhedonia",
                "pillar": "neuro-cognitive",
                "badge": "深度研報",
                "date": "2026-11-24",
                "title": "[NEURO] 慢性發炎劫持快樂迴路 × IDO 路徑與高功能斷崖失能",
                "url": "../news/20261124-depression-neurobiology-inflammation-anhedonia.html",
                "core_conclusion": "揭示高功能工作者的認知崩盤並非缺乏毅力，而是發炎細胞因子活化 IDO 酵素、透過犬尿氨酸路徑將色胺酸轉為神經毒素喹啉酸，導致前額葉失靈與微笑憂鬱者斷崖式失能。",
                "indicators": [
                    { "label": "核心路徑", "value": "IDO 犬尿氨酸劫持" },
                    { "label": "隱蔽警訊", "value": "微笑憂鬱代償" },
                    { "label": "神經毒素", "value": "喹啉酸累積" }
                ],
                "h2_pillars": [
                    { "id": "chapter-0", "title": "執行摘要：核心事件的 5W1H 認知架構", "h3_details": [] },
                    { "id": "第一部-基礎鑑別與臨床分級", "title": "第一部：基礎鑑別與臨床分級", "h3_details": [] },
                    { "id": "第二部-生理與神經生物學底層機制", "title": "第二部：生理與神經生物學底層機制", "h3_details": [] }
                ]
            },
            {
                "id": "20261124-brain-hardware-rehab-bdnf-workflow",
                "pillar": "neuro-cognitive",
                "badge": "深度研報",
                "date": "2026-11-24",
                "title": "[NEURO] 大腦硬體復健 × 70% 控糖與 BDNF 三階段",
                "url": "../news/20261124-brain-hardware-rehab-bdnf-workflow.html",
                "core_conclusion": "嚴守「先降發炎、再長突觸、最後鍛鍊控制力」生物學次序：結合進食控糖、全黑睡眠啟動神經膠淋巴排毒、高劑量 EPA 與 Zone 2 有氧刺激 BDNF，搭配 25+3 嵌入式節律保護前額葉。",
                "indicators": [
                    { "label": "代謝控糖", "value": "骨骼肌吸糖 70%+" },
                    { "label": "修復次序", "value": "滅火→BDNF→控制" },
                    { "label": "節律協議", "value": "25+3 冷啟動" }
                ],
                "h2_pillars": [
                    { "id": "chapter-0", "title": "執行摘要：核心事件的 5W1H 認知架構", "h3_details": [] },
                    { "id": "第一部-代謝重置-抗發炎飲食與零光害睡眠防線", "title": "第一部：代謝重置與零光害睡眠防線", "h3_details": [] },
                    { "id": "第三部-融入工作與學習的嵌入式訓練法", "title": "第三部：25+3 嵌入式訓練法", "h3_details": [] }
                ]
            },
            {
                "id": "20261124-mental-identity-rehab-anhedonia-recovery",
                "pillar": "neuro-cognitive",
                "badge": "深度研報",
                "date": "2026-11-24",
                "title": "[NEURO] 問題外化打破疾病認同 × 四階段校準多巴胺 D2 基線",
                "url": "../news/20261124-mental-identity-rehab-anhedonia-recovery.html",
                "core_conclusion": "在神經發炎降溫後重構心智軟體：以敘事外化與兩分鐘微習慣剝離負向自我認同，並依「感官喚醒→微光存摺→掌握感行為激活→數位斷食」四階段重建多巴胺 D2 受體基線。",
                "indicators": [
                    { "label": "認知解離", "value": "問題外化 + 微習慣" },
                    { "label": "獎賞校準", "value": "Anhedonia 四階段" },
                    { "label": "行為原則", "value": "掌握感優於愉悅感" }
                ],
                "h2_pillars": [
                    { "id": "chapter-0", "title": "執行摘要：核心事件的 5W1H 認知架構", "h3_details": [] },
                    { "id": "第一部-心理身份重塑-打破-我等於疾病-的認知枷鎖", "title": "第一部：問題外化打破疾病認同", "h3_details": [] },
                    { "id": "第三部-重建獲得快樂的能力-anhedonia-四階段復健", "title": "第三部：Anhedonia 四階段感官復健", "h3_details": [] }
                ]
            },
            {
                "id": "system1-vs-system2-cognitive-decision-comparison",
                "pillar": "neuro-cognitive",
                "badge": "橫向比較",
                "date": "2026-12-11",
                "title": "系統 1 vs. 系統 2 決策架構比較：神經基線與交易紀律對決",
                "url": "../post/system1-vs-system2-cognitive-decision-comparison.html",
                "core_conclusion": "前額葉系統 2 頻寬僅約 40 bits/s 且高度依賴控糖與睡眠排毒，強行對抗反應快 10 倍、損失厭惡 2.25 倍的系統 1 必於 14 天內透支；應先修復硬體基線，再以 21–66 天 F.E.A.R. 公式將 1R=0.5% 風控編譯為基底核反射。",
                "indicators": [
                    { "label": "算力對比", "value": "40 bits/s vs. 10x 威脅" },
                    { "label": "痛感權重", "value": "損失厭惡 2.25x" },
                    { "label": "固化週期", "value": "21–66 天 F.E.A.R." }
                ],
                "h2_pillars": [
                    { "id": "chapter-0-summary", "title": "執行摘要：雙系統架構 5W1H 認知矩陣", "h3_details": [] },
                    { "id": "1-算力頻寬與硬體權限對決-為何-40-bits-s-的思考腦注定敗給意志力透支", "title": "1. 算力頻寬與硬體權限對決", "h3_details": [] },
                    { "id": "2-神經生物學與代謝限制對決-發炎-血糖與睡眠如何決定系統-2-是否離線", "title": "2. 神經生物學與代謝限制對決", "h3_details": [] },
                    { "id": "4-雙系統協同工程實戰-如何把-21-66-天行為重編程與-1r-0-5-風控寫入肌肉記憶", "title": "4. 雙系統協同工程實戰", "h3_details": [] }
                ]
            },
            {
                "id": "crowd-manipulation-wall-street-illusion",
                "pillar": "crowd-reflexivity",
                "badge": "方法指南",
                "date": "2026-12-05",
                "title": "政治動員與華爾街輿論操縱：人性弱點、隱蔽洗腦與清醒者幻覺",
                "url": "../post/crowd-manipulation-wall-street-illusion.html",
                "core_conclusion": "揭露政治群眾動員與華爾街威科夫派發週期的結構同構性：從伯內斯工程學、FUD/FOMO 雙向夾擊到導引式自我發現，剖析為何被操縱者反而最堅信「自己是清醒少數」的認知悖論。",
                "indicators": [
                    { "label": "收割結構", "value": "威科夫四階段同構" },
                    { "label": "脆弱捷徑", "value": "5 種演化認知偏誤" },
                    { "label": "核心防禦", "value": "識別激勵結構" }
                ],
                "h2_pillars": [
                    { "id": "chapter-0-summary", "title": "執行摘要：核心事件的 5W1H 認知架構", "h3_details": [] },
                    { "id": "一-結構同構-政治動員與華爾街威科夫週期的四階段收割鏈", "title": "一、政治動員與威科夫週期四階段收割鏈", "h3_details": [] },
                    { "id": "二-人性脆弱面-操盤手如何收割演化基因裡的五種認知捷徑", "title": "二、操盤手收割的五種演化認知捷徑", "h3_details": [] },
                    { "id": "四-終極悖論-為什麼被操縱的群眾-反而最堅信-自己才是清醒的一群", "title": "四、終極悖論：清醒者幻覺機制", "h3_details": [] }
                ]
            },
            {
                "id": "beyond-brainwashing-exit-liquidity",
                "pillar": "crowd-reflexivity",
                "badge": "方法指南",
                "date": "2026-12-05",
                "title": "超越洗腦與群眾操縱——賽局共謀、退場流動性與系統反噬解剖",
                "url": "../post/beyond-brainwashing-exit-liquidity.html",
                "core_conclusion": "拆解 1929 自由火炬、2021 GME 與 2022 Terra/FTX 崩盤的底層賽局同構：為何 70% 暴跌測試與偏好偽裝會篩出高純度退場流動性，並建立機率校準與資產隔離兩道二階防線。",
                "indicators": [
                    { "label": "忠誠濾網", "value": "-70% 暴跌壓力測試" },
                    { "label": "賽局機制", "value": "選美賽局 + 偏好偽裝" },
                    { "label": "二階陷阱", "value": "反骨收割與觀眾俘獲" }
                ],
                "h2_pillars": [
                    { "id": "chapter-0-summary", "title": "執行摘要：核心事件的 5W1H 認知架構", "h3_details": [] },
                    { "id": "二-裝睡的共謀-凱因斯選美賽局與-偏好偽裝", "title": "二、凱因斯選美賽局與「偏好偽裝」", "h3_details": [] },
                    { "id": "四-退場流動性-的殘酷經濟學-為何-悲壯地輸掉-有時比-贏-更暴利", "title": "四、「退場流動性」的殘酷經濟學", "h3_details": [] }
                ]
            },
            {
                "id": "trading-strategies-ai-microstructure-edge",
                "pillar": "crowd-reflexivity",
                "badge": "方法指南",
                "date": "2026-10-26",
                "title": "AI 時代的市場共識崩塌與微觀博弈優勢構建",
                "url": "../post/trading-strategies-ai-microstructure-edge.html",
                "core_conclusion": "結合香農資訊熵與反共識思維：當 AI 資訊通脹使公開共識 Alpha 歸零並放大同質化踩踏時，真正的超額優勢來自辨識負 Gamma 順週期拋售引發的流動性斷層並提供非對稱流動性。",
                "indicators": [
                    { "label": "資訊體制", "value": "AI 同質化共識歸零" },
                    { "label": "微觀優勢", "value": "負 Gamma 斷層修復" },
                    { "label": "認知濾網", "value": "高熵反共識定價" }
                ],
                "h2_pillars": [
                    { "id": "chapter-0", "title": "執行摘要：核心事件的 5W1H 認知架構", "h3_details": [] },
                    { "id": "從同質化信息踩踏到流動性斷層修復的交易範式轉變", "title": "從同質化信息踩踏到流動性斷層修復", "h3_details": [] },
                    { "id": "三-微觀結構拆解-交易優勢的真正來源-the-edge", "title": "三、微觀結構拆解：交易優勢來源", "h3_details": [] }
                ]
            },
            {
                "id": "taiwan-election-strategy-psychology",
                "pillar": "crowd-reflexivity",
                "badge": "深度研報",
                "date": "2026-10-25",
                "title": "[TW-POL] 沈伯洋人設去極化 × 青鳥到小水滴的流體動員心理",
                "url": "../news/20261025-taiwan-election-strategy-psychology.html",
                "core_conclusion": "剖析當代政治傳播的群眾心理工程實戰：透過「外顯除魅、框架重組、跨界受審」搭建中間選民許可結構，並以符號原子化替換受損品牌標籤，完成支持者認同去污名化修復。",
                "indicators": [
                    { "label": "核心策略", "value": "外顯除魅 × 框架重組" },
                    { "label": "符號工程", "value": "高風險圖騰原子化" },
                    { "label": "觀察視角", "value": "社會心理與許可結構" }
                ],
                "h2_pillars": [
                    { "id": "chapter-0", "title": "執行摘要：核心事件的 5W1H 認知架構", "h3_details": [] },
                    { "id": "候選人個人設的去極化與符號重塑工程", "title": "候選人個人人設的去極化與符號重塑", "h3_details": [] },
                    { "id": "競選策略背後的社會心理學與群眾心理機制", "title": "競選策略背後的社會心理學機制", "h3_details": [] }
                ]
            }
        ]
    };

    if (typeof module !== 'undefined' && module.exports) {
        module.exports = TOPIC_MENTAL_MODELS_COT_DATA;
    } else {
        root.TOPIC_MENTAL_MODELS_COT_DATA = TOPIC_MENTAL_MODELS_COT_DATA;
    }
})(typeof window !== 'undefined' ? window : this);
