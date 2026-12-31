/**
 * apps/cot-studio/cot-studio.js
 * 思考鏈分析工作台 (Interactive CoT Studio) 核心引擎
 * 支援多主題切換、三種提示詞架構（精簡論點、完整階層樹、紅隊壓力測試）與單篇研報論點複製
 * Zero-Build / Pure Vanilla JS / Dark-Mode Ready / No-Emoji Style Guide Compliant
 */

(function () {
    'use strict';

    const SITE_BASE_URL = 'https://masonyang-blog.github.io';
    const PILLAR_TO_DIM = {
        // AI
        silicon: 'I', power: 'I', capital: 'II', agent: 'III',
        // Winter / Macro
        rates: 'I', geopolitics: 'II', 'hard-assets': 'III',
        // Crypto
        btc: 'I', 'l1-infra': 'I', rwa: 'II', defai: 'III',
        // US Equities
        valuation: 'I', 'ai-saas': 'II', 'fintech-ugc': 'II', 'space-frontier': 'III',
        // Strategies & Tools
        'equities-dcf': 'I', 'options-vol': 'II', 'macro-futures': 'II', workstations: 'III'
    };

    // 6 大主題宣告式 SSOT 註冊表
    const TOPIC_CONFIG = [
        {
            key: 'winter',
            label: '凜冬將至 (Winter Is Coming)',
            shortLabel: '凜冬將至',
            globalVar: 'TOPIC_WINTER_COT_DATA',
            scriptSrc: '../../assets/js/topics/topic-winter-cot-data.js',
            hubUrl: 'post/topic-winter-is-coming.html',
            badgeClass: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
            dimTitles: {
                I: 'Phase I：宏觀底層與定價錨重設 (通膨陷阱、美債崩盤與實質利率博弈)',
                II: 'Phase II：估值崩解與極端擁擠清算 (跨市場去槓桿、流動性收縮與地緣衝擊)',
                III: 'Phase III：板塊狙擊與資產重構戰略 (硬資產防禦、能源基建與避險配置)'
            }
        },
        {
            key: 'crypto',
            label: '加密貨幣與 Web3 (Crypto & Web3)',
            shortLabel: 'Crypto & Web3',
            globalVar: 'TOPIC_CRYPTO_COT_DATA',
            scriptSrc: '../../assets/js/topics/topic-crypto-cot-data.js',
            hubUrl: 'post/topic-crypto.html',
            badgeClass: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
            dimTitles: {
                I: 'Phase I：核心公鏈與價值基石 (BTC 主權儲備、ETH 結算層與高並發 L1 基建)',
                II: 'Phase II：機構級 RWA、穩定幣與金融基建 (美債上鏈、合規託管與跨鏈結算)',
                III: 'Phase III：機器原生經濟、去中心化 AI 與鏈上安全 (DeFAI、x402 與安全防護)'
            }
        },
        {
            key: 'ai',
            label: 'AI 算力與機器經濟 (AI Economy)',
            shortLabel: 'AI 算力經濟',
            globalVar: 'TOPIC_AI_COT_DATA',
            fallbackGlobalVar: 'TOPIC_AI_ECONOMY_COT_DATA',
            scriptSrc: '../../assets/js/topics/topic-ai-cot-data.js',
            hubUrl: 'post/topic-ai-economy.html',
            badgeClass: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
            dimTitles: {
                I: 'Phase I：物理邊界、能源電網與硬核資產定價 (矽基晶片、變壓器交期與核電 PPA)',
                II: 'Phase II：金融化演進、資本開支與流動性傳導 (算力融資、CapEx ROI 與私募信貸)',
                III: 'Phase III：自主代理、機器商務與鏈上結算 (Agent 經濟、微支付與模型架構演進)'
            }
        },
        {
            key: 'gold',
            label: '黃金與法幣信用 (Gold & Currency)',
            shortLabel: '黃金與法幣信用',
            globalVar: 'TOPIC_GOLD_COT_DATA',
            scriptSrc: '../../assets/js/topics/topic-gold-cot-data.js',
            hubUrl: 'post/topic-gold-currency-crisis.html',
            badgeClass: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
            dimTitles: {
                I: 'Phase I：初見端倪與跨市場共振 (實質利率飆升、避險拋售、油金匯幣聯動)',
                II: 'Phase II：數據還原與週期診斷 (關稅衝擊、通膨預期逆轉、央行買盤與 AISC 成本)',
                III: 'Phase III：終局戰略部署 (法幣信用赤字、實體交割溢價與長期定價中樞)'
            }
        },
        {
            key: 'us-equities',
            label: '美股個股與估值重定價 (US Equities)',
            shortLabel: '美股估值',
            globalVar: 'TOPIC_US_EQUITIES_COT_DATA',
            scriptSrc: '../../assets/js/topics/topic-us-equities-cot-data.js',
            hubUrl: 'post/topic-us-equities.html',
            badgeClass: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
            dimTitles: {
                I: 'Phase I：美股估值框架與系統性回撤風險 (P/S 極限、流動性陷阱與崩盤邊界)',
                II: 'Phase II：AI-SaaS 分化、金融科技與 UGC 平台定價權 (Rule of 40、廣告引擎與商模重構)',
                III: 'Phase III：前沿航太與資本市場事件衝擊 (大型 IPO 抽血、估值破發與籌碼稀釋)'
            }
        },
        {
            key: 'strategies-tools',
            label: '投研策略與實戰工具 (Strategies & Tools)',
            shortLabel: '策略工具',
            globalVar: 'TOPIC_STRATEGIES_TOOLS_COT_DATA',
            scriptSrc: '../../assets/js/topics/topic-strategies-tools-cot-data.js',
            hubUrl: 'post/topic-strategies-tools.html',
            badgeClass: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
            dimTitles: {
                I: 'Phase I：基本面估值模型與系統化策略框架 (雙軌 DCF、同業對標與策略百科)',
                II: 'Phase II：期權波動率、GEX 微觀結構與跨市場量化 (Negative Gamma、CTA 與套利對沖)',
                III: 'Phase III：Zero-Build 互動投研工作站與實戰終端 (估值計算機、回測與決策管線)'
            }
        }
    ];

    const TOPIC_CONFIG_MAP = TOPIC_CONFIG.reduce((acc, cfg) => {
        acc[cfg.key] = cfg;
        return acc;
    }, {});

    const VALID_MODES = ['stress_test', 'detailed', 'concise', 'latest_conclusion', 'intent_unbundle'];
    const VALID_VIEWS = ['studio', 'matrix', 'archive'];

    function normalizeArticleKey(val) {
        if (!val) return '';
        return String(val).trim().replace(/^.*\//, '').replace(/\.html$/i, '').toLowerCase();
    }

    function estimateTokens(text) {
        if (!text) return 0;
        const str = String(text);
        const cjkMatches = str.match(/[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]/g);
        const cjkCount = cjkMatches ? cjkMatches.length : 0;
        const nonCjkCount = Math.max(0, str.length - cjkCount);
        return Math.ceil(cjkCount * 1.5 + nonCjkCount / 4);
    }

    function escapeHtmlAttr(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/["]/g, '&quot;');
    }

    function resolveDimension(art) {
        return (art && (art.dimension || PILLAR_TO_DIM[art.pillar])) || 'I';
    }

    function formatIndicators(ind) {
        if (!ind) return '';
        if (typeof ind === 'string') return ind.trim();
        if (Array.isArray(ind)) {
            return ind.map(i => (i && i.label ? `${i.label}: ${i.value || ''}` : '')).filter(Boolean).join('、');
        }
        return '';
    }

    // 系統 Toast 通知
    function showToast(message, duration = 3000) {
        let toast = document.getElementById('cot-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'cot-toast';
            toast.className = 'fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] px-5 py-3 rounded-2xl bg-slate-900/95 text-white text-xs sm:text-sm font-medium border border-teal-500/50 shadow-2xl backdrop-blur-md transition-all duration-300 opacity-0 translate-y-4 pointer-events-none flex items-center gap-2 font-mono';
            document.body.appendChild(toast);
        }
        toast.innerHTML = message;
        toast.classList.remove('opacity-0', 'translate-y-4', 'pointer-events-none');
        toast.classList.add('opacity-100', 'translate-y-0');

        clearTimeout(toast._timer);
        toast._timer = setTimeout(() => {
            toast.classList.remove('opacity-100', 'translate-y-0');
            toast.classList.add('opacity-0', 'translate-y-4', 'pointer-events-none');
        }, duration);
    }

    // 安全剪貼簿複製
    async function copyToClipboard(text, successMsg) {
        let success = false;
        if (navigator.clipboard && window.isSecureContext) {
            try {
                await navigator.clipboard.writeText(text);
                success = true;
            } catch (err) {
                console.warn('[CoT Studio] navigator.clipboard 失敗，降級至 execCommand:', err);
            }
        }
        if (!success) {
            try {
                const textArea = document.createElement('textarea');
                textArea.value = text;
                textArea.style.position = 'fixed';
                textArea.style.left = '-999999px';
                textArea.style.top = '-999999px';
                document.body.appendChild(textArea);
                textArea.focus();
                textArea.select();
                success = document.execCommand('copy');
                document.body.removeChild(textArea);
            } catch (err) {
                console.error('[CoT Studio] execCommand 複製失敗:', err);
            }
        }

        if (success) {
            showToast(successMsg || '已成功複製至剪貼簿！');
        } else {
            showToast('複製失敗，請手動複製文字內容');
        }
        return success;
    }

    // 取得絕對直達連結
    function getFullAnchorUrl(relUrl, anchorId) {
        const cleanRel = (relUrl || '').replace(/^\.\.\//, '');
        const base = `${SITE_BASE_URL}/${cleanRel}`;
        if (!anchorId) return base;
        return `${base}#${encodeURIComponent(anchorId)}`;
    }

    // 專題四大跨維度連鎖審查指令 SSOT
    const TOPIC_REDTEAM_DIRECTIVES = {
        winter: [
            '1. **【美債定價中樞 vs 科技高估值】**：檢驗 10Y/30Y 美債利率高企與負股權風險溢價 (ERP) 下，巨頭獲利與 AI 資本開支 ROI 遞減傳導。',
            '2. **【股債金幣四殺與被動去槓桿】**：檢驗單周全球流動性淨流出 4,500 億美元情境下，避險資產與風險資產同遭保證金追加清洗的臨界閾值。',
            '3. **【半導體做空週期與記憶體崩盤】**：檢驗 HBM 產能排擠與通用存儲跌價 12%-18% 週期中，做空時點的反向軋空風險。',
            '4. **【一二級估值倒掛與資產重構】**：Pre-IPO 獨角獸中位數 -79.4% 折價對一級資本召回枯竭傳導鏈，以及黃金主權信用定價抗脆弱保護。'
        ],
        crypto: [
            '1. **【主權儲備集中度 vs 託管單點故障】**：檢驗 Coinbase 單一實體託管 85% 現貨 ETF 規模下，極端去槓桿拋售與託管合規審查的單點踩踏風險。',
            '2. **【L2 流動性碎片化 vs 公鏈狀態膨脹】**：檢驗以太坊 Rollup 割裂與 Solana 億級日交易狀態膨脹對長週期驗證節點與去中心化安全的考驗。',
            '3. **【代幣化美債 (RWA) 利率週期反轉】**：在降息利差收窄情境下，ONDO/USDC 收益滑落對鏈上資金留存率衝擊與穩定幣合規凍結抗審查底線。',
            '4. **【去中心化 AI 算力泡沫 vs Agent 支付】**：TAO 子網真實商業價值捕獲，對照 x402 機器微支付協議在無許可自主交易下的防女巫與 AML 防禦極限。'
        ],
        ai: [
            '1. **【變壓器交期延誤 vs ASC 360 減損】**：檢驗 500kV 變壓器 160 週交期超晶片迭代週期下，稼動率跌破 70% 損益線觸發資本減損的臨界閾值。',
            '2. **【私募信貸高槓桿斷裂與 GPU 殘值】**：3 年矽基壽命 vs 8 年信貸久期錯配下，二手 GPU 折價 40%-60% 與 35% 非標基差對千億信貸的違約溢出效應。',
            '3. **【模型效能突破與能耗分流悖論】**：演算法能耗降 90% 與端側推理普及，究竟刺激總算力需求指數爆發，抑或過早刺破吉瓦級數據中心建設泡沫。',
            '4. **【自主 Agent 授權安全與機器商務】**：Google AP2 雙向 ZK 密碼學開銷與 x402 協議在應對高頻微交易女巫攻擊與廣域網 MFU 崩跌時的清算熔斷機制。'
        ],
        gold: [
            '1. **【實質利率高企 vs 央行購金非經濟買盤】**：美債實質收益率 2.5%+ 下，新興央行去美元化購金能否持續抵禦高息法幣資產拋壓，及去美元化飽和點。',
            '2. **【地緣能源通膨溢價消退與商品踩踏】**：若荷姆茲危機降溫原油回落，通膨預期降溫對金價實質購買力地板的侵蝕幅度與五大資產共振逆轉風險。',
            '3. **【紙黃金去槓桿 vs 實體交割擠兌】**：COMEX 投機多頭驟降與期現溢價 $45/oz 下，紐約/倫敦金庫交割能力極限與紙黃金/實體黃金定價脫鉤風險。',
            '4. **【數位黃金分流與 AISC 成本支撐】**：比特幣主權儲備化對實體黃金配置替代效應，及金礦 AISC $2,100/oz 成本地板在流動性通縮崩盤時的剛性支撐。'
        ],
        'us-equities': [
            '1. **【SaaS Rule of 40 分化 vs AI 席位定價權重構】**：在僅不到半數上市 SaaS 達標 Rule of 40 的高利率環境下，檢驗 AI Agent 替代傳統按席位收費對 EV/ARR 估值倍數的永久性壓縮與龍頭贏家通吃邊界。',
            '2. **【高估值科技股隱含預期 vs 流動性信貸轉折】**：針對 Palantir 等高倍數成長股與雙向網絡廣告平台，檢驗當信貸週期反轉或無風險利率維持高檔時，估值均值回歸與盈利增速下修的戴維斯雙殺臨界點。',
            '3. **【超大型 IPO 抽血效應與破發連鎖傳導】**：檢驗 SpaceX 等兆級/千億級 IPO 納入指數引發被動基金強制再平衡抽血、短期債務與股權稀釋對整體科技成長板塊流動性的外溢衝擊。',
            '4. **【代幣化金融與金融科技週期回撤邊界】**：檢驗 Coinbase 等新型金融基建在交易量萎縮與穩定幣利差收窄雙重夾擊下的 70% 週期回撤防禦力與淨利率底線。'
        ],
        'strategies-tools': [
            '1. **【Negative Gamma 與 GEX 微觀結構踩踏】**：在造市商處於負 Gamma 區間且 Vanna/Charm 效應疊加時，檢驗傳統單看隱含波動率 (IV) 模型的失效臨界點，以及程序化對沖放大單日流動性閃崩的傳導鏈。',
            '2. **【空頭擠壓、可轉債套利與機構擁擠度反噬】**：檢驗高空單比例與可轉債套利部位在極端事件下觸發強制回補 (Forced Covering) 時，微觀籌碼結構扭曲對基本面估值錨的短中期撕裂效應。',
            '3. **【動態雙軌 DCF 隱含預期偏差與終值敏感度】**：針對高波動科技龍頭與 AI 資料中心資產，檢驗 WACC 變動 100bps 與終端成長率假設微小偏移對內在估值區間的劇烈放大效應與安全邊際陷阱。',
            '4. **【跨市場量化策略擁擠與因子失效風險】**：檢驗 CTA 趨勢追蹤、期限結構展期套利與系統化期權賣方策略在跨資產相關性趨近 1 的極端風險事件 (Tail Risk) 中，保證金追繳與策略集體回撤的對沖極限。'
        ]
    };

    // 核心 CoT Studio 控制器
    class CoTStudioController {
        constructor() {
            this.currentTopic = 'winter';
            this.currentMode = 'stress_test'; // 預設紅隊模式，機構實戰性最高
            this.currentView = 'studio';      // 預設首屏聚焦 Prompt 工作台 (Phase 2.1)
            this.currentFilter = 'winter';    // 首屏僅載入當前主題，避免 6 檔同步阻塞
            this.recentOnly = false;          // 「最近更新」快篩開關 (Phase 2.2)
            this.includeMacroLedger = true;   // 預設於 Prompt 注入最新基準指標帳本
            this.includeCustomRedteam = true; // 跨篇自選 Prompt 是否附帶紅隊審查指令
            this.isPreviewingCustomPrompt = false;
            this.isCartOpen = false;
            this.targetArticleId = null;      // Atlas 深連結 ?article=<id> (Phase 2.3)
            this.datasets = {};
            this.articleMetaMap = new Map();  // core-articles-data.js Metadata Join 索引
            this.selectedArticles = new Map(); // 跨篇自選 Context 佇列
            this.currentPrompt = '';
            this._loadingPromises = {};
            this._topicLoadSeq = 0;
            this._filterLoadSeq = 0;
            this._allLoaded = false;
        }

        async init() {
            // 同步讀取任何已預載於 window 或 inline script 的資料集（保留 Node.js 測試與向下相容）
            this.loadDatasets();
            this.loadArticleMetadata();

            // 解析 URL Query (?topic=&mode=&view=&article=)
            let explicitView = false;
            if (typeof window !== 'undefined' && window.location) {
                const urlParams = new URLSearchParams(window.location.search || '');
                const topicParam = urlParams.get('topic');
                if (topicParam && TOPIC_CONFIG_MAP[topicParam]) {
                    this.currentTopic = topicParam;
                    this.currentFilter = topicParam;
                }
                const modeParam = urlParams.get('mode');
                if (modeParam && VALID_MODES.includes(modeParam)) {
                    this.currentMode = modeParam;
                }
                const viewParam = urlParams.get('view');
                if (viewParam && VALID_VIEWS.includes(viewParam)) {
                    this.currentView = viewParam;
                    explicitView = true;
                }
                const articleParam = urlParams.get('article');
                if (articleParam && articleParam.trim()) {
                    this.targetArticleId = articleParam.trim();
                    if (!explicitView) {
                        this.currentView = 'matrix';
                    }
                }
            }

            // 動態渲染 6 大主題按鈕與矩陣篩選按鈕
            this.renderTopicButtons();
            this.renderMatrixFilterButtons();
            this.bindEvents();
            this.setView(this.currentView, false);
            this.updateTopicUI(this.currentTopic);
            this.updateModeUI(this.currentMode);

            // 若當前主題尚未載入（瀏覽器端按需動態載入），先顯示骨架並注入腳本
            if (!this.datasets[this.currentTopic]) {
                this.showLoadingState(this.currentTopic);
                await this.loadTopicDataset(this.currentTopic);
            }

            // 若有 ?article=<id> 深連結，自動定位並跨專題搜尋
            if (this.targetArticleId) {
                await this.resolveDeepLinkArticle();
            }

            this.updateTopicUI(this.currentTopic);
            this.updateMacroLedgerToggleUI();
            this.renderMacroLedgerCards(this.currentTopic);
            this.updatePrompt();
            this.renderArticlesMatrix(this.currentFilter);
            this.renderFullHierarchyArchive(this.currentFilter);
            this.renderContextBuilder();

            if (this.targetArticleId) {
                this.highlightAndScrollArticle(this.targetArticleId);
            }
        }

        // 建立 core-articles-data.js Metadata 輕量索引（Join modified / updateNote / tags）
        loadArticleMetadata() {
            this.articleMetaMap.clear();
            const raw = (typeof window !== 'undefined' && Array.isArray(window._ARTICLES_RAW))
                ? window._ARTICLES_RAW
                : [];
            raw.forEach(item => {
                if (!item) return;
                if (item.id) {
                    this.articleMetaMap.set(String(item.id).toLowerCase(), item);
                }
                if (item.link) {
                    const slug = normalizeArticleKey(item.link);
                    if (slug && !this.articleMetaMap.has(slug)) {
                        this.articleMetaMap.set(slug, item);
                    }
                }
            });
        }

        getArticleMeta(art) {
            if (!art) return null;
            if (art.id) {
                const byId = this.articleMetaMap.get(String(art.id).toLowerCase());
                if (byId) return byId;
            }
            if (art.url) {
                const byUrl = this.articleMetaMap.get(normalizeArticleKey(art.url));
                if (byUrl) return byUrl;
            }
            return null;
        }

        // 同步掃描全域已存在的資料集（供 Node.js Headless 測試與已預載情境使用）
        loadDatasets() {
            TOPIC_CONFIG.forEach(cfg => {
                if (this.datasets[cfg.key]) return;
                if (typeof window !== 'undefined') {
                    if (window[cfg.globalVar]) {
                        this.datasets[cfg.key] = window[cfg.globalVar];
                        return;
                    }
                    if (cfg.fallbackGlobalVar && window[cfg.fallbackGlobalVar]) {
                        this.datasets[cfg.key] = window[cfg.fallbackGlobalVar];
                        return;
                    }
                }
                if (typeof document !== 'undefined' && document.getElementById) {
                    const inlineScript = document.getElementById(`dataset-${cfg.key}`);
                    if (inlineScript && inlineScript.textContent) {
                        try {
                            this.datasets[cfg.key] = JSON.parse(inlineScript.textContent);
                        } catch (e) {
                            console.error(`[CoT Studio] 解析 ${cfg.key} 資料失敗:`, e);
                        }
                    }
                }
            });
        }

        // 按需動態載入單一主題資料檔（含 Promise 去重與記憶體快取）
        loadTopicDataset(topicKey) {
            const cfg = TOPIC_CONFIG_MAP[topicKey];
            if (!cfg) return Promise.resolve(null);

            if (this.datasets[topicKey]) {
                return Promise.resolve(this.datasets[topicKey]);
            }

            // 再次檢查全域變數（例如外部腳本剛載入完成）
            if (typeof window !== 'undefined') {
                const existing = window[cfg.globalVar] || (cfg.fallbackGlobalVar && window[cfg.fallbackGlobalVar]);
                if (existing) {
                    this.datasets[topicKey] = existing;
                    this.updateTopicCountBadges();
                    return Promise.resolve(existing);
                }
            }

            // Node.js 無 DOM 環境優雅降級
            if (typeof document === 'undefined' || !document.createElement || !document.head) {
                return Promise.resolve(this.datasets[topicKey] || null);
            }

            if (this._loadingPromises[topicKey]) {
                return this._loadingPromises[topicKey];
            }

            const promise = new Promise((resolve, reject) => {
                const script = document.createElement('script');
                script.src = cfg.scriptSrc;
                script.async = true;
                script.setAttribute('data-cot-topic', topicKey);

                script.onload = () => {
                    const loaded = (typeof window !== 'undefined')
                        ? (window[cfg.globalVar] || (cfg.fallbackGlobalVar && window[cfg.fallbackGlobalVar]))
                        : null;
                    if (loaded) {
                        this.datasets[topicKey] = loaded;
                        this.updateTopicCountBadges();
                        resolve(loaded);
                    } else {
                        reject(new Error(`[CoT Studio] 腳本已載入但找不到全域變數 ${cfg.globalVar}`));
                    }
                    delete this._loadingPromises[topicKey];
                };

                script.onerror = () => {
                    delete this._loadingPromises[topicKey];
                    reject(new Error(`[CoT Studio] 載入專題資料失敗：${cfg.scriptSrc}`));
                };

                document.head.appendChild(script);
            }).catch(err => {
                console.error(err);
                showToast(`載入「${cfg.shortLabel}」專題資料失敗，請稍後重試`);
                return null;
            });

            this._loadingPromises[topicKey] = promise;
            return promise;
        }

        // 按需載入全部 6 大主題（僅於切換「全部收錄研報」時觸發）
        async loadAllTopicDatasets() {
            if (this._allLoaded) return;
            await Promise.all(TOPIC_CONFIG.map(cfg => this.loadTopicDataset(cfg.key)));
            this._allLoaded = TOPIC_CONFIG.every(cfg => Boolean(this.datasets[cfg.key]));
            this.updateTopicCountBadges();
        }

        // URL Query (?topic=&mode=&view=&article=) 雙向同步
        syncUrlParams() {
            if (typeof window === 'undefined' || !window.history || !window.history.replaceState || !window.location) {
                return;
            }
            try {
                const url = new URL(window.location.href);
                url.searchParams.set('topic', this.currentTopic);
                url.searchParams.set('mode', this.currentMode);
                url.searchParams.set('view', this.currentView);
                if (this.targetArticleId) {
                    url.searchParams.set('article', this.targetArticleId);
                } else {
                    url.searchParams.delete('article');
                }
                window.history.replaceState({}, '', url.toString());
            } catch (e) {
                // file:// 協定下部分瀏覽器可能限制 replaceState，靜默降級
            }
        }

        // 切換 3 大主視圖 (studio | matrix | archive)
        setView(view, syncUrl = true) {
            if (!VALID_VIEWS.includes(view)) return;
            this.currentView = view;

            if (typeof document !== 'undefined') {
                document.querySelectorAll('.cot-view-tab').forEach(btn => {
                    const target = btn.getAttribute('data-view-target');
                    const isActive = target === view;
                    btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
                    btn.classList.toggle('bg-teal-600', isActive);
                    btn.classList.toggle('text-white', isActive);
                    btn.classList.toggle('font-semibold', isActive);
                    btn.classList.toggle('shadow-md', isActive);
                    btn.classList.toggle('shadow-teal-500/20', isActive);
                    btn.classList.toggle('text-slate-400', !isActive);
                    btn.classList.toggle('font-medium', !isActive);
                    btn.classList.toggle('hover:text-white', !isActive);
                    btn.classList.toggle('hover:bg-slate-800/80', !isActive);
                });

                const studioPanel = document.getElementById('view-panel-studio');
                const matrixPanel = document.getElementById('view-panel-matrix');
                const archivePanel = document.getElementById('view-panel-archive');
                const repoFilterBar = document.getElementById('cot-repo-filter-bar');
                const matrixBatchControls = document.getElementById('matrix-batch-controls');

                if (studioPanel) studioPanel.classList.toggle('hidden', view !== 'studio');
                if (matrixPanel) matrixPanel.classList.toggle('hidden', view !== 'matrix');
                if (archivePanel) archivePanel.classList.toggle('hidden', view !== 'archive');
                if (repoFilterBar) repoFilterBar.classList.toggle('hidden', view === 'studio');
                if (matrixBatchControls) matrixBatchControls.classList.toggle('hidden', view !== 'matrix');
            }

            if (syncUrl) {
                this.syncUrlParams();
            }
        }

        // 動態渲染 6 大主題切換按鈕
        renderTopicButtons() {
            const container = document.getElementById('topic-selector-buttons');
            if (!container) return;

            const labelHtml = '<span class="text-xs font-semibold text-slate-400 mr-1">選擇主題：</span>';
            const btnsHtml = TOPIC_CONFIG.map(cfg => {
                const data = this.datasets[cfg.key];
                const countText = data && Array.isArray(data.articles) ? `${data.articles.length}篇` : '按需';
                return `
                    <button type="button" data-topic-target="${cfg.key}" class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all bg-slate-800/80 text-slate-300 hover:bg-slate-750 hover:text-white border border-slate-700/60 flex items-center gap-2">
                        <span>${cfg.label}</span>
                        <span data-topic-count="${cfg.key}" class="px-1.5 py-0.5 rounded-full bg-slate-700 text-[10px] font-mono">${countText}</span>
                    </button>
                `;
            }).join('');

            container.innerHTML = labelHtml + btnsHtml;
        }

        // 動態渲染矩陣分類篩選按鈕
        renderMatrixFilterButtons() {
            const container = document.getElementById('matrix-filter-buttons');
            if (!container) return;

            const labelHtml = '<span class="text-xs font-semibold text-slate-400 mr-1">專題篩選：</span>';
            const allBtnHtml = `
                <button type="button" data-filter-target="all" class="matrix-filter-btn px-3 py-1.5 rounded-xl text-xs font-medium transition-all bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-750 border border-slate-700/60 flex items-center gap-1.5">
                    <span>全部收錄研報</span>
                    <span class="px-1.5 py-0.2 rounded-full bg-slate-700 text-[10px] font-mono text-slate-300" id="filter-count-all">載入全部</span>
                </button>
            `;
            const topicBtnsHtml = TOPIC_CONFIG.map(cfg => {
                const data = this.datasets[cfg.key];
                const countText = data && Array.isArray(data.articles) ? String(data.articles.length) : '·';
                return `
                    <button type="button" data-filter-target="${cfg.key}" class="matrix-filter-btn px-3 py-1.5 rounded-xl text-xs font-medium transition-all bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-750 border border-slate-700/60 flex items-center gap-1.5">
                        <span>${cfg.shortLabel}</span>
                        <span class="px-1.5 py-0.2 rounded-full bg-slate-700 text-[10px] font-mono text-slate-300" id="filter-count-${cfg.key}">${countText}</span>
                    </button>
                `;
            }).join('');

            container.innerHTML = labelHtml + allBtnHtml + topicBtnsHtml;
        }

        // 同步更新各主題按鈕與篩選按鈕上的篇數徽章
        updateTopicCountBadges() {
            let loadedTotal = 0;
            let loadedTopics = 0;

            TOPIC_CONFIG.forEach(cfg => {
                const data = this.datasets[cfg.key];
                const count = data && Array.isArray(data.articles) ? data.articles.length : null;
                if (count !== null) {
                    loadedTotal += count;
                    loadedTopics++;
                }

                const topicCountEl = document.querySelector(`[data-topic-count="${cfg.key}"]`);
                if (topicCountEl && count !== null) {
                    topicCountEl.textContent = `${count}篇`;
                }

                const filterCountEl = document.getElementById(`filter-count-${cfg.key}`);
                if (filterCountEl && count !== null) {
                    filterCountEl.textContent = String(count);
                }
            });

            const allCountEl = document.getElementById('filter-count-all');
            if (allCountEl) {
                allCountEl.textContent = (loadedTopics === TOPIC_CONFIG.length)
                    ? String(loadedTotal)
                    : `${loadedTotal}+`;
            }

            const repoBadgeEl = document.getElementById('repo-total-badge');
            if (repoBadgeEl) {
                repoBadgeEl.textContent = (loadedTopics === TOPIC_CONFIG.length)
                    ? `Multi-Topic CoT Repository (${TOPIC_CONFIG.length} Topics · ${loadedTotal} Reports)`
                    : `Multi-Topic CoT Repository (${TOPIC_CONFIG.length} Topics · 按需載入)`;
            }
        }

        // 顯示載入中骨架狀態
        showLoadingState(topicKey) {
            const cfg = TOPIC_CONFIG_MAP[topicKey];
            const label = cfg ? cfg.label : topicKey;

            const outputEl = document.getElementById('cot-prompt-output');
            if (outputEl) {
                outputEl.textContent = `# 正在按需載入【${label}】專題思考鏈資料庫...\n> Zero-Build 動態模組載入中，請稍候...`;
            }

            const statsEl = document.getElementById('cot-prompt-stats');
            if (statsEl) {
                statsEl.textContent = '載入中...';
            }

            const cardsContainer = document.getElementById('cot-macro-ledger-cards');
            if (cardsContainer) {
                cardsContainer.innerHTML = Array.from({ length: 4 }).map(() => `
                    <div class="p-3.5 sm:p-4 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-lg animate-pulse">
                        <div class="h-3 w-24 bg-slate-800 rounded mb-2"></div>
                        <div class="h-5 w-32 bg-slate-800 rounded mb-2"></div>
                        <div class="h-3 w-full bg-slate-800/70 rounded"></div>
                    </div>
                `).join('');
            }
        }

        // 動態渲染當前主題之最新基準指標帳本卡片（無內部治理欄位）
        renderMacroLedgerCards(topicKey) {
            const container = document.getElementById('cot-macro-ledger-cards');
            if (!container) return;

            const data = this.datasets[topicKey];
            const ledger = (data && Array.isArray(data.macro_ledger)) ? data.macro_ledger : [];

            if (ledger.length === 0) {
                container.innerHTML = '';
                container.classList.add('hidden');
                return;
            }

            container.classList.remove('hidden');
            const statusColorMap = {
                triggered: 'text-rose-400',
                warning: 'text-amber-400',
                normal: 'text-teal-400'
            };

            container.innerHTML = ledger.slice(0, 4).map(item => {
                const valueClass = statusColorMap[item.status] || 'text-teal-400';
                return `
                    <div class="p-3.5 sm:p-4 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-lg backdrop-blur-sm">
                        <div class="flex items-center justify-between gap-2 mb-1">
                            <span class="text-[11px] font-mono text-slate-400 truncate" title="${item.name || ''}">${item.name || ''}</span>
                            ${item.updated_at ? `<span class="text-[10px] font-mono text-slate-500 shrink-0">${item.updated_at}</span>` : ''}
                        </div>
                        <div class="text-base sm:text-lg font-bold font-mono ${valueClass} truncate" title="${item.current || ''}">${item.current || '—'}</div>
                        <div class="text-[11px] text-slate-400 mt-1 truncate" title="${item.baseline || item.note || ''}">${item.baseline || item.note || ''}</div>
                    </div>
                `;
            }).join('');
        }

        // 更新 macro_ledger 開關狀態（若該主題無資料則優雅降級提示）
        updateMacroLedgerToggleUI() {
            const wrapper = document.getElementById('toggle-macro-ledger-wrapper');
            const checkbox = document.getElementById('toggle-macro-ledger');
            const statusText = document.getElementById('macro-ledger-toggle-status');
            const data = this.datasets[this.currentTopic];
            const hasLedger = Boolean(data && Array.isArray(data.macro_ledger) && data.macro_ledger.length > 0);

            if (checkbox) {
                checkbox.checked = this.includeMacroLedger && hasLedger;
                checkbox.disabled = !hasLedger;
            }
            if (wrapper) {
                wrapper.classList.toggle('opacity-50', !hasLedger);
            }
            if (statusText) {
                statusText.textContent = hasLedger
                    ? `(${data.macro_ledger.length} 項實證指標)`
                    : '(本主題無基準指標)';
            }
        }

        // 切換主題（含競態序號防護與按需動態載入）
        async selectTopic(topicKey) {
            if (!TOPIC_CONFIG_MAP[topicKey]) return;
            const seq = ++this._topicLoadSeq;
            this.currentTopic = topicKey;
            this.targetArticleId = null;
            this.isPreviewingCustomPrompt = false;
            this.updateCustomPromptBanner();
            this.updateTopicUI(topicKey);
            this.syncUrlParams();

            if (!this.datasets[topicKey]) {
                this.showLoadingState(topicKey);
                await this.loadTopicDataset(topicKey);
            }
            // 若在非同步載入期間使用者已點選其他主題，忽略過期回傳
            if (seq !== this._topicLoadSeq) return;

            this.updateTopicUI(topicKey);
            this.updateMacroLedgerToggleUI();
            this.renderMacroLedgerCards(topicKey);
            this.updatePrompt();
            await this.setMatrixFilter(topicKey);
        }

        bindEvents() {
            // 主視圖 3 分頁切換 (Phase 2.1)
            document.querySelectorAll('.cot-view-tab').forEach(btn => {
                btn.addEventListener('click', () => {
                    const view = btn.getAttribute('data-view-target');
                    if (view && VALID_VIEWS.includes(view)) {
                        this.setView(view, true);
                    }
                });
            });

            // 跨篇自選佇列展開/收合按鈕
            const toggleCartBtn = document.getElementById('btn-toggle-context-cart');
            if (toggleCartBtn) {
                toggleCartBtn.addEventListener('click', () => {
                    this.isCartOpen = !this.isCartOpen;
                    this.renderContextBuilder();
                });
            }

            // 「最近更新」快篩按鈕 (Phase 2.2)
            const recentBtn = document.getElementById('btn-filter-recent');
            if (recentBtn) {
                recentBtn.addEventListener('click', () => {
                    this.toggleRecentFilter();
                });
            }

            // Context Builder 控制項 (Phase 2.2)
            const ctxRedteamToggle = document.getElementById('ctx-include-redteam');
            if (ctxRedteamToggle) {
                ctxRedteamToggle.addEventListener('change', () => {
                    this.includeCustomRedteam = Boolean(ctxRedteamToggle.checked);
                    this.renderContextBuilder();
                    if (this.isPreviewingCustomPrompt) {
                        this.previewCustomContextPrompt(false);
                    }
                });
            }

            const copyCustomBtn = document.getElementById('btn-copy-custom-prompt');
            if (copyCustomBtn) {
                copyCustomBtn.addEventListener('click', () => {
                    if (this.selectedArticles.size === 0) {
                        showToast('請先勾選至少 1 篇研報加入佇列');
                        return;
                    }
                    const prompt = this.buildCustomContextPrompt();
                    copyToClipboard(prompt, `已複製跨篇自選 Context Prompt（共 ${this.selectedArticles.size} 篇，~${estimateTokens(prompt).toLocaleString()} tokens）！`);
                });
            }

            const previewCustomBtn = document.getElementById('btn-preview-custom-prompt');
            if (previewCustomBtn) {
                previewCustomBtn.addEventListener('click', () => {
                    if (this.selectedArticles.size === 0) {
                        showToast('請先勾選至少 1 篇研報加入佇列');
                        return;
                    }
                    this.previewCustomContextPrompt(true);
                });
            }

            const clearCartBtn = document.getElementById('btn-clear-custom-cart');
            if (clearCartBtn) {
                clearCartBtn.addEventListener('click', () => {
                    this.clearArticleSelection();
                });
            }

            const exitCustomBtn = document.getElementById('btn-exit-custom-prompt');
            if (exitCustomBtn) {
                exitCustomBtn.addEventListener('click', () => {
                    this.exitCustomPromptPreview();
                });
            }

            // 主題切換按鈕（事件委派支援動態渲染）
            const topicContainer = document.getElementById('topic-selector-buttons');
            if (topicContainer) {
                topicContainer.addEventListener('click', (e) => {
                    const btn = e.target && e.target.closest ? e.target.closest('[data-topic-target]') : null;
                    if (!btn) return;
                    const topic = btn.getAttribute('data-topic-target');
                    if (topic) {
                        this.selectTopic(topic);
                    }
                });
            }

            // 模式切換按鈕
            document.querySelectorAll('[data-mode-target]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const mode = btn.getAttribute('data-mode-target');
                    if (mode && VALID_MODES.includes(mode)) {
                        this.currentMode = mode;
                        this.isPreviewingCustomPrompt = false;
                        this.updateCustomPromptBanner();
                        this.updateModeUI(mode);
                        this.syncUrlParams();
                        this.updatePrompt();
                    }
                });
            });

            // 附帶最新基準指標帳本 (macro_ledger) 開關
            const ledgerToggle = document.getElementById('toggle-macro-ledger');
            if (ledgerToggle) {
                ledgerToggle.addEventListener('change', () => {
                    this.includeMacroLedger = Boolean(ledgerToggle.checked);
                    if (this.isPreviewingCustomPrompt) {
                        this.previewCustomContextPrompt(false);
                    } else {
                        this.updatePrompt();
                    }
                    this.renderContextBuilder();
                });
            }

            // 一鍵複製 Prompt
            const copyBtn = document.getElementById('btn-copy-prompt');
            if (copyBtn) {
                copyBtn.addEventListener('click', () => {
                    if (this.currentPrompt) {
                        copyToClipboard(this.currentPrompt, '已成功複製思考鏈 (CoT) 提示詞至剪貼簿！');
                    }
                });
            }

            // 下載 Markdown 檔案
            const downloadBtn = document.getElementById('btn-download-prompt');
            if (downloadBtn) {
                downloadBtn.addEventListener('click', () => {
                    this.downloadPromptMarkdown();
                });
            }

            // 矩陣分類篩選按鈕（事件委派支援動態渲染）
            const filterContainer = document.getElementById('matrix-filter-buttons');
            if (filterContainer) {
                filterContainer.addEventListener('click', (e) => {
                    const btn = e.target && e.target.closest ? e.target.closest('.matrix-filter-btn') : null;
                    if (!btn) return;
                    const filter = btn.getAttribute('data-filter-target') || 'all';
                    this.setMatrixFilter(filter);
                });
            }

            // 批次展開 / 收合所有論點樹
            const expandAllBtn = document.getElementById('btn-expand-all-cards');
            if (expandAllBtn) {
                expandAllBtn.addEventListener('click', () => this.toggleAllTrees(true));
            }
            const collapseAllBtn = document.getElementById('btn-collapse-all-cards');
            if (collapseAllBtn) {
                collapseAllBtn.addEventListener('click', () => this.toggleAllTrees(false));
            }

            // 批次展開 / 收合底端階層樹檔案庫
            const expandAllArchiveBtn = document.getElementById('btn-expand-all-archive');
            if (expandAllArchiveBtn) {
                expandAllArchiveBtn.addEventListener('click', () => this.toggleAllArchiveTrees(true));
            }
            const collapseAllArchiveBtn = document.getElementById('btn-collapse-all-archive');
            if (collapseAllArchiveBtn) {
                collapseAllArchiveBtn.addEventListener('click', () => this.toggleAllArchiveTrees(false));
            }

            // 批次按最新時間倒序複製全部文章論點
            const copyAllArchiveBtn = document.getElementById('btn-copy-all-archive-chrono');
            if (copyAllArchiveBtn) {
                copyAllArchiveBtn.addEventListener('click', () => this.copyAllArchiveChrono());
            }
        }

        async setMatrixFilter(filter) {
            const seq = ++this._filterLoadSeq;
            this.currentFilter = filter;

            const container = document.getElementById('articles-matrix-container');
            if (filter === 'all' && !this._allLoaded) {
                if (container) {
                    container.innerHTML = `<div class="col-span-full p-8 text-center text-slate-400 font-mono animate-pulse">正在按需載入全站 6 大專題研報資料庫...</div>`;
                }
                await this.loadAllTopicDatasets();
            } else if (filter !== 'all' && !this.datasets[filter]) {
                if (container) {
                    container.innerHTML = `<div class="col-span-full p-8 text-center text-slate-400 font-mono animate-pulse">正在按需載入專題研報資料...</div>`;
                }
                await this.loadTopicDataset(filter);
            }

            if (seq !== this._filterLoadSeq) return;
            this.renderArticlesMatrix(filter);
            this.renderFullHierarchyArchive(filter);
        }

        toggleAllTrees(expand) {
            document.querySelectorAll('.card-tree-body').forEach(body => {
                body.classList.toggle('hidden', !expand);
            });
            document.querySelectorAll('.card-tree-icon').forEach(icon => {
                icon.classList.toggle('rotate-180', expand);
            });
            showToast(expand ? '已展開所有卡片之論點階層樹' : '已收合所有卡片之論點階層樹');
        }

        toggleAllArchiveTrees(expand) {
            document.querySelectorAll('.archive-tree-body').forEach(body => {
                body.classList.toggle('hidden', !expand);
            });
            document.querySelectorAll('.archive-tree-icon').forEach(icon => {
                icon.classList.toggle('rotate-180', expand);
            });
            showToast(expand ? '已展開所有專題之階層樹目錄' : '已收合所有專題之階層樹目錄');
        }

        updateTopicUI(activeTopic) {
            document.querySelectorAll('[data-topic-target]').forEach(btn => {
                const isMatch = btn.getAttribute('data-topic-target') === activeTopic;
                btn.classList.toggle('bg-teal-600', isMatch);
                btn.classList.toggle('text-white', isMatch);
                btn.classList.toggle('shadow-md', isMatch);
                btn.classList.toggle('shadow-teal-500/20', isMatch);
                btn.classList.toggle('bg-slate-800/80', !isMatch);
                btn.classList.toggle('text-slate-300', !isMatch);
                btn.classList.toggle('border-slate-700/60', !isMatch);
                const badge = btn.querySelector('[data-topic-count]');
                if (badge) {
                    badge.classList.toggle('bg-white/20', isMatch);
                    badge.classList.toggle('bg-slate-700', !isMatch);
                }
            });
            // 更新主題說明標籤
            const topicBadge = document.getElementById('cot-active-topic-title');
            const cfg = TOPIC_CONFIG_MAP[activeTopic];
            if (topicBadge) {
                topicBadge.textContent = (this.datasets[activeTopic] && this.datasets[activeTopic].title)
                    || (cfg && cfg.label)
                    || activeTopic;
            }
            this.updateTopicCountBadges();
        }

        updateModeUI(activeMode) {
            document.querySelectorAll('[data-mode-target]').forEach(btn => {
                const isMatch = btn.getAttribute('data-mode-target') === activeMode;
                btn.classList.toggle('border-teal-500', isMatch);
                btn.classList.toggle('bg-teal-500/15', isMatch);
                btn.classList.toggle('text-teal-300', isMatch);
                btn.classList.toggle('shadow-sm', isMatch);
                btn.classList.toggle('shadow-teal-500/10', isMatch);
                btn.classList.toggle('border-slate-700/80', !isMatch);
                btn.classList.toggle('bg-slate-900/90', !isMatch);
                btn.classList.toggle('text-slate-400', !isMatch);
            });
        }

        formatStressThesisLine(art, topicKey) {
            let title = (art.title || art.full_title || art.id).trim();
            if (title.startsWith('【') && title.includes('】')) {
                title = title.slice(1, title.indexOf('】')).replace(/（[^）]+）/g, '').replace(/\s*2026.*/, '').trim();
            } else if (title.includes('：')) {
                title = title.split('：')[0].trim();
            } else if (title.includes(' - ')) {
                title = title.split(' - ')[0].trim();
            }
            const url = getFullAnchorUrl(art.url, '');
            let cc = (art.core_conclusion || '').trim();
            let ind = formatIndicators(art.indicators);

            if (!cc) {
                if (art.id === 'project-btc') cc = '主權儲備佈局與減半成本支撐，Coinbase 託管 85% 衍生品清算踩踏風險。';
                else if (art.id === 'project-eth') cc = 'L2 Rollup 導致流動性碎片化與排序器中心化，Staking 收益觸碰天花板。';
                else if (art.id === 'project-sol') cc = 'PoH 極速並發實現高 TPS，但億級日交易狀態膨脹威脅去中心化底線。';
                else if (art.id === 'project-tao') cc = '子網算力競爭驅動去中心化 AI，但實用轉化率低且面臨代幣通膨稀釋。';
                else if (art.id === 'project-ondo') cc = '代幣化美債受降息利差收窄衝擊，合規穩定幣黑名單摩擦考驗抗審查底線。';
                else cc = '核心架構指標與論證細節詳見原文剖析。';
            }

            const maxCC = (topicKey === 'ai') ? 60 : (topicKey === 'crypto') ? 65 : 85;
            const maxInd = (topicKey === 'ai') ? 30 : (topicKey === 'crypto') ? 32 : 45;

            if (cc.length > maxCC) {
                const sentences = cc.split('。').filter(Boolean);
                if (sentences[0].length >= 35 && sentences[0].length <= maxCC) {
                    cc = sentences[0] + '。';
                } else {
                    cc = cc.slice(0, maxCC - 2) + '...';
                }
            }

            let line = `- [${title}](${url})：${cc}`;
            if (ind) {
                let shortInd = ind.length > maxInd ? ind.slice(0, maxInd - 2) + '...' : ind;
                line += ` [指標: ${shortInd}]`;
            }
            return line;
        }

        // 格式化 macro_ledger 基準指標帳本為 Markdown 表格
        formatMacroLedgerBlock(data) {
            if (!this.includeMacroLedger || !data || !Array.isArray(data.macro_ledger) || data.macro_ledger.length === 0) {
                return '';
            }
            const statusLabelMap = {
                triggered: '[已觸發警戒]',
                warning: '[警戒觀察]',
                normal: '[基準常態]'
            };
            const esc = (val) => String(val || '—').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ').trim();
            const rows = data.macro_ledger.map(item => {
                const statusText = statusLabelMap[item.status] || esc(item.status || '—');
                return `| ${esc(item.name)} | ${esc(item.current)} | ${esc(item.baseline)} | ${statusText} | ${esc(item.updated_at)} | ${esc(item.note)} |`;
            });
            return [
                '## 最新基準指標帳本 (Macro & Sector Ledger)',
                '> 以下指標取自全站最新實證帳本，推演時請優先以此為量化錨點基準：',
                '',
                '| 指標名稱 | 當前數值 | 基準/警戒線 | 狀態 | 更新日 | 實證備註 |',
                '| :--- | :--- | :--- | :--- | :--- | :--- |',
                ...rows,
                ''
            ].join('\n');
        }

        buildStressTestPrompt(data, topicKey) {
            const lines = [];
            const count = (data.articles || []).length;
            const cfg = TOPIC_CONFIG_MAP[topicKey];
            const topicTitle = data.title || data.topic || (cfg && cfg.label) || '專題研報';
            lines.push(`# 【${topicTitle} 深度邏輯壓力測試與極端推演指令 (2026 實證版)】`);
            lines.push(`> **角色設定**：你是一位兼具宏觀對沖基金首席策略師與量化風控架構師角色的反駁推演審查長（Red Team Chief Reviewer）。`);
            lines.push(`> **任務目標**：針對以下全系列 ${count} 篇研報之多維思考鏈網絡，進行因果邏輯審查、傳導矛盾排查與黑天鵝流動性踩踏壓力測試。`);
            lines.push(`> **查證指引**：各篇標題附帶直達連結，點擊可前往原始研報進行事實查核 (Fact-Checking)。\n`);

            const ledgerBlock = this.formatMacroLedgerBlock(data);
            if (ledgerBlock) {
                lines.push(ledgerBlock);
            }

            lines.push(`## 專題多維互補論點網絡 (Cross-Dimensional Thesis Network)：`);

            const dimMap = {};
            (data.articles || []).forEach(art => {
                const dim = resolveDimension(art);
                if (!dimMap[dim]) dimMap[dim] = [];
                dimMap[dim].push(art);
            });

            Object.keys(dimMap).forEach(dim => {
                lines.push(`\n### Dimension ${dim} 互補矩陣：`);
                dimMap[dim].forEach(art => {
                    lines.push(this.formatStressThesisLine(art, topicKey));
                });
            });

            lines.push(`\n## 請開始四大跨維度連鎖審查與反駁推演：`);
            (TOPIC_REDTEAM_DIRECTIVES[topicKey] || []).forEach(dir => lines.push(dir));

            return lines.join('\n');
        }

        // 讀取全站既有 knowledge/ 詞條作為去重黑名單（優雅降級：資料缺失時回傳空陣列）
        getExistingKnowledgeEntries() {
            try {
                const repo = (typeof window !== 'undefined' && window.CoreKnowledgeRepository)
                    || (typeof CoreKnowledgeRepository !== 'undefined' ? CoreKnowledgeRepository : null);
                const allItems = repo && Array.isArray(repo.all) ? repo.all : [];
                return allItems
                    .filter(item => item && item.id && item.title && typeof item.link === 'string' && item.link.startsWith('knowledge/'))
                    .map(item => {
                        const rawTitle = String(item.title).trim();
                        const shortTitle = rawTitle.length > 42 && rawTitle.includes('：')
                            ? rawTitle.split('：')[0].trim()
                            : rawTitle;
                        return {
                            id: String(item.id).trim(),
                            title: shortTitle,
                            link: String(item.link).trim()
                        };
                    });
            } catch (e) {
                return [];
            }
        }

        buildIntentUnbundlePrompt(data, topicKey) {
            const cfg = TOPIC_CONFIG_MAP[topicKey] || {};
            const topicTitle = data.title || data.topic || cfg.label || topicKey;
            const hubUrl = `${SITE_BASE_URL}/${cfg.hubUrl || 'post/topic-winter-is-coming.html'}`;
            const generatedAt = data.generated_at || data.updated_at || new Date().toISOString().slice(0, 10);
            const articles = Array.isArray(data.articles) ? data.articles : [];
            const knowledgeEntries = this.getExistingKnowledgeEntries();
            const lines = [];

            lines.push(`# 【${topicTitle}】逆向意圖拆髓選題指令 (Intent Unbundling Studio)`);
            lines.push(`> **角色設定**：你是 Mason Yang Blog 的首席搜尋意圖架構師與內容增長編輯（SEO / AEO Intent Strategist）。`);
            lines.push(`> **任務目標**：剖析以下「${topicTitle}」專題共 ${articles.length} 篇深度研報之論點樹與直達錨點，逆向拆解出尚未被本站覆蓋的高價值長青攔截選題（嚴格產出 **3 個 \`WHAT IS\` + 2 個 \`HOW TO\` + 1 個 \`VS\`**），並為每題指定回連母體研報的精準內連錨點。`);
            lines.push(`> **來源專題**：${hubUrl} | 匯出時間：${generatedAt}\n`);

            const ledgerBlock = this.formatMacroLedgerBlock(data);
            if (ledgerBlock) {
                lines.push(ledgerBlock);
            }

            lines.push(`## 一、既有 knowledge/ 詞條去重黑名單 (${knowledgeEntries.length} 筆)`);
            if (knowledgeEntries.length > 0) {
                lines.push(`> 以下為本站已建立之知識庫詞條，提案 \`WHAT IS\` 選題時**嚴禁重複**（可作為內連參考）：`);
                knowledgeEntries.forEach(entry => {
                    lines.push(`- \`${entry.id}\`：${entry.title}`);
                });
            } else {
                lines.push(`> （未偵測到 \`app-knowledge-data.js\` 詞條清單，已自動降級略過去重黑名單；請優先鎖定本專題獨有之高階術語與機制。）`);
            }

            lines.push(`\n## 二、專題研報論點樹與直達錨點 (${articles.length} 篇)`);
            const dimTitles = cfg.dimTitles || {
                I: 'Phase I：底層架構與核心定價錨',
                II: 'Phase II：產業傳導與估值分化',
                III: 'Phase III：終局戰略與實戰應用'
            };
            const articlesByDim = {};
            articles.forEach(art => {
                const dim = resolveDimension(art);
                if (!articlesByDim[dim]) articlesByDim[dim] = [];
                articlesByDim[dim].push(art);
            });
            const dimKeys = Object.keys(dimTitles);
            Object.keys(articlesByDim).forEach(dim => {
                if (!dimKeys.includes(dim)) dimKeys.push(dim);
            });

            dimKeys.forEach(dim => {
                const dimArticles = articlesByDim[dim] || [];
                if (dimArticles.length === 0) return;
                lines.push(`\n### ${dimTitles[dim] || `Phase ${dim}`}`);
                dimArticles.forEach((art, idx) => {
                    const artTitle = art.title || art.full_title || art.id;
                    const artFullUrl = getFullAnchorUrl(art.url, '');
                    lines.push(`\n#### ${idx + 1}. [${art.date || '2026'}] [${artTitle}](${artFullUrl})`);
                    const indText = formatIndicators(art.indicators);
                    if (indText) lines.push(`- **關鍵指標**：${indText}`);
                    if (art.core_conclusion) lines.push(`- **核心結論**：${art.core_conclusion}`);
                    if (art.h2_pillars && art.h2_pillars.length > 0) {
                        lines.push(`- **論證錨點 (H2 / H3)**：`);
                        art.h2_pillars.forEach((p, pIdx) => {
                            const pUrl = getFullAnchorUrl(art.url, p.id);
                            lines.push(`  - [${pIdx + 1}] [${p.title}](${pUrl})`);
                            (p.h3_details || []).forEach(h3 => {
                                const h3Url = getFullAnchorUrl(art.url, h3.id);
                                lines.push(`    - [${h3.title}](${h3Url})`);
                            });
                        });
                    }
                });
            });

            lines.push(`\n## 三、輸出規格要求（嚴格遵守：3 WHAT IS + 2 HOW TO + 1 VS）`);
            lines.push(`請以 Markdown 總覽表與逐題卡片格式，產出共 6 篇高意圖攔截選題：`);
            lines.push(`1. **3 個 \`WHAT IS\`（核心概念／機制詞條，對應 \`knowledge/\`）**：須 100% 避開上方去重黑名單；提供建議 slug、目標搜尋詞（「XXX 是什麼」）、40–60 字 AEO 定義草稿，以及 1–2 個回連母體研報之直達錨點 URL 與錨點文字。`);
            lines.push(`2. **2 個 \`HOW TO\`（實戰判讀／操作指南，對應 \`playbook-engineering\`）**：鎖定可執行的檢核步驟、指標判讀或決策流程（「如何判斷／怎麼追蹤 XXX」）；提供建議 slug、目標搜尋詞、3–5 步操作框架，以及回連母體研報之直達錨點 URL。`);
            lines.push(`3. **1 個 \`VS\`（核心對決／路線比較）**：從研報論點提煉高商業／投資決策分歧之雙邊對比（「A vs B」）；提供建議 slug、目標搜尋詞、3 個核心比較維度，以及回連母體研報之直達錨點 URL。`);
            lines.push(`4. **優先級排序**：文末請依「長青搜尋需求強度 × 本站研報護城河互補度」排出 Top 1–6 建議撰寫順序與簡短理由。`);

            return lines.join('\n');
        }

        buildPrompt() {
            const data = this.datasets[this.currentTopic];
            if (!data) return '# 資料載入中...';

            const mode = this.currentMode;
            if (mode === 'stress_test') {
                return this.buildStressTestPrompt(data, this.currentTopic);
            }
            if (mode === 'intent_unbundle') {
                return this.buildIntentUnbundlePrompt(data, this.currentTopic);
            }

            const cfg = TOPIC_CONFIG_MAP[this.currentTopic] || {};
            const topicTitle = data.title || data.topic || cfg.label || this.currentTopic;
            const hubUrl = `${SITE_BASE_URL}/${cfg.hubUrl || 'post/topic-winter-is-coming.html'}`;
            const quarter = data.quarter || '2026-Q4';
            const generatedAt = data.generated_at || data.updated_at || new Date().toISOString().slice(0, 10);
            const lines = [];

            if (mode === 'detailed') {
                lines.push(`# 【${topicTitle}】全系列研報階層樹思考鏈 (${quarter})`);
                lines.push(`> 來源：Mason Yang Blog (${hubUrl})`);
                lines.push(`> 匯出時間：${generatedAt} | 模式：完整階層樹模式 (含章節直達鏈接)\n`);
            } else if (mode === 'concise') {
                lines.push(`# 【${topicTitle}】季度核心論點思考鏈 (${quarter})`);
                lines.push(`> 來源：Mason Yang Blog (${hubUrl})`);
                lines.push(`> 匯出時間：${generatedAt} | 模式：精簡論點模式 (含核心結論與關鍵指標)\n`);
            } else if (mode === 'latest_conclusion') {
                lines.push(`# 【${topicTitle}】最新結論與覆核實證摘要 (${quarter})`);
                lines.push(`> 來源：Mason Yang Blog (${hubUrl})`);
                lines.push(`> 匯出時間：${generatedAt} | 模式：最新結論模式 (依發布日期倒序彙整)\n`);
            } else {
                lines.push(`# 【${topicTitle}】季度思考鏈 (${quarter})`);
                lines.push(`> 來源：Mason Yang Blog (${hubUrl})`);
                lines.push(`> 匯出時間：${generatedAt} | 模式：自訂模式\n`);
            }

            const ledgerBlock = this.formatMacroLedgerBlock(data);
            if (ledgerBlock) {
                lines.push(ledgerBlock);
            }

            const articles = Array.isArray(data.articles) ? data.articles : [];

            if (mode === 'latest_conclusion') {
                const sorted = [...articles].sort((a, b) => {
                    const da = a.date || a.published_date || '1970-01-01';
                    const db = b.date || b.published_date || '1970-01-01';
                    return db.localeCompare(da);
                });
                sorted.forEach((art, idx) => {
                    const artTitle = art.title || art.full_title || art.id;
                    const artFullUrl = getFullAnchorUrl(art.url, '');
                    lines.push(`\n### ${idx + 1}. [${art.date || '2026'}] [${artTitle}](${artFullUrl})`);
                    const indText = formatIndicators(art.indicators);
                    if (indText) lines.push(`- **關鍵指標**：${indText}`);
                    if (art.core_conclusion) lines.push(`- **核心結論**：${art.core_conclusion}`);
                    if (art.oct_evidence) lines.push(`- **覆核實證**：${art.oct_evidence}`);
                });
                return lines.join('\n');
            }

            const dimTitles = cfg.dimTitles || {
                I: 'Phase I：底層架構與核心定價錨',
                II: 'Phase II：產業傳導與估值分化',
                III: 'Phase III：終局戰略與實戰應用'
            };

            const articlesByDim = {};
            articles.forEach(art => {
                const dim = resolveDimension(art);
                if (!articlesByDim[dim]) articlesByDim[dim] = [];
                articlesByDim[dim].push(art);
            });

            const dimKeys = Object.keys(dimTitles);
            Object.keys(articlesByDim).forEach(dim => {
                if (!dimKeys.includes(dim)) dimKeys.push(dim);
            });

            dimKeys.forEach(dim => {
                const dimArticles = articlesByDim[dim] || [];
                if (dimArticles.length === 0) return;
                const dimName = dimTitles[dim] || `Phase ${dim}`;
                lines.push(`\n## ${dimName}`);

                dimArticles.forEach((art, idx) => {
                    const statusSymbol = art.status === 'verified' ? '[已驗證]' : '[待觀察]';
                    const artTitle = art.title || art.full_title || art.id;
                    const artFullUrl = getFullAnchorUrl(art.url, '');
                    lines.push(`\n### ${idx + 1}. [${art.date || '2026'}] [${artTitle}](${artFullUrl})`);
                    lines.push(`- **發布日期**：${art.date || '2026'}`);
                    lines.push(`- **論點狀態**：${statusSymbol} ${art.status || 'verified'}`);
                    const indText = formatIndicators(art.indicators);
                    if (indText) {
                        lines.push(`- **關鍵指標**：${indText}`);
                    }
                    if (art.core_conclusion) {
                        lines.push(`- **核心結論**：${art.core_conclusion}`);
                    }
                    if (art.oct_evidence) {
                        lines.push(`- **覆核實證**：${art.oct_evidence}`);
                    }

                    if (mode === 'detailed' && art.h2_pillars && art.h2_pillars.length > 0) {
                        lines.push('- **論證階層 (H2 / H3 支柱與查證連結)**：');
                        art.h2_pillars.forEach((p, pIdx) => {
                            const pUrl = getFullAnchorUrl(art.url, p.id);
                            lines.push(`  - [${pIdx + 1}] [${p.title}](${pUrl})`);
                            (p.h3_details || []).forEach(h3 => {
                                const h3Url = getFullAnchorUrl(art.url, h3.id);
                                lines.push(`    - [${h3.title}](${h3Url})`);
                            });
                        });
                    }
                });
            });

            return lines.join('\n');
        }

        updatePrompt() {
            if (this.isPreviewingCustomPrompt && this.selectedArticles.size > 0) {
                this.currentPrompt = this.buildCustomContextPrompt();
            } else {
                this.isPreviewingCustomPrompt = false;
                this.currentPrompt = this.buildPrompt();
            }
            this.updateCustomPromptBanner();
            const outputEl = document.getElementById('cot-prompt-output');
            if (outputEl) {
                outputEl.textContent = this.currentPrompt;
            }
            // 更新字數、估算 Token 與行數統計
            const statsEl = document.getElementById('cot-prompt-stats');
            if (statsEl) {
                const charCount = this.currentPrompt.length;
                const lineCount = this.currentPrompt.split('\n').length;
                const tokens = estimateTokens(this.currentPrompt);
                statsEl.textContent = `${charCount.toLocaleString()} 字元 · ~${tokens.toLocaleString()} tok / ${lineCount} 行`;
            }
        }

        downloadPromptMarkdown() {
            const prefix = this.isPreviewingCustomPrompt ? `custom-${this.selectedArticles.size}arts` : `${this.currentTopic}-${this.currentMode}`;
            const filename = `cot-prompt-${prefix}-${new Date().toISOString().slice(0, 10)}.md`;
            const blob = new Blob([this.currentPrompt], { type: 'text/markdown;charset=utf-8;' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            showToast(`已成功下載：${filename}`);
        }

        // =========================================================================
        // 跨篇自選 Context Builder & Token 預估器 (Phase 2.2)
        // =========================================================================
        getArticleCartKey(art, topicKey) {
            return `${topicKey || art._topicKey || this.currentTopic}::${art.id || normalizeArticleKey(art.url)}`;
        }

        toggleArticleSelection(art, topicKey) {
            if (!art) return false;
            const resolvedTopic = topicKey || art._topicKey || this.currentTopic;
            const key = this.getArticleCartKey(art, resolvedTopic);
            let added = false;
            if (this.selectedArticles.has(key)) {
                this.selectedArticles.delete(key);
            } else {
                this.selectedArticles.set(key, { art, topicKey: resolvedTopic });
                this.isCartOpen = true;
                added = true;
            }
            this.renderContextBuilder();
            if (this.isPreviewingCustomPrompt) {
                if (this.selectedArticles.size > 0) {
                    this.previewCustomContextPrompt(false);
                } else {
                    this.exitCustomPromptPreview();
                }
            }
            return added;
        }

        removeArticleSelection(cartKey) {
            if (!this.selectedArticles.has(cartKey)) return;
            this.selectedArticles.delete(cartKey);
            this.renderContextBuilder();
            this.renderArticlesMatrix(this.currentFilter);
            if (this.isPreviewingCustomPrompt) {
                if (this.selectedArticles.size > 0) {
                    this.previewCustomContextPrompt(false);
                } else {
                    this.exitCustomPromptPreview();
                }
            }
        }

        clearArticleSelection() {
            this.selectedArticles.clear();
            this.isCartOpen = false;
            this.renderContextBuilder();
            this.renderArticlesMatrix(this.currentFilter);
            if (this.isPreviewingCustomPrompt) {
                this.exitCustomPromptPreview();
            }
            showToast('已清空跨篇自選佇列');
        }

        buildCustomContextPrompt() {
            if (this.selectedArticles.size === 0) return '';
            const items = Array.from(this.selectedArticles.values());
            const topicKeys = Array.from(new Set(items.map(i => i.topicKey)));
            const topicLabels = topicKeys.map(k => (TOPIC_CONFIG_MAP[k] && TOPIC_CONFIG_MAP[k].shortLabel) || k);

            const lines = [];
            lines.push('# 【跨篇自選 Context 深度推演系統指令 (Custom Context Builder)】');
            lines.push(`> 選取篇數：共 ${items.length} 篇跨專題研報（涵蓋：${topicLabels.join(' / ')}）`);
            lines.push(`> 生成日期：${new Date().toISOString().slice(0, 10)}`);
            lines.push('> 系統定位：你是一位具備跨資產宏觀視野與機構級紅隊批判思維的首席策略分析師。請嚴格基於以下多篇研報的實證論點、量化基準與章節錨點進行交叉綜合推演，並以 Markdown 連結標註原文查證出處。\n');

            // 附帶所涉專題之最新基準指標帳本
            if (this.includeMacroLedger) {
                const ledgerBlocks = [];
                topicKeys.forEach(tk => {
                    const d = this.datasets[tk];
                    if (d && Array.isArray(d.macro_ledger) && d.macro_ledger.length > 0) {
                        const cfg = TOPIC_CONFIG_MAP[tk];
                        const block = this.formatMacroLedgerBlock(d);
                        if (block) {
                            ledgerBlocks.push(`### [${(cfg && cfg.shortLabel) || tk}]\n${block}`);
                        }
                    }
                });
                if (ledgerBlocks.length > 0) {
                    lines.push('---');
                    lines.push('## 零、最新基準指標帳本 (Cross-Topic Macro Ledger)\n');
                    lines.push(ledgerBlocks.join('\n'));
                }
            }

            lines.push('---');
            lines.push('## 壹、自選研報論點結構與原文錨點\n');
            items.forEach((item, idx) => {
                lines.push(`<!-- Article ${idx + 1} / ${items.length} -->`);
                lines.push(this.buildArticleMarkdown(item.art, item.topicKey));
                lines.push('\n---\n');
            });

            if (this.includeCustomRedteam) {
                lines.push('## 貳、跨篇交叉驗證與紅隊壓力測試指令');
                lines.push('請基於上述自選研報，依序完成以下 3 項機構級推演：');
                lines.push('1. **跨篇因果共振與矛盾點檢核**：找出上述研報之間互相強化的核心邏輯鏈，並明確指出潛在的假設衝突或時間差盲點。');
                lines.push('2. **關鍵指標證偽門檻 (Falsification Thresholds)**：列出最可能打破上述共識論點的 2-3 個核心量化指標與觸發臨界值。');
                lines.push('3. **風險調整後配置與執行劇本**：提出具備明確進出條件的對沖或配置策略，所有論點引用務必保留上方提供之原文錨點連結。');
            }

            return lines.join('\n');
        }

        updateCustomPromptBanner() {
            const banner = document.getElementById('cot-custom-prompt-banner');
            const bannerText = document.getElementById('cot-custom-prompt-banner-text');
            if (!banner) return;
            if (this.isPreviewingCustomPrompt && this.selectedArticles.size > 0) {
                banner.classList.remove('hidden');
                if (bannerText) {
                    bannerText.textContent = `目前預覽：跨篇自選 Context Prompt（共 ${this.selectedArticles.size} 篇研報，可直接複製或下載 .md）`;
                }
            } else {
                banner.classList.add('hidden');
            }
        }

        previewCustomContextPrompt(switchToStudio = true) {
            if (this.selectedArticles.size === 0) return;
            this.isPreviewingCustomPrompt = true;
            this.updatePrompt();
            if (switchToStudio) {
                this.setView('studio', true);
                showToast(`已載入 ${this.selectedArticles.size} 篇自選研報至 Prompt 工作台`);
            }
        }

        exitCustomPromptPreview() {
            this.isPreviewingCustomPrompt = false;
            this.updatePrompt();
        }

        renderContextBuilder() {
            if (typeof document === 'undefined') return;
            const count = this.selectedArticles.size;
            const promptText = count > 0 ? this.buildCustomContextPrompt() : '';
            const tokens = estimateTokens(promptText);

            const countBadge = document.getElementById('cart-count-badge');
            const tokensBadge = document.getElementById('cart-tokens-badge');
            const toggleCartBtn = document.getElementById('btn-toggle-context-cart');
            if (countBadge) {
                countBadge.textContent = String(count);
                countBadge.classList.toggle('bg-teal-500', count > 0);
                countBadge.classList.toggle('text-slate-950', count > 0);
                countBadge.classList.toggle('bg-slate-800', count === 0);
                countBadge.classList.toggle('text-slate-300', count === 0);
            }
            if (tokensBadge) {
                tokensBadge.textContent = `~${tokens.toLocaleString()} tok`;
            }
            if (toggleCartBtn) {
                toggleCartBtn.classList.toggle('border-teal-500/60', count > 0);
                toggleCartBtn.classList.toggle('text-teal-300', count > 0);
            }

            const bar = document.getElementById('cot-context-builder-bar');
            if (!bar) return;

            const shouldShow = this.isCartOpen || count > 0;
            bar.classList.toggle('hidden', !shouldShow);

            const summaryEl = document.getElementById('ctx-builder-summary');
            if (summaryEl) {
                summaryEl.textContent = `已選 ${count} 篇跨篇研報`;
            }

            const tokenEl = document.getElementById('ctx-builder-tokens');
            const budgetEl = document.getElementById('ctx-builder-budget');
            if (tokenEl) {
                tokenEl.textContent = `~${tokens.toLocaleString()} tokens`;
                tokenEl.className = 'px-2 py-0.5 rounded-md text-[11px] font-mono bg-slate-800 border border-slate-700 ' +
                    (tokens > 64000 ? 'text-rose-400' : tokens > 16000 ? 'text-amber-400' : 'text-emerald-400');
            }
            if (budgetEl) {
                budgetEl.textContent = tokens > 64000
                    ? '長文本窗口 (建議 128k+ 模型)'
                    : tokens > 16000
                        ? '中長窗口 (適合 32k-128k 模型)'
                        : '輕量窗口 (適用全系列模型)';
            }

            const chipsEl = document.getElementById('ctx-builder-chips');
            if (chipsEl) {
                if (count === 0) {
                    chipsEl.innerHTML = '<span>尚未選取研報，請至「研報論點矩陣」勾選跨專題文章加入推演佇列。</span>';
                } else {
                    chipsEl.innerHTML = Array.from(this.selectedArticles.entries()).map(([cartKey, item]) => {
                        const cfg = TOPIC_CONFIG_MAP[item.topicKey];
                        const shortTitle = (item.art.title || item.art.id || '').slice(0, 28);
                        const suffix = (item.art.title || '').length > 28 ? '…' : '';
                        return `
                            <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-slate-800/90 border border-slate-700 text-[11px] text-slate-200 max-w-full">
                                <span class="px-1.5 py-0.2 rounded text-[10px] font-mono border ${(cfg && cfg.badgeClass) || 'bg-teal-500/10 text-teal-400 border-teal-500/20'}">${(cfg && cfg.shortLabel) || item.topicKey}</span>
                                <span class="truncate max-w-[180px] sm:max-w-[240px]">${escapeHtmlAttr(shortTitle + suffix)}</span>
                                <button type="button" data-remove-cart="${escapeHtmlAttr(cartKey)}" aria-label="移除" class="ml-0.5 text-slate-400 hover:text-rose-400 font-bold leading-none px-1">×</button>
                            </span>
                        `;
                    }).join('');

                    chipsEl.querySelectorAll('[data-remove-cart]').forEach(btn => {
                        btn.addEventListener('click', () => {
                            const key = btn.getAttribute('data-remove-cart');
                            if (key) this.removeArticleSelection(key);
                        });
                    });
                }
            }
        }

        toggleRecentFilter() {
            this.recentOnly = !this.recentOnly;
            const btn = document.getElementById('btn-filter-recent');
            if (btn) {
                btn.setAttribute('aria-pressed', this.recentOnly ? 'true' : 'false');
                btn.classList.toggle('bg-amber-500/20', this.recentOnly);
                btn.classList.toggle('text-amber-300', this.recentOnly);
                btn.classList.toggle('border-amber-500/60', this.recentOnly);
                btn.classList.toggle('bg-slate-800/80', !this.recentOnly);
                btn.classList.toggle('text-slate-300', !this.recentOnly);
                btn.classList.toggle('border-slate-700/60', !this.recentOnly);
            }
            this.renderArticlesMatrix(this.currentFilter);
            this.renderFullHierarchyArchive(this.currentFilter);
        }

        // =========================================================================
        // Atlas → CoT Studio 單向深連結自動定位與預選 (Phase 2.3)
        // =========================================================================
        findArticleAcrossLoaded(targetId) {
            const normTarget = normalizeArticleKey(targetId);
            if (!normTarget) return null;
            for (const cfg of TOPIC_CONFIG) {
                const ds = this.datasets[cfg.key];
                const articles = (ds && Array.isArray(ds.articles)) ? ds.articles : [];
                for (const art of articles) {
                    if (normalizeArticleKey(art.id) === normTarget || normalizeArticleKey(art.url) === normTarget) {
                        return { art, topicKey: cfg.key };
                    }
                }
            }
            return null;
        }

        async resolveDeepLinkArticle() {
            if (!this.targetArticleId) return null;
            let match = this.findArticleAcrossLoaded(this.targetArticleId);
            if (!match && !this._allLoaded) {
                await this.loadAllTopicDatasets();
                match = this.findArticleAcrossLoaded(this.targetArticleId);
            }
            if (match) {
                this.currentTopic = match.topicKey;
                this.currentFilter = match.topicKey;
                // 自動預選加入跨篇自選佇列
                const cartKey = this.getArticleCartKey(match.art, match.topicKey);
                if (!this.selectedArticles.has(cartKey)) {
                    this.selectedArticles.set(cartKey, { art: match.art, topicKey: match.topicKey });
                    this.isCartOpen = true;
                }
                this.syncUrlParams();
                return match;
            }
            return null;
        }

        highlightAndScrollArticle(targetId) {
            if (typeof document === 'undefined' || !targetId) return;
            const normTarget = normalizeArticleKey(targetId);
            const cards = document.querySelectorAll('[data-article-key]');
            for (const card of cards) {
                if (card.getAttribute('data-article-key') === normTarget) {
                    card.classList.add('ring-2', 'ring-teal-400', 'border-teal-400', 'shadow-teal-500/20');
                    const treeBody = card.querySelector('.card-tree-body');
                    const treeIcon = card.querySelector('.card-tree-icon');
                    if (treeBody) treeBody.classList.remove('hidden');
                    if (treeIcon) treeIcon.classList.add('rotate-180');
                    if (typeof card.scrollIntoView === 'function') {
                        setTimeout(() => {
                            card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        }, 120);
                    }
                    const titleEl = card.querySelector('h3');
                    const titleText = titleEl ? titleEl.textContent.trim() : targetId;
                    showToast(`已定位並預選研報：【${titleText.slice(0, 32)}】`, 4000);
                    break;
                }
            }
        }

        // 單篇研報論點結構提取（包含核心結論、指標、H2/H3 直達錨點）
        buildArticleMarkdown(art, topicKey) {
            if (!art) return '';
            const lines = [];
            const cfg = TOPIC_CONFIG_MAP[topicKey];
            const topicTitle = (this.datasets[topicKey] && this.datasets[topicKey].title) || (cfg && cfg.label) || topicKey;
            const topicUrl = `${SITE_BASE_URL}/${(cfg && cfg.hubUrl) || 'post/topic-winter-is-coming.html'}`;
            
            const displayTitle = art.full_title || art.title || art.id;
            const artFullUrl = getFullAnchorUrl(art.url, '');
            const statusSymbol = art.status === 'verified' ? '[已驗證]' : '[待觀察]';

            lines.push(`# 【研報論點階層樹】${displayTitle}`);
            lines.push(`> 專題收錄：[${topicTitle}](${topicUrl})`);
            lines.push(`> 原文研報：[${art.title || displayTitle}](${artFullUrl})`);
            lines.push(`> 發布資訊：${art.date || '2026'}${art.updated_at ? ` (更新：${art.updated_at})` : ''} | 所屬維度：Phase ${resolveDimension(art)} | 狀態：${statusSymbol} ${art.status || 'verified'}`);
            lines.push(`> 導出架構：單篇 AI 思考鏈 (CoT) 階層骨架 (含各級段落直達錨點連結)\n`);

            const singleIndText = formatIndicators(art.indicators);
            if (singleIndText) {
                lines.push(`## 關鍵指標\n${singleIndText}\n`);
            }

            if (art.core_conclusion && art.core_conclusion.trim()) {
                lines.push(`## 核心結論 (TL;DR)\n${art.core_conclusion.trim()}\n`);
            }

            if (art.oct_evidence && art.oct_evidence.trim()) {
                lines.push(`## 覆核實證\n${art.oct_evidence.trim()}\n`);
            }

            if (art.h2_pillars && art.h2_pillars.length > 0) {
                lines.push('## 論證階層樹 (H2 支柱與 H3 論證細節)');
                art.h2_pillars.forEach((p, pIdx) => {
                    const pUrl = getFullAnchorUrl(art.url, p.id);
                    lines.push(`\n### [${pIdx + 1}] [${p.title}](${pUrl})`);
                    if (p.h3_details && p.h3_details.length > 0) {
                        p.h3_details.forEach(h3 => {
                            const h3Url = getFullAnchorUrl(art.url, h3.id);
                            lines.push(`- [${h3.title}](${h3Url})`);
                        });
                    }
                });
            }

            return lines.join('\n');
        }

        // 依篩選條件彙整已載入之研報清單（含 core-articles-data.js Metadata Join 與「最近更新」快篩）
        collectFilteredArticles(filterTopic = this.currentFilter) {
            const list = [];
            TOPIC_CONFIG.forEach(cfg => {
                if (filterTopic !== 'all' && filterTopic !== cfg.key) return;
                const articles = (this.datasets[cfg.key] && this.datasets[cfg.key].articles) || [];
                articles.forEach(art => {
                    const meta = this.getArticleMeta(art);
                    const effectiveModified = (meta && meta.modified) || art.updated_at || art.date || '';
                    const updateNote = (meta && meta.updateNote) || '';
                    const tags = (meta && Array.isArray(meta.tags)) ? meta.tags : [];
                    list.push({
                        ...art,
                        _topicKey: cfg.key,
                        _modified: effectiveModified,
                        _updateNote: updateNote,
                        _tags: tags
                    });
                });
            });

            if (this.recentOnly && list.length > 0) {
                // 依最新更新日期倒序，取距離最新日期 30 天內或具備 updateNote 之研報
                const dated = list.map(a => ({
                    art: a,
                    ts: Date.parse(a._modified || a.date || '') || 0
                }));
                const maxTs = dated.reduce((m, x) => (x.ts > m ? x.ts : m), 0);
                const cutoff = maxTs > 0 ? maxTs - 30 * 24 * 60 * 60 * 1000 : 0;
                const filtered = dated
                    .filter(x => (x.ts >= cutoff && x.ts > 0) || Boolean(x.art._updateNote))
                    .sort((a, b) => b.ts - a.ts)
                    .map(x => x.art);
                return filtered.length > 0 ? filtered : dated.sort((a, b) => b.ts - a.ts).slice(0, 12).map(x => x.art);
            }

            return list;
        }

        // 動態渲染 TOPIC 系列研報卡片矩陣 (Phase 2 核心)
        renderArticlesMatrix(filterTopic = this.currentFilter) {
            const container = document.getElementById('articles-matrix-container');
            if (!container) return;

            const list = this.collectFilteredArticles(filterTopic);

            // 更新篩選 Tab 視覺
            document.querySelectorAll('.matrix-filter-btn').forEach(btn => {
                const target = btn.getAttribute('data-filter-target');
                const isMatch = target === filterTopic;
                btn.classList.toggle('bg-teal-600', isMatch);
                btn.classList.toggle('text-white', isMatch);
                btn.classList.toggle('border-teal-500', isMatch);
                btn.classList.toggle('shadow-md', isMatch);
                btn.classList.toggle('shadow-teal-500/20', isMatch);
                btn.classList.toggle('bg-slate-800/80', !isMatch);
                btn.classList.toggle('text-slate-300', !isMatch);
                btn.classList.toggle('border-slate-700/60', !isMatch);
            });

            // 同步更新篩選計數標籤
            this.updateTopicCountBadges();

            const loadedTotal = TOPIC_CONFIG.reduce((sum, cfg) => {
                const arr = (this.datasets[cfg.key] && this.datasets[cfg.key].articles) || [];
                return sum + arr.length;
            }, 0);

            // 更新統計字串
            const statsEl = document.getElementById('matrix-display-stats');
            if (statsEl) {
                statsEl.textContent = this._allLoaded
                    ? `顯示 ${list.length} 篇研報 (全站總計 ${loadedTotal} 篇)`
                    : `顯示 ${list.length} 篇研報 (已載入 ${loadedTotal} 篇)`;
            }

            // 清空舊卡片
            container.innerHTML = '';

            if (list.length === 0) {
                container.innerHTML = `<div class="col-span-full p-8 text-center text-slate-500 font-mono">查無研報資料</div>`;
                return;
            }

            // 建立卡片 DOM
            list.forEach((art) => {
                const cfg = TOPIC_CONFIG_MAP[art._topicKey];
                const topicBadgeText = (cfg && cfg.shortLabel) || '研報專題';
                const topicBadgeClass = (cfg && cfg.badgeClass) || 'bg-teal-500/10 text-teal-400 border-teal-500/20';
                
                const artFullUrl = getFullAnchorUrl(art.url, '');
                const displayTitle = art.title || art.full_title || art.id;
                const pillars = art.h2_pillars || [];
                const pillarsCount = pillars.length;
                const cartKey = this.getArticleCartKey(art, art._topicKey);
                const isSelected = this.selectedArticles.has(cartKey);
                const articleNormKey = normalizeArticleKey(art.id || art.url);
                const displayModified = art._modified && art._modified !== art.date ? art._modified : '';
                const tagsHtml = (art._tags && art._tags.length > 0)
                    ? `<div class="flex flex-wrap items-center gap-1.5 mb-3">${art._tags.slice(0, 4).map(t => `<span class="px-2 py-0.5 rounded-md bg-slate-800/80 text-slate-400 border border-slate-700/60 text-[10px] font-mono">#${escapeHtmlAttr(t)}</span>`).join('')}</div>`
                    : '';

                const cardEl = document.createElement('div');
                cardEl.setAttribute('data-article-key', articleNormKey);
                cardEl.className = `p-4 sm:p-6 rounded-3xl bg-slate-900/90 border ${isSelected ? 'border-teal-500/70 ring-1 ring-teal-500/30' : 'border-slate-800'} hover:border-teal-500/40 shadow-xl hover:shadow-2xl hover:shadow-teal-500/5 transition-all duration-300 flex flex-col justify-between group backdrop-blur-sm min-w-0`;

                // 卡片主體 HTML
                cardEl.innerHTML = `
                    <div class="min-w-0">
                        <!-- Header Badges -->
                        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                            <div class="flex flex-wrap items-center gap-1.5">
                                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium border ${topicBadgeClass}">
                                    ${topicBadgeText}
                                </span>
                                <span class="px-2 py-0.5 rounded-md bg-slate-800 text-slate-400 border border-slate-700/60 text-[11px] font-mono">
                                    Phase ${art.dimension || 'I'}
                                </span>
                            </div>
                            <div class="flex flex-wrap items-center gap-1.5">
                                <span class="text-[11px] font-mono text-slate-400">${art.date || ''}</span>
                                ${displayModified ? `<span class="px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/25 text-[10px] font-mono">更新 ${escapeHtmlAttr(displayModified)}</span>` : ''}
                                <span class="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-mono">已驗證</span>
                            </div>
                        </div>

                        <!-- Article Title -->
                        <h3 class="text-base sm:text-lg font-bold text-slate-100 mb-2.5 group-hover:text-teal-400 transition-colors leading-snug break-words">
                            <a href="${artFullUrl}" class="hover:underline">
                                ${displayTitle}
                            </a>
                        </h3>

                        <!-- Joined Tags & Update Note (from core-articles-data.js) -->
                        ${tagsHtml}
                        ${art._updateNote ? `
                        <div class="px-3 py-2 rounded-xl bg-sky-500/10 border border-sky-500/25 mb-3 text-[11px] text-sky-300 leading-relaxed">
                            <span class="font-mono font-semibold text-sky-400">最新修訂：</span>${escapeHtmlAttr(art._updateNote)}
                        </div>
                        ` : ''}

                        <!-- Core Conclusion Box -->
                        ${art.core_conclusion ? `
                        <div class="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800/90 mb-3.5 text-xs sm:text-[13px] text-slate-300 leading-relaxed font-sans">
                            <div class="text-[10px] font-mono text-teal-400 uppercase tracking-wider mb-1 font-semibold flex items-center gap-1">
                                <span class="w-1.5 h-1.5 rounded-full bg-teal-400"></span>
                                核心結論 (TL;DR)
                            </div>
                            ${art.core_conclusion}
                        </div>
                        ` : ''}

                        <!-- Indicators or Oct Evidence (If available) -->
                        ${art.oct_evidence ? `
                        <div class="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 mb-3 text-xs text-amber-300 leading-relaxed font-sans">
                            <span class="font-mono font-semibold text-[11px] text-amber-400 block mb-0.5">2026/10 覆核實證：</span>
                            ${art.oct_evidence}
                        </div>
                        ` : ''}
                        ${(!art.oct_evidence && formatIndicators(art.indicators)) ? `
                        <div class="p-3 rounded-xl bg-teal-500/10 border border-teal-500/30 mb-3 text-xs text-teal-300 leading-relaxed font-sans">
                            <span class="font-mono font-semibold text-[11px] text-teal-400 block mb-0.5">關鍵指標：</span>
                            ${formatIndicators(art.indicators)}
                        </div>
                        ` : ''}

                        <!-- Accordion for Hierarchy Tree -->
                        ${pillarsCount > 0 ? `
                        <div class="border border-slate-800 rounded-2xl overflow-hidden mb-4 bg-slate-950/40">
                            <button type="button" class="btn-toggle-card-tree w-full px-3.5 py-2.5 bg-slate-800/50 hover:bg-slate-800 transition-colors flex items-center justify-between text-xs font-semibold text-slate-300">
                                <span class="flex items-center gap-2">
                                    <svg class="w-3.5 h-3.5 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                                    論點架構樹 (${pillarsCount} 支柱論點)
                                </span>
                                <svg class="card-tree-icon w-3.5 h-3.5 text-slate-400 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                            </button>
                            <div class="card-tree-body hidden p-3.5 bg-slate-950/80 text-xs text-slate-300 space-y-2 border-t border-slate-800 max-h-56 overflow-y-auto">
                                ${pillars.map((p, pIdx) => {
                                    const pUrl = getFullAnchorUrl(art.url, p.id);
                                    return `
                                    <div class="border-l-2 border-teal-500/50 pl-2.5 py-0.5">
                                        <div class="font-medium text-slate-200">
                                            <a href="${pUrl}" class="hover:text-teal-400 transition-colors">
                                                [${pIdx + 1}] ${p.title}
                                            </a>
                                        </div>
                                        ${(p.h3_details && p.h3_details.length > 0) ? `
                                        <div class="mt-1 pl-2 space-y-1 text-[11px] text-slate-400">
                                            ${p.h3_details.map(h3 => {
                                                const h3Url = getFullAnchorUrl(art.url, h3.id);
                                                return `<div>• <a href="${h3Url}" class="hover:text-teal-300 transition-colors">${h3.title}</a></div>`;
                                            }).join('')}
                                        </div>
                                        ` : ''}
                                    </div>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                        ` : ''}
                    </div>

                    <!-- Footer Action Buttons -->
                    <div class="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
                        <div class="flex flex-wrap items-center gap-2">
                            <button type="button" class="btn-toggle-cart px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all border ${isSelected ? 'bg-teal-600 text-white border-teal-500 shadow-sm shadow-teal-500/20' : 'bg-slate-800/90 hover:bg-slate-750 text-slate-200 border-slate-700 hover:border-teal-500/40'}">
                                <span class="btn-cart-text">${isSelected ? '已選入佇列 ✓' : '+ 加入自選'}</span>
                            </button>

                            <button type="button" class="btn-copy-article px-3 py-2 rounded-xl bg-teal-500/10 hover:bg-teal-500/20 text-teal-300 hover:text-teal-200 border border-teal-500/30 hover:border-teal-500/50 text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm">
                            <svg class="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"></path></svg>
                            <span class="btn-copy-text">複製論點</span>
                        </button>
                        </div>

                        <a href="${artFullUrl}" class="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 text-xs font-medium flex items-center gap-1 transition-all">
                            <span>閱讀研報</span>
                            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                        </a>
                    </div>
                `;

                // 綁定單張卡片內部事件
                // 0. 跨篇自選 Context Cart 勾選切換 (Phase 2.2)
                const toggleCartCardBtn = cardEl.querySelector('.btn-toggle-cart');
                const cartTextSpan = cardEl.querySelector('.btn-cart-text');
                if (toggleCartCardBtn) {
                    toggleCartCardBtn.addEventListener('click', (e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        const added = this.toggleArticleSelection(art, art._topicKey);
                        if (cartTextSpan) {
                            cartTextSpan.textContent = added ? '已選入佇列 ✓' : '+ 加入自選';
                        }
                        toggleCartCardBtn.classList.toggle('bg-teal-600', added);
                        toggleCartCardBtn.classList.toggle('text-white', added);
                        toggleCartCardBtn.classList.toggle('border-teal-500', added);
                        toggleCartCardBtn.classList.toggle('shadow-sm', added);
                        toggleCartCardBtn.classList.toggle('shadow-teal-500/20', added);
                        toggleCartCardBtn.classList.toggle('bg-slate-800/90', !added);
                        toggleCartCardBtn.classList.toggle('text-slate-200', !added);
                        toggleCartCardBtn.classList.toggle('border-slate-700', !added);
                        cardEl.classList.toggle('border-teal-500/70', added);
                        cardEl.classList.toggle('ring-1', added);
                        cardEl.classList.toggle('ring-teal-500/30', added);
                        cardEl.classList.toggle('border-slate-800', !added);
                    });
                }

                // 1. 論點樹展開/收折
                const toggleTreeBtn = cardEl.querySelector('.btn-toggle-card-tree');
                const treeBody = cardEl.querySelector('.card-tree-body');
                const treeIcon = cardEl.querySelector('.card-tree-icon');
                if (toggleTreeBtn && treeBody) {
                    toggleTreeBtn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        const isHidden = treeBody.classList.contains('hidden');
                        treeBody.classList.toggle('hidden', !isHidden);
                        if (treeIcon) treeIcon.classList.toggle('rotate-180', isHidden);
                    });
                }

                // 2. 一鍵複製單篇論點 Markdown (Phase 2.2 核心)
                const copyBtn = cardEl.querySelector('.btn-copy-article');
                const copyTextSpan = cardEl.querySelector('.btn-copy-text');
                if (copyBtn) {
                    copyBtn.addEventListener('click', async (e) => {
                        e.preventDefault();
                        e.stopPropagation();

                        const md = this.buildArticleMarkdown(art, art._topicKey);
                        if (!md) {
                            showToast('未找到該研報之論點結構資料');
                            return;
                        }

                        const success = await copyToClipboard(md, `已複製【${displayTitle}】階層論點結構至剪貼簿！`);
                        if (success) {
                            cardEl.classList.add('ring-1', 'ring-teal-500/50', 'border-teal-500/50');
                            setTimeout(() => {
                                cardEl.classList.remove('ring-1', 'ring-teal-500/50', 'border-teal-500/50');
                            }, 1500);

                            if (copyTextSpan) {
                                const origText = copyTextSpan.textContent;
                                copyTextSpan.textContent = '已複製 ✓';
                                copyBtn.classList.add('bg-emerald-500', 'text-white', 'border-emerald-500', 'shadow-md', 'shadow-emerald-500/20');
                                copyBtn.classList.remove('bg-teal-500/10', 'text-teal-300', 'border-teal-500/30');

                                setTimeout(() => {
                                    copyTextSpan.textContent = origText;
                                    copyBtn.classList.remove('bg-emerald-500', 'text-white', 'border-emerald-500', 'shadow-md', 'shadow-emerald-500/20');
                                    copyBtn.classList.add('bg-teal-500/10', 'text-teal-300', 'border-teal-500/30');
                                }, 2000);
                            }
                        }
                    });
                }

                container.appendChild(cardEl);
            });
        }

        // 動態渲染專題完整階層樹狀檔案庫 (Phase 1 核心)
        renderFullHierarchyArchive(filterTopic = this.currentFilter) {
            const container = document.getElementById('full-hierarchy-tree-container');
            if (!container) return;

            const list = this.collectFilteredArticles(filterTopic);
            container.innerHTML = '';

            list.forEach(art => {
                const cfg = TOPIC_CONFIG_MAP[art._topicKey];
                const topicInfo = cfg
                    ? { badge: cfg.badgeClass, name: cfg.shortLabel }
                    : { badge: 'bg-slate-700 text-slate-300', name: '研報' };
                const pillars = art.h2_pillars || [];
                const pillarsCount = pillars.length;
                const artFullUrl = getFullAnchorUrl(art.url, '');

                const itemEl = document.createElement('div');
                itemEl.className = 'archive-tree-item bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-700/80 transition-all shadow-sm flex flex-col';

                itemEl.innerHTML = `
                    <div class="p-4 bg-slate-855/60 border-b border-slate-800 flex items-center justify-between gap-3">
                        <div class="min-w-0 flex-1">
                            <div class="flex items-center gap-2 mb-1">
                                <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold border ${topicInfo.badge}">
                                    ${topicInfo.name}
                                </span>
                                <span class="text-[11px] text-slate-400 font-mono">
                                    ${art.date || art.published_date || ''}
                                </span>
                            </div>
                            <h4 class="text-sm font-semibold text-slate-100 truncate">
                                <a href="${artFullUrl}" class="hover:text-teal-400 transition-colors" target="_blank" rel="noopener">
                                    ${art.title}
                                </a>
                            </h4>
                        </div>
                        <div class="flex items-center gap-1.5 shrink-0">
                            <button type="button" class="btn-copy-archive-single px-2.5 py-1.5 rounded-lg bg-teal-500/10 hover:bg-teal-500/20 text-teal-300 hover:text-teal-200 border border-teal-500/30 hover:border-teal-500/50 text-[11px] font-medium flex items-center gap-1 transition-all" title="複製本篇論點結構">
                                <svg class="w-3 h-3 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"></path></svg>
                                <span class="btn-copy-archive-single-text">複製論點</span>
                            </button>
                            <button type="button" class="btn-toggle-archive-tree p-1.5 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-400 hover:text-slate-200 transition-colors" title="展開/收合目錄">
                                <svg class="archive-tree-icon w-4 h-4 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                            </button>
                        </div>
                    </div>
                    <div class="archive-tree-body p-4 bg-slate-950/40 text-xs text-slate-300 space-y-2.5 max-h-72 overflow-y-auto">
                        ${pillarsCount > 0 ? pillars.map((p, pIdx) => {
                            const pUrl = getFullAnchorUrl(art.url, p.id);
                            return `
                            <div class="border-l-2 border-teal-500/50 pl-2.5 py-0.5">
                                <div class="font-medium text-slate-200">
                                    <a href="${pUrl}" class="hover:text-teal-400 transition-colors" target="_blank" rel="noopener">
                                        [${pIdx + 1}] ${p.title}
                                    </a>
                                </div>
                                ${(p.h3_details && p.h3_details.length > 0) ? `
                                <div class="mt-1 pl-2 space-y-1 text-[11px] text-slate-400">
                                    ${p.h3_details.map(h3 => {
                                        const h3Url = getFullAnchorUrl(art.url, h3.id);
                                        return `<div>• <a href="${h3Url}" class="hover:text-teal-300 transition-colors" target="_blank" rel="noopener">${h3.title}</a></div>`;
                                    }).join('')}
                                </div>
                                ` : ''}
                            </div>
                            `;
                        }).join('') : '<div class="text-slate-500 italic text-[11px]">本篇無獨立 H2 階層劃分</div>'}
                    </div>
                `;

                // 綁定單篇折疊切換
                const toggleBtn = itemEl.querySelector('.btn-toggle-archive-tree');
                const treeBody = itemEl.querySelector('.archive-tree-body');
                const treeIcon = itemEl.querySelector('.archive-tree-icon');
                if (toggleBtn && treeBody && treeIcon) {
                    toggleBtn.addEventListener('click', () => {
                        const isHidden = treeBody.classList.toggle('hidden');
                        treeIcon.classList.toggle('rotate-180', !isHidden);
                    });
                }

                // 綁定單篇論點結構複製
                const copySingleBtn = itemEl.querySelector('.btn-copy-archive-single');
                if (copySingleBtn) {
                    copySingleBtn.addEventListener('click', async (e) => {
                        e.stopPropagation();
                        const md = this.buildArticleMarkdown(art, art._topicKey);
                        const success = await copyToClipboard(md, `已複製【${art.title}】論點結構至剪貼簿！`);
                        if (success) {
                            const textSpan = copySingleBtn.querySelector('.btn-copy-archive-single-text');
                            if (textSpan) {
                                const origText = textSpan.textContent;
                                textSpan.textContent = '已複製 ✓';
                                copySingleBtn.classList.add('bg-emerald-500', 'text-white', 'border-emerald-500');
                                copySingleBtn.classList.remove('bg-teal-500/10', 'text-teal-300', 'border-teal-500/30');
                                setTimeout(() => {
                                    textSpan.textContent = origText;
                                    copySingleBtn.classList.remove('bg-emerald-500', 'text-white', 'border-emerald-500');
                                    copySingleBtn.classList.add('bg-teal-500/10', 'text-teal-300', 'border-teal-500/30');
                                }, 2000);
                            }
                        }
                    });
                }

                container.appendChild(itemEl);
            });
        }

        // 批次按最新時間倒序複製檔案庫中全部文章論點 (Phase 1 強化)
        async copyAllArchiveChrono() {
            const filterTopic = this.currentFilter || 'all';
            if (filterTopic === 'all' && !this._allLoaded) {
                await this.loadAllTopicDatasets();
            } else if (filterTopic !== 'all' && !this.datasets[filterTopic]) {
                await this.loadTopicDataset(filterTopic);
            }

            const list = this.collectFilteredArticles(filterTopic);

            if (list.length === 0) {
                showToast('查無可複製之文章論點');
                return;
            }

            // 嚴格按最新發布時間倒序排列 (Desc, 最新時間在前)
            list.sort((a, b) => {
                const dateA = a.date || a.published_date || '1970-01-01';
                const dateB = b.date || b.published_date || '1970-01-01';
                return dateB.localeCompare(dateA);
            });

            const cfg = TOPIC_CONFIG_MAP[filterTopic];
            const scopeName = filterTopic === 'all'
                ? '全站 6 大專題'
                : ((cfg && cfg.label) || '專題');

            const header = [
                `# Mason Yang Blog — ${scopeName}研報論點結構總庫`,
                `> 篇數總計：${list.length} 篇 | 排序準則：依發布時間倒序排列 (最新在前)`,
                `> 導出時間：${new Date().toISOString().slice(0, 10)} | 來源：思考鏈工作台 (CoT Studio)`,
                '',
                '---',
                ''
            ].join('\n');

            const body = list.map((art, idx) => {
                const prefix = `<!-- [${idx + 1}/${list.length}] 發布日期: ${art.date || art.published_date || '未標註'} | 專題: ${art._topicKey} -->\n`;
                return prefix + this.buildArticleMarkdown(art, art._topicKey);
            }).join('\n\n---\n\n');

            const fullText = header + body;

            const copyBtn = document.getElementById('btn-copy-all-archive-chrono');
            const textSpan = document.getElementById('btn-copy-all-archive-text');

            const success = await copyToClipboard(fullText, `已複製【${scopeName}】全部 ${list.length} 篇研報論點（已按最新時間排序）！`);
            if (success && textSpan && copyBtn) {
                const origText = textSpan.textContent;
                textSpan.textContent = '已複製全部論點 ✓';
                copyBtn.classList.add('bg-emerald-500', 'text-white', 'border-emerald-500');
                copyBtn.classList.remove('bg-teal-500/10', 'text-teal-300', 'border-teal-500/40');
                setTimeout(() => {
                    textSpan.textContent = origText;
                    copyBtn.classList.remove('bg-emerald-500', 'text-white', 'border-emerald-500');
                    copyBtn.classList.add('bg-teal-500/10', 'text-teal-300', 'border-teal-500/40');
                }, 2500);
            }
        }
    }

    // 暴露全域與模組命名空間
    if (typeof window !== 'undefined') {
        window.CoTStudio = {
            Controller: CoTStudioController,
            TOPIC_CONFIG: TOPIC_CONFIG,
            VALID_VIEWS: VALID_VIEWS,
            estimateTokens: estimateTokens,
            copyToClipboard: copyToClipboard,
            showToast: showToast
        };
    }

    if (typeof module !== 'undefined' && module.exports) {
        module.exports = {
            CoTStudioController,
            TOPIC_CONFIG,
            VALID_VIEWS,
            estimateTokens,
            copyToClipboard,
            showToast
        };
    }

    // 自動於 DOMContentLoaded 初始化
    if (typeof document !== 'undefined' && document.addEventListener) {
        document.addEventListener('DOMContentLoaded', () => {
            if (document.getElementById('cot-prompt-output')) {
                const controller = new CoTStudioController();
                controller.init();
                if (typeof window !== 'undefined') {
                    window.cotStudioController = controller;
                }
            }
        });
    }
})();
