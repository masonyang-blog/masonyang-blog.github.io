/**
 * Core Knowledge Data Repository
 * [專案規格] 數據架構手冊：doc/core/tech-data-architecture.md
 * 
 * 1. 職責：定義術語、知識圖譜與心智模型。
 * 2. 欄位規範：
 *    - id: 與 Mandala 及 Articles 聯動之鎖鑰 (kebab-case)。
 *    - title: 統一標題屬性。
 *    - relatedArticleId: 聯動 ArticlesData 的 ID，觸發「深度閱讀」區塊。
 * 3. 維護規則：與 knowledge/ 目錄下的 HTML 檔案保持同步。
 */
(function (global) {
    const _knowledgeData = [
        {
            id: '20260512-ev-charging-bottleneck-analysis',
            category: 'knowledge-card',
            published: '2026-05-12',
            modified: '2026-05-12',
            tag: 'ai-infra',
            title: 'Tesla EV Charging Bottleneck Analysis',
            desc: '分析特斯拉兆瓦級充電技術與電網整合挑戰的專題報導。',
            link: 'news/20260512-ev-charging-bottleneck-analysis.html',
            keywords: 'Tesla, MCS, Megawatt Charging, Grid',
            relatedArticleId: '20260512-ev-charging-bottleneck-analysis'
        },
        {
            id: 'tesla-inc',
            category: 'knowledge-card',
            tag: 'ai-infra',
            title: 'Tesla, Inc.',
            desc: '全球領先的電動車與能源公司，其超充網絡是其核心競爭力。',
            link: 'https://www.tesla.com'
        },
        {
            id: 'megawatt-charging-system',
            category: 'knowledge-card',
            tag: 'ai-infra',
            title: 'Megawatt Charging System (MCS)',
            desc: '專為重型電動車（如 Semi）設計的兆瓦級充電標準，最高功率可達 3.75MW。',
            link: 'https://en.wikipedia.org/wiki/Megawatt_Charging_System'
        },
        {
            id: 'grid-connection-delay',
            category: 'knowledge-card',
            tag: 'ai-infra',
            title: 'Grid Connection Delay',
            desc: '電網接入延遲已成為充電基礎設施擴張的最大非技術瓶頸，平均週期達 950 天。',
            link: 'knowledge/grid-connection-delay.html',
            relatedArticleId: '20260512-ev-charging-bottleneck-analysis'
        },
        {
            id: 'genius-act',
            category: 'knowledge-card',
            published: '2026-04-08',
            modified: '2026-04-09',
            tag: 'reg',
            title: '美國《天才法案》(GENIUS Act)：數字資產聯邦監管、穩定幣架構與美債市場影響全解析',
            desc: '美國首部聯邦穩定幣法律。確立了 PPSI 許可制度，強制 1:1 美債儲備，將穩定幣正式納入官方金融體系。',
            link: 'knowledge/genius-act.html',
            keywords: '穩定幣監管, Genius Act, 加密法規, 合規要求, PPSI, 美債儲備',
            summary: '它是美國數位金融史上的分水嶺，透過建立「許可發行人制度」與「美債儲備硬約束」，強化了美元在數位時代的霸權地位。',
            mentions: [
                { "@type": "Thing", "name": "穩定幣監管" },
                { "@type": "Thing", "name": "Genius Act" }
            ],
            relatedArticleId: 'crypto-stablecoin'
        },
        {
            id: 'btc',
            category: 'knowledge-card',
            series: 'bitcoin',
            series_type: 'spoke',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'web3',
            title: 'Bitcoin (BTC)',
            desc: '比特幣是世界上第一個去中心化的數位貨幣，由中本聰於 2008 年提出。它不依賴任何中央機構，而是通過區塊鏈技術和工作量證明（PoW）機制來確保交易的安全與紀錄的不可篡改。',
            link: 'project/btc.html',
            keywords: '比特幣是什麼, BTC 定義, 數位黃金, 中本聰, 區塊鏈貨幣, 抗通膨資產',
            summary: '被視為「數位黃金」，是加密貨幣市場的價值錨定物，亦是抵抗法幣通膨的最佳工具。',
            mentions: [
                { "@type": "Thing", "name": "比特幣是什麼" },
                { "@type": "Thing", "name": "BTC 定義" },
                { "@type": "Thing", "name": "數位黃金" },
                { "@type": "Thing", "name": "中本聰" }
            ],
            relatedArticleId: 'crypto-btc-01-valuation-models'
        },
        {
            id: 'eth',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'web3',
            title: 'Ethereum (ETH)',
            desc: '以太坊是一個具備「智能合約」功能的開源區塊鏈平台。如果說比特幣是計算機，以太坊就是世界電腦，允許開發者在其上構建各種去中心化應用程式 (DApps)。',
            link: 'project/eth.html',
            keywords: '以太坊是什麼, ETH 定義, 世界電腦, 智能合約平台, Defi 基石, DApp 運行',
            summary: 'DeFi、NFT、GameFi 等生態的基石，推動了區塊鏈從「貨幣」走向「應用」的革命。',
            mentions: [
                { "@type": "Thing", "name": "以太坊是什麼" },
                { "@type": "Thing", "name": "ETH 定義" },
                { "@type": "Thing", "name": "世界電腦" },
                { "@type": "Thing", "name": "智能合約平台" }
            ]
        },
        {
            id: 'stablecoin',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'web3',
            title: 'Stablecoin (穩定幣)',
            desc: '穩定幣是一種價格與法幣（如美元）掛鉤的加密貨幣。它旨在解決加密貨幣價格波動劇烈的問題，同時保留了區塊鏈轉帳快速、低成本的特性。',
            link: 'post/crypto-stablecoin.html',
            keywords: '穩定幣是什麼, USDT, USDC, 避險資產, 出金入金, 法幣掛鉤',
            summary: '連接法幣與加密世界的橋樑，是交易、借貸與支付結算最主要的媒介。',
            mentions: [
                { "@type": "Thing", "name": "穩定幣是什麼" },
                { "@type": "Thing", "name": "USDT" },
                { "@type": "Thing", "name": "USDC" },
                { "@type": "Thing", "name": "避險資產" }
            ],
            relatedArticleId: 'crypto-stablecoin'
        },
        {
            id: 'us-exceptionalism',
            category: 'knowledge-card',
            topicId: 'topic-macro',
            published: '2025-10-15',
            modified: '2026-11-28',
            tag: 'macro',
            title: '美國例外主義 (US Exceptionalism)',
            desc: '指美國經濟在全球放緩的背景下，憑藉高科技創新（AI）與強勁的消費需求，展現出獨特的增長韌性。',
            link: 'knowledge/us-exceptionalism.html',
            keywords: '美國經濟, AI 創新, 美元走強, 全球資金往哪走, 風險資產避風港',
            summary: '解釋了美元資產（包括美股與加密資產）為何持續吸引全球資金。複雜的穩定性支撐了風險資產價格。',
            mentions: [
                { "@type": "Thing", "name": "美國經濟" },
                { "@type": "Thing", "name": "AI 創新" },
                { "@type": "Thing", "name": "美元走強" },
                { "@type": "Thing", "name": "全球資金往哪走" }
            ],
            relatedArticleId: 'crypto-btc-02-price-factors'
        },
        {
            id: 'neutral-rate',
            category: 'knowledge-card',
            topicId: 'topic-macro',
            published: '2025-10-15',
            modified: '2026-12-13',
            tag: 'macro',
            title: '中性利率 (Neutral Rate)',
            desc: '既不刺激也不抑制經濟增長的理論利率水平。後零利率時代的結構性中性利率維持在 3.5% 左右，高於疫情前水平。',
            link: 'knowledge/neutral-rate.html',
            keywords: '中性利率, 何時降息, 借貸成本, 資產定價, 聯準會目標利率',
            summary: '這意味著「低利率時代」一去不復返，資產定價必須適應更高的無風險利率與機會成本。',
            mentions: [
                { "@type": "Thing", "name": "中性利率" },
                { "@type": "Thing", "name": "何時降息" },
                { "@type": "Thing", "name": "借貸成本" },
                { "@type": "Thing", "name": "資產定價" }
            ],
            relatedArticleId: 'crypto-btc-03-macro-analysis'
        },
        {
            id: 'liquidity-sponge',
            category: 'knowledge-card',
            topicId: 'topic-macro',
            series: 'bitcoin',
            series_type: 'spoke',
            published: '2025-10-15',
            modified: '2026-12-22',
            tag: 'macro',
            title: '流動性海綿理論 (Liquidity Sponge) 完整指南',
            desc: '描述比特幣吸收全球過剩貨幣供應的能力。當 M2 貨幣供應量增加時，比特幣往往表現優於其他資產。',
            link: 'knowledge/liquidity-sponge.html',
            keywords: '貨幣超發, 印鈔機, 購買力下降, 抗通膨, BTC vs M2, 對沖美元, 購買力護城河, M2 成長預測, 避險功能',
            summary: '比特幣價格與全球 M2 增長率的耦合度越來越高，成為對沖貨幣貶值的工具。',
            mentions: [
                { "@type": "Thing", "name": "貨幣超發" },
                { "@type": "Thing", "name": "印鈔機" },
                { "@type": "Thing", "name": "購買力下降" },
                { "@type": "Thing", "name": "抗通膨" }
            ],
            relatedArticleId: 'crypto-btc-01-valuation-models'
        },
        {
            id: 'asset-correlation',
            category: 'knowledge-card',
            topicId: 'topic-macro',
            published: '2025-10-15',
            modified: '2026-12-13',
            tag: 'macro',
            title: '資產相關性與避險屬性 (Asset Correlation) 完整指南',
            desc: '決定比特幣在投資組合中扮演高 Beta 科技股或避險資產的關鍵參數。隨機構化演進，須動態追蹤其與納斯達克及黃金之相關係數切換。',
            link: 'knowledge/asset-correlation.html',
            keywords: '美股連動, 納斯達克, 避險還是風險資產, 資產組合配置, 相關係數',
            summary: '構建投資組合時的關鍵參數，打破了「數位黃金」完全避險的迷思。',
            mentions: [
                { "@type": "Thing", "name": "美股連動" },
                { "@type": "Thing", "name": "納斯達克" },
                { "@type": "Thing", "name": "避險還是風險資產" },
                { "@type": "Thing", "name": "資產組合配置" }
            ],
            relatedArticleId: 'crypto-btc-02-price-factors'
        },
        {
            id: 'btc-halving-cycle',
            category: 'knowledge-card',
            topicId: 'topic-crypto-web3',
            series: 'bitcoin',
            series_type: 'spoke',
            published: '2025-10-15',
            modified: '2026-12-13',
            tag: 'web3',
            subtag: 'onchain',
            title: 'Four Year Cycle (四年減半週期)',
            desc: '傳統觀點認為比特幣每四年的產量減半會導致供應衝擊並推動價格暴漲。然而，實證數據顯示此模型已受到 ETF 流動性與宏觀因素的強烈挑戰。',
            link: 'knowledge/four-year-cycle.html',
            keywords: '比特幣減半, 四年週期, 現在在週期哪裡, 牛市結束了嗎, 歷史規律',
            summary: '理解為什麼歷史規律可能會失效，是從新手進階到成熟投資者的必經之路。',
            mentions: [
                { "@type": "Thing", "name": "比特幣減半" },
                { "@type": "Thing", "name": "四年週期" },
                { "@type": "Thing", "name": "現在在週期哪裡" },
                { "@type": "Thing", "name": "牛市結束了嗎" }
            ],
            relatedArticleId: 'crypto-btc-01-valuation-models'
        },
        {
            id: 'liquidity-cycle',
            category: 'knowledge-card',
            series: 'bitcoin',
            series_type: 'spoke',
            published: '2026-02-13',
            modified: '2026-12-13',
            tag: 'macro',
            title: '全球流動性週期 (Liquidity Cycle) 完整指南',
            desc: '一個基於全球債務再融資與央行資產負債表擴張的三年週期，正逐漸取代比特幣傳統的四年減半週期。',
            link: 'knowledge/liquidity-cycle.html',
            keywords: '',
            summary: '投資者應更多關注宏觀流動性指標（如通膨、利率），而非單純等待「減半」帶來的供應衝擊。',
            mentions: [
                
            ],
            relatedArticleId: 'crypto-btc-02-price-factors'
        },
        {
            id: 'rainbow-chart',
            category: 'knowledge-card',
            topicId: 'topic-crypto-web3',
            published: '2025-10-15',
            modified: '2026-12-22',
            tag: 'web3',
            subtag: 'onchain',
            title: '彩虹圖 (Rainbow Chart)',
            desc: '一種對數回歸圖表，用不同顏色的帶狀區域來標示比特幣價格處於「低估（Fire Sale）」還是「泡沫（Bubble）」階段。',
            link: 'knowledge/rainbow-chart.html',
            keywords: '比特幣便宜嗎, 現在可以買嗎, 市場過熱了嗎, 抄底指標, 長線進場點, 九色階層, 現在是哪個顏色, 情緒週期, 視覺化抄底',
            summary: '提供了長線投資者判斷進出場時機的視覺化工具，避免在情緒過熱時追高。',
            mentions: [
                { "@type": "Thing", "name": "比特幣便宜嗎" },
                { "@type": "Thing", "name": "現在可以買嗎" },
                { "@type": "Thing", "name": "市場過熱了嗎" },
                { "@type": "Thing", "name": "抄底指標" }
            ],
            relatedArticleId: 'crypto-btc-04-onchain-cycles'
        },
        {
            id: 'blockchain',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'web3',
            title: 'Blockchain (區塊鏈)',
            desc: '一種分散式的數位帳本技術，資料以「區塊」的形式串接，並透過密碼學確保不可篡改。每個節點都保存一份完整的帳本副本。',
            link: '',
            keywords: '自動執行合約, Code is Law, 程式化金融, 去許可化',
            summary: '創造了「去信任化」的協作基礎，是 Web3 世界的底層操作系統。',
            mentions: [
                { "@type": "Thing", "name": "自動執行合約" },
                { "@type": "Thing", "name": "Code is Law" },
                { "@type": "Thing", "name": "程式化金融" },
                { "@type": "Thing", "name": "去許可化" }
            ]
        },
        {
            id: 'smart-contract',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'web3',
            title: 'Smart Contract (智能合約)',
            desc: '部署在區塊鏈上的自動執行程式碼。當滿足預設條件時，合約會自動執行相應的操作（如轉帳、發幣），無需人工干預。',
            link: '',
            keywords: '',
            summary: '實現了「程式碼即法律 (Code is Law)」，是 DeFi 與 DApps 運作的核心與靈魂。',
            mentions: [
                
            ]
        },
        {
            id: 'depin',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-12-06',
            tag: 'web3',
            subtag: 'depin',
            title: '去中心化實體基礎設施 (DePIN)',
            desc: '透過區塊鏈代幣激勵與無許可市場，聚合全球閒置 GPU 算力、儲存空間與頻寬建置的實體基礎設施網路；io.net 與 Bittensor 等可較雲端省 50%–70% 成本，惟受限於廣域網 10–50ms 通訊延遲（訓練 MFU 崩跌至 9.4%–17.8%）與代幣補貼死亡螺旋風險。',
            link: 'knowledge/depin.html',
            relatedArticleId: '20260817-crypto-ai-vc-investment-strategy',
            topicId: 'topic-ai',
            keywords: 'DePIN, 去中心化實體基礎設施, 去中心化物理基礎設施, 分散式算力, 去中心化算力, 算力套利, 硬體挖礦, 算力租借',
            summary: '解析 DePIN（去中心化實體基礎設施） 的雙邊算力套利經濟學與物理極限，量化 50%–70% 雲端價差、WAN 20–50ms 延遲下 MFU 崩跌至 9.4%–17.8%，以及長尾節點低於 15% 稼動率之死亡螺旋風險。',
            mentions: [
                { "@type": "Thing", "name": "Decentralized Physical Infrastructure Networks (DePIN)" },
                { "@type": "Thing", "name": "io.net" },
                { "@type": "Thing", "name": "Aethir" },
                { "@type": "Thing", "name": "Bittensor" }
            ]
        },
        {
            id: 'layer2-base',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'web3',
            subtag: 'scaling',
            title: 'Base (Coinbase L2)',
            desc: '由 Coinbase 推出、基於 OP Stack 構建的以太坊 Layer 2。旨在將其龐大的 Web2 用戶群導入鏈上世界。',
            link: 'post/crypto-btc-03-macro-analysis.html',
            keywords: 'BASE 鏈, Coinbase L2, 以太坊擴容, 手續費便宜',
            summary: '2026 年領先的 L2 之一，展示了中心化交易所如何構建去中心化生態系統的成功範例。',
            mentions: [
                { "@type": "Thing", "name": "BASE 鏈" },
                { "@type": "Thing", "name": "Coinbase L2" },
                { "@type": "Thing", "name": "以太坊擴容" },
                { "@type": "Thing", "name": "手續費便宜" }
            ]
        },
        {
            id: 'clarity-act',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'reg',
            title: 'CLARITY Act',
            desc: '解決 SEC 與 CFTC 管轄權爭議的法案。明確定義了哪些資產屬於「數位商品」而非證券。',
            link: 'post/crypto-btc-03-macro-analysis.html',
            keywords: '',
            summary: '為交易所合規鋪平道路，並允許傳統銀行開始提供加密資產託管服務。',
            mentions: [
                
            ],
            relatedArticleId: '20260521-clarity-act-legislative-analysis'
        },
        {
            id: 'dats',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'reg',
            title: 'DATs (數位資產財庫)',
            desc: 'Digital Asset Treasuries。指上市公司（如 MicroStrategy）將比特幣納入資產負債表作為儲備資產的策略。',
            link: 'post/crypto-btc-03-macro-analysis.html',
            keywords: '上市公司買比特幣, MicroStrategy 策略, 企業儲備, 機構進場',
            summary: '企業採納比特幣的里程碑，未來可能被納入 MSCI 等全球指數，帶來巨大的被動買盤。',
            mentions: [
                { "@type": "Thing", "name": "上市公司買比特幣" },
                { "@type": "Thing", "name": "MicroStrategy 策略" },
                { "@type": "Thing", "name": "企業儲備" },
                { "@type": "Thing", "name": "機構進場" }
            ],
            relatedArticleId: 'btc-etf-vs-dat-treasury-comparison'
        },
        {
            id: 'blackrock-buidl',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'reg',
            title: 'BlackRock BUIDL',
            desc: '貝萊德推出的代幣化基金。允許投資者在鏈上持有美國國債等傳統資產，並實現全天候即時結算。',
            link: 'post/crypto-btc-03-macro-analysis.html',
            keywords: '',
            summary: '傳統金融 (TradFi) 與去中心化金融 (DeFi) 融合的旗艦項目，推動 RWA 賽道爆發。',
            mentions: [
                
            ],
            relatedArticleId: 'crypto-rwa'
        },
        {
            id: 'coin-vs-token',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'web3',
            title: 'Coin vs. Token',
            desc: 'Coin (原生代幣) 擁有獨立的區塊鏈 (如 BTC, SOL)；Token (應用代幣) 則寄生於現有區塊鏈上 (如 ERC-20 代幣, USDT)。',
            link: '',
            keywords: '',
            summary: '區分資產的技術屬性與價值來源的基礎概念。',
            mentions: [
                
            ]
        },
        {
            id: 'rwa-asset',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'web3',
            subtag: 'rwa',
            title: 'RWA (現實世界資產)',
            desc: 'Real World Assets。將房地產、國債、藝術品等線下資產通過代幣化引入區塊鏈市場。',
            link: 'post/crypto-rwa.html',
            keywords: '現實資產代幣化, 國債上鏈, 資產證券化, 2026 投資重點',
            summary: '2026 年核心投資敘事。Ondo Finance 等項目讓鏈上資金能無風險地獲取美債收益。',
            mentions: [
                { "@type": "Thing", "name": "現實資產代幣化" },
                { "@type": "Thing", "name": "國債上鏈" },
                { "@type": "Thing", "name": "資產證券化" },
                { "@type": "Thing", "name": "2026 投資重點" }
            ],
            relatedArticleId: 'crypto-rwa'
        },
        {
            id: 'defi',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'web3',
            subtag: 'defi',
            title: 'DeFi (去中心化金融)',
            desc: '建立在區塊鏈上的金融體系，用智能合約取代銀行與券商，提供借貸、交易、衍生品等服務。',
            link: '',
            keywords: '',
            summary: '實現金融普惠，讓資金能無許可地在全球自由流動。',
            mentions: [
                
            ]
        },
        {
            id: 'sky-protocol',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'web3',
            subtag: 'defi',
            title: 'Sky Protocol (原 MakerDAO)',
            desc: 'MakerDAO 的轉型升級版。推出了新的穩定幣 USDS 與治理代幣 SKY，並引入具備特定功能的 SubDAOs。',
            link: 'post/crypto-btc-03-macro-analysis.html',
            keywords: '',
            summary: 'DeFi 老牌龍頭為了適應監管（如凍結功能）與擴大採用而進行的重大戰略轉型。',
            mentions: [
                
            ]
        },
        {
            id: 'ai-agent',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'ai-infra',
            title: 'AI Agent (AI 代理)',
            desc: '具備自主決策能力的 AI 程式。能自動分析輿情、管理鏈上資產、執行複雜的 DeFi 策略。',
            link: 'post/crypto-btc-03-macro-analysis.html',
            keywords: '',
            summary: '例如 Fetch.ai 與 SingularityNET 組成的 ASI 聯盟，試圖去中心化 AI 的控制權。',
            mentions: [
                
            ],
            relatedArticleId: 'agentic-commerce-business-models'
        },
        {
            id: 'wallet-types',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'web3',
            subtag: 'security',
            title: 'Custodial vs. Non-Custodial',
            desc: '託管型 (交易所) 由平台保管私鑰；非託管型 (Metamask) 由用戶自己保管助記詞。',
            link: 'knowledge/wallet-types.html',
            keywords: '託管型, 非託管型, 資產主權, 便利性, 私鑰保管',
            summary: '「Not Your Keys, Not Your Coins」。資產主權與便利性之間的權衡。',
            mentions: [
                { "@type": "Thing", "name": "託管型" },
                { "@type": "Thing", "name": "非託管型" },
                { "@type": "Thing", "name": "資產主權" },
                { "@type": "Thing", "name": "便利性" }
            ],
            relatedArticleId: 'eth-etf-staking-vs-onchain-staking-comparison'
        },
        {
            id: 'meme-coin',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'web3',
            subtag: 'defi',
            title: 'Memecoin (迷因幣)',
            desc: '源自網路文化，價值主要取決於社群共識與注意力。如 DOGE, PEPE。',
            link: 'post/crypto-meme.html',
            keywords: '迷因幣, DOGE, PEPE, 注意力經濟, 社群共識',
            summary: '展現了加密市場獨特的「注意力經濟」，風險極高但爆發力強。',
            mentions: [
                { "@type": "Thing", "name": "迷因幣" },
                { "@type": "Thing", "name": "DOGE" },
                { "@type": "Thing", "name": "PEPE" },
                { "@type": "Thing", "name": "注意力經濟" }
            ],
            relatedArticleId: 'crypto-meme'
        },
        {
            id: 'modular-blockchain',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'web3',
            subtag: 'scaling',
            title: '模組化區塊鏈 (Modular Blockchain)',
            desc: '將執行、結算、共識與數據可用性解耦的區塊鏈架構。Celestia 是此領域的代表，專注於解決不可能三角。',
            link: 'knowledge/modular-blockchain.html',
            keywords: '區塊鏈架構, 模組化, 區塊鏈革命, 執行層, 數據可用性',
            summary: '區塊鏈從「單體黑莓機」走向「模組化iPhone」的架構革命，是擴展至 10 億用戶的基石。',
            mentions: [
                { "@type": "Thing", "name": "區塊鏈架構" },
                { "@type": "Thing", "name": "模組化" },
                { "@type": "Thing", "name": "區塊鏈革命" },
                { "@type": "Thing", "name": "執行層" }
            ],
            relatedArticleId: 'crypto-tech'
        },
        {
            id: 'zk-rollup',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'web3',
            subtag: 'scaling',
            title: '零知識證明 (ZK-Rollup)',
            desc: '利用數學證明實現即時確認 (Instant Finality) 的 Layer 2 擴容方案。兼具隱私保護與極高的吞吐量。',
            link: 'knowledge/zk-rollup.html',
            keywords: '零知識證明, 即時確認, 區塊鏈擴容, 隱私保護, 吞吐量',
            summary: '被 Vitalik 視為擴容的「聖杯」，長期來看將憑藉安全性與成本優勢取代 Optimistic Rollup。',
            mentions: [
                { "@type": "Thing", "name": "零知識證明" },
                { "@type": "Thing", "name": "即時確認" },
                { "@type": "Thing", "name": "區塊鏈擴容" },
                { "@type": "Thing", "name": "隱私保護" }
            ],
            relatedArticleId: 'crypto-tech'
        },
        {
            id: 'prediction-markets',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'web3',
            subtag: 'defi',
            title: '預測市場 (Prediction Markets)',
            desc: '去中心化的資訊發現平台 (如 Polymarket)。利用「真金白銀」的博弈來過濾雜訊，獲取真實世界的概率資訊。',
            link: 'knowledge/prediction-markets.html',
            keywords: '去中心化, 資訊發現, 博弈機制, 真實數據, 預言機',
            summary: 'Web3 最成功的非金融應用場景 (Consumer App)，是 AI 獲取真實數據的潛在預言機。',
            mentions: [
                { "@type": "Thing", "name": "去中心化" },
                { "@type": "Thing", "name": "資訊發現" },
                { "@type": "Thing", "name": "博弈機制" },
                { "@type": "Thing", "name": "真實數據" }
            ],
            relatedArticleId: 'crypto-tech'
        },
        {
            id: 'knl-sov-tam',
            category: 'knowledge-card',
            series: 'bitcoin',
            series_type: 'spoke',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'web3',
            subtag: 'onchain',
            title: '數位黃金對標法 (SoV TAM Allocation) 完整指南',
            desc: '將比特幣視為數位黃金，透過對標全球黃金總市值與滲透率來估算其長期潛在價值。',
            link: 'knowledge/knl-sov-tam.html',
            keywords: '比特幣目標價, 黃金市值對標, BTC 潛力, 估值計算',
            summary: '幫助投資者設定長期預期回報與數位大宗商品的定價錨點。',
            mentions: [
                { "@type": "Thing", "name": "比特幣目標價" },
                { "@type": "Thing", "name": "黃金市值對標" },
                { "@type": "Thing", "name": "BTC 潛力" },
                { "@type": "Thing", "name": "估值計算" }
            ],
            relatedArticleId: 'crypto-btc-01-valuation-models'
        },
        {
            id: 'knl-nvt-ratio',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'web3',
            subtag: 'onchain',
            title: '比特幣 NVT 比率 (NVT Ratio) 完整指南',
            desc: '衡量市值與鏈上交易額比例的指標，被稱為加密貨幣界的「本益比」。',
            link: 'knowledge/knl-nvt-ratio.html',
            keywords: '加密貨幣本益比, 市場估值, 交易活躍度 vs 市值, 泡沫判斷',
            summary: '用於判斷市場是否因投機過熱而導致幣價脫離網路實際效用。',
            mentions: [
                { "@type": "Thing", "name": "加密貨幣本益比" },
                { "@type": "Thing", "name": "市場估值" },
                { "@type": "Thing", "name": "交易活躍度 vs 市值" },
                { "@type": "Thing", "name": "泡沫判斷" }
            ],
            relatedArticleId: 'crypto-btc-01-valuation-models'
        },
        {
            id: 'knl-s2f-model',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'web3',
            subtag: 'onchain',
            title: '庫存流量比模型 (Stock-to-Flow, S2F) 完整指南',
            desc: '根據現有庫存與年度產出流量的比例來量化資產稀缺性的模型。',
            link: 'knowledge/knl-s2f-model.html',
            keywords: '供給側模型, 減半效應, 稀缺性評估, 比特幣價格支撐',
            summary: '最經典的供給側模型，用於解析比特幣減半對價格的長期影響。',
            mentions: [
                { "@type": "Thing", "name": "供給側模型" },
                { "@type": "Thing", "name": "減半效應" },
                { "@type": "Thing", "name": "稀缺性評估" },
                { "@type": "Thing", "name": "比特幣價格支撐" }
            ],
            relatedArticleId: 'crypto-btc-01-valuation-models'
        },
        {
            id: 'knl-production-cost',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'web3',
            subtag: 'onchain',
            title: '比特幣生產成本模型 (Production Cost Model) 完整指南',
            desc: '基於挖礦成本（電費、設備等）來測算比特幣的鐵底價格。',
            link: 'knowledge/knl-production-cost.html',
            keywords: '邊際成本, 電力成本, 比特幣價格支撐, 挖礦成本, 比特幣價格支撐',
            summary: '為市場提供了一個基於物理能量消耗的剛性價值支撐參考。',
            mentions: [
                { "@type": "Thing", "name": "邊際成本" },
                { "@type": "Thing", "name": "電力成本" },
                { "@type": "Thing", "name": "比特幣價格支撐" },
                { "@type": "Thing", "name": "挖礦成本" }
            ],
            relatedArticleId: 'crypto-btc-01-valuation-models'
        },
        {
            id: 'knl-power-law',
            category: 'knowledge-card',
            series: 'bitcoin',
            series_type: 'spoke',
            published: '2025-10-15',
            modified: '2026-12-22',
            tag: 'web3',
            subtag: 'onchain',
            title: '比特幣冪律模型 (Bitcoin Power Law Model)',
            desc: '認為比特幣價格隨時間呈冪律增長的物理規律模型。',
            link: 'knowledge/knl-power-law.html',
            keywords: '長線走勢圖, 價格走廊, 不看短期波動, BTC 物理規律, 長期持有軌跡, 物理增長模型, BTC 數學規律',
            summary: '提供了一個穩定、長期的價格走廊，不受短期噪音干擾。',
            mentions: [
                { "@type": "Thing", "name": "長線走勢圖" },
                { "@type": "Thing", "name": "價格走廊" },
                { "@type": "Thing", "name": "不看短期波動" },
                { "@type": "Thing", "name": "BTC 物理規律" }
            ],
            relatedArticleId: 'crypto-btc-01-valuation-models'
        },
        {
            id: 'knl-global-liquidity',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'macro',
            title: '全球流動性概覽 (Global Liquidity) 完整指南',
            desc: '追蹤全球貨幣供應量與央行資產負債表，衡量流動性週期對資產的推動力。',
            link: 'knowledge/knl-global-liquidity.html',
            keywords: '',
            summary: '揭示了宏觀金融環境才是比特幣牛熊切換的終極推手。',
            mentions: [
                
            ],
            relatedArticleId: 'crypto-btc-03-macro-analysis'
        },
        {
            id: 'knl-macro-cpi',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'macro',
            title: '消費者物價指數 (CPI) 完整指南',
            desc: '消費者物價指數，衡量生活成本變動的核心指標。',
            link: 'knowledge/knl-macro-cpi.html',
            keywords: '物價上漲, 通膨數據, 聯準會臉色, 資產殺手, 生活成本',
            summary: '直接決定聯準會的貨幣政策走向，對風險資產價格有極強的週期驅動力。',
            mentions: [
                { "@type": "Thing", "name": "物價上漲" },
                { "@type": "Thing", "name": "通膨數據" },
                { "@type": "Thing", "name": "聯準會臉色" },
                { "@type": "Thing", "name": "資產殺手" }
            ],
            relatedArticleId: 'crypto-btc-03-macro-analysis'
        },
        {
            id: 'knl-macro-m1',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'macro',
            title: 'U.S. Money Supply (M1) 完整指南',
            desc: '美國狹義貨幣供應量，反映市場中最具流動性的現金與存款量。',
            link: 'knowledge/knl-macro-m1.html',
            keywords: '現金總量, 貨幣流動性, 資產上漲燃料, 印錢速度',
            summary: 'M1 的急劇增長通常預示著流動性氾濫，是資產價格上漲的燃料。',
            mentions: [
                { "@type": "Thing", "name": "現金總量" },
                { "@type": "Thing", "name": "貨幣流動性" },
                { "@type": "Thing", "name": "資產上漲燃料" },
                { "@type": "Thing", "name": "印錢速度" }
            ],
            relatedArticleId: 'crypto-btc-03-macro-analysis'
        },
        {
            id: 'knl-macro-m2',
            category: 'knowledge-card',
            topicId: 'topic-macro',
            published: '2025-10-15',
            modified: '2026-11-28',
            tag: 'macro',
            title: 'U.S. Money Supply (M2) 完整指南',
            desc: '美國廣義貨幣供應量，是衡量全球宏觀流動性水位的關鍵指標。',
            link: 'knowledge/knl-macro-m2.html',
            keywords: '全球錢變多了嗎, 流動性充裕, 大放水, 風險資產漲幅',
            summary: '比特幣價格與 M2 的增長呈現高度正相關，是抗通膨屬性的核心支撐。',
            mentions: [
                { "@type": "Thing", "name": "全球錢變多了嗎" },
                { "@type": "Thing", "name": "流動性充裕" },
                { "@type": "Thing", "name": "大放水" },
                { "@type": "Thing", "name": "風險資產漲幅" }
            ],
            relatedArticleId: 'crypto-btc-03-macro-analysis'
        },
        {
            id: 'knl-macro-usd-devaluation',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'macro',
            title: '美元貶值趨勢 (USD Devaluation) 完整指南',
            desc: '描述美元購買力隨時間推移持續損耗的現象。',
            link: 'knowledge/knl-macro-usd-devaluation.html',
            keywords: '美金不值錢了, 儲蓄被蠶食, 為什麼要換成 BTC, 法幣風險',
            summary: '比特幣被設計為一種「抗貶值」的數位資產，是防禦法幣系統風險的終極護城河。',
            mentions: [
                { "@type": "Thing", "name": "美金不值錢了" },
                { "@type": "Thing", "name": "儲蓄被蠶食" },
                { "@type": "Thing", "name": "為什麼要換成 BTC" },
                { "@type": "Thing", "name": "法幣風險" }
            ],
            relatedArticleId: 'crypto-btc-03-macro-analysis'
        },
        {
            id: 'knl-macro-treasury-yield',
            category: 'knowledge-card',
            topicId: 'topic-macro',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'macro',
            title: '美國十年期公債殖利率 (Treasury Yield) 完整指南',
            desc: '美債收益率，代表市場的無風險利率與經濟增長預期。',
            link: 'knowledge/knl-macro-treasury-yield.html',
            keywords: '無風險利率, 經濟衰退預兆, 債市波動, 機構資金轉向',
            summary: '收益率曲線倒掛通常預示著衰退風險，影響機構資金在避險與風險資產間的切換。',
            mentions: [
                { "@type": "Thing", "name": "無風險利率" },
                { "@type": "Thing", "name": "經濟衰退預兆" },
                { "@type": "Thing", "name": "債市波動" },
                { "@type": "Thing", "name": "機構資金轉向" }
            ],
            relatedArticleId: 'crypto-btc-03-macro-analysis'
        },
        {
            id: 'knl-macro-mortgage-rate',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'macro',
            title: '美國房貸利率 (Mortgage Rate) 完整指南',
            desc: '反映實體經濟借貸成本的指標，受基準利率與債市波動影響。',
            link: 'knowledge/knl-macro-mortgage-rate.html',
            keywords: '買房成本, 實體經濟壓力, 資金活水, 利率何時見頂',
            summary: '高昂的借貸成本會抑制流動性從房市釋出，間接影響資本市場的活水。',
            mentions: [
                { "@type": "Thing", "name": "買房成本" },
                { "@type": "Thing", "name": "實體經濟壓力" },
                { "@type": "Thing", "name": "資金活水" },
                { "@type": "Thing", "name": "利率何時見頂" }
            ],
            relatedArticleId: 'crypto-btc-03-macro-analysis'
        },
        {
            id: 'knl-macro-fed-balance-sheet',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'macro',
            title: 'Fed Balance Sheet (QT/QE) 完整指南',
            desc: '聯準會資產負債表，展現了央行注入（QE）或抽離（QT）流動性的實際規模。',
            link: 'knowledge/knl-macro-fed-balance-sheet.html',
            keywords: '收走流動性, QT QE 定義, 水龍頭開關, 熱錢總量',
            summary: '是宏觀水位的「水龍頭」，決定了市場中熱錢的總量與流向。',
            mentions: [
                { "@type": "Thing", "name": "收走流動性" },
                { "@type": "Thing", "name": "QT QE 定義" },
                { "@type": "Thing", "name": "水龍頭開關" },
                { "@type": "Thing", "name": "熱錢總量" }
            ],
            relatedArticleId: 'crypto-btc-03-macro-analysis'
        },
        {
            id: 'knl-onchain-investor-tool',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'web3',
            subtag: 'onchain',
            title: '比特幣投資者工具 (Investor Tool) 完整指南',
            desc: '利用 2 年均線及其倍數捕捉週期性買入與拋售點的投資者工具。',
            link: 'knowledge/knl-onchain-investor-tool.html',
            keywords: '均線倍數, 底部區間, 逃頂工具, 超買超賣',
            summary: '簡單直觀地定義了歷史級別的底部墊高點與瘋狂頂部墊高點。',
            mentions: [
                { "@type": "Thing", "name": "均線倍數" },
                { "@type": "Thing", "name": "底部區間" },
                { "@type": "Thing", "name": "逃頂工具" },
                { "@type": "Thing", "name": "超買超賣" }
            ],
            relatedArticleId: 'crypto-btc-04-onchain-cycles'
        },
        {
            id: 'knl-onchain-mvrv-zscore',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-12-22',
            tag: 'web3',
            subtag: 'onchain',
            title: 'MVRV 比率與 Z-Score 完整指南',
            desc: '整合基礎 MVRV 比率（流通市值 ÷ 實現市值）與標準化 Z-Score，衡量市場平均未實現盈虧並識別比特幣週期大底與過熱頂部。',
            link: 'knowledge/knl-onchain-mvrv-zscore.html',
            keywords: '比特幣大底, 週期底部, 歷史低位, 絕佳買點, 極度恐慌時期, 比特幣抄底, 逃頂指標, 平均盈利程度, 市場吸籌, 派發區間',
            summary: '被公認為判斷比特幣週期大底與大頂的最精確鏈上指標之一。',
            mentions: [
                { "@type": "Thing", "name": "比特幣大底" },
                { "@type": "Thing", "name": "週期底部" },
                { "@type": "Thing", "name": "歷史低位" },
                { "@type": "Thing", "name": "絕佳買點" }
            ],
            relatedArticleId: 'crypto-btc-04-onchain-cycles'
        },
        {
            id: 'knl-onchain-rsi',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'web3',
            subtag: 'onchain',
            title: '比特幣月線 RSI (Monthly RSI) 完整指南',
            desc: '衡量月線級別買賣盤強弱程度的相對強弱指標。',
            link: 'knowledge/knl-onchain-rsi.html',
            keywords: '超買區, 超賣區, 動能指標, 市場情緒熱度',
            summary: '判斷市場是否進入長期超買（泡沫）或超賣（機會）的關鍵信號。',
            mentions: [
                { "@type": "Thing", "name": "超買區" },
                { "@type": "Thing", "name": "超賣區" },
                { "@type": "Thing", "name": "動能指標" },
                { "@type": "Thing", "name": "市場情緒熱度" }
            ],
            relatedArticleId: 'crypto-btc-04-onchain-cycles'
        },
        {
            id: 'private-credit',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-12-13',
            tag: 'credit',
            title: 'Private Credit (私人信貸)：核心定義、風險機制與金融危機影響全解析',
            desc: '由非銀行金融機構直接提供的貸款，不涉及公開市場或傳統銀行體系。也稱為直接借貸。',
            link: 'knowledge/private-credit.html',
            keywords: '私人信貸, 直接貸款, 影子銀行, 替代投資, 非公開市場',
            summary: '這是當前影子銀行體系中增長最快的領域，在流動性收緊時，其缺乏透明度與次級市場定價的特性可能成為系統性風險。',
            mentions: [
                { '@type': 'Thing', 'name': '私人信貸' },
                { '@type': 'Thing', 'name': '直接貸款' }
            ],
            relatedArticleId: 'news-20260325-us-private-credit-crisis'
        },
        {
            id: 'shadow-banking',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-12-13',
            tag: 'credit',
            title: 'Shadow Banking (影子銀行)：核心定義、監管套利與系統性風險全解析',
            desc: '在正規銀行體系之外進行信用中介活動的金融機構與機制內容。',
            link: 'knowledge/shadow-banking.html',
            keywords: '影子銀行, 金融中介, 監管套利, 系統性風險',
            summary: '逃避中央銀行監管，其高槓桿使其在信貸週期逆轉時極其脆弱。',
            mentions: [
                { '@type': 'Thing', 'name': '影子銀行' }
            ],
            relatedArticleId: 'news-20260325-us-private-credit-crisis'
        },
        {
            id: 'bdcs-fund',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'credit',
            title: 'BDCs (業務發展公司)：核心定義、私人信貸零售化與估值風險全解析',
            desc: 'Business Development Companies，投資於中小型企業債務與股權的封閉式基金內容。',
            link: 'knowledge/bdcs-fund.html',
            keywords: 'BDCs, 中小企業貸款, 收益型投資, 封閉式基金',
            summary: '私人信貸走向零售化的主體，底層資產違約風險直接影響其帳面價值（NAV）。',
            mentions: [
                { '@type': 'Thing', 'name': '業務發展公司' }
            ],
            relatedArticleId: 'news-20260325-us-private-credit-crisis'
        },
        {
            id: 'pik-interest',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'credit',
            title: 'PIK Interest (實物支付利息)：核心定義、以債養債與現金流枯竭預警全解析',
            desc: 'Payment-in-Kind，以增加債項總額代替支付現金利息內容。',
            link: 'knowledge/pik-interest.html',
            keywords: 'PIK 利息, 以債養債, 現金流壓力, 信用評級',
            summary: '典型的「以債養債」信號，預示企業現金流枯竭及未來更猛烈的違約風險。',
            mentions: [
                { '@type': 'Thing', 'name': '實物支付利息' }
            ],
            relatedArticleId: 'news-20260325-us-private-credit-crisis'
        },
        {
            id: 'asset-coverage-ratio',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'valuation',
            title: 'Asset Coverage Ratio (資產覆蓋率)：核心定義、BDC 法定紅線與強制清算風險全解析',
            desc: '衡量基金資產相對於債務的比例，是 BDCs 的法定紅線內容。',
            link: 'knowledge/asset-coverage-ratio.html',
            keywords: '資產覆蓋率, 償債能力, BDC 法規, 資產減值',
            summary: '一旦跌破法定門檻，基金將被迫清算資產或停止分配收益，引發市場恐慌。',
            mentions: [],
            relatedArticleId: 'news-20260325-us-private-credit-crisis'
        },
        {
            id: 'liquidity-coverage-ratio',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-12-13',
            tag: 'credit',
            title: 'Liquidity Coverage Ratio (LCR)：核心定義、巴塞爾協議與金融體系防禦擠兌全解析',
            desc: '優質流動資產相對於未來 30 天淨現金流出量之比內容。',
            link: 'knowledge/liquidity-coverage-ratio.html',
            keywords: 'LCR, 流動性管理, 巴塞爾協議, 現金流風險',
            summary: '衡量金融機構應付短暫流動性中斷的能力，是銀行體系防禦擠兌的核心。',
            mentions: [],
            relatedArticleId: 'news-20260325-us-private-credit-crisis'
        },
        {
            id: 'amend-extend',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'credit',
            title: 'Amend & Extend (修改與延期)：踢罐子機制、殭屍貸款與私人信貸風險全解析',
            desc: '債務重組手法，透過放寬限制並推遲到期日來延緩違約。',
            link: 'knowledge/amend-extend.html',
            keywords: 'A&E, 債務展期, 踢罐子, 貸款重組',
            summary: '行內私稱為「踢罐子」，這掩蓋了資產惡化的事實，將風險推向未來。',
            mentions: [],
            relatedArticleId: 'news-20260325-us-private-credit-crisis'
        },
        {
            id: 'mark-to-model',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'credit',
            title: 'Mark-to-Model (標記模型)：估值幻覺、三級資產與私人信貸流動性陷阱全解析',
            desc: '依據理論模型而非市場實際價格來評估資產價值內容。',
            link: 'knowledge/mark-to-model.html',
            keywords: '標記模型, 理論估值, 假性穩定, 帳面價值',
            summary: '在缺乏市場流動性時常用此法維護「低波動」，但往往造成估值與現實脫節。',
            mentions: [],
            relatedArticleId: 'private-credit-401k-valuation-trap'
        },
        {
            id: 'lme-maneuver',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'credit',
            title: 'Liability Management Exercise (LME)：存量遞延、債權霸凌與信用崩潰全解析',
            desc: '企業透過法律手段損害部分債權人利益以換取債務緩解的行為內容。',
            link: 'knowledge/lme-maneuver.html',
            keywords: 'LME, 債務博弈, 債權人權利, 同室操戈',
            summary: '象徵著信貸市場契約精神的瓦解。',
            mentions: [],
            relatedArticleId: 'news-20260325-us-private-credit-crisis'
        },
        {
            id: 'synthetic-leverage',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'credit',
            title: 'Synthetic Leverage (合成槓桿)：表外地雷、隱蔽風險與金融連鎖反應全解析',
            desc: '利用衍生性商品而非直接借貸產生的隱性槓桿。',
            link: 'knowledge/synthetic-leverage.html',
            keywords: '合成槓桿, 隱形債務, 衍生品工具, 清算連鎖',
            summary: '具有極高隱蔽性，往往在系統崩潰前夕才被察覺。',
            mentions: [],
            relatedArticleId: 'news-20260325-us-private-credit-crisis'
        },
        {
            id: 'financial-crisis-2026',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'risk',
            title: '2026 金融危機',
            desc: '預期於 2026 年因全球信貸收縮與影子銀行爆雷引發的連鎖反應。',
            link: 'news/20260325-private-credit-gold-crisis.html',
            keywords: '2026 金融危機, 信貸危機, 經濟衰退, 債務爆雷',
            summary: '是私人信貸泡沫與高利率環境共振後的終極清算。',
            mentions: []
        },
        {
            id: '5w1h-logic',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'mental-model',
            title: '5W1H 深度邏輯',
            desc: '透過六大維度剖析事件底層因果關係的思維工具。',
            link: 'news/20260325-private-credit-gold-crisis.html',
            keywords: '5W1H, 思維框架, 深度分析, 邏輯推演',
            summary: '專業分析師的核心武器，將零散資訊構築成邏輯嚴密的決策鏈。',
            mentions: []
        },
        {
            id: 'interest-coverage-ratio',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'valuation',
            title: 'Interest Coverage Ratio (利息保障倍數)：衡量企業債務償還能力的核心指標',
            desc: '企業息稅前利潤與利息支出的比率，衡量償付利息的能力。',
            link: 'knowledge/interest-coverage-ratio.html',
            keywords: '利息保障倍數, 財務健康, 償債風險, 信用評估',
            summary: '判斷過度槓桿企業是否具有生存能力的生死線。',
            mentions: [],
            relatedArticleId: 'news-20260325-us-private-credit-crisis'
        },
        {
            id: 'liquidity-illusion',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'risk',
            title: 'Liquidity Illusion (流動性幻覺)：金融崩盤的無形推手、壓力測試與風險防範',
            desc: '在壓力下迅速消失的虛假流動性，金融市場崩盤的無形推手。',
            link: 'knowledge/liquidity-illusion.html',
            keywords: '流動性幻覺, 市場流動性, 金融崩盤, 清算性拋售',
            summary: '針對流動性風險進行剖析。揭示了在極端衝擊下，看似充足的流動性如何瞬間蒸發。',
            mentions: [],
            relatedArticleId: 'global-macro-cross-asset-liquidation'
        },
        {
            id: 'tranche-risk',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'credit',
            title: 'Tranche Risk (分層風險)：結構化融資的溢價與陷阱、損益順序解析',
            desc: '結構化產品不同等級證券的優先損益風險。',
            link: 'knowledge/tranche-risk.html',
            keywords: '分層風險, 結構化產品, 優先順序, 信用風險',
            summary: '解析了結構化融資中的損益順序，識別系統性風險下的級別失效。',
            mentions: [],
            relatedArticleId: 'news-20260325-us-private-credit-crisis'
        },
        {
            id: 'capital-call',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'credit',
            title: 'Capital Call (資本催調)：流動性陷阱、限售期與連鎖反應解析',
            desc: '要求注資承諾，引發連鎖拋售其他資產籌資的法律行動。',
            link: 'knowledge/capital-call.html',
            keywords: '資本催調, 私募基金, 注資承諾, 流動性風險',
            summary: '探討了私人信貸中注資義務如何成為市場崩潰的加速器。',
            mentions: [],
            relatedArticleId: 'news-20260325-us-private-credit-crisis'
        },
        {
            id: 'nav-reset',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'credit',
            title: 'NAV Reset (淨值重估)：金融泡沫破滅信號、資產估值修整解析',
            desc: '資產下跌後的基金會計調整，引發贖回潮與信心崩塌。',
            link: 'knowledge/nav-reset.html',
            keywords: '淨值重估, 資產淨值, 基金會計, 信用週期',
            summary: '說明了淨值重估如何將隱蔽風險轉化為公開危機。',
            mentions: [],
            relatedArticleId: 'private-credit-401k-valuation-trap'
        },
        {
            id: 'redemption-gates',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'credit',
            title: 'Redemption Gates (贖回閘門)',
            desc: '基金管理人限制或暫停投資者贖回資金的契約門檻。',
            link: 'news/20260325-private-credit-gold-crisis.html',
            keywords: '贖回閘門, 限制提款, 流動性陷阱, 基金條款',
            summary: '防止擠兌的防禦機制，但往往是流動性徹底枯竭的公開信號。',
            mentions: [],
            relatedArticleId: 'news-20260325-us-private-credit-crisis'
        },
        {
            id: 'equity-rescue',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'valuation',
            title: 'Equity Injection (股權救助)',
            desc: '透過注資或發行優先股來改善槓桿比例並避免違約的緊急行動內容。',
            link: 'news/20260325-private-credit-gold-crisis.html',
            keywords: '股權救助, 資本充足率, 股權稀釋, 財務重組',
            summary: '債務人的最後底牌，通常伴隨著現有股東權益的大幅攤薄。',
            mentions: []
        },
        {
            id: 'cross-asset-contagion',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'risk',
            title: 'Cross-Asset Contagion (跨資產連鎖反應)：市場相關性暴增、流動性傳導路徑解析',
            desc: '風險在不同市場間透過流動性需求與心理效應快速傳播。',
            link: 'knowledge/cross-asset-contagion.html',
            keywords: '連鎖反應, 市場傳導, 系統性危機, 關聯性失效',
            summary: '解釋了為何單一信貸市場的爆雷會導致黃金及美債市場的異常波動。',
            mentions: [],
            relatedArticleId: 'global-macro-cross-asset-liquidation'
        },
        {
            id: 'gold-hedge',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'macro',
            title: 'Gold Hedge (黃金避險)：對抗信用崩塌的終極保險、實物資產溢價解析',
            desc: '持有黃金以對抗系統性信用風險與法幣貶值的策略。',
            link: 'knowledge/gold-hedge.html',
            keywords: '黃金避險, 安全資產, 信用風險, 價值儲備',
            summary: '在信用市場冰封時，黃金是唯一無對手方風險的避風港。',
            mentions: [],
            relatedArticleId: 'topic-gold-currency-crisis'
        },
        {
            id: 'tech-rerating',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'valuation',
            title: 'Tech Re-rating (科技股重估)：估值倍數修正、高利率環境與風險溢價解析',
            desc: '高利率與避險潮下，市場對科技股估值倍數向下修正的過程。',
            link: 'knowledge/tech-rerating.html',
            keywords: '科技股重估, 殺估值, AI 泡沫, 貨幣政策影響',
            summary: '高利率環境下增長股折現率提高，導致估值回歸理性。',
            mentions: [],
            relatedArticleId: 'us-stock-ai-valuation-liquidity-guide'
        },
        {
            id: 'liquidation-selloff',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'risk',
            title: 'Liquidation Sell-off (清算性拋售)',
            desc: '為滿足保證金需求而不計代價地拋售所有流動資產。',
            link: 'knowledge/liquidation-selloff.html',
            keywords: '斷頭潮, 強制平倉, 市場底部, 流動性危機',
            summary: '危機中最恐慌的階段，此時流動性本身比基本面更重要。',
            mentions: [],
            relatedArticleId: '20260914-yen-carry-trade-liquidation'
        },
        {
            id: 'credit-default',
            category: 'knowledge-card',
            published: '2025-10-15',
            modified: '2026-03-25',
            tag: 'credit',
            title: 'Credit Default (信用違約)：信用週期終結、爆雷導火索與損益吸收解析',
            desc: '債務人未能按約定支付利息 or 償還本金的行為。',
            link: 'knowledge/credit-default.html',
            keywords: '信用違約, 債務危機, 下行週期, 財務崩潰',
            summary: '信用週期終結的標誌。',
            mentions: [],
            relatedArticleId: 'news-20260325-us-private-credit-crisis'
        },
        {
            id: 'short-squeeze-mechanics',
            category: 'knowledge-card',
            published: '2026-11-23',
            modified: '2026-11-23',
            tag: 'microstructure',
            title: '什麼是軋空 (Short Squeeze)？空頭回補機制、關鍵指標與歷史風險解析',
            desc: '當做空比例過高的標的遭遇急漲，迫使空方強制平倉買回股票，進而引發價格非線性飆升的市場微觀結構現象。',
            link: 'knowledge/short-squeeze-mechanics.html',
            relatedArticleId: '20260516-us-stock-valuation-extremes-and-short-squeeze-analysis',
            keywords: '軋空, Short Squeeze, 空頭擠壓, 賣空比例, Short Float, 回補天數, Days to Cover',
            summary: '針對軋空機制 (Short Squeeze) 進行微觀結構與量化閾值剖析，解析 Short % of Float > 50% 與 Days to Cover > 5 天的斷頭風險。',
            mentions: [
                { "@type": "Thing", "name": "Short squeeze" }
            ]
        },
        {
            id: 'spark-arbitrage',
            category: 'knowledge-card',
            published: '2026-11-23',
            modified: '2026-11-23',
            tag: 'ai-infra',
            title: '什麼是電力算力套利 (Spark Arbitrage)？AI 算力成本公式與能源定價邏輯',
            desc: '資料中心與前加密礦企透過鎖定低廉電力合約，將電能轉化為 AI GPU 算力出租，藉以賺取每度電算力產值減去電力與硬體折舊成本之超額利差的商業模型。',
            link: 'knowledge/spark-arbitrage.html',
            relatedArticleId: 'compute-dollar-second-order-derivation-spark-arbitrage',
            keywords: '電力算力套利, Spark Arbitrage, 火花轉算力套利, AI 算力成本, GPU-Hour, kWh, 算力美元',
            summary: '針對電力算力套利 (Spark Arbitrage) 進行公式化拆解，建立 Compute Spread = R_(GPU/kWh) - (C_Power + C_CapEx) 定價模型。',
            mentions: [
                { "@type": "Thing", "name": "Spark spread" }
            ]
        },
        {
            id: 'time-to-power',
            category: 'knowledge-card',
            published: '2026-11-29',
            modified: '2026-11-29',
            tag: 'ai-infra',
            title: '什麼是算力電力瓶頸與併網時序 (Time-to-Power)？電網排隊、變壓器交期與算力資產重估',
            desc: '衡量 AI 資料中心從專案啟動到實際獲得穩定高壓供電並點亮集群的物理前置時間；當 500kV 變壓器交期與併網排隊遠慢於 GPU 交付週期，已通電容量（MW）與 PPA 即取代晶片成為核心定價錨。',
            link: 'knowledge/time-to-power.html',
            relatedArticleId: 'ai-compute-infrastructure-guide',
            keywords: 'Time-to-Power, 算力電力瓶頸, 電網併網, 變壓器交期, Take-or-Pay, EV/MW, compute, power',
            summary: '拆解 算力電力瓶頸與併網時序 (Time-to-Power)，釐清電力延遲對 GPU 無效折舊與 EV/MW 估值重構的定價機制。',
            mentions: [
                { "@type": "Thing", "name": "Electrical grid interconnection" }
            ]
        },
        {
            id: 'ai-capex-cycle',
            category: 'knowledge-card',
            published: '2026-11-29',
            modified: '2026-11-29',
            tag: 'ai-infra',
            title: '什麼是 AI 算力資本週期 (AI CapEx Cycle)？巨頭資本支出、表外融資與營收缺口風險',
            desc: '超大規模雲端巨頭（Hyperscalers）在模型變現完全明朗前，透過自有現金流、GPU 抵押債與表外 SPV 進行前置性算力投資，進而引發資本支出與終端營收錯配及 ASC 360 減損風險的宏觀循環。',
            link: 'knowledge/ai-capex-cycle.html',
            relatedArticleId: '20260913-frontier-ai-capital-cycle',
            keywords: 'AI 算力資本週期, Hyperscaler, CapEx, GPU 抵押債, 表外融資, ASC 360, 長鞭效應, compute',
            summary: '剖析 AI 算力資本週期 (AI CapEx Cycle) 的囚徒困境、表外槓桿傳導與半導體供應鏈長鞭效應。',
            mentions: [
                { "@type": "Thing", "name": "Capital expenditure" }
            ]
        },
        {
            id: 'inference-economics',
            category: 'knowledge-card',
            published: '2026-11-29',
            modified: '2026-11-29',
            tag: 'ai-infra',
            title: '什麼是推論經濟學與算力 TCO 模型 (Inference Economics & TCO)？稼動率死線、MFU 與單位代幣成本',
            desc: '拆解 AI 模型商業部署階段每百萬 Token 邊際成本與資產回收率的微觀財務框架，核心取決於總擁有成本（TCO）、模型算力利用率（MFU）與 70% 稼動率獲利死線。',
            link: 'knowledge/inference-economics.html',
            relatedArticleId: '20260906-ai-datacenter-financial-model',
            keywords: '推論經濟學, Inference Economics, TCO 模型, MFU, 稼動率死線, Token 成本, compute, gpu, 電力',
            summary: '建立 推論經濟學與算力 TCO 模型，量化 MFU 效率、70% 稼動率門檻與會計折舊年限錯配風險。',
            mentions: [
                { "@type": "Thing", "name": "Total cost of ownership" }
            ]
        },
        {
            id: 'agentic-commerce',
            category: 'knowledge-card',
            published: '2026-11-29',
            modified: '2026-11-29',
            tag: 'ai-infra',
            title: '什麼是代理商務 (Agentic Commerce)？從眼球經濟到 AIO 與零忠誠度重定價邏輯',
            desc: '由自主 AI 代理人（AI Agent）代替人類執行商品檢索、跨平台比價、決策下單與履約的商業範式轉移；流量入口從人類眼球廣告轉向機器語義解析（AIO），引發零忠誠度重定價與啞鈴型品牌分化。',
            link: 'knowledge/agentic-commerce.html',
            relatedArticleId: 'agentic-commerce-macro-trends',
            keywords: '代理商務, Agentic Commerce, AI Agent, AIO, 零忠誠度重定價, 眼球經濟, 啞鈴型品牌',
            summary: '解析 代理商務 (Agentic Commerce) 如何繞過傳統廣告漏斗，重塑開放生態軍火商與實體履約龍頭的估值邏輯。',
            mentions: [
                { "@type": "Thing", "name": "Intelligent agent" }
            ]
        },
        {
            id: 'mcp-a2a-protocols',
            category: 'knowledge-card',
            published: '2026-11-29',
            modified: '2026-11-29',
            tag: 'ai-infra',
            title: '什麼是 MCP 與 A2A 代理協議經濟 (MCP & A2A Protocols)？四層協議堆疊與開放閘道估值邏輯',
            desc: 'MCP（Model Context Protocol）與 A2A（Agent-to-Agent）分別定義 AI 代理存取外部工具資料庫與跨代理協商交接的開放標準，結合身分與結算層構成代理經濟的四層網路憲法。',
            link: 'knowledge/mcp-a2a-protocols.html',
            relatedArticleId: '20261123-agentic-commerce-endgame-protocols-valuation',
            keywords: 'MCP, A2A, Model Context Protocol, Agent-to-Agent, AI Agent, Agentic, Agent Gateway, 四層協議',
            summary: '拆解 MCP 與 A2A 代理協議經濟，說明開放閘道（Agent Gateway）與圍牆花園在非人類流量路由中的定價權博弈。',
            mentions: [
                { "@type": "Thing", "name": "Communication protocol" }
            ]
        },
        {
            id: 'agentic-payments',
            category: 'knowledge-card',
            published: '2026-11-29',
            modified: '2026-11-29',
            tag: 'ai-infra',
            title: '什麼是機器支付與代理結算架構 (Agentic Payments)？AP2、x402 與 EIP-7702 自主結算機制',
            desc: '專為非人類 AI 代理人設計的密碼學授權與低摩擦微支付結算架構，透過 AP2 憑證、HTTP 402（x402）原生微支付及 EIP-7702 帳戶抽象，解決傳統信用卡在無人驗證與高頻微額交易上的瓶頸。',
            link: 'knowledge/agentic-payments.html',
            relatedArticleId: '20260519-ap2-agent-payments-protocol',
            keywords: '機器支付, Agentic Payments, AI Agent, AP2, x402, EIP-7702, 自主結算, 穩定幣結算',
            summary: '解析 機器支付與代理結算架構，對比法幣密碼學授權（AP2）與鏈上微支付（x402 / EIP-7702）的雙軌共生結構。',
            mentions: [
                { "@type": "Thing", "name": "Payment system" }
            ]
        },
        {
            id: 'hormuz-geopolitical-premium',
            category: 'knowledge-card',
            published: '2026-11-29',
            modified: '2026-11-29',
            tag: 'macro',
            title: '什麼是荷姆茲海峽地緣溢價與權力租金？咽喉點封鎖、護航定價與通膨傳導',
            desc: '荷姆茲海峽地緣溢價是指全球約 20% 海運石油與 LNG 貿易因航道安全威脅而在現貨油價與運費中計入的風險貼水，而權力租金則是掌握軍事護航與航運通行控制權的強權將航道安全轉化為結算貨幣與地緣籌碼的結構性溢價。',
            link: 'knowledge/hormuz-geopolitical-premium.html',
            relatedArticleId: '20260511-metalogic-hormuz-gate-of-power',
            keywords: '荷姆茲海峽, Hormuz, 地緣溢價, 權力租金, 原油定價, 咽喉點, 二次通膨, crude oil',
            summary: '解構 荷姆茲海峽地緣溢價與權力租金，釐清短期斷供風險貼水與長期護航霸權金融租金的定價傳導機制。',
            mentions: [
                { "@type": "Thing", "name": "Strait of Hormuz" }
            ]
        },
        {
            id: 'spr-spare-capacity',
            category: 'knowledge-card',
            published: '2026-11-29',
            modified: '2026-11-29',
            tag: 'macro',
            title: '什麼是戰略石油儲備 (SPR) 與 OPEC+ 備用產能？緩衝極限、補庫週期與油價定價錨',
            desc: 'SPR 是主權國家為應對能源斷供與抑制極端油價而持有的物理原油庫存緩衝，而 OPEC+ 備用產能則是產油國可在 30 至 90 天內重啟的閒置日產量；兩者共同決定原油市場面對地緣衝擊時的供給彈性與價格天花板。',
            link: 'knowledge/spr-spare-capacity.html',
            relatedArticleId: 'crude-oil-geopolitics-pricing-framework',
            keywords: '戰略石油儲備, SPR, OPEC+, 備用產能, Spare Capacity, 原油定價, 補庫週期, crude oil',
            summary: '解析 SPR 與 OPEC+ 備用產能 的存量與流量博弈，標定油價政策底部與減產協議瓦解風險。',
            mentions: [
                { "@type": "Thing", "name": "Strategic Petroleum Reserve (United States)" }
            ]
        },
        {
            id: 'gamma-squeeze-hedging',
            category: 'knowledge-card',
            published: '2026-11-29',
            modified: '2026-11-29',
            tag: 'microstructure',
            title: '什麼是 Gamma 擠壓與造市商避險流？期權負 Gamma、Delta 中性與非線性波動',
            desc: 'Gamma 擠壓是指當市場大量買入價外買權（OTM Call）迫使賣出期權的造市商處於負 Gamma 曝險時，造市商為維持 Delta 中性而被動隨價格上漲追買現貨，進而形成助漲助跌正反饋循環的市場微觀機制。',
            link: 'knowledge/gamma-squeeze-hedging.html',
            relatedArticleId: 'market-microstructure-chip-analysis-guide',
            keywords: 'Gamma Squeeze, Gamma 擠壓, 造市商避險, Delta 中性, 負 Gamma, 期權籌碼, 市場微結構, chip-analysis',
            summary: '拆解 Gamma 擠壓與造市商動態避險，說明負 Gamma 區間如何放大波動率並於 OpEx 結算後迅速解除。',
            mentions: [
                { "@type": "Thing", "name": "Greeks (finance)" }
            ]
        },
        {
            id: 'market-microstructure',
            category: 'knowledge-card',
            published: '2026-11-29',
            modified: '2026-11-29',
            tag: 'microstructure',
            title: '什麼是市場微觀結構與流動性衝擊？訂單簿深度、造市商庫存與機構擁擠度',
            desc: '市場微觀結構研究訂單簿深度、買賣價差、做市商庫存管理與暗池撮合機制如何將交易意圖轉化為實際成交價；當機構部位高度擁擠且訂單簿變薄時，微觀結構脆弱性會引爆超越基本面的價格滑點與連鎖清算。',
            link: 'knowledge/market-microstructure.html',
            relatedArticleId: 'trading-strategies-ai-microstructure-edge',
            keywords: '市場微觀結構, Market Microstructure, 流動性衝擊, 訂單簿深度, 機構擁擠度, 籌碼分析, chip-analysis',
            summary: '剖析 市場微觀結構與流動性衝擊，揭示高頻造市親週期性與機構擁擠踩踏的價格形成機制。',
            mentions: [
                { "@type": "Thing", "name": "Market microstructure" }
            ]
        },
        {
            id: 'convertible-bond-arbitrage',
            category: 'knowledge-card',
            published: '2026-11-29',
            modified: '2026-11-29',
            tag: 'microstructure',
            title: '什麼是可轉債套利與 Delta 對沖壓制？波動率套利、結構性空單與籌碼解鎖',
            desc: '可轉債套利是對沖基金買入公司發行的可轉換公司債並同時在二級市場放空對應比例正股（Delta Neutral）以鎖定波動率價差的策略，這會在發行初期形成結構性賣壓與股價上漲天花板。',
            link: 'knowledge/convertible-bond-arbitrage.html',
            relatedArticleId: 'market-microstructure-chip-analysis-guide',
            keywords: '可轉債套利, Convertible Bond Arbitrage, Delta 對沖, 波動率套利, 籌碼壓制, 市場微結構, arbitrage, chip-analysis',
            summary: '解析 可轉債套利與 Delta 對沖壓制，教投資人區分看空空單與結構性對沖空單。',
            mentions: [
                { "@type": "Thing", "name": "Convertible arbitrage" }
            ]
        },
        {
            id: 'tokenized-treasuries',
            category: 'knowledge-card',
            published: '2026-11-29',
            modified: '2026-11-29',
            tag: 'web3',
            subtag: 'rwa',
            title: '什麼是代幣化美債與鏈上無風險利率？RWA 結算架構、合規 SPV 與流動性溢價',
            desc: '代幣化美債是透過合規特殊目的載體（SPV）或代幣化貨幣市場基金，將短期美國國債的收益權與淨值映射至區塊鏈帳本的 RWA 金融基礎設施，為鏈上 DeFi 生態建立可即時結算的無風險利率基準與高品質抵押品。',
            link: 'knowledge/tokenized-treasuries.html',
            relatedArticleId: '20261003-coinbase-tokenized-finance-ousd',
            keywords: '代幣化美債, Tokenized Treasuries, RWA, 無風險利率, BUIDL, USDY, OUSD, 美債, 穩定幣',
            summary: '建立 代幣化美債與鏈上無風險利率 的評估框架，涵蓋 SPV 破產隔離、生息抵押與週末流動性錯配風險。',
            mentions: [
                { "@type": "Thing", "name": "United States Treasury security" }
            ]
        },
        {
            id: 'capacity-crowding-out',
            category: 'knowledge-card',
            published: '2026-12-04',
            modified: '2026-12-04',
            tag: 'ai-infra',
            title: '什麼是產能排擠 (Capacity Crowding-Out)？閾值與利潤剪刀差',
            desc: '在製造產能受限且客戶資本支出總預算封頂的條件下，高毛利且倍數耗用產線的特規零組件（如 HBM 耗用 2.5–3 倍晶圓、高規 MLCC 倍增燒結工時）排擠標準品供給，並在稼動率跨過 85%–90% 閾值時觸發非線性跳價與上下游利潤剪刀差。',
            link: 'knowledge/capacity-crowding-out.html',
            relatedArticleId: 'ai-capacity-crowding-out-hbm-mlcc',
            keywords: '產能排擠效應, Capacity Crowding-Out, 利潤剪刀差, Profit Margin Scissors, AI 產能排擠, 結構性排擠效應, 木桶效應, 重複下單, compute',
            summary: '拆解 產能排擠效應與利潤剪刀差，量化 2.5–3 倍晶圓耗用、85%–90% 稼動率跳價臨界點與下游 DIO 突破五年均值的反轉訊號。',
            mentions: [
                { "@type": "Thing", "name": "High Bandwidth Memory" }
            ]
        },
        {
            id: 'kynurenine-bdnf-anhedonia',
            category: 'knowledge-card',
            published: '2026-12-04',
            modified: '2026-12-04',
            tag: 'mental-model',
            subtag: 'neuro',
            title: '為何慢性發炎劫持快樂迴路？犬尿氨酸、BDNF 與快感缺失解析',
            desc: '慢性低度發炎透過免疫因子活化 IDO 酵素，將原本合成血清素的色胺酸劫持至犬尿氨酸路徑並產生神經毒性喹啉酸，疊加皮質醇抑制 BDNF 表現與多巴胺 D2 受體下調，導致快感缺失 (Anhedonia) 與高功能斷崖失能；修復須遵循滅火、BDNF 施肥與前額葉重構三階段次序。',
            link: 'knowledge/kynurenine-bdnf-anhedonia.html',
            relatedArticleId: 'topic-mental-health-rehab',
            topicId: 'topic-personal',
            keywords: '犬尿氨酸路徑, Kynurenine Pathway, IDO 酵素, BDNF, 腦源性神經營養因子, 快感缺失, Anhedonia, neuroscience, mental-health, bdnf, anhedonia',
            summary: '解析 犬尿氨酸劫持、BDNF 神經可塑性與快感缺失 (Anhedonia) 的免疫神經機制，並給出 1–3 週滅火、4–8 週 BDNF 施肥與 9 週起前額葉重構的定量復健時序。',
            mentions: [
                { "@type": "Thing", "name": "Anhedonia" },
                { "@type": "Thing", "name": "Brain-derived neurotrophic factor" },
                { "@type": "Thing", "name": "Neuroplasticity" }
            ]
        },
        {
            id: 'double-booking-bullwhip',
            category: 'knowledge-card',
            published: '2026-12-06',
            modified: '2026-12-06',
            tag: 'ai-infra',
            title: '什麼是重複下單與長鞭效應 (Double Booking & Bullwhip Effect)？DIO 反轉閾值',
            desc: '在產能排擠與交期拉長期間，下游客戶為防缺料停線而同時向多家供應商超額下單，使虛胖需求沿供應鏈向上游層層倍增；當現貨率先轉弱且 ODM 與通路商 DIO 雙雙突破五年均值時，將觸發劇烈去庫存反殺。',
            link: 'knowledge/double-booking-bullwhip.html',
            relatedArticleId: 'ai-capacity-crowding-out-hbm-mlcc',
            keywords: '重複下單, Double Booking, 長鞭效應, Bullwhip Effect, DIO 庫存天數, 產能排擠反轉, compute',
            summary: '拆解 重複下單與長鞭效應，量化下游 ODM 與通路商 DIO 突破五年均值的拐點開關與二線跟漲風險。',
            mentions: [
                { "@type": "Thing", "name": "Bullwhip effect" }
            ]
        },
        {
            id: 'cortisol-prefrontal-dysregulation',
            category: 'knowledge-card',
            published: '2026-12-06',
            modified: '2026-12-06',
            tag: 'mental-model',
            subtag: 'neuro',
            title: '為何高壓與皮質醇過高會劫持決策煞車？前額葉失靈與生理止損機制',
            desc: '長期壓力與睡眠剝奪透過 HPA 軸維持高濃度皮質醇，抑制前額葉皮質（PFC）衝動控制並放大杏仁核情緒反應，導致報復性交易與執行力癱瘓；須先透過降倉、全黑睡眠與控糖執行「生理止損」。',
            link: 'knowledge/cortisol-prefrontal-dysregulation.html',
            relatedArticleId: 'topic-mental-health-rehab',
            topicId: 'topic-personal',
            keywords: '皮質醇, Cortisol, 前額葉皮質, Prefrontal Cortex, HPA 軸, 生理止損, neuroscience, mental-health',
            summary: '解析 皮質醇過高與前額葉煞車失靈 的神經內分泌因果鏈，並給出高壓族群的「生理止損」硬體保護協議。',
            mentions: [
                { "@type": "Thing", "name": "Cortisol" },
                { "@type": "Thing", "name": "Prefrontal cortex" }
            ]
        },
        {
            id: 'glymphatic-system',
            category: 'knowledge-card',
            published: '2026-12-06',
            modified: '2026-12-06',
            tag: 'mental-model',
            subtag: 'neuro',
            title: '為何微光睡眠與熬夜會引發腦霧？神經膠淋巴系統排毒與慢波修復機制',
            desc: '大腦神經膠淋巴系統（Glymphatic System）僅於深層慢波睡眠時啟動，腦膠質細胞縮小約 60% 以讓腦脊髓液沖刷發炎代謝廢物；夜間微光與藍綠 LED 會穿透眼皮刺激視交叉上核（SCN）、抑制褪黑激素並推升隔日胰島素阻抗與腦霧，須以 18–20°C 全黑睡眠與晨間自然光重設排毒窗口。',
            link: 'knowledge/glymphatic-system.html',
            relatedArticleId: 'topic-mental-health-rehab',
            topicId: 'topic-personal',
            keywords: '神經膠淋巴系統, Glymphatic System, 深層慢波睡眠, 腦膠質細胞, 視交叉上核, 褪黑激素, 全黑睡眠, 胰島素阻抗, 腦霧, 大腦硬體復健',
            summary: '解析 神經膠淋巴系統 (Glymphatic System) 夜間排毒的生物學因果鏈，說明深層慢波睡眠 60% 膠質細胞收縮、微光阻斷褪黑激素推升胰島素阻抗的機制，並給出 18–20°C 全黑睡眠與晨間 10–20 分鐘自然光啟動協議。',
            mentions: [
                { "@type": "Thing", "name": "Glymphatic system" },
                { "@type": "Thing", "name": "Slow-wave sleep" },
                { "@type": "Thing", "name": "Melatonin" }
            ]
        },
        {
            id: 'hbm-wafer-cowos-bottleneck',
            category: 'knowledge-card',
            published: '2026-12-06',
            modified: '2026-12-06',
            tag: 'ai-infra',
            title: '什麼是 HBM 晶圓吞噬與封裝瓶頸 (HBM / CoWoS)？晶圓倍率解析',
            desc: '高頻寬記憶體 (HBM) 因 8 至 16 層垂直堆疊、TSV 矽穿孔佔位、邏輯基礎晶粒擴大與累積良率損耗，在相同容量下消耗標準型 DRAM 的 2.5 至 3 倍以上晶圓面積；疊加每顆 AI 加速器搭載 6 至 8 顆 HBM 鎖死台積電 CoWoS 先進封裝產能，從物理層面壓縮通用記憶體與算力供給彈性。',
            link: 'knowledge/hbm-wafer-cowos-bottleneck.html',
            relatedArticleId: 'ai-capacity-crowding-out-hbm-mlcc',
            keywords: 'AI 基礎設施, 半導體供應鏈, HBM 高頻寬記憶體, TSMC CoWoS, SK 海力士, 美光, 晶圓吞噬乘數, TSV 矽穿孔, 先進封裝產能, DRAM 產能排擠, 記憶體位元供給彈性, compute',
            summary: '拆解 HBM 晶圓吞噬乘數與 CoWoS 先進封裝瓶頸，量化 2.5×–3.0× 晶圓面積消耗、單晶片 6–8 顆 HBM 堆疊鎖單與標準型 DRAM 供給壓縮傳導機制。',
            mentions: [
                { "@type": "Thing", "name": "High Bandwidth Memory" },
                { "@type": "Thing", "name": "Through-silicon via" },
                { "@type": "Thing", "name": "TSMC" }
            ]
        },
        {
            id: 'federal-funds-rate',
            category: 'knowledge-card',
            published: '2026-12-06',
            modified: '2026-12-06',
            tag: 'macro',
            title: '什麼是聯準會利率 (Federal Funds Rate)？美元定價錨與折現率傳導',
            desc: '聯準會利率（Federal Funds Rate）是全球美元體系的無風險資金底價與定價錨。透過重算估值模型折現率 rf，鷹派緊縮預期不僅提高信貸成本，更壓縮長久期成長股本益比並驅動跨境美元回流，成為亞洲匯率與股市波動的核心宏觀引擎。',
            link: 'knowledge/federal-funds-rate.html',
            relatedArticleId: '20261206-taiwan-fx-outflow-asian-currencies',
            keywords: '聯準會利率, Federal Funds Rate, 美元定價錨, 估值折現率, 核心 PCE, 點陣圖',
            summary: '剖析聯準會政策利率如何透過無風險折現率底價與點陣圖預期，重定價長久期科技資產本益比並引發全球美元流動性抽水效應。',
            mentions: [
                {"@type": "Thing", "name": "Federal Reserve"},
                {"@type": "Thing", "name": "Personal consumption expenditures price index", "sameAs": "https://en.wikipedia.org/wiki/Personal_consumption_expenditures_price_index"},
                {"@type": "Thing", "name": "Discounted cash flow", "sameAs": "https://en.wikipedia.org/wiki/Discounted_cash_flow"}
            ]
        },
        {
            id: 'foreign-capital-outflow',
            category: 'knowledge-card',
            published: '2026-12-06',
            modified: '2026-12-06',
            tag: 'macro',
            title: '什麼是外資匯出 (Capital Outflow)？雙口徑辨析與流動性提款效應',
            desc: '解讀台灣外資匯出必須區分「中央銀行全口徑結匯」與「金管會登記本金口徑」。當外資持有股債總額相對外匯存底比率突破 200%–250%，即便機構僅微幅調降風險權重，也會因高流動性 ATM 效應引爆巨額美元買盤與台股權值賣壓。',
            link: 'knowledge/foreign-capital-outflow.html',
            relatedArticleId: '20261206-taiwan-fx-outflow-asian-currencies',
            keywords: '外資匯出, Foreign Capital Outflow, 央行全口徑, 金管會本金口徑, 高流動性 ATM 效應, 台股籌碼',
            summary: '拆解央行全口徑與金管會本金口徑的統計差異，並以「外資總資產 ÷ 外匯存底」脆弱度指標識別高檔換股與實質撤資訊號。',
            mentions: [
                {"@type": "Thing", "name": "Foreign exchange reserves", "sameAs": "https://en.wikipedia.org/wiki/Foreign_exchange_reserves"},
                {"@type": "Thing", "name": "Central Bank of the Republic of China"},
                {"@type": "Thing", "name": "Financial Supervisory Commission"}
            ]
        },
        {
            id: 'asian-fx-intervention',
            category: 'knowledge-card',
            published: '2026-12-06',
            modified: '2026-12-06',
            tag: 'macro',
            title: '什麼是亞洲匯率干預 (FX Intervention)？存底恆等式與三層防線',
            desc: '亞洲匯率干預是管理浮動匯率經濟體抵禦強美元抽水、阻貶本幣的政策工具組合。拆解外匯存底變動恆等式 ΔRt = Yt + Vt(ΔDXY) - It 與「經常帳、民間拋匯、官方儲備」三層防禦模型，可精準識別央行彈藥消耗與升息防禦臨界點。',
            link: 'knowledge/asian-fx-intervention.html',
            relatedArticleId: '20261206-taiwan-fx-outflow-asian-currencies',
            keywords: '亞洲匯率干預, Asian FX Intervention, 外匯存底, 央行阻貶, 匯率估值效應, 管理浮動匯率',
            summary: '建立外匯存底會計恆等式 ΔRt = Yt + Vt(ΔDXY) - It 與三層防禦緩衝模型，量化強美元週期下亞洲各國央行的阻貶極限。',
            mentions: [
                {"@type": "Thing", "name": "Foreign exchange reserves", "sameAs": "https://en.wikipedia.org/wiki/Foreign_exchange_reserves"},
                {"@type": "Thing", "name": "Bank of Japan"},
                {"@type": "Thing", "name": "Bank Indonesia"}
            ]
        },
        {
            id: 'equity-fx-spiral',
            category: 'knowledge-card',
            published: '2026-12-06',
            modified: '2026-12-06',
            tag: 'risk',
            title: '什麼是股匯雙殺傳導鏈 (Equity-FX Spiral)？匯損負反饋與套利平倉',
            desc: '股匯雙殺傳導鏈解釋為何單月 3%–5% 的匯率急貶就能徹底吞噬全年台美靜態利差。在以美元計價的預期總報酬公式 E(R_USD) ≈ E(R_equity) + E(ΔS / S) 下，股市下跌與本幣貶值相互強化，疊加日圓套利平倉將引發跨市場無差別拋售。',
            link: 'knowledge/equity-fx-spiral.html',
            relatedArticleId: '20261206-taiwan-fx-outflow-asian-currencies',
            keywords: '股匯雙殺, Equity-FX Spiral, 匯損吞噬利差, 日圓套利交易平倉, 負反饋螺旋, 風險定價',
            summary: '從美元計價預期總報酬公式 E(R_USD) 拆解匯損吞噬利差的負反饋螺旋，並分析日本央行被迫升息引爆日圓套利平倉的次生衝擊。',
            mentions: [
                {"@type": "Thing", "name": "Exchange rate"},
                {"@type": "Thing", "name": "Margin (finance)"},
                {"@type": "Thing", "name": "Bank of Japan"}
            ]
        },
        {
            id: 'domestic-liquidity-moat',
            category: 'knowledge-card',
            published: '2026-12-06',
            modified: '2026-12-06',
            tag: 'risk',
            title: '什麼是內資長約護城河 (Domestic Moat)？籌碼防禦二分法與落底指標',
            desc: '內資長約護城河是在外資提款與美元緊縮週期中，以「外資持股低於 20%、內資投信壽險主導、具政府基建或長約（PPA）現金流鎖定」篩選抗跌資產的籌碼防禦架構，並結合匯市供需反轉、官方護盤規模與本土利率三大指標判定流動性落底拐點。',
            link: 'knowledge/domestic-liquidity-moat.html',
            relatedArticleId: '20261206-taiwan-fx-outflow-asian-currencies',
            keywords: '內資長約護城河, Domestic Liquidity Moat, 外資 ATM 篩選法, 籌碼防禦, 流動性落底指標, 避險框架',
            summary: '建構「外資提款 ATM 族群 vs. 內資長約護城河標的」籌碼二分法，並整合匯市供需、官方護盤與本土信貸利率三大實戰落底指標。',
            mentions: [
                {"@type": "Thing", "name": "Power purchase agreement"},
                {"@type": "Thing", "name": "Sovereign wealth fund"}
            ]
        },
        {
            id: 'sofr-repo-stress',
            category: 'knowledge-card',
            published: '2026-12-07',
            modified: '2026-12-07',
            tag: 'macro',
            title: '什麼是 SOFR 回購危機 (SOFR Repo Stress)？準備金枯竭警報',
            desc: 'SOFR 回購危機是指以美國公債為抵押的隔夜批發融資利率飆破聯準會上限與準備金利率（IORB），顯示銀行準備金跌破最低充裕門檻且一級交易商負債表壅塞。這是美元底層水管爆發實質現金荒與迫使聯準會轉向注資的領先訊號。',
            link: 'knowledge/sofr-repo-stress.html',
            relatedArticleId: '20261206-monday-open-ai-credit-taiwan-fx-qa',
            keywords: 'SOFR 回購危機, SOFR Repo Stress, 準備金餘額利率 IORB, 最低充裕準備金 LCLoR, 美元流動性水管, T-Bill 購債',
            summary: '拆解 SOFR > Fed Upper Bound > IORB 倒掛背後的銀行準備金短缺與交易商負債表壅塞，掌握從現金荒擠兌到聯準會技術性購債的政策拐點。',
            mentions: [
                {"@type": "Thing", "name": "United States Treasury security"},
                {"@type": "Thing", "name": "Federal Reserve"},
                {"@type": "Thing", "name": "Repurchase agreement"},
                {"@type": "Thing", "name": "Interest on Reserve Balances"}
            ]
        },
        {
            id: 'ai-credit-contagion',
            category: 'knowledge-card',
            published: '2026-12-07',
            modified: '2026-12-07',
            tag: 'credit',
            title: '什麼是 AI 信用傳染 (AI Credit Contagion)？違約與私募擠兌',
            desc: 'AI 信用傳染是指高槓桿算力基建債務鏈因客戶營收落後引發科技巨頭 CDS 利差飆升，並與私募信貸（BDC）限制贖回及商業地產 CMBS 到期牆共振。這標誌市場從股權殺估值（Stage 2）跨入強制債務去槓桿（Stage 3）。',
            link: 'knowledge/ai-credit-contagion.html',
            relatedArticleId: '20261206-monday-open-ai-credit-taiwan-fx-qa',
            keywords: 'AI 信用傳染, AI Credit Contagion, Oracle CDS, 私募信貸 BDC, CMBS 到期牆, 墮落天使風險',
            summary: '剖析市場如何從「殺估值（Stage 2）」躍升至「CDS 飆升與 BDC/CMBS 違約共振（Stage 3）」，揭露科技債務鏈如何外溢引爆跨資產抽水。',
            mentions: [
                {"@type": "Thing", "name": "Private credit"},
                {"@type": "Thing", "name": "Shadow banking system"},
                {"@type": "Thing", "name": "Commercial mortgage-backed security"},
                {"@type": "Thing", "name": "Business Development Company"}
            ]
        },
        {
            id: 'japan-hedged-ust-inversion',
            category: 'knowledge-card',
            published: '2026-12-07',
            modified: '2026-12-07',
            tag: 'macro',
            title: '什麼是日本對沖美債倒掛 (Hedged UST)？日資撤離與美債破頂',
            desc: '日本對沖美債倒掛是指日本機構買進美國公債扣除 USD/JPY 遠期避險成本後的淨收益率，跌破直接持有國內日本公債（JGB）的殖利率。這導致美債最大海外買家結構性棄買並將資金抽回日本，將美國長端殖利率釘在高位。',
            link: 'knowledge/japan-hedged-ust-inversion.html',
            relatedArticleId: '20261206-monday-open-ai-credit-taiwan-fx-qa',
            keywords: '日本對沖美債倒掛, Hedged UST Inversion, 拋補利率平價 CIP, 日本國債 JGB, 外匯避險成本, 日銀 ETF 減持',
            summary: '以拋補利率平價（CIP）算術拆解為何聯準會高利率反而透過避險成本倒掛逼退日本美債大買家，使日本從全球流動性提供者轉為雙重抽水機。',
            mentions: [
                {"@type": "Thing", "name": "United States Treasury security"},
                {"@type": "Thing", "name": "Bank of Japan"},
                {"@type": "Thing", "name": "Japanese government bond"}
            ]
        },
        {
            id: 'treasury-twist',
            category: 'knowledge-card',
            published: '2026-12-07',
            modified: '2026-12-07',
            tag: 'macro',
            title: '什麼是財政部扭轉操作 (Treasury Twist)？壓抑長端殖利率',
            desc: '財政部扭轉操作（Treasury Twist）是美國財政部透過凍結長天期附息公債拍賣、拉高短天期國庫券（T-Bill）發行比重並擴大長債回購，從供給面強行壓低長端殖利率與期限溢價的債務管理策略。',
            link: 'knowledge/treasury-twist.html',
            relatedArticleId: 'scott-bessent-treasury-playbook',
            keywords: '財政部扭轉操作, Treasury Twist, 美債回購, 期限溢價, T-Bill 佔比, 殖利率曲線控制',
            summary: '拆解財政部如何以發短買長與長債回購壓縮淨久期供給，在不依賴聯準會降息下壓抑 10 年期美債殖利率與期限溢價。',
            mentions: [
                {"@type": "Thing", "name": "Yield curve", "sameAs": "https://en.wikipedia.org/wiki/Yield_curve"},
                {"@type": "Thing", "name": "Treasury bill"},
                {"@type": "Thing", "name": "Term premium"}
            ]
        },
        {
            id: 'tga-stealth-qe',
            category: 'knowledge-card',
            published: '2026-12-07',
            modified: '2026-12-07',
            tag: 'macro',
            title: '什麼是 TGA 隱形 QE (Stealth QE)？債務上限流動性機制',
            desc: 'TGA 債務上限隱形 QE 是指當聯邦債務撞上法定上限而凍結淨發債時，財政部改靠消耗財政部一般帳戶（TGA）現金支付開支；在 ON RRP 歸零條件下，TGA 支出以 1:1 比例直接轉化為商業銀行準備金。',
            link: 'knowledge/tga-stealth-qe.html',
            relatedArticleId: 'scott-bessent-treasury-playbook',
            keywords: 'TGA 隱形 QE, Treasury General Account, 債務上限, 銀行準備金, ON RRP, DISP 債務暫停期',
            summary: '以聯準會資產負債表恆等式拆解 TGA 如何在 ON RRP 歸零後，於囤現期 1:1 抽乾準備金並在撞頂債務上限後釋出數千億美元隱形 QE。',
            mentions: [
                {"@type": "Thing", "name": "Federal Reserve balance sheet"},
                {"@type": "Thing", "name": "United States debt ceiling", "sameAs": "https://en.wikipedia.org/wiki/United_States_debt_ceiling"},
                {"@type": "Thing", "name": "Bank reserves", "sameAs": "https://en.wikipedia.org/wiki/Bank_reserves"}
            ]
        },
        {
            id: 'slr-treasury-reform',
            category: 'knowledge-card',
            published: '2026-12-07',
            modified: '2026-12-07',
            tag: 'reg',
            title: '什麼是補充槓桿率鬆綁 (SLR Reform)？釋放銀行買債額度',
            desc: '補充槓桿率（SLR）監管鬆綁是指美國銀行監管機構將美國公債與聯準會準備金自大型銀行總槓桿曝險分母中豁免或降權，釋放本土商業銀行數千億至數兆美元資產負債表空間以承接美債供給。',
            link: 'knowledge/slr-treasury-reform.html',
            relatedArticleId: 'scott-bessent-treasury-playbook',
            keywords: 'SLR 監管鬆綁, Supplementary Leverage Ratio, LCR 流動性覆蓋率, GSIB 銀行, 美債買家換血, 互換利差',
            summary: '拆解巴塞爾協定 III 下 SLR 分母如何懲罰銀行持有美債，以及豁免美債後如何將美國本土銀行轉化為永久性邊際買家。',
            mentions: [
                {"@type": "Thing", "name": "Basel III", "sameAs": "https://en.wikipedia.org/wiki/Basel_III"},
                {"@type": "Thing", "name": "Federal Deposit Insurance Corporation", "sameAs": "https://en.wikipedia.org/wiki/Federal_Deposit_Insurance_Corporation"},
                {"@type": "Thing", "name": "Office of the Comptroller of the Currency"}
            ]
        },
        {
            id: 'genius-stablecoin-demand',
            category: 'knowledge-card',
            published: '2026-12-07',
            modified: '2026-12-07',
            tag: 'macro',
            title: '什麼是 GENIUS 穩定幣融資？數位美元買短債飛輪機制',
            desc: 'GENIUS 法案穩定幣融資管道透過聯邦監管框架，強制合規美元穩定幣發行商以短天期美國國庫券（T-Bill）作為 100% 儲備，將新興市場民間美元避險需求轉化為對美國公債的非價格敏感型結構性買盤。',
            link: 'knowledge/genius-stablecoin-demand.html',
            relatedArticleId: 'scott-bessent-treasury-playbook',
            keywords: 'GENIUS 法案, 美元穩定幣, T-Bill 儲備, 數位美元霸權, 美債融資管道, 新興市場避險',
            summary: '剖析合規美元穩定幣如何繞開外國央行減持阻力，將全球民間對數位美元的避險搶購直接導流為 1:1 的美國短債剛性買盤。',
            mentions: [
                {"@type": "Thing", "name": "Treasury bill"},
                {"@type": "Thing", "name": "USD Coin", "sameAs": "https://en.wikipedia.org/wiki/USD_Coin"},
                {"@type": "Thing", "name": "Tether", "sameAs": "https://en.wikipedia.org/wiki/Tether_(cryptocurrency)"}
            ]
        },
        {
            id: 'sec-treasury-clearing',
            category: 'knowledge-card',
            published: '2026-12-07',
            modified: '2026-12-07',
            tag: 'reg',
            title: '什麼是 SEC 美債強制清算？中央清算對手方與保證金衝擊',
            desc: 'SEC 美債強制中央清算改革強制合資格的美國公債現貨與回購交易必須透過中央清算對手方（如 FICC）進行清算與保證金隔離，大幅提高基差交易對沖基金與交易商的短期現金與抵押品鎖倉需求。',
            link: 'knowledge/sec-treasury-clearing.html',
            relatedArticleId: 'scott-bessent-treasury-playbook',
            keywords: 'SEC 美債清算, FICC 中央清算, 基差交易, 初始保證金, 回購市場微結構, 年終現金缺口',
            summary: '拆解 SEC 強制將雙邊零保證金美債交易切換至 FICC 中央清算後，如何推升保證金鎖倉並放大年終回購市場現金荒。',
            mentions: [
                {"@type": "Thing", "name": "U.S. Securities and Exchange Commission", "sameAs": "https://en.wikipedia.org/wiki/U.S._Securities_and_Exchange_Commission"},
                {"@type": "Thing", "name": "Fixed Income Clearing Corporation"},
                {"@type": "Thing", "name": "Basis trading"}
            ]
        },
        {
            id: 'scott-bessent-fiscal-reflexivity',
            category: 'knowledge-card',
            published: '2026-12-07',
            modified: '2026-12-07',
            tag: 'macro',
            title: '什麼是貝森特財政反身性 (Fiscal Reflexivity)？長債定錨',
            desc: '貝森特財政反身性是將美國政策錨點由聯準會短端利率轉向 10 年期美債殖利率的宏觀框架，透過發債結構、TGA 流動性時序、銀行監管鬆綁與穩定幣融資製造市場反饋，實現壓低長端融資成本與實體經濟輪動。',
            link: 'knowledge/scott-bessent-fiscal-reflexivity.html',
            relatedArticleId: 'scott-bessent-treasury-playbook',
            keywords: '貝森特, Scott Bessent, 財政反身性, 10 年期美債殖利率, Main Street 輪動, 美債供需重塑',
            summary: '統整貝森特財政部大劇本的核心座標與三大博弈對手矩陣，解析如何以財政工程製造市場反饋並逼出跨機構配合。',
            mentions: [
                {"@type": "Thing", "name": "Reflexivity (social theory)", "sameAs": "https://en.wikipedia.org/wiki/Reflexivity_(social_theory)"},
                {"@type": "Thing", "name": "United States Department of the Treasury", "sameAs": "https://en.wikipedia.org/wiki/United_States_Department_of_the_Treasury"},
                {"@type": "Thing", "name": "George Soros", "sameAs": "https://en.wikipedia.org/wiki/George_Soros"}
            ]
        },
        {
            id: 'short-selling-ban',
            category: 'knowledge-card',
            published: '2026-12-08',
            modified: '2026-12-08',
            tag: 'reg',
            title: '什麼是限空令 (Short-Selling Ban)？借券限額、期貨繞道與流動性真空',
            desc: '限空令是證券監管機構在市場急跌期間，透過調降每日借券賣出限額、提高融券保證金成數或禁止平盤下放空，以抑制空方賣壓的緊急干預措施；但在現貨與衍生品連通的市場中，單邊限制現貨放空往往觸發期貨繞道避險與「鎖內不鎖外」的流動性萎縮效應。',
            link: 'knowledge/short-selling-ban.html',
            relatedArticleId: '20261208-taiwan-capital-market-structure',
            keywords: '限空令, Short-Selling Ban, 借券賣出限額, 融券保證金成數, 平盤下禁止放空, 流動性真空',
            summary: '拆解限空令如何從封鎖現貨放空引發造市商停止報價與期貨逆價差繞道，並提出外資賣超、逆價差與盤口價差三項實戰判讀指標。',
            mentions: [
                {"@type": "Thing", "name": "借券賣出限額"},
                {"@type": "Thing", "name": "融券保證金成數"},
                {"@type": "Thing", "name": "期貨避險繞道"},
                {"@type": "Thing", "name": "市場流動性"}
            ]
        },
        {
            id: 'margin-maintenance-ratio',
            category: 'knowledge-card',
            published: '2026-12-08',
            modified: '2026-12-08',
            tag: 'risk',
            title: '什麼是融資維持率 (Margin Maintenance Ratio)？130% 追繳線與多殺多清場',
            desc: '融資維持率是衡量信用交易帳戶中擔保品股票市值相對於券商借款金額的安全緩衝比率；台灣股市六成融資之起始基準線為 166.7%，一旦跌破 130% 法定追繳門檻且未於 T+2 期限前補足，將於 T+3 開盤遭市價強制斷頭並引爆多殺多連鎖清場。',
            link: 'knowledge/margin-maintenance-ratio.html',
            relatedArticleId: '20261208-taiwan-market-nash-equilibrium',
            keywords: '融資維持率, Margin Maintenance Ratio, 130% 追繳線, 166% 起始維持率, 融資斷頭, 多殺多清場, 槓桿清洗倍數',
            summary: '解析整戶融資維持率公式、166.7% 起始線至 130% 法定斷頭紅線的 T+2/T+3 強制清場鏈，與槓桿清洗倍數 L_wash 落底判讀法則。',
            mentions: [
                {"@type": "Thing", "name": "追繳保證金"},
                {"@type": "Thing", "name": "強制斷頭清算"},
                {"@type": "Thing", "name": "融資成數"},
                {"@type": "Thing", "name": "槓桿清洗倍數"}
            ]
        },
        {
            id: 'active-etf-transparency',
            category: 'knowledge-card',
            published: '2026-12-08',
            modified: '2026-12-08',
            tag: 'reg',
            title: '什麼是主動式 ETF 每日揭露持股？前置交易破口與被動抬轎效應',
            desc: '主動式 ETF 每日揭露持股是監管機關要求主動管理型交易所交易基金於每日盤後公開完整投資組合明細與申購買回清單（PCF）的資訊揭露制度；雖有利於造市商即時精準定價，卻在資金大額申贖或調倉期間暴露投信交易意圖，誘發短線主力與量化基金進行前置交易與被動抬轎狙擊，將滑價成本轉嫁至基金淨值。',
            link: 'knowledge/active-etf-transparency.html',
            relatedArticleId: '20261208-taiwan-capital-market-structure',
            keywords: '主動式 ETF 每日揭露持股, 主動式 ETF, Active ETF Portfolio Transparency, 持股揭露, 前置交易, Front-running, 被動抬轎, 申購買回清單, 滑價外部化',
            summary: '拆解主動式 ETF 每日盤後全明細揭露與最低持股限制如何製造資訊不對稱，使投信分日調倉與停損軌跡淪為量化基金與主力的前置交易獵場。',
            mentions: [
                {"@type": "Thing", "name": "前置交易 (Front-running)"},
                {"@type": "Thing", "name": "申購買回清單 (PCF)"},
                {"@type": "Thing", "name": "被動抬轎效應"},
                {"@type": "Thing", "name": "造市商套利機制"},
                {"@type": "Thing", "name": "滑價外部化"}
            ]
        },
        {
            id: 'btc-gold-ratio',
            category: 'knowledge-card',
            published: '2026-12-09',
            modified: '2026-12-09',
            tag: 'valuation',
            title: '比特幣黃金比率 (BTC/Gold Ratio)？跨資產估值錨點與避險切換解析',
            desc: '比特幣黃金比率 (BTC/Gold Ratio) 衡量 1 枚比特幣可兌換的實體黃金盎司數，剝離美元名目通膨噪音後，反映全球資金在主權實體儲備錨（黃金）與數位流動性海綿（比特幣）之間的風險偏好輪動。',
            link: 'knowledge/btc-gold-ratio.html',
            relatedArticleId: 'gold-btc-macro-hedge-framework',
            keywords: '比特幣黃金比率, BTC/Gold Ratio, 黃金對標, 數位黃金, 跨資產估值, 相關性反轉, gold',
            summary: '拆解以黃金盎司計價的比特幣相對估值指標，如何在法幣稀釋週期中精準捕捉硬資產輪動與相關性反轉拐點。',
            mentions: [
                { "@type": "Thing", "name": "Gold as an investment" },
                { "@type": "Thing", "name": "Bitcoin" },
                { "@type": "Thing", "name": "Store of value" }
            ]
        },
        {
            id: 'tips-real-yield',
            category: 'knowledge-card',
            published: '2026-12-09',
            modified: '2026-12-09',
            tag: 'macro',
            title: 'TIPS 實質殖利率 (10Y TIPS Real Yield)？黃金與比特幣雙重引力定價錨',
            desc: 'TIPS 實質殖利率 (10Y TIPS Real Yield) 反映美國 10 年期抗通膨公債扣除預期通膨後的無風險實質回報率，直接決定不孳息黃金與比特幣的機會成本及主權信用重估拐點。',
            link: 'knowledge/tips-real-yield.html',
            relatedArticleId: 'gold-btc-macro-hedge-framework',
            keywords: 'TIPS 實質殖利率, 10Y TIPS Real Yield, 黃金定價, 機會成本, 無風險實質利率, 財政主導, gold',
            summary: '解析 10Y TIPS 實質殖利率對黃金與比特幣的雙重引力傳導：常態期壓抑無息資產估值，財政主導期則與金價同漲反映信用溢價。',
            mentions: [
                { "@type": "Thing", "name": "Treasury Inflation-Protected Securities" },
                { "@type": "Thing", "name": "Real interest rate" },
                { "@type": "Thing", "name": "Gold as an investment" }
            ]
        },
        {
            id: 'gold-liquidity-selloff',
            category: 'knowledge-card',
            published: '2026-12-09',
            modified: '2026-12-09',
            tag: 'risk',
            title: '黃金流動性錯殺與現金為王機制 (Cash-is-King Liquidity Selloff)？危機初期暴跌解析',
            desc: '黃金流動性錯殺機制解釋為何系統性危機爆發初期黃金反而同步暴跌：源於機構 VaR 波動率上限觸發強制降槓桿與跨資產追繳保證金，迫使交易員拋售流動性最佳的黃金變現美元。',
            link: 'knowledge/gold-liquidity-selloff.html',
            relatedArticleId: 'gold-liquidity-crisis-mechanism',
            keywords: '黃金流動性錯殺, 現金為王機制, Cash is King, 黃金暴跌原因, VaR 強制去槓桿, 保證金追繳, gold',
            summary: '解構金融危機初期黃金淪為「高流動性提款機」與相關性塌縮至 +1 的底層微結構，並歸納錯殺結束轉向獨立重估的三項訊號。',
            mentions: [
                { "@type": "Thing", "name": "Market liquidity" },
                { "@type": "Thing", "name": "Value at risk" },
                { "@type": "Thing", "name": "Gold as an investment" }
            ]
        },
        {
            id: 'sotp-valuation',
            category: 'knowledge-card',
            published: '2026-12-09',
            modified: '2026-12-09',
            tag: 'valuation',
            title: '什麼是分部加總估值法 (SOTP Valuation)？多元業務拆解與集團溢價',
            desc: '分部加總估值法 (SOTP Valuation) 將跨產業集團拆解為獨立業務板塊，分別對標可比公司倍數後加總，是評估複合型科技巨頭真實價值與識別集團折價或生態系溢價的核心框架。',
            link: 'knowledge/sotp-valuation.html',
            relatedArticleId: '20260526-spacex-ipo-valuation-methodology',
            keywords: '分部加總估值法, SOTP Valuation, Sum of the Parts, 集團折價, 生態系溢價, 交叉補貼',
            summary: '破解跨界科技巨頭混業定價失真的解剖刀：依事業體特性分別估值並調整淨現金與總部成本，精準識別交叉補貼、集團折價或平台生態系溢價。',
            mentions: [
                { "@type": "Thing", "name": "Sum-of-the-parts analysis" },
                { "@type": "Thing", "name": "Conglomerate discount" }
            ]
        },
        {
            id: 'duration-mismatch',
            category: 'knowledge-card',
            published: '2026-12-09',
            modified: '2026-12-09',
            tag: 'risk',
            title: '什麼是資產負債存續期錯配 (Duration Mismatch)？資本與合約錯配',
            desc: '資產負債存續期錯配 (Duration Mismatch) 指企業以數十年折舊期的重資產資本開支，承接附帶短期提前退出條款的客戶合約，一旦客戶退租便爆發沉沒資本懸崖與自由現金流危機。',
            link: 'knowledge/duration-mismatch.html',
            relatedArticleId: '20260526-spacex-ipo-valuation-methodology',
            keywords: '存續期錯配, Duration Mismatch, 沉沒資本開支, Stranded Capex, AI 算力基建, 90 天退出條款',
            summary: '解構重資產基建企業以長週期 Capex 承接短期可退租合約的結構性風險，預防大客戶流失觸發沉沒資本懸崖與 FCF 危機。',
            mentions: [
                { "@type": "Thing", "name": "Duration gap" },
                { "@type": "Thing", "name": "Capital expenditure" }
            ]
        },
        {
            id: 'index-inclusion-squeeze',
            category: 'knowledge-card',
            published: '2026-12-09',
            modified: '2026-12-09',
            tag: 'microstructure',
            title: '指數納入擠壓 (Index Inclusion Squeeze)？被動資金再平衡機制',
            desc: '指數納入擠壓 (Index Inclusion Squeeze) 描述兆元級巨型新股納入 Nasdaq 100 或 S&P 500 時，被動基金被迫機械式建倉並同步拋售既有權重股，進而引發流動性抽水與雙向波動效應。',
            link: 'knowledge/index-inclusion-squeeze.html',
            relatedArticleId: '20260526-spacex-ipo-valuation-methodology',
            keywords: '指數納入擠壓, Index Inclusion Squeeze, 被動資金, 再平衡, 標普 500, 那斯達克 100, 流動性抽水',
            summary: '拆解兆元級新股納入主要指數時的被動買盤推力與大盤權重抽水機制，並辨識快速納入通道與盈利門檻遞延帶來的微觀波動。',
            mentions: [
                { "@type": "Thing", "name": "Index fund" },
                { "@type": "Thing", "name": "Market liquidity" }
            ]
        },
        {
            id: 'dual-class-governance',
            category: 'knowledge-card',
            published: '2026-12-09',
            modified: '2026-12-09',
            tag: 'risk',
            title: '雙層股權架構 (Dual-Class Governance)？超級投票權與治理折價',
            desc: '雙層股權架構 (Dual-Class Governance) 透過將股票劃分為 1 票 A 類股與 10 票 B 類股，使創辦人以少數經濟股權鎖定絕對控制權，並衍生那斯達克受控公司治理折價與代理風險。',
            link: 'knowledge/dual-class-governance.html',
            relatedArticleId: '20260526-spacex-ipo-valuation-methodology',
            keywords: '雙層股權架構, Dual-Class Governance, 超級投票權, 受控公司, Controlled Company, 代理風險',
            summary: '解析超級投票權如何鎖定創辦人絕對控制權並豁免部分董事會獨立性規範，以及少數股東應如何為潛在代理成本計入治理折價。',
            mentions: [
                { "@type": "Thing", "name": "Dual-class stock" },
                { "@type": "Thing", "name": "Corporate governance" }
            ]
        },
        {
            id: 'exponential-function',
            category: 'knowledge-card',
            published: '2026-12-09',
            modified: '2026-12-09',
            tag: 'mental-model',
            subtag: 'math',
            title: '什麼是指數函數 (Exponential Function)？複利與飛輪潛伏期解析',
            desc: '指數函數 (Exponential Function) 描述以固定比例 r 隨時間複利累積的成長軌跡，是理解複利效應、飛輪效應、長期主義以及技術債負複利擴散的核心數學心智模型。',
            link: 'knowledge/exponential-function.html',
            relatedArticleId: 'topic-mental-models',
            topicId: 'topic-personal',
            keywords: '指數函數, Exponential Function, 複利效應, 飛輪效應, 失望之谷, 知識百科',
            summary: '指數函數 (y = a(1 + r)^t) 刻畫以固定比例乘數累積的動態軌跡：初期看似平緩的「失望之谷」實為能量蓄勢期，跨越臨界點後正向飛輪與負向技術債皆會呈倍數加速放大。',
            mentions: [
                { "@type": "Thing", "name": "Exponential function" },
                { "@type": "Thing", "name": "Compound interest" }
            ]
        },
        {
            id: 'logistic-s-curve',
            category: 'knowledge-card',
            published: '2026-12-09',
            modified: '2026-12-09',
            tag: 'mental-model',
            subtag: 'math',
            title: '什麼是邏輯斯蒂函數 (Logistic S-Curve)？成長極限與第二曲線拐點',
            desc: '邏輯斯蒂函數 (Logistic Function / S-Curve) 描述資源受限環境下的三階段成長軌跡，幫助決策者識別滲透率拐點 t0 與承載天花板 L，避免在週期頂點盲目擴張。',
            link: 'knowledge/logistic-s-curve.html',
            relatedArticleId: 'topic-mental-models',
            topicId: 'topic-personal',
            keywords: '邏輯斯蒂函數, Logistic Function, S型曲線, S-Curve, 第二曲線, 成長極限, 知識百科',
            summary: '邏輯斯蒂函數 (y = L / (1 + e^-k(t - t0))) 揭示任何現實系統皆受限於環境承載上限 L，成長會依序經歷緩慢啟動、拐點 t0 加速爆發與逼近天花板飽和三階段，逼近飽和前必須提前開啟第二曲線。',
            mentions: [
                { "@type": "Thing", "name": "Logistic function" },
                { "@type": "Thing", "name": "Technology adoption life cycle" }
            ]
        },
        {
            id: 'logarithmic-function',
            category: 'knowledge-card',
            published: '2026-12-09',
            modified: '2026-12-09',
            tag: 'mental-model',
            subtag: 'math',
            title: '什麼是對數函數 (Logarithmic Function)？邊際效應遞減與夠好原則',
            desc: '對數函數 (Logarithmic Function) 刻畫投入 x 與主觀效用 y 之間的邊際遞減規律，協助決策者在非核心任務採取「夠好原則 (Satisficing)」，將稀缺時間釋放給高槓桿領域。',
            link: 'knowledge/logarithmic-function.html',
            relatedArticleId: 'topic-mental-models',
            topicId: 'topic-personal',
            keywords: '對數函數, Logarithmic Function, 邊際報酬遞減, 夠好原則, 韋伯-費希納定律, 知識百科',
            summary: '對數函數 (y = log_b(x)) 揭示邊際效應遞減與感官對數壓縮規律：初期投入回報極陡峭，進入平緩右端後過度追求極致會導致 ROI 急劇惡化，非核心任務應套用「夠好原則」釋放高槓桿資源。',
            mentions: [
                { "@type": "Thing", "name": "Logarithm" },
                { "@type": "Thing", "name": "Diminishing returns" }
            ]
        },
        {
            id: 'derivatives-momentum',
            category: 'knowledge-card',
            published: '2026-12-09',
            modified: '2026-12-09',
            tag: 'mental-model',
            subtag: 'math',
            title: '什麼是一階與二階導數 (Derivatives)？趨勢動能與拐點領先指標',
            desc: '一階與二階導數 (Derivatives) 將靜態現況 f(t) 拆解為變化速度 f\'(t) 與加速度 f\'\'(t)，是偵測趨勢拐點、提前識別成長動能轉強或結構性轉弱的數學雷達。',
            link: 'knowledge/derivatives-momentum.html',
            relatedArticleId: 'topic-mental-models',
            topicId: 'topic-personal',
            keywords: '一階導數, 二階導數, Derivatives, 拐點偵測, 二階思維, 動能指標, 知識百科',
            summary: '微積分導數將靜態位置 f(t) 拆解為變化速度 f\'(t) 與加速度 f\'\'(t)：市場與大眾常聚焦於創新高的靜態讀數，但趨勢拐點總由二階導數的正負號切換率先發出預警訊號。',
            mentions: [
                { "@type": "Thing", "name": "Second derivative" },
                { "@type": "Thing", "name": "Inflection point" }
            ]
        },
        {
            id: 'non-convex-optimization',
            category: 'knowledge-card',
            published: '2026-12-09',
            modified: '2026-12-09',
            tag: 'mental-model',
            subtag: 'math',
            title: '什麼是非凸優化 (Non-Convex Optimization)？跳脫局部最佳解',
            desc: '非凸優化函數 (Non-Convex Optimization) 揭示複雜地形中局部最佳解與全域最佳解的差異，說明為何需透過模擬退火與「探索 vs. 利用」權衡才能實現跨層級躍遷。',
            link: 'knowledge/non-convex-optimization.html',
            relatedArticleId: 'topic-mental-models',
            topicId: 'topic-personal',
            keywords: '非凸優化, Non-Convex Optimization, 局部最佳解, 模擬退火, 探索與利用, 知識百科',
            summary: '非凸優化地形存在無數高低錯落的山谷：單純依賴局部梯度下降微調極易受困於淺層局部最佳解 (Local Optimum)，必須刻意保留隨機探索與跨界試錯預算才能越過山脊尋找全域最佳解。',
            mentions: [
                { "@type": "Thing", "name": "Non-convexity" },
                { "@type": "Thing", "name": "Simulated annealing" }
            ]
        },
        {
            id: 'bayes-theorem',
            category: 'knowledge-card',
            published: '2026-12-09',
            modified: '2026-12-09',
            tag: 'mental-model',
            subtag: 'math',
            title: '什麼是貝氏定理 (Bayes\' Theorem)？機率更新與認知偏誤校準',
            desc: '貝氏定理 (Bayes\' Theorem) 透過新證據動態修正先驗機率為後驗機率，將主觀觀點轉化為可校準的機率分佈，是克服確認偏誤與建立可證偽決策框架的核心數學模型。',
            link: 'knowledge/bayes-theorem.html',
            relatedArticleId: 'topic-mental-models',
            topicId: 'topic-personal',
            keywords: '貝氏定理, Bayes Theorem, 貝氏更新, 先驗機率, 後驗機率, 強觀點弱持有, 確認偏誤, 知識百科',
            summary: '貝氏定理 (P(A|B) = P(B|A)P(A) / P(B)) 規範決策者如何依據新證據動態修正先驗機率，將非黑即白的立場判斷轉化為「強觀點、弱持有」的可校準連續信心權重。',
            mentions: [
                { "@type": "Thing", "name": "Bayes\' theorem" },
                { "@type": "Thing", "name": "Bayesian inference" }
            ]
        },
        {
            id: 'expected-value',
            category: 'knowledge-card',
            published: '2026-12-09',
            modified: '2026-12-09',
            tag: 'mental-model',
            subtag: 'math',
            title: '什麼是期望值函數 (Expected Value)？不對稱賠率與破產風控',
            desc: '期望值函數 (Expected Value) 以各結果發生機率 p_i 乘以對應損益 x_i 求總和，協助決策者識別低成本試錯的不對稱賭注，同時以破產風險紅線嚴格限制毀滅性下行曝險。',
            link: 'knowledge/expected-value.html',
            relatedArticleId: 'topic-mental-models',
            topicId: 'topic-personal',
            keywords: '期望值函數, Expected Value, 不對稱賭注, 選擇權思維, 破產風險, 凱利公式, 知識百科',
            summary: '期望值函數 (E[X] = Σ p_i · x_i) 將決策焦點從「單次猜對機率」轉向「對時賺多少、錯時賠多少」的不對稱賠率結構，並搭配凱利法則與破產紅線鎖死毀滅性下檔。',
            mentions: [
                { "@type": "Thing", "name": "Expected value" },
                { "@type": "Thing", "name": "Kelly criterion" }
            ]
        },
        {
            id: 'power-law-distribution',
            category: 'knowledge-card',
            published: '2026-12-09',
            modified: '2026-12-09',
            tag: 'mental-model',
            subtag: 'math',
            title: '什麼是冪律分佈 (Power Law)？極端斯坦與贏家通吃結構解析',
            desc: '冪律分佈 (Power Law) 揭示少數極端值主導整體成果的肥尾統計結構，解釋為何網路流量、創投報酬與知識影響力服從八二法則與極端斯坦，而非平均斯坦常態分佈。',
            link: 'knowledge/power-law-distribution.html',
            relatedArticleId: 'topic-mental-models',
            topicId: 'topic-personal',
            keywords: '冪律分佈, Power Law Distribution, 八二法則, 長尾效應, 極端斯坦, 平均斯坦, 知識百科',
            summary: '冪律分佈 (P(x) ∝ x^(-α)) 揭示極端事件主導總成果的無尺度統計結構：少數頭部離群值貢獻絕大多數回報或風險，算術平均數於此失真，應停止平均分配資源並專注捕捉長尾贏家。',
            mentions: [
                { "@type": "Thing", "name": "Power law" },
                { "@type": "Thing", "name": "Pareto principle" }
            ]
        },
        {
            id: 'convexity-jensen-inequality',
            category: 'knowledge-card',
            published: '2026-12-09',
            modified: '2026-12-09',
            tag: 'mental-model',
            subtag: 'math',
            title: '什麼是凸性與琴生不等式 (Convexity)？反脆弱數學定義解析',
            desc: '凸性與琴生不等式 (E[f(X)] ≥ f(E[X])) 揭開反脆弱的數學本質：當系統具備下檔保護與上檔開放的凸性結構時，隨機波動與不確定性反而成為系統的長期養分。',
            link: 'knowledge/convexity-jensen-inequality.html',
            relatedArticleId: 'topic-mental-models',
            topicId: 'topic-personal',
            keywords: '凸性, 琴生不等式, Convexity, Jensen Inequality, 反脆弱, 槓鈴策略, 知識百科',
            summary: '凸性與琴生不等式 (E[f(X)] ≥ f(E[X])) 證明當回報函數呈現下檔受限、上檔開放的微笑曲線時，波動與隨機衝擊會主動抬高長期期望值，構成反脆弱與槓鈴策略的嚴格數學根基。',
            mentions: [
                { "@type": "Thing", "name": "Jensen\'s inequality" },
                { "@type": "Thing", "name": "Antifragility" }
            ]
        },
        {
            id: 'shannon-entropy',
            category: 'knowledge-card',
            published: '2026-12-09',
            modified: '2026-12-09',
            tag: 'mental-model',
            subtag: 'math',
            title: '什麼是香農資訊熵 (Shannon Entropy)？資訊密度與反共識價值',
            desc: '香農資訊熵 (Shannon Entropy) 量化系統的不確定性與訊息揭曉時的平均驚奇度，揭示為何高機率共識內容資訊量趨近於零，以及高價值知識研究的核心定價邏輯。',
            link: 'knowledge/shannon-entropy.html',
            relatedArticleId: 'topic-mental-models',
            topicId: 'topic-personal',
            keywords: '香農資訊熵, Shannon Entropy, 資訊密度, 驚奇度, 訊噪比, 反共識訊號, 知識百科',
            summary: '香農資訊熵 (H(X) = -Σ p_i log2(p_i)) 量化揭曉訊息時的平均驚奇度：高機率市場共識的真實資訊量趨近於零，唯有兼具低預期機率與高可驗證性的反共識洞察才具最高資訊密度。',
            mentions: [
                { "@type": "Thing", "name": "Entropy (information theory)" },
                { "@type": "Thing", "name": "Surprisal" }
            ]
        },
        {
            id: 'kelly-criterion',
            category: 'knowledge-card',
            published: '2026-12-11',
            modified: '2026-12-11',
            tag: 'mental-model',
            subtag: 'math',
            title: '什麼是凱利公式 (Kelly Criterion)？最佳倉位與破產風險平衡',
            desc: '凱利公式 (Kelly Criterion) 透過勝率 p、敗率 q 與淨賠率 b 計算最佳投入比例 f* = (bp - q) / b，在最大化長期幾何複利成長率的同時，避免過度下注超過 2f* 導致的破產風險。',
            link: 'knowledge/kelly-criterion.html',
            relatedArticleId: 'topic-mental-models',
            topicId: 'topic-personal',
            keywords: '凱利公式, Kelly Criterion, 最佳倉位管理, 半凱利, 幾何複利, 破產風險, 知識百科',
            summary: '凱利公式 (f* = (bp - q) / b) 計算最大化長期幾何複利成長率的最佳下注比例：投入超過 f* 不但無法提高長期收益，超過 2f* 更會因波動拖累使幾何成長率轉負而走向破產，實戰常採半凱利應對參數誤差。',
            mentions: [
                { "@type": "Thing", "name": "Kelly criterion", "sameAs": "https://en.wikipedia.org/wiki/Kelly_criterion" },
                { "@type": "Thing", "name": "Expected value" },
                { "@type": "Thing", "name": "Risk of ruin" }
            ]
        },
        {
            id: 'ucb-multi-armed-bandit',
            category: 'knowledge-card',
            published: '2026-12-11',
            modified: '2026-12-11',
            tag: 'mental-model',
            subtag: 'math',
            title: '什麼是多臂老虎機 (UCB)？不確定性下的探索與利用量化',
            desc: '多臂老虎機 UCB 公式 (Upper Confidence Bound) 以已知平均回報 Q_t(a) 加上樂觀探索紅利 c * sqrt(ln t / N_t(a))，為探索與利用的資源分配衝突提供精準數學解方。',
            link: 'knowledge/ucb-multi-armed-bandit.html',
            relatedArticleId: 'topic-mental-models',
            topicId: 'topic-personal',
            keywords: '多臂老虎機, UCB, Upper Confidence Bound, 探索與利用, 動態資源分配, 知識百科',
            summary: '多臂老虎機 UCB 公式 (Q_t(a) + c√(ln t / N_t(a))) 結合已知回報與樣本稀缺度探索紅利：避免因樣本不足過早放棄高潛力新選項而陷入局部最優，隨驗證次數累積自然將資源收斂至真實最優解。',
            mentions: [
                { "@type": "Thing", "name": "Multi-armed bandit", "sameAs": "https://en.wikipedia.org/wiki/Multi-armed_bandit" },
                { "@type": "Thing", "name": "Kelly criterion" },
                { "@type": "Thing", "name": "Bayesian inference" }
            ]
        },
        {
            id: 'metcalfe-network-effect',
            category: 'knowledge-card',
            published: '2026-12-11',
            modified: '2026-12-22',
            tag: 'mental-model',
            subtag: 'math',
            title: "什麼是梅特卡夫定律 (Metcalfe's Law)？網路效應與超線性護城河",
            desc: "梅特卡夫定律 (Metcalfe's Law) 指出網路總價值 V 與節點數量 n 的連線數 n(n-1) ≈ n²（修正版為 n log n）成正比，揭示社群平台、雙邊市場與個人雙向連結知識庫跨越臨界規模後的超線性爆發機制。",
            link: 'knowledge/metcalfe-network-effect.html',
            relatedArticleId: 'topic-mental-models',
            topicId: 'topic-personal',
            keywords: '梅特卡夫定律, Metcalfe\'s Law, 網路效應, 臨界規模, 雙邊市場護城河, 知識百科, 比特幣用戶增長, 市值指數增長, 比特幣市值, 用戶增長率',
            summary: '梅特卡夫定律 (V ∝ n²，修正版為 n log n) 揭示需求端網路效應的幾何護城河：跨過臨界規模後，節點間雙向連線帶來的超線性價值成長遠勝供應端線性規模經濟，同時須防範節點過密引發的雜訊擁塞。',
            mentions: [
                { "@type": "Thing", "name": "Metcalfe's law", "sameAs": "https://en.wikipedia.org/wiki/Metcalfe%27s_law" },
                { "@type": "Thing", "name": "Network effect" },
                { "@type": "Thing", "name": "Critical mass" }
            ]
        },
        {
            id: 'sir-model-r0',
            category: 'knowledge-card',
            published: '2026-12-11',
            modified: '2026-12-11',
            tag: 'mental-model',
            subtag: 'math',
            title: '什麼是 SIR 模型與基本再生數 (R0)？病毒傳播與引爆點臨界線',
            desc: 'SIR 傳染病模型透過傳播率 β 與恢復率 γ 定義基本再生數 R0 = β / γ，揭示資訊與文化擴散的真正臨界生死線在於 R0 = 1，而非單次行銷曝光的起始規模。',
            link: 'knowledge/sir-model-r0.html',
            relatedArticleId: 'topic-mental-models',
            topicId: 'topic-personal',
            keywords: 'SIR 模型, 基本再生數, R0, 病毒係數, 引爆點, 口碑飛輪, 知識百科',
            summary: 'SIR 模型將群體拆解為易感者 S、感染者 I 與康復者 R，證明擴散生死線在於基本再生數 R0 = β / γ 是否跨過 1：小於 1 時無論投入多少曝光終將指數衰減歸零，唯有提高傳播率並延長留存才可觸發裂變。',
            mentions: [
                { "@type": "Thing", "name": "Compartmental models in epidemiology", "sameAs": "https://en.wikipedia.org/wiki/Compartmental_models_in_epidemiology" },
                { "@type": "Thing", "name": "Basic reproduction number" },
                { "@type": "Thing", "name": "Viral marketing" }
            ]
        },
        {
            id: 'fourier-transform',
            category: 'knowledge-card',
            published: '2026-12-11',
            modified: '2026-12-11',
            tag: 'mental-model',
            subtag: 'math',
            title: '什麼是傅立葉變換 (Fourier Transform)？頻域拆解與雜訊過濾',
            desc: '傅立葉變換 (Fourier Transform) 將複雜的時間序列訊號 f(t) 映射至頻域函數 f^(ξ)，拆解出不同週期頻率的能量強度分佈，幫助決策者從高頻短期雜訊中分離出真正的低頻結構趨勢。',
            link: 'knowledge/fourier-transform.html',
            relatedArticleId: 'topic-mental-models',
            topicId: 'topic-personal',
            keywords: '傅立葉變換, Fourier Transform, 頻域思維, 時域與頻域, 雜訊過濾, 週期拆解, 知識百科',
            summary: '傅立葉變換 (f^(ξ) = ∫ f(t)e^(-2πiξt)dt) 將混合週期的時間序列映射至頻域頻譜，幫助研究者剝離三天消散的高頻情緒雜訊，鎖定真正驅動宏觀經濟與資產定價的低頻結構性主波。',
            mentions: [
                { "@type": "Thing", "name": "Fourier transform", "sameAs": "https://en.wikipedia.org/wiki/Fourier_transform" },
                { "@type": "Thing", "name": "Frequency domain" },
                { "@type": "Thing", "name": "Signal-to-noise ratio" }
            ]
        },
        {
            id: 'bias-variance-tradeoff',
            category: 'knowledge-card',
            published: '2026-12-11',
            modified: '2026-12-11',
            tag: 'mental-model',
            subtag: 'math',
            title: '什麼是偏差-變異權衡 (Bias-Variance)？過度擬合與泛化能力',
            desc: '偏差-變異權衡 (Bias-Variance Tradeoff) 將預期誤差拆解為 Bias² + Variance + σ²，揭示過度依賴歷史細節造成過度擬合 (高變異) 與過度簡化造成欠擬合 (高偏差) 的張力，是校準模型泛化能力的核心準則。',
            link: 'knowledge/bias-variance-tradeoff.html',
            relatedArticleId: 'topic-mental-models',
            topicId: 'topic-personal',
            keywords: '偏差-變異權衡, Bias-Variance Tradeoff, 過度擬合, 欠擬合, 正則化, 泛化能力, 知識百科',
            summary: '偏差-變異權衡 (Err = Bias² + Variance + σ²) 揭示預測誤差的根本張力：硬背單一成功案例雜訊會引發高變異過度擬合，過度簡化口號則陷於高偏差欠擬合，必須透過正則化提取可跨樣本遷移的穩健原則。',
            mentions: [
                { "@type": "Thing", "name": "Bias-variance tradeoff", "sameAs": "https://en.wikipedia.org/wiki/Bias%E2%80%93variance_tradeoff" },
                { "@type": "Thing", "name": "Overfitting" },
                { "@type": "Thing", "name": "Regularization (mathematics)" }
            ]
        },
        {
            id: 'pid-controller',
            category: 'knowledge-card',
            published: '2026-12-11',
            modified: '2026-12-11',
            tag: 'mental-model',
            subtag: 'math',
            title: '什麼是 PID 控制函數 (PID Controller)？系統修正與延遲阻尼',
            desc: 'PID 控制函數 (PID Controller) 透過比例 P (當下誤差)、積分 I (歷史累積偏差) 與微分 D (變化趨勢阻尼) 三項加權計算修正力道 u(t)，避免單純比例回饋在時間延遲下引發系統劇烈震盪。',
            link: 'knowledge/pid-controller.html',
            relatedArticleId: 'topic-mental-models',
            topicId: 'topic-personal',
            keywords: 'PID 控制函數, PID Controller, 回饋控制, 過度修正, 長鞭效應, 微分阻尼, 知識百科',
            summary: 'PID 控制函數 (u(t) = K_p e + K_i ∫e + K_d de/dt) 揭示複雜延遲系統的穩定法則：僅憑直覺進行粗暴比例修正 (P) 必導致過度反應與長鞭震盪，唯有引入積分消除穩態誤差並以微分阻尼預判煞車方能平穩收斂。',
            mentions: [
                { "@type": "Thing", "name": "Proportional-integral-derivative controller", "sameAs": "https://en.wikipedia.org/wiki/Proportional%E2%80%93integral%E2%80%93derivative_controller" },
                { "@type": "Thing", "name": "Feedback" },
                { "@type": "Thing", "name": "Bullwhip effect" }
            ]
        },
        {
            id: 'lotka-volterra-equations',
            category: 'knowledge-card',
            published: '2026-12-11',
            modified: '2026-12-11',
            tag: 'mental-model',
            subtag: 'math',
            title: '什麼是洛特卡-沃爾泰拉方程 (Lotka-Volterra)？掠食者與週期博弈',
            desc: '洛特卡-沃爾泰拉方程 (Lotka-Volterra Equations) 透過一組耦合微分方程描述獵物 (紅利 x) 與掠食者 (競爭者 y) 的互動，揭示商業繁榮與內捲崩盤並非意外，而是同一生態系統的內生週期振盪。',
            link: 'knowledge/lotka-volterra-equations.html',
            relatedArticleId: 'topic-mental-models',
            topicId: 'topic-personal',
            keywords: '洛特卡-沃爾泰拉方程, Lotka-Volterra Equations, 掠食者獵物模型, 紅海藍海循環, 逆週期進場, 知識百科',
            summary: '洛特卡-沃爾泰拉方程 (dx/dt = αx - βxy, dy/dt = δxy - γy) 描述紅利獵物 x 與套利掠食者 y 的相位滯後耦合循環：紅利吸引競爭者湧入引發內捲崩盤，待高槓桿競爭者洗牌出清後才迎來下一輪復甦。',
            mentions: [
                { "@type": "Thing", "name": "Lotka-Volterra equations", "sameAs": "https://en.wikipedia.org/wiki/Lotka%E2%80%93Volterra_equations" },
                { "@type": "Thing", "name": "Predator-prey dynamics" },
                { "@type": "Thing", "name": "Boom-and-bust cycle" }
            ]
        },
        {
            id: 'queuing-theory',
            category: 'knowledge-card',
            published: '2026-12-27',
            modified: '2026-12-27',
            tag: 'mental-model',
            subtag: 'math',
            title: '什麼是排隊論 (Queuing Theory)？系統利用率與延遲爆炸曲線',
            desc: '排隊論 (Queuing Theory) 透過 M/M/1 利用率公式 Wq ∝ ρ / (1 - ρ) 揭示：當團隊或伺服器負載率 ρ 逼近 100% 時，等待延遲會因分母趨零而呈垂直爆炸。解析餘裕 (Slack) 必要性、Type I 誤用紅線與確定性排程例外。',
            link: 'knowledge/queuing-theory.html',
            relatedArticleId: 'topic-mental-models',
            topicId: 'topic-personal',
            keywords: '排隊論, Queuing Theory, M/M/1, 金曼公式, 系統利用率, 餘裕 Slack, 過勞, 知識百科',
            summary: '排隊論 (Wq ∝ ρ / (1 - ρ)) 揭示非線性擁塞物理規律：當隨機到達系統的利用率 ρ 從 80% 推升至 95% 以上，等待時間會呈數倍至垂直爆炸，因此組織與伺服器皆必須保留結構性餘裕 (Slack)。',
            mentions: [
                { "@type": "Thing", "name": "Queueing theory", "sameAs": "https://en.wikipedia.org/wiki/Queueing_theory" },
                { "@type": "Thing", "name": "Kingman's formula" },
                { "@type": "Thing", "name": "System utilization" }
            ]
        },
        {
            id: 'amdahls-law',
            category: 'knowledge-card',
            published: '2026-12-27',
            modified: '2026-12-27',
            tag: 'mental-model',
            subtag: 'math',
            title: '什麼是阿姆達爾定律 (Amdahl\'s Law)？系統瓶頸與加速上限',
            desc: '阿姆達爾定律 (Amdahl\'s Law) 透過公式 S = 1 / ((1 - p) + p / s) 證明：整體系統的加速上限完全受制於無法加速的串行瓶頸 (1 - p)。解析 AI 局部優化陷阱、Type I 誤用紅線與古斯塔夫森定律例外。',
            link: 'knowledge/amdahls-law.html',
            relatedArticleId: 'topic-mental-models',
            topicId: 'topic-personal',
            keywords: '阿姆達爾定律, Amdahl\'s Law, 系統瓶頸, AI 加速上限, 局部優化陷阱, 古斯塔夫森定律, 知識百科',
            summary: '阿姆達爾定律 (S = 1 / ((1 - p) + p / s)) 量化整體系統的理論加速天花板：即便可並行部分 p 透過 AI 或算力無限加速，總速度仍受制於 1 / (1 - p) 的串行瓶頸，唯有消除關鍵約束才能突破上限。',
            mentions: [
                { "@type": "Thing", "name": "Amdahl's law", "sameAs": "https://en.wikipedia.org/wiki/Amdahl%27s_law" },
                { "@type": "Thing", "name": "Theory of constraints" },
                { "@type": "Thing", "name": "Gustafson's law" }
            ]
        },
        {
            id: 'hyperbolic-discounting',
            category: 'knowledge-card',
            published: '2026-12-27',
            modified: '2026-12-27',
            tag: 'mental-model',
            subtag: 'math',
            title: '什麼是雙曲折現 (Hyperbolic Discounting)？拖延與偏好反轉',
            desc: '雙曲折現 (Hyperbolic Discounting) 透過公式 V = A / (1 + kD) 解釋拖延症、衝動消費與時間不一致性：為何遠看會理性選大獎勵，臨近時卻被眼前誘惑翻盤。解析預先承諾機制、Type I 誤用紅線與例外。',
            link: 'knowledge/hyperbolic-discounting.html',
            relatedArticleId: 'topic-mental-models',
            topicId: 'topic-personal',
            keywords: '雙曲折現, Hyperbolic Discounting, 時間不一致性, 偏好反轉, 拖延症, 預先承諾機制, 知識百科',
            summary: '雙曲折現 (V = A / (1 + kD)) 解釋人類跨期決策的時間不一致性：當獎勵距離歸零時主觀價值陡升，導致原本規劃的理性選擇在臨近時被即時誘惑翻盤，必須仰賴事前預先承諾機制鎖死執行軌跡。',
            mentions: [
                { "@type": "Thing", "name": "Hyperbolic discounting", "sameAs": "https://en.wikipedia.org/wiki/Hyperbolic_discounting" },
                { "@type": "Thing", "name": "Time inconsistency" },
                { "@type": "Thing", "name": "Precommitment" }
            ]
        },
        {
            id: 'oil-inflation-transmission',
            category: 'knowledge-card',
            published: '2026-12-11',
            modified: '2026-12-11',
            tag: 'macro',
            title: '什麼是原油通膨傳導 (Oil Inflation Lag)？時滯陷阱與成本轉嫁',
            desc: '原油通膨傳導是指上游油價衝擊透過四階段時滯向終端物價與貨幣政策擴散的動態機制：0至2週反映於汽油與航油、1至3個月推升貨運與核心PPI、6至12個月固化為薪資與服務業黏性，最終撞上12至18個月的聯準會利率時滯陷阱。',
            link: 'knowledge/oil-inflation-transmission.html',
            relatedArticleId: 'oil-inflation-cross-asset-framework',
            keywords: '原油通膨傳導, Oil Inflation Transmission, crude oil, 生產者物價指數 (PPI), 消費者物價指數 (CPI), 泰勒規則, 實質利率陷阱, 工資物價螺旋, 貨幣政策時滯, 二次通膨傳導路徑',
            summary: '拆解 原油通膨傳導與政策時滯，量化 0–2 週至 6–12 個月四階物價傳導與 12–18 個月聯準會超調風險。',
            mentions: [
                {"@type": "Thing", "name": "生產者物價指數 (PPI)"},
                {"@type": "Thing", "name": "泰勒規則 (Taylor Rule)"},
                {"@type": "Thing", "name": "聯邦準備理事會 (Fed)"}
            ]
        },
        {
            id: 'oil-demand-destruction',
            category: 'knowledge-card',
            published: '2026-12-11',
            modified: '2026-12-11',
            tag: 'macro',
            title: '什麼是原油需求破壞 (Demand Destruction)？高息去庫存與補庫底線',
            desc: '原油需求破壞閾值是指高油價與高利率共振超過終端消費者與化工製造業的承受極限後，引發航空削減運力、石化廠停工降載與貿易商去庫存，使油價從極端地緣溢價急速回吐並回測邊際開採成本與 SPR 補庫底線的反身性轉折機制。',
            link: 'knowledge/oil-demand-destruction.html',
            relatedArticleId: 'oil-inflation-cross-asset-framework',
            keywords: '原油需求破壞, Oil Demand Destruction, crude oil, 裂解價差, 戰略石油儲備 (SPR), OPEC+ 財政底線, 高息庫存融資, 亞洲石化開工率, 價格彈性, 原油暴跌週期築底',
            summary: '解析 原油需求破壞閾值，量化單季 -500 萬桶/日需求坍塌、高息去庫存壓力與 $60–$70 補庫地板。',
            mentions: [
                {"@type": "Thing", "name": "國際能源署 (IEA)"},
                {"@type": "Thing", "name": "戰略石油儲備 (SPR)"},
                {"@type": "Thing", "name": "OPEC+"}
            ]
        },
        {
            id: 'oil-backwardation-contango',
            category: 'knowledge-card',
            published: '2026-12-11',
            modified: '2026-12-11',
            tag: 'microstructure',
            title: '什麼是原油逆價差 (Backwardation)？現貨逼倉與庫存週期判讀',
            desc: '原油遠期曲線結構刻畫不同交割月份期貨價格與現貨的價差形態：逆價差 (Backwardation) 代表近月高於遠月、反映實體短缺與極高便利收益；正價差 (Contango) 則代表近月低於遠月、反映現貨過剩與高倉儲融資成本，是判斷原油真缺口與去庫存的微觀結構儀表。',
            link: 'knowledge/oil-backwardation-contango.html',
            relatedArticleId: 'oil-inflation-cross-asset-framework',
            keywords: '原油逆價差, Backwardation, Contango, crude oil, 遠期曲線, 便利收益, 現貨溢價, Brent-WTI 價差, 基差交易, 高息庫存去化',
            summary: '解構 原油遠期曲線逆價差與正價差，揭示 $14.20 現貨溢價、Brent-WTI 價差分裂與 5% 高息去庫存的微觀機制。',
            mentions: [
                {"@type": "Thing", "name": "布蘭特原油 (Brent Crude)"},
                {"@type": "Thing", "name": "西德州原油 (WTI)"},
                {"@type": "Thing", "name": "便利收益 (Convenience Yield)"}
            ]
        },
        {
            id: 'petrodollar-liquidity-cycle',
            category: 'knowledge-card',
            published: '2026-12-11',
            modified: '2026-12-11',
            tag: 'macro',
            title: '什麼是石油美元循環 (Petrodollar Cycle)？輸入性原油通膨與匯債衝擊',
            desc: '石油美元循環是指全球原油以美元計價結算所形成的跨國資金與利率反身性迴路。在高利率環境下，新石油美元循環透過「原油飆漲轉向美國高息與DXY走強」形成本幣能源帳單乘數，並經由亞洲能源進口國貿易逆差、外匯干預減持美債與套息平倉引爆全球跨資產流動性衝擊。',
            link: 'knowledge/petrodollar-liquidity-cycle.html',
            relatedArticleId: 'oil-inflation-cross-asset-framework',
            keywords: '石油美元循環, Petrodollar Liquidity Cycle, crude oil, 輸入性原油通膨, 美元指數 (DXY), 美債殖利率, 日圓套息平倉, 日本壽險避險比, 外匯干預賣壓, 跨資產流動性緊縮',
            summary: '解析 石油美元循環與輸入性原油通膨，量化日圓計價油價乘數暴增 40%、壽險 43.3% 避險撤退與套息去槓桿鏈。',
            mentions: [
                {"@type": "Thing", "name": "美元指數 (DXY)"},
                {"@type": "Thing", "name": "美國十年期公債殖利率"},
                {"@type": "Thing", "name": "日圓套息交易 (Yen Carry Trade)"}
            ]
        },
        {
            id: 'dual-process-theory',
            category: 'knowledge-card',
            published: '2026-12-11',
            modified: '2026-12-11',
            tag: 'mental-model',
            title: '什麼是雙系統認知理論 (Dual-Process)？頻寬限制與交易紀律',
            desc: '雙系統認知理論將人類決策拆解為平行處理約 10^7 bits/s 感官的直覺系統 1，與線性頻寬僅約 40 bits/s 且高度依賴代謝能量的前額葉系統 2，揭示壓力下紀律潰散的硬體機制。',
            link: 'knowledge/dual-process-theory.html',
            relatedArticleId: 'system1-vs-system2-cognitive-decision-comparison',
            keywords: '雙系統認知理論, Dual-Process Theory, 系統 1 與系統 2, mental-models, 前額葉皮質, 交易心理學, 行為工程, 知識百科',
            summary: '解析 雙系統認知理論 (Dual-Process Theory)，對照 10^7 bits/s 系統 1 與 40 bits/s 系統 2 的神經頻寬分工與交易風險配置。',
            mentions: [
                {"@type": "Thing", "name": "行為金融學 (Behavioral Finance)"},
                {"@type": "Thing", "name": "基底核 (Basal Ganglia)"},
                {"@type": "Thing", "name": "丹尼爾·康納曼 (Daniel Kahneman)"}
            ]
        },
        {
            id: 'nash-equilibrium',
            category: 'knowledge-card',
            published: '2026-12-11',
            modified: '2026-12-11',
            tag: 'microstructure',
            title: '什麼是納許均衡 (Nash Equilibrium)？台股機構賽局與換手拆解',
            desc: '納許均衡揭示當外資、投信、壽險、財團與官股在各自剛性目標函數下同時選擇自身最佳解時，市場無需任何密室串通便會自發湧現四幕洗盤與散戶籌碼清洗的賽局均衡。',
            link: 'knowledge/nash-equilibrium.html',
            relatedArticleId: '20261208-taiwan-market-nash-equilibrium',
            keywords: '納許均衡, Nash Equilibrium, 機構賽局, mental-models, tw, 目標函數, 籌碼微結構, 多殺多清場, 知識百科',
            summary: '解析 納許均衡與機構賽局，示範六大機構勢力如何在無串通下依剛性目標函數聯立演化出籌碼清洗均衡。',
            mentions: [
                {"@type": "Thing", "name": "市場微結構 (Market Microstructure)"},
                {"@type": "Thing", "name": "約翰·納許 (John Forbes Nash Jr.)"}
            ]
        },
        {
            id: 'orbital-compute-tco',
            category: 'knowledge-card',
            published: '2026-12-11',
            modified: '2026-12-11',
            tag: 'ai-infra',
            title: '什麼是軌道算力 TCO (Orbital Compute TCO)？太空算力拐點解析',
            desc: '軌道算力 TCO 模型以 Starship 單公斤入軌運價乘以衛星系統比質量（kg/kW），對標北美高電價地面資料中心 5 年非 IT 基準（239.1 萬美元），量化太空算力損益兩平拐點。',
            link: 'knowledge/orbital-compute-tco.html',
            relatedArticleId: 'spacex-orbital-compute-valuation-framework',
            keywords: '軌道算力 TCO, Orbital Compute TCO, Starship 入軌成本, 衛星比質量, 真空輻射散熱, spacex, 太陽同步軌道, 知識百科',
            summary: '解析 軌道算力 TCO 模型，量化 Starship $200/kg 運價與 40 kg/kW 比質量交會地面機房 239.1 萬美元基準的物理邊界。',
            mentions: [
                {"@type": "Thing", "name": "SpaceX 星艦 (Starship)"},
                {"@type": "Thing", "name": "史蒂芬-波茲曼定律 (Stefan-Boltzmann Law)"},
                {"@type": "Thing", "name": "太陽同步軌道 (Sun-synchronous Orbit)"}
            ]
        },
        {
            id: 'pre-ipo-secondary-discount',
            category: 'knowledge-card',
            published: '2026-12-11',
            modified: '2026-12-11',
            tag: 'valuation',
            title: '什麼是 Pre-IPO 二級折價？一二級估值倒掛與流動性陷阱',
            desc: 'Pre-IPO 二級折價是指創投基金面臨 DPI 到期變現壓力與高無風險利率擠壓時，一級半私人股權轉讓市場出現較前輪融資折價 50% 至 65% 出清，甚至與 IPO 定價產生倒掛的流動性失真現象。',
            link: 'knowledge/pre-ipo-secondary-discount.html',
            relatedArticleId: '20260517-us-pre-ipo-bubble-and-liquidity-flight',
            keywords: 'Pre-IPO 二級折價, Pre-IPO Secondary Discount, 一二級市場倒掛, DPI 壓力, spacex, SPV 基金, IPO 破發風險, 知識百科',
            summary: '解析 Pre-IPO 二級折價與倒掛，揭示 VC 面臨 DPI 壓力下的 50%–65% 折價出清與散戶首日接盤陷阱。',
            mentions: [
                {"@type": "Thing", "name": "特殊目的載體 (SPV)"},
                {"@type": "Thing", "name": "自由現金流 (Free Cash Flow)"}
            ]
        },
        {
            id: 'dual-low-regime',
            category: 'knowledge-card',
            published: '2026-12-11',
            modified: '2026-12-11',
            tag: 'macro',
            title: '什麼是台灣雙低體制 (Dual-Low Regime)？低利弱匯轉移機制',
            desc: '台灣雙低體制是指長期低政策利率（重貼現率鎖於 2%）搭配阻升容貶之偏弱實質匯率政策，透過央行盈餘繳庫、弱匯補貼出口、國營消音虧損與壽險散戶出海四道管線構成跨部門財富重分配引擎。',
            link: 'knowledge/dual-low-regime.html',
            relatedArticleId: '20261208-taiwan-dual-low-regime',
            keywords: '台灣雙低體制, Dual-Low Regime, 阻升容貶, tw, 台股流動性, 金融帳淨流出, 隱性通膨稅, 知識百科',
            summary: '解析 台灣雙低體制 (Taiwan Dual-Low Regime)，揭示高貿易順差下 M1B 跌破 M2 死亡交叉與跨部門財富移轉引擎。',
            mentions: [
                {"@type": "Thing", "name": "中華民國中央銀行 (Central Bank of the ROC)"},
                {"@type": "Thing", "name": "貨幣供給量 (M1B / M2)"}
            ]
        },
        {
            id: 'life-insurer-fx-mismatch',
            category: 'knowledge-card',
            published: '2026-12-11',
            modified: '2026-12-11',
            tag: 'risk',
            title: '什麼是壽險幣別錯配 (FX Mismatch)？避險成本與會計平滑解析',
            desc: '壽險幣別錯配是指台灣壽險業負債端以新台幣保單為主，卻因國內低利與長天期資產荒而在資產端累積高達約 22 兆元海外美元債，衍生高昂 CS/NDF 避險成本與匯率升值敏感度破口。',
            link: 'knowledge/life-insurer-fx-mismatch.html',
            relatedArticleId: '20261208-taiwan-capital-market-structure',
            keywords: '壽險幣別錯配, Life Insurer FX Mismatch, 避險成本, AC 債券攤銷, TW-ICS, tw, 體系人質, 知識百科',
            summary: '解析 壽險幣別錯配與避險成本，揭示 22 兆海外美元債如何將壽險化為「體系人質」並催生年省 900 億之 AC 會計平滑新制。',
            mentions: [
                {"@type": "Thing", "name": "無本金交割遠期外匯 (NDF)"},
                {"@type": "Thing", "name": "金融監督管理委員會 (FSC)"}
            ]
        },
        {
            id: 'hyperscaler-custom-asic',
            category: 'knowledge-card',
            published: '2026-12-12',
            modified: '2026-12-12',
            tag: 'ai-infra',
            title: '什麼是超大規模自研 AI ASIC (Hyperscaler Custom ASIC)？TPU 與推論成本解析',
            desc: '超大規模自研 AI ASIC 是雲端巨頭（Google TPU、AWS Trainium、Microsoft Maia）為規避通用 GPU 高毛利溢價而專為矩陣運算與推論訂製的專用積體電路，透過專用架構將每 Token 推論成本壓低 30% 至 67%。',
            link: 'knowledge/hyperscaler-custom-asic.html',
            relatedArticleId: '20261004-ai-ugc-equity-research',
            keywords: '超大規模自研 ASIC, Hyperscaler Custom ASIC, Google TPU, AWS Trainium, Microsoft Maia, 推論成本通縮, googl, compute-infra, 知識百科',
            summary: '解析 超大規模自研 AI ASIC 經濟學，量化 Google TPU 與 AWS Trainium 降低 30%–67% 推論成本對雲端毛利率與外部算力租賃的結構重估。',
            mentions: [
                {"@type": "Thing", "name": "Alphabet Inc. (GOOGL)"},
                {"@type": "Thing", "name": "Tensor Processing Unit (TPU)"}
            ]
        },
        {
            id: 'eth-blob-economics',
            category: 'knowledge-card',
            published: '2026-12-13',
            modified: '2026-12-13',
            tag: 'web3',
            subtag: 'scaling',
            title: '什麼是 Blob 經濟學 (Blob Economics)？以太坊 L2 價值捕獲',
            desc: 'Blob 經濟學（EIP-4844）將以太坊 L2 數據可用性從 L1 執行 Gas 空間拆分為獨立雙軌定價市場，使 Rollup 交易佔比升至 98.5% 並將主網均費壓低 99% 至 $0.097，重構 L1 結算租金與 ETH 銷毀動態。',
            link: 'knowledge/eth-blob-economics.html',
            relatedArticleId: 'news-20260317-eth-surge-analysis',
            keywords: 'Blob 經濟學, EIP-4844, Blob Economics, L2 吸血效應, 以太坊 L1 結算租金, EIP-1559 銷毀, Glamsterdam, eth, 知識百科',
            summary: '剖析 以太坊 Blob 經濟學 (EIP-4844)，揭示 L2 佔比衝上 98.5% 與主網均費驟降 99% 後的雙軌計價邏輯、通縮轉正陣痛與 L1 結算租金再定價拐點。',
            mentions: [
                {"@type": "Thing", "name": "EIP-4844 (Proto-Danksharding)"},
                {"@type": "Thing", "name": "Ethereum (ETH)"}
            ]
        },
        // P0 隱形樞紐知識節點 (2026-12-22 跨星系焊接；Phase 2 再統一遷移至 9 大支柱)
        {
            id: 'credit-spreads-cds',
            category: 'knowledge-card',
            published: '2026-12-22',
            modified: '2026-12-22',
            tag: 'credit',
            title: '什麼是信用利差與 CDS 定價 (Credit Spreads & CDS)？違約機率與墮落天使預警',
            desc: '信用利差（HY/IG OAS）衡量企業債相對於同天期無風險美國公債的違約與流動性風險溢價，而信用違約互換（CDS）則是針對債務違約的標準化保險合約；當投資級企業 CDS 突破 300bps 或高收益債利差急劇走闊，代表市場正式從股權估值修正切入強制去槓桿與信用違約定價階段。',
            link: 'knowledge/credit-spreads-cds.html',
            relatedArticleId: '20261206-monday-open-ai-credit-taiwan-fx-qa',
            keywords: '信用利差, Credit Spreads, HY OAS, 信用違約互換, CDS, 墮落天使, Fallen Angel, 隱含違約機率, 信用風險定價',
            summary: '剖析 信用利差（HY/IG OAS）與 CDS 定價機制，拆解利差與隱含違約機率的換算關係，並界定 CDS 突破 300bps 觸發墮落天使降評與機構強制賣壓的臨界門檻。',
            mentions: [
                { '@type': 'Thing', 'name': 'Credit default swap', 'sameAs': 'https://en.wikipedia.org/wiki/Credit_default_swap' },
                { '@type': 'Thing', 'name': 'Yield spread', 'sameAs': 'https://en.wikipedia.org/wiki/Yield_spread' },
                { '@type': 'Thing', 'name': 'High-yield debt', 'sameAs': 'https://en.wikipedia.org/wiki/High-yield_debt' }
            ]
        },
        {
            id: 'yen-carry-trade',
            category: 'knowledge-card',
            topicId: 'topic-macro',
            published: '2026-12-22',
            modified: '2026-12-22',
            tag: 'macro',
            title: '什麼是日圓套息交易 (Yen Carry Trade)？低息融資槓桿與全球平倉踩踏機制',
            desc: '日圓套息交易是指國際對沖基金與機構借入極低利率的日圓，換匯投入高息美債、科技成長股或新興市場資產以賺取利差與資本利得的跨幣別槓桿策略；一旦美日利差收斂、日本銀行轉鷹升息或市場波動率飆升觸發日圓急升，匯損將瞬間反噬槓桿部位並引爆全球跨資產無差別平倉踩踏。',
            link: 'knowledge/yen-carry-trade.html',
            relatedArticleId: '20261206-taiwan-fx-outflow-asian-currencies',
            keywords: '日圓套息交易, Yen Carry Trade, 美日利差, 日本銀行 BOJ, 套息平倉, 融資貨幣, 去槓桿踩踏, 跨資產流動性衝擊',
            summary: '拆解 日圓套息交易 (Yen Carry Trade) 的跨幣別融資結構與「走樓梯上漲、搭電梯崩跌」的非對稱風險，揭示日銀升息或避險情緒升溫如何透過保證金追繳引發全球高 Beta 資產同步清算。',
            mentions: [
                { '@type': 'Thing', 'name': 'Carry (investment)', 'sameAs': 'https://en.wikipedia.org/wiki/Carry_(investment)' },
                { '@type': 'Thing', 'name': 'Bank of Japan', 'sameAs': 'https://en.wikipedia.org/wiki/Bank_of_Japan' },
                { '@type': 'Thing', 'name': 'Interest rate parity', 'sameAs': 'https://en.wikipedia.org/wiki/Interest_rate_parity' }
            ]
        },
        {
            id: 'fiscal-dominance',
            category: 'knowledge-card',
            topicId: 'topic-macro',
            published: '2026-12-22',
            modified: '2026-12-22',
            tag: 'macro',
            title: '什麼是財政主導與金融抑制 (Fiscal Dominance)？債務貨幣化與實質利率壓抑',
            desc: '財政主導是指主權政府龐大的財政赤字與存量債務利息支出，迫使中央銀行放棄以抗通膨為唯一優先，轉而配合壓低實質融資成本以避免國債市場失序；搭配透過銀行監管鬆綁與穩定幣儲備引導市場承接公債的「金融抑制」，最終以負實質利率與法幣購買力稀釋完成隱性債務重組。',
            link: 'knowledge/fiscal-dominance.html',
            relatedArticleId: 'scott-bessent-treasury-playbook',
            keywords: '財政主導, Fiscal Dominance, 金融抑制, Financial Repression, 實質負利率, 美債化債, 央行獨立性, 債務貨幣化',
            summary: '建構 財政主導與金融抑制 (Fiscal Dominance & Financial Repression) 的頂層宏觀總綱，統整財政部發債調控、SLR 監管導流與穩定幣短債買盤如何共同壓抑實質殖利率並推動硬資產重估。',
            mentions: [
                { '@type': 'Thing', 'name': 'Fiscal dominance', 'sameAs': 'https://en.wikipedia.org/wiki/Fiscal_dominance' },
                { '@type': 'Thing', 'name': 'Financial repression', 'sameAs': 'https://en.wikipedia.org/wiki/Financial_repression' },
                { '@type': 'Thing', 'name': 'Real interest rate', 'sameAs': 'https://en.wikipedia.org/wiki/Real_interest_rate' }
            ]
        },
        {
            id: 'soros-reflexivity',
            category: 'knowledge-card',
            topicId: 'topic-personal',
            published: '2026-12-22',
            modified: '2026-12-22',
            tag: 'mental-model',
            title: '什麼是反身性理論 (Reflexivity)？市場認知與基本面的雙向正反饋迴路',
            desc: '由喬治·索羅斯提出的反身性理論指出，金融市場參與者的主觀偏見（認知函數）與客觀基本面（參與函數）並非單向映照，而是相互干擾、自我強化的雙向正反饋迴路；當敘事推升資產價格並反過來改善企業融資或信用條件時，市場將遠離靜態均衡演變為繁榮—蕭條（Boom-Bust）非線性週期。',
            link: 'knowledge/soros-reflexivity.html',
            relatedArticleId: 'topic-mental-models',
            keywords: '反身性理論, Reflexivity, 喬治索羅斯, 正反饋迴路, 認知函數, 參與函數, 繁榮蕭條週期, 市場非均衡, 知識百科',
            summary: '剖析 反身性理論 (Reflexivity) 的認知與參與雙向耦合機制，揭示市場價格如何反向改寫企業融資能力、信用利差與槓桿踩踏，構成泡沫生成與信用崩塌的底層動力學。',
            mentions: [
                { '@type': 'Thing', 'name': 'Reflexivity (social theory)', 'sameAs': 'https://en.wikipedia.org/wiki/Reflexivity_(social_theory)' },
                { '@type': 'Thing', 'name': 'George Soros', 'sameAs': 'https://en.wikipedia.org/wiki/George_Soros' },
                { '@type': 'Thing', 'name': 'Positive feedback', 'sameAs': 'https://en.wikipedia.org/wiki/Positive_feedback' }
            ]
        }
,
        // Wave 1B 策略母詞與 12 月爆款熱點 MVP (2026-12-22)
        {
            id: 'options-greeks-iv',
            category: 'knowledge-card',
            topicId: 'topic-microstructure',
            published: '2026-12-22',
            modified: '2026-12-22',
            tag: 'microstructure',
            title: '什麼是選擇權希臘字母 (Options Greeks & IV)？波動率定價',
            desc: '選擇權希臘字母（Delta、Gamma、Theta、Vega）是 Black-Scholes 定價模型對標的價格、時間與隱含波動率（IV）的偏導數，決定權利金風險敏感度、時間價值衰減與造市商負 Gamma 動態對沖擠壓。',
            link: 'knowledge/options-greeks-iv.html',
            relatedArticleId: 'trading-strategies-options-yield-enhancement-strategies',
            keywords: '選擇權希臘字母, Options Greeks, 隱含波動率, Implied Volatility, Delta, Gamma, Theta, Vega, IV Crush, 知識百科',
            summary: '拆解選擇權權利金對價格、凸性、時間衰減與隱含波動率的邊際偏導數，連結賣方收益增強策略與造市商 Gamma 擠壓機制。',
            mentions: [
                { '@type': 'Thing', 'name': 'Greeks (finance)', 'sameAs': 'https://en.wikipedia.org/wiki/Greeks_(finance)' },
                { '@type': 'Thing', 'name': 'Implied volatility', 'sameAs': 'https://en.wikipedia.org/wiki/Implied_volatility' }
            ]
        },
        {
            id: 'bond-duration-convexity',
            category: 'knowledge-card',
            topicId: 'topic-macro',
            published: '2026-12-22',
            modified: '2026-12-22',
            tag: 'macro',
            title: '什麼是債券久期與凸性 (Duration & Convexity)？利率敏感度',
            desc: '債券久期衡量現金流加權回收年期與殖利率變動對債價的一階線性衝擊，凸性則捕捉利率大幅波動時債價漲多跌少的二階非對稱保護，是短債防禦與長債鎖息的核心定價數學。',
            link: 'knowledge/bond-duration-convexity.html',
            relatedArticleId: 'tbills-vs-long-treasury-macro-allocation',
            keywords: '債券久期, 債券凸性, Bond Duration, Convexity, 修正久期, 長天期美債, 殖利率曲線, 知識百科',
            summary: '透過泰勒展開式建立債券價格對殖利率的一階久期與二階凸性敏感度模型，並解析財政主導環境下的長債期限溢價風險。',
            mentions: [
                { '@type': 'Thing', 'name': 'Bond duration', 'sameAs': 'https://en.wikipedia.org/wiki/Bond_duration' },
                { '@type': 'Thing', 'name': 'Bond convexity', 'sameAs': 'https://en.wikipedia.org/wiki/Bond_convexity' }
            ]
        },
        {
            id: 'ipo-lockup-expiration',
            category: 'knowledge-card',
            topicId: 'topic-valuation',
            published: '2026-12-22',
            modified: '2026-12-22',
            tag: 'valuation',
            title: '什麼是禁售期解禁 (IPO Lock-up Expiration)？籌碼供給衝擊',
            desc: 'IPO 禁售期解禁指企業上市後 90 至 180 天限制期屆滿，創辦人、早期創投與員工持股獲准於公開市場拋售的流動性事件，常使低流通股比新股面臨數倍供給擴張與估值重定價。',
            link: 'knowledge/ipo-lockup-expiration.html',
            relatedArticleId: '20261215-anthropic-ant-lockup-valuation',
            keywords: '禁售期解禁, IPO Lock-up Expiration, 流通股數, Float Expansion, 創投退出, 二級市場折價, 籌碼供給衝擊, 知識百科',
            summary: '剖析企業上市後內部人與創投基金在禁售期屆滿時的 DPI 變現壓力，以及流通股驟增對公開市場估值的結構性供給衝擊。',
            mentions: [
                { '@type': 'Thing', 'name': 'Lock-up period', 'sameAs': 'https://en.wikipedia.org/wiki/Lock-up_period' }
            ]
        },
        {
            id: 'ev-per-mw-valuation',
            category: 'knowledge-card',
            topicId: 'topic-ai-economy',
            published: '2026-12-22',
            modified: '2026-12-22',
            tag: 'ai-infra',
            title: '什麼是每兆瓦企業價值 (EV/MW Valuation)？算力電力估值',
            desc: '每兆瓦企業價值（EV/MW）是以企業價值除以可控或已通電電力容量（MW）的實體估值錨，反映高壓併網配額的物理稀缺性，成為評估 Neocloud 與 AI 機房重置底線的核心定價走廊。',
            link: 'knowledge/ev-per-mw-valuation.html',
            relatedArticleId: '20261212-neocloud-ev-mw-corridor',
            keywords: '每兆瓦企業價值, EV/MW Valuation, Neocloud, 算力電力估值, Energized MW, 併網配額, AI 資料中心, 知識百科',
            summary: '以高壓電力容量重置成本取代傳統盈餘乘數，界定 AI 算力資料中心與 Neocloud 業者的併購底線與長約估值溢價走廊。',
            mentions: [
                { '@type': 'Thing', 'name': 'Enterprise value', 'sameAs': 'https://en.wikipedia.org/wiki/Enterprise_value' }
            ]
        },
        // Wave 1A: topic-strategies-tools 高搜策略母詞與 COT 工具入口 (2026-12-22)
        {
            id: 'dcf-valuation-model',
            category: 'knowledge-card',
            topicId: 'topic-strategies-tools',
            published: '2026-12-22',
            modified: '2026-12-22',
            tag: 'valuation',
            title: '什麼是貼現現金流模型 (DCF)？自由現金流折現與內在價值估值法',
            desc: '貼現現金流模型 (Discounted Cash Flow, DCF) 是將企業未來可產生的自由現金流 (FCF) 與永續終值，依加權平均資本成本 (WACC) 折算為現值的絕對估值法；透過拆解折現率、資本開支與終值成長率假設，協助投資人辨識市場隱含定價與安全邊際。',
            link: 'knowledge/dcf-valuation-model.html',
            relatedArticleId: 'trading-strategies-dcf-valuation-model-guide',
            keywords: '貼現現金流模型, DCF, Discounted Cash Flow, 自由現金流, FCF, WACC, 永續終值, 企業估值, 知識百科',
            summary: '拆解兩階段 DCF 自由現金流折現架構與 WACC 敏感度傳導，示範如何以反向 DCF 反推股價隱含增速並識別利率上行對高存續期成長股之估值壓縮。',
            mentions: [
                { '@type': 'Thing', 'name': 'Discounted cash flow', 'sameAs': 'https://en.wikipedia.org/wiki/Discounted_cash_flow' },
                { '@type': 'Thing', 'name': 'Weighted average cost of capital', 'sameAs': 'https://en.wikipedia.org/wiki/Weighted_average_cost_of_capital' },
                { '@type': 'Thing', 'name': 'Free cash flow', 'sameAs': 'https://en.wikipedia.org/wiki/Free_cash_flow' }
            ]
        },
        {
            id: 'cftc-cot-report',
            category: 'knowledge-card',
            topicId: 'topic-strategies-tools',
            published: '2026-12-22',
            modified: '2026-12-22',
            tag: 'microstructure',
            title: '什麼是 CFTC COT 持倉報告 (COT Report)？商業與投機籌碼解讀',
            desc: 'CFTC COT 交易者持倉報告 (Commitments of Traders) 是美國商品期貨交易委員會每週五發布的期貨與選擇權未平倉部位統計；透過拆解商業避險者、大型投機基金 (Managed Money) 與散戶淨部位極值，可量化大宗商品、外匯與美債市場的籌碼擁擠度與反轉訊號。',
            link: 'knowledge/cftc-cot-report.html',
            relatedArticleId: 'trading-strategies-commodity-futures',
            relatedApp: 'apps/cot-studio/index.html',
            keywords: 'CFTC COT 報告, Commitments of Traders, 持倉報告, 商業避險, 投機淨部位, COT Index, 期貨籌碼分析, 知識百科',
            summary: '解析 CFTC COT 報告的 Legacy、Disaggregated 與 TFF 三層交易者結構，量化 Managed Money 淨部位佔 OI 比例與滾動百分位，直連 COT Studio 追蹤籌碼極值。',
            mentions: [
                { '@type': 'Thing', 'name': 'Commitments of Traders', 'sameAs': 'https://en.wikipedia.org/wiki/Commitments_of_Traders' },
                { '@type': 'Thing', 'name': 'Commodity Futures Trading Commission', 'sameAs': 'https://en.wikipedia.org/wiki/Commodity_Futures_Trading_Commission' },
                { '@type': 'Thing', 'name': 'Open interest', 'sameAs': 'https://en.wikipedia.org/wiki/Open_interest' }
            ]
        },
        {
            id: 'vwap-cvd-orderflow',
            category: 'knowledge-card',
            topicId: 'topic-strategies-tools',
            published: '2026-12-22',
            modified: '2026-12-22',
            tag: 'microstructure',
            title: '什麼是成交量加權均價與累積成交量差 (VWAP & CVD)？訂單流微結構解析',
            desc: '成交量加權平均價格 (VWAP) 與累積成交量差 (CVD) 是機構執行演算法與盤口微結構分析的兩大核心支柱：VWAP 以成交量加權定義機構真實成本錨點與動態均值回歸帶，CVD 則累計主動買單與主動賣單之淨差額，藉此在價格突破前抓出吸籌與誘多背離。',
            link: 'knowledge/vwap-cvd-orderflow.html',
            relatedArticleId: 'trading-strategies-vwap-microstructure-strategies',
            keywords: 'VWAP, CVD, 成交量加權平均價, 累積成交量差, 訂單流, Order Flow, 機構成本線, 市場微結構, 知識百科',
            summary: '結合 VWAP 標準差走廊與 CVD 主動市價單淨差額，建立四象限盤口判讀矩陣以識別冰山限價吸籌背離、假突破回殺與負 Gamma 環境下的單邊失衡。',
            mentions: [
                { '@type': 'Thing', 'name': 'Volume-weighted average price', 'sameAs': 'https://en.wikipedia.org/wiki/Volume-weighted_average_price' },
                { '@type': 'Thing', 'name': 'Market microstructure', 'sameAs': 'https://en.wikipedia.org/wiki/Market_microstructure' },
                { '@type': 'Thing', 'name': 'Order book', 'sameAs': 'https://en.wikipedia.org/wiki/Order_book' }
            ]
        },
        {
            id: 'sharpe-sortino-ratio',
            category: 'knowledge-card',
            topicId: 'topic-strategies-tools',
            published: '2026-12-22',
            modified: '2026-12-22',
            tag: 'risk',
            title: '什麼是夏普比率與索提諾比率 (Sharpe & Sortino)？風險調整報酬指標',
            desc: '夏普比率 (Sharpe Ratio) 以總波動率為分母衡量每單位風險的超額報酬；索提諾比率 (Sortino Ratio) 則僅懲罰下行虧損波動，避免對正偏態爆發獲利產生誤判。兩者搭配通縮夏普比率 (DSR) 是量化策略篩選與回測過擬合防線的核心基準。',
            link: 'knowledge/sharpe-sortino-ratio.html',
            relatedArticleId: 'trading-strategies-technical-analysis-strategies',
            keywords: '夏普比率, 索提諾比率, Sharpe Ratio, Sortino Ratio, 風險調整報酬, 下行風險, 通縮夏普比率, 量化績效評估, 知識百科',
            summary: '對比夏普比率總波動分母與索提諾比率純下行標準差分母的數學差異，揭示負偏態賣方策略的高夏普幻覺並導入通縮夏普比率 (DSR) 過濾多重回測偏差。',
            mentions: [
                { '@type': 'Thing', 'name': 'Sharpe ratio', 'sameAs': 'https://en.wikipedia.org/wiki/Sharpe_ratio' },
                { '@type': 'Thing', 'name': 'Sortino ratio', 'sameAs': 'https://en.wikipedia.org/wiki/Sortino_ratio' },
                { '@type': 'Thing', 'name': 'Downside risk', 'sameAs': 'https://en.wikipedia.org/wiki/Downside_risk' }
            ]
        },
        {
            id: 'risk-parity-allocation',
            category: 'knowledge-card',
            topicId: 'topic-strategies-tools',
            published: '2026-12-22',
            modified: '2026-12-22',
            tag: 'risk',
            title: '什麼是風險平價配置 (Risk Parity)？等風險貢獻與槓桿再平衡模型',
            desc: '風險平價配置 (Risk Parity) 是一種以「等邊際風險貢獻」取代傳統「資金市值權重」的資產配置框架；透過依各類資產波動率倒數分配權重，並對低波動防禦資產適度施加槓桿，消除傳統 60/40 股債組合高度集中於股市單一風險的結構失衡。',
            link: 'knowledge/risk-parity-allocation.html',
            relatedArticleId: 'kelly-criterion-vs-risk-parity-position-sizing',
            keywords: '風險平價, Risk Parity, 全天候策略, 等風險貢獻, 資產配置, 60/40 股債組合, 波動率目標化, 知識百科',
            summary: '推導等風險貢獻 (ERC) 與波動率倒數加權模型，對照宏觀四象限資產防線與凱利公式之互補定位，並剖析停滯性通膨與股債正相關時的順週期降槓桿風險。',
            mentions: [
                { '@type': 'Thing', 'name': 'Risk parity', 'sameAs': 'https://en.wikipedia.org/wiki/Risk_parity' },
                { '@type': 'Thing', 'name': 'Modern portfolio theory', 'sameAs': 'https://en.wikipedia.org/wiki/Modern_portfolio_theory' },
                { '@type': 'Thing', 'name': 'Volatility (finance)', 'sameAs': 'https://en.wikipedia.org/wiki/Volatility_(finance)' }
            ]
        },
        // Wave 1C: GA4 校準增補 — DCA 工具入口與 3 張高搜常青詞 (2026-12-22)
        {
            id: 'dca-dollar-cost-averaging',
            category: 'knowledge-card',
            topicId: 'topic-crypto-web3',
            published: '2026-12-22',
            modified: '2026-12-22',
            tag: 'risk',
            title: '什麼是定期定額 (DCA)？成本平均法、情境定投與回測優勢',
            desc: '定期定額 (Dollar-Cost Averaging, DCA) 是以固定金額、固定週期分批買入資產的紀律性策略，利用調和平均數在低檔買入更多單位，平滑波動並降低擇時風險；本文拆解微笑曲線數學、單筆投入對比與站內 DCA 回測模擬器實戰。',
            link: 'knowledge/dca-dollar-cost-averaging.html',
            relatedArticleId: 'crypto-btc-03-macro-analysis',
            relatedApp: 'apps/dca-simulator/index.html',
            keywords: '定期定額, DCA, Dollar-Cost Averaging, 成本平均法, 微笑曲線, 情境式定投, 定投回測, BTC 定期定額, 知識百科',
            summary: '從調和平均數不等式驗證定投微笑曲線成本優勢，對照單筆投入現金拖累與薪資現金流匹配邊界，直連站內 DCA 模擬器檢驗跌破均線與回落加碼回測。',
            mentions: [
                { '@type': 'Thing', 'name': 'Dollar-cost averaging', 'sameAs': 'https://en.wikipedia.org/wiki/Dollar-cost_averaging' },
                { '@type': 'Thing', 'name': 'Volatility (finance)', 'sameAs': 'https://en.wikipedia.org/wiki/Volatility_(finance)' },
                { '@type': 'Thing', 'name': 'Drawdown (economics)', 'sameAs': 'https://en.wikipedia.org/wiki/Drawdown_(economics)' }
            ]
        },
        {
            id: 'yield-curve-inversion',
            category: 'knowledge-card',
            topicId: 'topic-macro',
            published: '2026-12-22',
            modified: '2026-12-22',
            tag: 'macro',
            title: '什麼是殖利率倒掛 (Yield Curve Inversion)？衰退領先指標',
            desc: '殖利率曲線倒掛 (Yield Curve Inversion) 是短期公債殖利率高於長期公債殖利率的異常利率結構，常見以 10Y-2Y 與 10Y-3M 利差衡量；它透過壓縮銀行淨利差與緊縮信用供給領先景氣衰退，且真實風暴往往發生在倒掛解除的牛陡階段。',
            link: 'knowledge/yield-curve-inversion.html',
            relatedArticleId: 'trading-strategies-fixed-income-interest-rate-strategies',
            keywords: '殖利率曲線倒掛, Yield Curve Inversion, 10Y-2Y 利差, 10Y-3M 利差, 經濟衰退指標, 美債利差, 牛陡, 知識百科',
            summary: '拆解預期假說與期限溢價如何推升短端利率導致倒掛，比較 10Y-2Y 與 10Y-3M 信用傳導差異，並辨析牛陡解除與熊陡通膨失衡兩條轉折路徑。',
            mentions: [
                { '@type': 'Thing', 'name': 'Yield curve', 'sameAs': 'https://en.wikipedia.org/wiki/Yield_curve' },
                { '@type': 'Thing', 'name': 'United States Treasury security' },
                { '@type': 'Thing', 'name': 'Recession' }
            ]
        },
        {
            id: 'sbc-dilution-fcf',
            category: 'knowledge-card',
            topicId: 'topic-valuation',
            published: '2026-12-22',
            modified: '2026-12-22',
            tag: 'valuation',
            title: '什麼是股權激勵稀釋 (SBC Dilution)？自由現金流還原與估值陷阱',
            desc: '股權激勵稀釋 (SBC Dilution) 指科技公司透過增發限制性股票與選擇權支付薪酬，雖在現金流量表加回為非現金項並墊高表觀自由現金流，實質上持續稀釋既有股東每股權益；本文解析 SBC 還原公式、回購抵消假象與雙軌 DCF 估值校準。',
            link: 'knowledge/sbc-dilution-fcf.html',
            relatedArticleId: 'roblox',
            keywords: 'SBC 稀釋, 股權激勵稀釋, Stock-Based Compensation, SBC Dilution, 自由現金流還原, 真實 FCF, DCF 估值, 美股財報, 知識百科',
            summary: '揭露 US GAAP 將 RSU 列為非現金項加回所造成的表觀 FCF 失真，建立扣除 SBC 後的真實股東現金流口徑與完全稀釋股本淨變化檢核法，串聯 Roblox 雙軌估值。',
            mentions: [
                { '@type': 'Thing', 'name': 'Stock dilution', 'sameAs': 'https://en.wikipedia.org/wiki/Stock_dilution' },
                { '@type': 'Thing', 'name': 'Free cash flow', 'sameAs': 'https://en.wikipedia.org/wiki/Free_cash_flow' },
                { '@type': 'Thing', 'name': 'Discounted cash flow', 'sameAs': 'https://en.wikipedia.org/wiki/Discounted_cash_flow' }
            ]
        },
        {
            id: 'max-drawdown-recovery',
            category: 'knowledge-card',
            topicId: 'topic-strategies-tools',
            published: '2026-12-22',
            modified: '2026-12-22',
            tag: 'risk',
            title: '什麼是最大回撤與回本數學 (Max Drawdown)？非對稱虧損修復公式',
            desc: '最大回撤 (Maximum Drawdown, MDD) 衡量投資組合從歷史高點到後續低點的最大跌幅；由於回本所需報酬率 R = d / (1 − d) 呈現非線性爆炸增長，跌 50% 須漲 100% 才能回本，與凱利公式及期望值構成量化風控鐵三角。',
            link: 'knowledge/max-drawdown-recovery.html',
            relatedArticleId: 'kelly-criterion-vs-risk-parity-position-sizing',
            keywords: '最大回撤, Maximum Drawdown, MDD, 回本數學, 非對稱虧損, 波動率拖累, Calmar 比率, 倉位風控, 知識百科',
            summary: '推導虧損修復雙曲線公式與變異數拖累效應，量化 −10% 至 −90% 回撤所需漲幅門檻，並以半凱利與 Calmar 比率串聯期望值與風險平價防線。',
            mentions: [
                { '@type': 'Thing', 'name': 'Drawdown (economics)', 'sameAs': 'https://en.wikipedia.org/wiki/Drawdown_(economics)' },
                { '@type': 'Thing', 'name': 'Kelly criterion', 'sameAs': 'https://en.wikipedia.org/wiki/Kelly_criterion' },
                { '@type': 'Thing', 'name': 'Downside risk', 'sameAs': 'https://en.wikipedia.org/wiki/Downside_risk' }
            ]
        },
        {
            id: 'eth-staking-yield-lst',
            category: 'knowledge-card',
            topicId: 'topic-crypto-web3',
            published: '2026-12-22',
            modified: '2026-12-22',
            tag: 'web3',
            title: '什麼是以太坊質押殖利率與 LST (ETH Staking)？淨報酬與退出佇列',
            desc: '以太坊質押殖利率 (ETH Staking Yield) 源自驗證者鎖倉 32 ETH 維護權益證明共識所得之發行獎勵與優先費；本文拆解全網質押稀釋曲線、Blob 手續費結構、ETF 抽成漏斗與 LST (stETH/weETH) 流動性退出佇列錯配。',
            link: 'knowledge/eth-staking-yield-lst.html',
            relatedArticleId: 'eth-etf-staking-vs-onchain-staking-comparison',
            keywords: '以太坊質押殖利率, ETH Staking Yield, 流動性質押, LST, stETH, weETH, 退出佇列, 質押 ETF, 知識百科',
            summary: '拆解 PoS 共識發行平方根稀釋公式與通道費用漏斗，對比質押型 ETF (15%–18% 獎勵抽成) 與鏈上 LST 在 DeFi 複用與退出佇列塞車折價間的結構權衡。',
            mentions: [
                { '@type': 'Thing', 'name': 'Proof of stake', 'sameAs': 'https://en.wikipedia.org/wiki/Proof_of_stake' },
                { '@type': 'Thing', 'name': 'Ethereum', 'sameAs': 'https://en.wikipedia.org/wiki/Ethereum' }
            ]
        },
        {
            id: 'mnav-dat-flywheel',
            category: 'knowledge-card',
            topicId: 'topic-crypto-web3',
            published: '2026-12-22',
            modified: '2026-12-22',
            tag: 'valuation',
            title: '什麼是 mNAV 與財庫股飛輪 (mNAV Flywheel)？溢價增發與折價風險',
            desc: 'mNAV（市值對淨資產倍數）衡量數位資產財庫公司 (DAT) 的企業估值相較其持幣現貨價值的溢價或折價；拆解 EV mNAV 公式、溢價增發飛輪、負凸性槓桿與可轉債賣回牆引發的折價死亡螺旋。',
            link: 'knowledge/mnav-dat-flywheel.html',
            relatedArticleId: 'btc-etf-vs-dat-treasury-comparison',
            keywords: 'mNAV, 淨資產溢價倍數, 財庫股飛輪, DAT, Digital Asset Treasury, MSTR, 可轉債賣回牆, 負凸性槓桿, 知識百科',
            summary: '以 EV mNAV 完整還原可轉債與優先股求償權，揭示 mNAV > 1.0x 溢價增發增值飛輪如何於熊市反轉為夾層稀釋稅與負凸性折價絞殺。',
            mentions: [
                { '@type': 'Thing', 'name': 'Net asset value', 'sameAs': 'https://en.wikipedia.org/wiki/Net_asset_value' },
                { '@type': 'Thing', 'name': 'Convertible bond', 'sameAs': 'https://en.wikipedia.org/wiki/Convertible_bond' }
            ]
        },
        {
            id: 'perpetual-funding-rate',
            category: 'knowledge-card',
            topicId: 'topic-crypto-web3',
            published: '2026-12-22',
            modified: '2026-12-22',
            tag: 'microstructure',
            title: '什麼是永續合約資金費率 (Funding Rate)？套利機制與擁擠度解讀',
            desc: '永續合約資金費率 (Perpetual Funding Rate) 是無到期日期貨用來錨定現貨價格的多空週期性現金流交換機制；拆解溢價指數與基準利率公式、Delta 中性費率套利結構及極端費率反轉風險。',
            link: 'knowledge/perpetual-funding-rate.html',
            relatedArticleId: '20260530-btc-hedge-strategy',
            keywords: '資金費率, Funding Rate, 永續合約, Perpetual Futures, Delta 中性套利, 現金交割套利, 基差, 擁擠度指標, 知識百科',
            summary: '量化 8 小時結算溢價指數 clamp 公式與 0.01% 基準利率年化成本，比較市場中立期現套利收益結構與極端負費率軋空及 ADL 尾部風險。',
            mentions: [
                { '@type': 'Thing', 'name': 'Perpetual futures', 'sameAs': 'https://en.wikipedia.org/wiki/Perpetual_futures' },
                { '@type': 'Thing', 'name': 'Delta neutral', 'sameAs': 'https://en.wikipedia.org/wiki/Delta_neutral' }
            ]
        },
        {
            id: 'open-interest-futures',
            category: 'knowledge-card',
            topicId: 'topic-strategies-tools',
            published: '2026-12-22',
            modified: '2026-12-22',
            tag: 'microstructure',
            title: '什麼是期貨未平倉量 (Open Interest)？量價背離與籌碼判讀指南',
            desc: '期貨未平倉量 (Open Interest, OI) 統計市場尚未結算、到期或平倉之有效衍生品合約總數；拆解 OI 增減記帳邏輯、價格與 OI 四象限判讀矩陣，並連結 CFTC COT 持倉結構分析。',
            link: 'knowledge/open-interest-futures.html',
            relatedArticleId: 'trading-strategies-commodity-futures',
            relatedApp: 'apps/cot-studio/index.html',
            keywords: '未平倉量, Open Interest, OI, 期貨籌碼, 量價背離, 軋空訊號, CFTC COT, 衍生品分析, 知識百科',
            summary: '區分資金存量 OI 與流量成交量，建立價格×OI 四象限趨勢健康度矩陣，並以 CFTC COT Net % OI 與幣本位張數校正避免美元市值膨脹誤判。',
            mentions: [
                { '@type': 'Thing', 'name': 'Open interest', 'sameAs': 'https://en.wikipedia.org/wiki/Open_interest' },
                { '@type': 'Thing', 'name': 'Futures contract', 'sameAs': 'https://en.wikipedia.org/wiki/Futures_contract' },
                { '@type': 'Thing', 'name': 'Commitments of Traders', 'sameAs': 'https://en.wikipedia.org/wiki/Commitments_of_Traders' }
            ]
        },
        {
            id: 'saas-rule-of-40',
            category: 'knowledge-card',
            topicId: 'topic-valuation',
            published: '2026-12-22',
            modified: '2026-12-22',
            tag: 'valuation',
            title: '什麼是 SaaS 40 法則 (Rule of 40)？營收成長與獲利平衡',
            desc: 'SaaS 40 法則 (Rule of 40) 透過「年營收成長率 + 自由現金流利潤率 ≥ 40%」評估雲端軟體企業的成長品質與獲利效率；拆解 EV/Sales 估值溢價機制、Rule of X 加權變體與 SBC 股權稀釋校正。',
            link: 'knowledge/saas-rule-of-40.html',
            relatedArticleId: 'saas-rule-of-40-2026',
            keywords: 'SaaS 40 法則, Rule of 40, SaaS 估值, EV/Sales, 自由現金流利潤率, Rule of X, SBC 稀釋, 知識百科',
            summary: '以營收成長率加自由現金流利潤率 ≥ 40% 作為軟體資本效率基準，並透過 Rule of X 權重與 SBC 除水公式評估高利率下 EV/Sales 溢價分化。',
            mentions: [
                { '@type': 'Thing', 'name': 'Software as a service', 'sameAs': 'https://en.wikipedia.org/wiki/Software_as_a_service' },
                { '@type': 'Thing', 'name': 'Free cash flow', 'sameAs': 'https://en.wikipedia.org/wiki/Free_cash_flow' }
            ]
        },
        {
            id: 'shiller-cape-ratio',
            category: 'knowledge-card',
            topicId: 'topic-valuation',
            published: '2026-12-22',
            modified: '2026-12-22',
            tag: 'valuation',
            title: '什麼是席勒本益比 (Shiller CAPE)？週期調整估值與長期報酬',
            desc: '席勒本益比 (Shiller CAPE Ratio) 以十年通膨調整後平均實質盈餘為分母，消除景氣循環雜訊以衡量股市長期估值高低；拆解超額 CAPE 殖利率 (ECY)、美股歷史分位與均值回歸限制。',
            link: 'knowledge/shiller-cape-ratio.html',
            relatedArticleId: '20260528-stock-crash-risk',
            keywords: '席勒本益比, Shiller CAPE, 週期調整本益比, ECY, 超額 CAPE 殖利率, 股市估值, 知識百科',
            summary: '以十年通膨調整實質盈餘平滑景氣週期波動，並結合 TIPS 實質殖利率推導超額 CAPE 殖利率 (ECY)，量化大盤長期期望報酬與風險溢酬。',
            mentions: [
                { '@type': 'Thing', 'name': 'Cyclically adjusted price-to-earnings ratio', 'sameAs': 'https://en.wikipedia.org/wiki/Cyclically_adjusted_price-to-earnings_ratio' }
            ]
        },
        {
            id: 'stagflation-economics',
            category: 'knowledge-card',
            topicId: 'topic-macro',
            published: '2026-12-22',
            modified: '2026-12-22',
            tag: 'macro',
            title: '什麼是停滯性通膨 (Stagflation)？高物價與低成長的政策困局',
            desc: '停滯性通膨 (Stagflation) 指經濟成長停滯、失業率攀升與高通膨並存的總經異常態；拆解供給側成本推升機制、聯準會雙重使命衝突與股債雙殺風險下的實質資產對沖。',
            link: 'knowledge/stagflation-economics.html',
            relatedArticleId: '20260514-global-stagflation-crisis-analysis',
            keywords: '停滯性通膨, Stagflation, 滯脹, 供給側衝擊, 聯準會政策困局, 股債雙殺, 知識百科',
            summary: '解析負面供給衝擊使總供給曲線左移所引發的高通膨與低成長並存困局，揭示為何 60/40 股債組合於滯脹期轉為正相關雙殺。',
            mentions: [
                { '@type': 'Thing', 'name': 'Stagflation', 'sameAs': 'https://en.wikipedia.org/wiki/Stagflation' }
            ]
        },
        {
            id: 'gex-gamma-exposure',
            category: 'knowledge-card',
            topicId: 'topic-microstructure',
            published: '2026-12-22',
            modified: '2026-12-22',
            tag: 'microstructure',
            title: '什麼是 GEX 造市商 Gamma 敞口？正負波動區間與踩踏機制',
            desc: 'GEX (Gamma Exposure) 量化選擇權造市商在進行 Delta 中性對沖時對現貨市場產生的被動買賣壓力；拆解正 GEX 低波動均值回歸與負 GEX 零翻轉線以下的追漲殺跌踩踏機制。',
            link: 'knowledge/gex-gamma-exposure.html',
            relatedArticleId: '20261121-gex-quant-monitoring-pipeline',
            keywords: 'GEX, Gamma Exposure, 造市商對沖, Zero Gamma, Gamma Flip, 負 Gamma 踩踏, 選擇權微觀結構, 知識百科',
            summary: '彙總各履約價 Gamma 與未平倉量計算造市商淨對沖流向，區分正 GEX 吸震區間與跌破 Zero Gamma 後觸發的負 GEX 單邊踩踏加速。',
            mentions: [
                { '@type': 'Thing', 'name': 'Greeks (finance)', 'sameAs': 'https://en.wikipedia.org/wiki/Greeks_(finance)' }
            ]
        },
        {
            id: 'factor-investing-accruals',
            category: 'knowledge-card',
            topicId: 'topic-strategies-tools',
            published: '2026-12-22',
            modified: '2026-12-22',
            tag: 'valuation',
            title: '什麼是因子投資與應計異象 (Factor Investing)？盈餘品質拆解',
            desc: '因子投資 (Factor Investing) 系統性捕捉價值、品質、動能等風險溢酬，而應計異象 (Accruals Anomaly) 透過拆解營業淨利與營業現金流差額，識別高應計虛胖盈餘的均值回歸風險。',
            link: 'knowledge/factor-investing-accruals.html',
            relatedArticleId: 'trading-strategies-fundamental-analysis',
            keywords: '因子投資, Factor Investing, 應計異象, Accruals Anomaly, 盈餘品質, Sloan 應計比率, 多因子選股, 知識百科',
            summary: '以現金流口徑應計比率拆解帳面淨利與營業現金流背離程度，結合價值與品質多因子過濾紙面高盈餘的價值陷阱股。',
            mentions: [
                { '@type': 'Thing', 'name': 'Factor investing', 'sameAs': 'https://en.wikipedia.org/wiki/Factor_investing' }
            ]
        },
        {
            id: 'gold-aisc-cost-floor',
            category: 'knowledge-card',
            topicId: 'topic-macro',
            published: '2026-12-22',
            modified: '2026-12-22',
            tag: 'macro',
            title: '什麼是黃金 AISC 全維持成本 (Gold AISC)？礦商供給地板與估值',
            desc: '黃金 AISC (All-In Sustaining Cost，全維持成本) 衡量金礦商維持現有產能與儲量所需的每盎司完整開採成本；拆解現金成本與 AISC 差異、邊際第 90 分位供給地板及礦業股營運槓桿。',
            link: 'knowledge/gold-aisc-cost-floor.html',
            relatedArticleId: '20260803-global-gold-investment-analysis-report',
            keywords: '黃金 AISC, All-In Sustaining Cost, 全維持成本, 黃金成本地板, 金礦商估值, 黃金供給曲線, 知識百科',
            summary: '納入維持性資本支出與企業管銷的 WGC 全維持成本指標，揭示全球金礦供給第 90 分位 AISC 如何構築金價長期實體成本硬地板。',
            mentions: [
                { '@type': 'Thing', 'name': 'Gold mining', 'sameAs': 'https://en.wikipedia.org/wiki/Gold_mining' }
            ]
        },
        {
            id: 'pairs-trading-cointegration',
            category: 'knowledge-card',
            topicId: 'topic-strategies-tools',
            published: '2026-12-22',
            modified: '2026-12-22',
            tag: 'microstructure',
            title: '什麼是配對交易與協整性 (Pairs Trading)？統計套利與價差回歸',
            desc: '配對交易 (Pairs Trading) 是一種市場中性統計套利策略，透過檢定兩資產價格序列的協整性 (Cointegration) 而非單純相關係數，在價差 Z-Score 偏離均值時做多低估方並放空高估方，賺取均值回歸溢酬。',
            link: 'knowledge/pairs-trading-cointegration.html',
            relatedArticleId: 'saas-long-short-pair-trading-framework',
            keywords: '配對交易, Pairs Trading, 協整性, Cointegration, 統計套利, Z-Score, 市場中性, 知識百科',
            summary: '以 Engle-Granger 協整檢定取代偽相關係數，透過 Z-Score 觸發市場中性多空配對並防範基本面結構斷裂風險。',
            mentions: [
                { '@type': 'Thing', 'name': 'Pairs trade', 'sameAs': 'https://en.wikipedia.org/wiki/Pairs_trade' }
            ]
        },
        {
            id: 'spv-off-balance-sheet-financing',
            category: 'knowledge-card',
            topicId: 'topic-ai-economy',
            published: '2026-12-22',
            modified: '2026-12-22',
            tag: 'credit',
            title: '什麼是 SPV 表外融資 (SPV Financing)？資產隔離與隱藏槓桿拆解',
            desc: 'SPV 表外融資 (Special Purpose Vehicle) 是企業設立破產隔離實體承接特定資產與專案債務的結構化融資架構，能將巨額資本支出移出母公司資產負債表，但也可能掩蓋真實槓桿與觸發 Loan-to-Own 條款。',
            link: 'knowledge/spv-off-balance-sheet-financing.html',
            relatedArticleId: '20261213-private-credit-ai-loan-to-own',
            keywords: 'SPV, 特殊目的實體, 表外融資, Off-Balance Sheet, 破產隔離, 私募信貸, AI 算力融資, 知識百科',
            summary: '利用破產隔離實體與 ASC 810 VIE 出表規則承接算力資本支出，揭示表外隱性負債與 Loan-to-Own 債權接管暗門。',
            mentions: [
                { '@type': 'Thing', 'name': 'Special-purpose entity', 'sameAs': 'https://en.wikipedia.org/wiki/Special-purpose_entity' }
            ]
        },
        {
            id: 'cre-cmbs-maturity-wall',
            category: 'knowledge-card',
            topicId: 'topic-winter-is-coming',
            published: '2026-12-22',
            modified: '2026-12-22',
            tag: 'credit',
            title: '什麼是商業地產 CMBS 債務牆 (CMBS Maturity Wall)？再融資風險',
            desc: '商業地產 CMBS 債務牆 (CMBS Maturity Wall) 指低利率時期發行的商業不動產抵押貸款證券集中到期，在高利率與商辦空置率攀升雙重擠壓下，引發償債覆蓋率 DSCR 惡化、LTV 破線與區域銀行壞帳外溢的系統性再融資風險。',
            link: 'knowledge/cre-cmbs-maturity-wall.html',
            relatedArticleId: '20260525-trump-midterm-crisis',
            keywords: 'CMBS, 商業地產債務牆, CRE, Maturity Wall, 再融資風險, DSCR, 商辦違約, 知識百科',
            summary: '解析低息氣球貸集中到期疊加高利率與商辦空置率飆升，如何透過 DSCR 與 LTV 雙殺引爆 CMBS 違約與區域銀行危機。',
            mentions: [
                { '@type': 'Thing', 'name': 'Commercial mortgage-backed security', 'sameAs': 'https://en.wikipedia.org/wiki/Commercial_mortgage-backed_security' }
            ]
        },
        {
            id: 'neuroplasticity-myelination',
            category: 'knowledge-card',
            topicId: 'topic-mental-models',
            published: '2026-12-22',
            modified: '2026-12-22',
            tag: 'mental-model',
            title: '什麼是神經可塑性與髓鞘化 (Neuroplasticity)？專注力重塑機制',
            desc: '神經可塑性 (Neuroplasticity) 指大腦依據經驗重組突觸連結的生理能力，而髓鞘化 (Myelination) 透過寡樹突膠細胞包裹軸突，將訊號傳導速率提升數十倍，決定深度專注與碎片化輸入下認知迴路的強化方向。',
            link: 'knowledge/neuroplasticity-myelination.html',
            relatedArticleId: 'deep-focus-vs-fragmented-input-neuroplasticity',
            keywords: '神經可塑性, Neuroplasticity, 髓鞘化, Myelination, 深度專注, 突觸修剪, 認知科學, 知識百科',
            summary: '從赫布突觸長期增強 (LTP) 到活動依賴性髓鞘包裹，拆解 90 分鐘深度單工如何物理重塑高階認知神經頻寬。',
            mentions: [
                { '@type': 'Thing', 'name': 'Neuroplasticity', 'sameAs': 'https://en.wikipedia.org/wiki/Neuroplasticity' }
            ]
        },
        {
            id: 'sec-rule-15c3-1-haircut',
            category: 'knowledge-card',
            topicId: 'topic-crypto-web3',
            published: '2026-12-24',
            modified: '2026-12-24',
            tag: 'reg',
            title: '什麼是 SEC 15c3-1 加密資產折價 (Haircut)？淨資本規則拆解',
            desc: 'SEC Rule 15c3-1 加密資產折價 (Haircut) 是美國經紀自營商計算監管淨資本時須自資產市值扣除的安全墊比例，在 Release 2026-126 提案中對合規穩定幣扣 2%、合格加密商品扣 20%、不合規離岸幣扣 100%，形成 10 倍資本效率差異。',
            link: 'knowledge/sec-rule-15c3-1-haircut.html',
            relatedArticleId: '20261213-sec-rule-15c3-1-haircut-rwa',
            keywords: 'SEC Rule 15c3-1, Rule 15c3-6, 淨資本折價, Haircut, 加密資產折價, 合規穩定幣 2%, 比特幣 20% 折價, GENIUS Act, 經紀自營商, 美債 RWA, 知識百科',
            summary: '拆解 SEC Release 2026-126 如何以 2%、20% 與 100% 三級折價形成 10 倍資本鴻溝，重塑合規穩定幣、美債 RWA 結算與現貨 ETF 通道。',
            mentions: [
                { '@type': 'Thing', 'name': 'U.S. Securities and Exchange Commission', 'sameAs': 'https://en.wikipedia.org/wiki/U.S._Securities_and_Exchange_Commission' },
                { '@type': 'Thing', 'name': 'USD Coin', 'sameAs': 'https://en.wikipedia.org/wiki/USD_Coin' },
                { '@type': 'Thing', 'name': 'Tether', 'sameAs': 'https://en.wikipedia.org/wiki/Tether_(cryptocurrency)' }
            ]
        }
    ];

    const _knowledgeLinks = [
        // Tesla Charging Analysis
        { from: '20260512-ev-charging-bottleneck-analysis', to: 'tesla-inc', label: '研究對象', type: 'entity' },
        { from: '20260512-ev-charging-bottleneck-analysis', to: 'megawatt-charging-system', label: '技術核心', type: 'tech' },
        { from: '20260512-ev-charging-bottleneck-analysis', to: 'grid-connection-delay', label: '主要瓶頸', type: 'risk' },
        { from: 'megawatt-charging-system', to: 'tesla-inc', label: '標準制定', type: 'derived' },
        
        // 核心延伸
        { from: 'private-credit', to: 'shadow-banking', label: '主要構成', type: 'derived' },
        { from: 'private-credit', to: 'bdcs-fund', label: '融資主體', type: 'entity' },
        // 指標與預警
        { from: 'shadow-banking', to: 'pik-interest', label: '流動性壓力', type: 'risk' },
        { from: 'bdcs-fund', to: 'asset-coverage-ratio', label: '監管紅線', type: 'metric' },
        { from: 'bdcs-fund', to: 'interest-coverage-ratio', label: '償債指標', type: 'metric' },
        // 風險傳導
        { from: 'pik-interest', to: 'amend-extend', label: '掩蓋機制', type: 'process' },
        { from: 'asset-coverage-ratio', to: 'redemption-gates', label: '觸發防禦', type: 'risk' },
        { from: 'amend-extend', to: 'lme-maneuver', label: '重組手段', type: 'process' },
        { from: 'redemption-gates', to: 'liquidation-selloff', label: '引發擠兌', type: 'risk' },
        // 市場與危機
        { from: 'liquidation-selloff', to: 'gold-hedge', label: '避險轉移', type: 'impact' },
        { from: 'lme-maneuver', to: 'cross-asset-contagion', label: '連鎖反應', type: 'impact' },
        { from: 'cross-asset-contagion', to: 'tech-rerating', label: '資產重估', type: 'impact' },
        { from: 'tech-rerating', to: 'financial-crisis-2026', label: '系統爆發', type: 'impact' },
        { from: 'interest-coverage-ratio', to: 'credit-default', label: '先行指標', type: 'risk' },
        { from: 'liquidity-illusion', to: 'liquidation-selloff', label: '觸發因素', type: 'risk' },
        { from: 'tranche-risk', to: 'nav-reset', label: '損失吸收', type: 'impact' },
        { from: 'capital-call', to: 'liquidation-selloff', label: '籌資壓力', type: 'risk' },
        // Phase 2 新增知識節點連動
        { from: 'short-squeeze-mechanics', to: 'liquidity-illusion', label: '流動性擠壓', type: 'risk' },
        { from: 'short-squeeze-mechanics', to: 'tech-rerating', label: '估值反身性', type: 'impact' },
        { from: 'spark-arbitrage', to: 'grid-connection-delay', label: '併網瓶頸', type: 'risk' },
        { from: 'spark-arbitrage', to: 'liquidity-cycle', label: '資本開支週期', type: 'macro' },
        // Phase 2 高濃度缺口賽道抽髓：AI 算力與 Agent 經濟 (compute-infra + ai-agent)
        { from: 'time-to-power', to: 'spark-arbitrage', label: '電力套利基礎', type: 'derived' },
        { from: 'time-to-power', to: 'grid-connection-delay', label: '電網併網瓶頸', type: 'risk' },
        { from: 'time-to-power', to: 'inference-economics', label: '無效折舊傳導', type: 'risk' },
        { from: 'ai-capex-cycle', to: 'private-credit', label: '表外融資槓桿', type: 'risk' },
        { from: 'ai-capex-cycle', to: 'tech-rerating', label: '資本週期重估', type: 'impact' },
        { from: 'ai-capex-cycle', to: 'inference-economics', label: '回收期檢驗', type: 'metric' },
        { from: 'inference-economics', to: 'spark-arbitrage', label: '邊際算力成本', type: 'metric' },
        { from: 'ai-capex-cycle', to: 'capacity-crowding-out', label: '物理產能搶佔', type: 'impact' },
        { from: 'capacity-crowding-out', to: 'time-to-power', label: '實體供給瓶頸', type: 'risk' },
        { from: 'capacity-crowding-out', to: 'inference-economics', label: '硬體BOM成本抬升', type: 'risk' },
        { from: 'capacity-crowding-out', to: 'tech-rerating', label: '上下游毛利分化', type: 'impact' },
        { from: 'agentic-commerce', to: 'mcp-a2a-protocols', label: '底層協議支撐', type: 'tech' },
        { from: 'agentic-commerce', to: 'agentic-payments', label: '結算基礎設施', type: 'process' },
        { from: 'mcp-a2a-protocols', to: 'agentic-payments', label: '路由導向結算', type: 'process' },
        // Phase 3 硬資產、微結構與 RWA 賽道抽髓 (crude-oil + chip-analysis + rwa + valuation-risk)
        { from: 'hormuz-geopolitical-premium', to: 'spr-spare-capacity', label: '斷供緩衝測試', type: 'risk' },
        { from: 'hormuz-geopolitical-premium', to: 'knl-macro-cpi', label: '二次通膨傳導', type: 'impact' },
        { from: 'hormuz-geopolitical-premium', to: 'gold-hedge', label: '地緣避險轉移', type: 'impact' },
        { from: 'spr-spare-capacity', to: 'knl-macro-treasury-yield', label: '通膨預期傳導', type: 'macro' },
        { from: 'gamma-squeeze-hedging', to: 'short-squeeze-mechanics', label: '期權vs融券擠壓', type: 'derived' },
        { from: 'gamma-squeeze-hedging', to: 'market-microstructure', label: '流動性真空放大', type: 'risk' },
        { from: 'market-microstructure', to: 'liquidity-illusion', label: '深度蒸發效應', type: 'risk' },
        { from: 'convertible-bond-arbitrage', to: 'market-microstructure', label: '結構性空單壓制', type: 'process' },
        { from: 'convertible-bond-arbitrage', to: 'spark-arbitrage', label: '跨市場套利架構', type: 'derived' },
        { from: 'tokenized-treasuries', to: 'genius-act', label: '穩定幣儲備合規', type: 'reg' },
        { from: 'tokenized-treasuries', to: 'blackrock-buidl', label: '機構代幣化基金', type: 'entity' },
        { from: 'tokenized-treasuries', to: 'rwa-asset', label: 'RWA 資產基石', type: 'derived' },
        { from: 'tokenized-treasuries', to: 'knl-macro-treasury-yield', label: '鏈上無風險利率錨', type: 'metric' },
        // Phase 3 個人心得與認知防護抽髓 (topic-personal: WHY 意圖)
        { from: '5w1h-logic', to: 'kynurenine-bdnf-anhedonia', label: '第一性原理拆解', type: 'derived' },
        { from: 'capacity-crowding-out', to: 'double-booking-bullwhip', label: '週期反轉顯影', type: 'risk' },
        { from: 'double-booking-bullwhip', to: 'tech-rerating', label: '去庫存殺估值', type: 'impact' },
        { from: 'cortisol-prefrontal-dysregulation', to: 'kynurenine-bdnf-anhedonia', label: '慢性壓力發炎共振', type: 'risk' },
        { from: 'cortisol-prefrontal-dysregulation', to: 'glymphatic-system', label: '夜間皮質醇阻斷慢波排毒', type: 'risk' },
        { from: 'glymphatic-system', to: 'kynurenine-bdnf-anhedonia', label: '排毒受阻加劇神經發炎', type: 'risk' },
        // Phase 1 compute-infra 抽髓：HBM 晶圓吞噬與 CoWoS 封裝瓶頸
        { from: 'ai-capex-cycle', to: 'hbm-wafer-cowos-bottleneck', label: '先進記憶體與封裝鎖單', type: 'impact' },
        { from: 'hbm-wafer-cowos-bottleneck', to: 'capacity-crowding-out', label: '晶圓2.5–3倍吞噬乘數', type: 'derived' },
        { from: 'hbm-wafer-cowos-bottleneck', to: 'inference-economics', label: '硬體供給與BOM約束', type: 'risk' },
        { from: 'hbm-wafer-cowos-bottleneck', to: 'double-booking-bullwhip', label: '交期拉長誘發重複下單', type: 'risk' },
        { from: 'hbm-wafer-cowos-bottleneck', to: 'tech-rerating', label: '瓶頸原廠定價重估', type: 'impact' },
        // Phase 2 DePIN 知識節點強化與跨賽道拓撲連動
        { from: 'depin', to: 'ai-capex-cycle', label: '分散式算力對沖超大規模資本支出', type: 'impact' },
        { from: 'depin', to: 'inference-economics', label: 'WAN延遲壓縮MFU與推論定價邊界', type: 'metric' },
        { from: 'depin', to: 'agentic-payments', label: 'x402與M2M自主算力採購結算', type: 'process' },
        { from: 'time-to-power', to: 'depin', label: '併網延宕推升邊緣算力替代需求', type: 'derived' },
        { from: 'hbm-wafer-cowos-bottleneck', to: 'depin', label: '先進硬體鎖單外溢分散式算力租賃', type: 'impact' },
        { from: 'depin', to: 'modular-blockchain', label: '高吞吐結算與ZK驗證底層依賴', type: 'tech' },
        { from: 'federal-funds-rate', to: 'knl-macro-treasury-yield', label: '抬升全球無風險利率錨', type: 'macro' },
        { from: 'federal-funds-rate', to: 'foreign-capital-outflow', label: '推升折現率觸發外資匯出', type: 'macro' },
        { from: 'knl-macro-cpi', to: 'federal-funds-rate', label: '核心通膨黏性鎖定鷹派升息', type: 'metric' },
        { from: 'federal-funds-rate', to: 'neutral-rate', label: '緊縮區間高於中性利率定錨', type: 'macro' },
        { from: 'foreign-capital-outflow', to: 'equity-fx-spiral', label: 'ATM效應放大股匯雙殺', type: 'risk' },
        { from: 'foreign-capital-outflow', to: 'tech-rerating', label: '權值高估值科技股籌碼調節', type: 'impact' },
        { from: 'asian-fx-intervention', to: 'liquidity-sponge', label: '強美元虹吸消耗儲備緩衝', type: 'macro' },
        { from: 'asian-fx-intervention', to: 'knl-macro-usd-devaluation', label: '外匯存底估值受強美元擠壓', type: 'macro' },
        { from: 'equity-fx-spiral', to: 'asian-fx-intervention', label: '貶值預期迫使央行拋匯防禦', type: 'impact' },
        { from: 'equity-fx-spiral', to: 'liquidation-selloff', label: '套利平倉引爆次生去槓桿', type: 'risk' },
        { from: 'equity-fx-spiral', to: 'cross-asset-contagion', label: '匯損吞噬利差引發跨資產傳染', type: 'risk' },
        { from: 'domestic-liquidity-moat', to: 'asian-fx-intervention', label: '民間拋匯緩釋央行阻貶消耗', type: 'impact' },
        { from: 'domestic-liquidity-moat', to: 'foreign-capital-outflow', label: '內資長約籌碼對沖外資抽水', type: 'derived' },
        { from: 'domestic-liquidity-moat', to: 'equity-rescue', label: '官方護盤與內資長錢下檔承接', type: 'derived' },
        { from: 'federal-funds-rate', to: 'sofr-repo-stress', label: '縮表與高利率擠壓回購水管', type: 'macro' },
        { from: 'knl-macro-fed-balance-sheet', to: 'sofr-repo-stress', label: '準備金跌破LCLoR引爆現金荒', type: 'metric' },
        { from: 'sofr-repo-stress', to: 'market-microstructure', label: '凍結一級交易商資產負債表', type: 'risk' },
        { from: 'sofr-repo-stress', to: 'gamma-squeeze-hedging', label: '抽乾訂單簿放大負Gamma瀑布', type: 'risk' },
        { from: 'sofr-repo-stress', to: 'liquidity-cycle', label: '極端窒息倒逼重啟T-Bill購債', type: 'impact' },
        { from: 'sofr-repo-stress', to: 'equity-fx-spiral', label: '美元現金荒加劇跨市場去槓桿', type: 'risk' },
        { from: 'federal-funds-rate', to: 'ai-credit-contagion', label: '長期高利率引爆再融資牆', type: 'risk' },
        { from: 'ai-credit-contagion', to: 'foreign-capital-outflow', label: '本土信用爆雷加速外資提款', type: 'risk' },
        { from: 'ai-credit-contagion', to: 'sofr-repo-stress', label: '信用利差飆升疊加回購緊繃', type: 'risk' },
        { from: 'ai-credit-contagion', to: 'private-credit', label: '軟體遭顛覆壓低私募貸款估值', type: 'impact' },
        { from: 'ai-credit-contagion', to: 'bdcs-fund', label: '非上市BDC爆發贖回潮與限贖', type: 'risk' },
        { from: 'ai-credit-contagion', to: 'redemption-gates', label: '流動性錯配觸發基金限制贖回', type: 'risk' },
        { from: 'ai-credit-contagion', to: 'credit-default', label: 'CDS破300bps定價墮落天使', type: 'metric' },
        { from: 'ai-credit-contagion', to: 'domestic-liquidity-moat', label: '舉債CapEx倒逼轉向現金流護城河', type: 'impact' },
        { from: 'federal-funds-rate', to: 'japan-hedged-ust-inversion', label: '高短端利差推高日圓避險成本', type: 'macro' },
        { from: 'japan-hedged-ust-inversion', to: 'knl-macro-treasury-yield', label: '海外買盤撤退推升美債長端殖利率', type: 'macro' },
        { from: 'japan-hedged-ust-inversion', to: 'asian-fx-intervention', label: '日債飆升與匯損擠壓亞幣防線', type: 'impact' },
        { from: 'japan-hedged-ust-inversion', to: 'equity-fx-spiral', label: '日銀升息與減持加速套利平倉', type: 'risk' },
        { from: 'japan-hedged-ust-inversion', to: 'liquidity-sponge', label: '日本轉向美債與全球抽水機', type: 'macro' },
        { from: 'scott-bessent-fiscal-reflexivity', to: 'treasury-twist', label: '統籌發債結構壓低長端利率', type: 'process' },
        { from: 'ai-credit-contagion', to: 'treasury-twist', label: '刺破表外發債製造美債避險買盤', type: 'impact' },
        { from: 'treasury-twist', to: 'tga-stealth-qe', label: '搭配 TGA 時序調節美元供給', type: 'macro' },
        { from: 'scott-bessent-fiscal-reflexivity', to: 'tga-stealth-qe', label: '運用 TGA 時序兼顧逼宮與延後違約', type: 'process' },
        { from: 'tga-stealth-qe', to: 'sofr-repo-stress', label: 'ON RRP 歸零後囤現 1:1 抽乾準備金', type: 'risk' },
        { from: 'tga-stealth-qe', to: 'federal-funds-rate', label: '準備金壓力倒逼央行技術性購債', type: 'macro' },
        { from: 'japan-hedged-ust-inversion', to: 'slr-treasury-reform', label: '海外債主撤資迫使釋放本土接盤額度', type: 'macro' },
        { from: 'slr-treasury-reform', to: 'liquidity-coverage-ratio', label: '同步重設銀行流動性監管框架', type: 'process' },
        { from: 'slr-treasury-reform', to: 'domestic-liquidity-moat', label: '壓低長端利率定錨實體現金流輪動', type: 'impact' },
        { from: 'scott-bessent-fiscal-reflexivity', to: 'slr-treasury-reform', label: '推動銀行監管鬆綁接盤美債', type: 'process' },
        { from: 'genius-stablecoin-demand', to: 'genius-act', label: '承接聯邦穩定幣儲備法案框架', type: 'derived' },
        { from: 'genius-stablecoin-demand', to: 'tokenized-treasuries', label: '共築鏈上美元與短債需求生態', type: 'tech' },
        { from: 'japan-hedged-ust-inversion', to: 'genius-stablecoin-demand', label: '外資撤債迫使開闢穩定幣買盤', type: 'macro' },
        { from: 'asian-fx-intervention', to: 'genius-stablecoin-demand', label: '本幣貶值區民間避險反哺美元穩定幣', type: 'impact' },
        { from: 'scott-bessent-fiscal-reflexivity', to: 'genius-stablecoin-demand', label: '明牌定調穩定幣為戰略融資管道', type: 'process' },
        { from: 'sec-treasury-clearing', to: 'sofr-repo-stress', label: '保證金鎖倉放大回購現金荒', type: 'risk' },
        { from: 'sec-treasury-clearing', to: 'equity-fx-spiral', label: '訂單簿抽空加劇短線流動性洗盤', type: 'impact' },
        { from: 'tga-stealth-qe', to: 'sec-treasury-clearing', label: '雙重抽水疊加年底現金缺口', type: 'risk' },
        { from: 'scott-bessent-fiscal-reflexivity', to: 'federal-funds-rate', label: '挑戰短端利率錨轉向長債定錨', type: 'macro' },
        { from: 'scott-bessent-fiscal-reflexivity', to: 'knl-macro-mortgage-rate', label: '壓低長債以引導房貸利率回落', type: 'impact' },
        { from: 'scott-bessent-fiscal-reflexivity', to: 'knl-macro-treasury-yield', label: '設定十年期美債殖利率核心錨點', type: 'metric' },
        // 台灣資本市場微結構與籌碼博弈知識節點連動
        { from: 'foreign-capital-outflow', to: 'short-selling-ban', label: '外資現貨提款倒逼監管限制放空', type: 'impact' },
        { from: 'short-selling-ban', to: 'equity-fx-spiral', label: '鎖內不鎖外迫使避險轉向期貨與匯市', type: 'risk' },
        { from: 'short-selling-ban', to: 'gamma-squeeze-hedging', label: '封鎖現貨放空抽乾造市商避險流動性', type: 'risk' },
        { from: 'short-selling-ban', to: 'domestic-liquidity-moat', label: '現貨止跌仍須依賴內資籌碼實質承接', type: 'derived' },
        { from: 'margin-maintenance-ratio', to: 'liquidity-illusion', label: '130% 強制追繳引爆流動性踩踏多殺多', type: 'risk' },
        { from: 'margin-maintenance-ratio', to: 'synthetic-leverage', label: '融資與質押疊加合成槓桿清算風險', type: 'derived' },
        { from: 'margin-maintenance-ratio', to: 'short-squeeze-mechanics', label: '雙向強制平倉觸發反向流動性擠壓', type: 'process' },
        { from: 'short-selling-ban', to: 'margin-maintenance-ratio', label: '限空期間現貨震盪仍將考驗融資追繳線', type: 'risk' },
        { from: 'active-etf-transparency', to: 'market-microstructure', label: '每日 PCF 揭露暴露投信調倉訂單簿軌跡', type: 'process' },
        { from: 'active-etf-transparency', to: 'liquidity-illusion', label: '大額贖回迫使中小型成分股面臨流動性蒸發', type: 'risk' },
        { from: 'active-etf-transparency', to: 'short-selling-ban', label: '限空令下主動 ETF 仍遭前置交易與現貨賣壓狙擊', type: 'impact' },
        { from: 'active-etf-transparency', to: 'margin-maintenance-ratio', label: '被動抬轎後反轉殺盤加速散戶融資斷頭', type: 'risk' },
        // tag:gold 概念抽髓：黃金/比特幣跨資產估值、實質利率錨與流動性錯殺拓撲
        { from: 'btc-gold-ratio', to: 'knl-sov-tam', label: '黃金總市值滲透率即時定價鏡像', type: 'metric' },
        { from: 'btc-gold-ratio', to: 'gold-hedge', label: '主權防禦與數位高貝塔風險輪動', type: 'impact' },
        { from: 'tips-real-yield', to: 'gold-hedge', label: '決定無息黃金機會成本與信用重估拐點', type: 'macro' },
        { from: 'tips-real-yield', to: 'knl-macro-treasury-yield', label: '剝離通膨預期後純粹實質利率錨', type: 'derived' },
        { from: 'gold-liquidity-selloff', to: 'gold-hedge', label: '急性擠兌錯殺後轉向主權信用重估', type: 'process' },
        { from: 'gold-liquidity-selloff', to: 'cross-asset-contagion', label: 'VaR 強制去槓桿引發相關性塌縮至 +1', type: 'risk' },
        // SpaceX 研報概念抽髓：SOTP、存續期錯配、指數納入擠壓與雙層股權治理拓撲
        { from: 'sotp-valuation', to: 'tech-rerating', label: '跨界複合體拆解與估值倍數重定價檢驗', type: 'valuation' },
        { from: 'duration-mismatch', to: 'ai-capex-cycle', label: '長週期算力資本開支承接短期可退租合約', type: 'risk' },
        { from: 'duration-mismatch', to: 'interest-coverage-ratio', label: '大客戶退租引爆沉沒資本與償債壓力測試', type: 'risk' },
        { from: 'index-inclusion-squeeze', to: 'liquidity-illusion', label: '巨型新股被動再平衡引發權重股流動性抽水', type: 'impact' },
        { from: 'index-inclusion-squeeze', to: 'market-microstructure', label: '納入觀察期與流通股解禁主導雙向波動結構', type: 'process' },
        { from: 'dual-class-governance', to: 'tech-rerating', label: '受控公司代理風險與長期資本配置治理折價', type: 'risk' },
        // 心智模型數學函數圖鑑 18 大概念拓撲連動 (topic-mental-models：基礎 10 + 進階 8)
        { from: 'exponential-function', to: 'logistic-s-curve', label: '環境承載力約束轉折為S曲線', type: 'derived' },
        { from: 'exponential-function', to: 'logarithmic-function', label: '互為反函數刻畫爆發與邊際遞減', type: 'derived' },
        { from: 'logistic-s-curve', to: 'derivatives-momentum', label: '二階導數翻負預警拐點t0與飽和', type: 'metric' },
        { from: 'derivatives-momentum', to: 'double-booking-bullwhip', label: '加速度轉弱偵測週期反轉開關', type: 'metric' },
        { from: 'non-convex-optimization', to: 'logistic-s-curve', label: '跳脫局部最佳解開啟第二曲線', type: 'process' },
        { from: 'bayes-theorem', to: '5w1h-logic', label: '證據更新校準因果鏈先驗假設', type: 'derived' },
        { from: 'bayes-theorem', to: 'shannon-entropy', label: '後驗機率分佈收斂壓縮資訊熵', type: 'derived' },
        { from: 'bayes-theorem', to: 'expected-value', label: '校準勝率輸入期望值決策模型', type: 'process' },
        { from: 'expected-value', to: 'convexity-jensen-inequality', label: '不對稱賠率建構抗波動凸性結構', type: 'derived' },
        { from: 'power-law-distribution', to: 'knl-power-law', label: '通才極端斯坦模型對應比特幣實證', type: 'derived' },
        { from: 'power-law-distribution', to: 'convexity-jensen-inequality', label: '長尾極端分佈須以槓鈴凸性捕捉', type: 'impact' },
        { from: 'convexity-jensen-inequality', to: 'liquidity-illusion', label: '鎖死下檔防範凹性流動性崩塌', type: 'risk' },
        { from: 'convexity-jensen-inequality', to: 'gamma-squeeze-hedging', label: '選擇權Gamma揭露正負凸性體制', type: 'metric' },
        { from: 'shannon-entropy', to: 'inference-economics', label: '資訊密度決定算力與研究邊際價值', type: 'impact' },
        { from: 'cortisol-prefrontal-dysregulation', to: 'bayes-theorem', label: '高皮質醇削弱前額葉機率校準能力', type: 'risk' },
        // 進階篇：資源配置、網路傳播、訊號校準與複雜系統拓撲連動
        { from: 'expected-value', to: 'kelly-criterion', label: '不對稱賠率推導長期幾何最佳倉位', type: 'derived' },
        { from: 'kelly-criterion', to: 'convexity-jensen-inequality', label: '半凱利鎖死破產尾端維持凸性生存', type: 'risk' },
        { from: 'non-convex-optimization', to: 'ucb-multi-armed-bandit', label: '量化探索與利用權衡跳脫局部最佳解', type: 'process' },
        { from: 'ucb-multi-armed-bandit', to: 'kelly-criterion', label: '探索驗證後配置動態最優投資比例', type: 'process' },
        { from: 'bayes-theorem', to: 'ucb-multi-armed-bandit', label: '後驗機率估計更新各臂期望回報', type: 'derived' },
        { from: 'metcalfe-network-effect', to: 'power-law-distribution', label: '超線性連線紅利催生贏家通吃冪律格局', type: 'impact' },
        { from: 'sir-model-r0', to: 'metcalfe-network-effect', label: 'R0突破臨界門檻1驅動節點跨過臨界規模', type: 'process' },
        { from: 'sir-model-r0', to: 'logistic-s-curve', label: '易感者耗竭將指數病毒擴散收斂為S曲線', type: 'derived' },
        { from: 'fourier-transform', to: 'shannon-entropy', label: '頻域拆解剝離高頻雜訊提升訊號資訊熵', type: 'process' },
        { from: 'fourier-transform', to: 'derivatives-momentum', label: '低頻主波結合二階導數預判結構性拐點', type: 'metric' },
        { from: 'bayes-theorem', to: 'bias-variance-tradeoff', label: '先驗正則化約束高變異過度擬合風險', type: 'derived' },
        { from: 'bias-variance-tradeoff', to: 'non-convex-optimization', label: '平衡欠擬合與過擬合尋找穩健泛化地形', type: 'process' },
        { from: 'derivatives-momentum', to: 'pid-controller', label: '導數變化率構成微分阻尼D項抑制過衝', type: 'derived' },
        { from: 'pid-controller', to: 'double-booking-bullwhip', label: '缺乏微分阻尼與時間延遲引爆長鞭效應', type: 'risk' },
        { from: 'lotka-volterra-equations', to: 'sir-model-r0', label: '耦合微分方程刻畫資源消耗與族群消長週期', type: 'derived' },
        { from: 'lotka-volterra-equations', to: 'ai-capex-cycle', label: '紅利吸引套利者內捲觸發繁榮蕭條循環', type: 'impact' },
        { from: 'queuing-theory', to: 'amdahls-law', label: '高負載排隊放大串行瓶頸等待時間', type: 'process' },
        { from: 'queuing-theory', to: 'pid-controller', label: '負載逼近臨界點缺乏阻尼引發延遲震盪', type: 'risk' },
        { from: 'queuing-theory', to: 'capacity-crowding-out', label: '利用率趨近滿載觸發產能排擠與排隊阻塞', type: 'impact' },
        { from: 'queuing-theory', to: 'time-to-power', label: '電力併網排隊延遲放大資料中心擴產阻力', type: 'impact' },
        { from: 'amdahls-law', to: 'hbm-wafer-cowos-bottleneck', label: '封裝串行瓶頸鎖死算力集群整體加速上限', type: 'metric' },
        { from: 'amdahls-law', to: 'logistic-s-curve', label: '串行約束將局部指數進步收斂為S曲線天花板', type: 'derived' },
        { from: 'hyperbolic-discounting', to: 'dual-process-theory', label: '系統1近視折現劫持系統2長期跨期理性', type: 'risk' },
        { from: 'hyperbolic-discounting', to: 'cortisol-prefrontal-dysregulation', label: '壓力耗竭前額葉加劇跨期偏好反轉與拖延', type: 'risk' },
        { from: 'hyperbolic-discounting', to: 'expected-value', label: '雙曲時間折現扭曲遠期正期望值決策權重', type: 'metric' },
        { from: 'hyperbolic-discounting', to: 'exponential-function', label: '短視折現截斷複利指數曲線的後段爆發紅利', type: 'impact' },
        { from: 'oil-inflation-transmission', to: 'knl-macro-cpi', label: '四階遞延推升', type: 'process' },
        { from: 'oil-inflation-transmission', to: 'neutral-rate', label: '觸發實質利率陷阱', type: 'macro' },
        { from: 'oil-inflation-transmission', to: 'knl-macro-treasury-yield', label: '鎖死長端定價錨', type: 'impact' },
        { from: 'oil-inflation-transmission', to: 'hormuz-geopolitical-premium', label: '承接咽喉溢價', type: 'derived' },
        { from: 'oil-demand-destruction', to: 'spr-spare-capacity', label: '回測補庫成本地板', type: 'impact' },
        { from: 'oil-demand-destruction', to: 'oil-inflation-transmission', label: '負反饋冷卻通膨', type: 'process' },
        { from: 'oil-demand-destruction', to: 'oil-backwardation-contango', label: '壓縮現貨逼倉結構', type: 'metric' },
        { from: 'oil-backwardation-contango', to: 'spr-spare-capacity', label: '庫存水位決定斜率', type: 'metric' },
        { from: 'oil-backwardation-contango', to: 'hormuz-geopolitical-premium', label: '航道封鎖推升逆價差', type: 'impact' },
        { from: 'oil-backwardation-contango', to: 'oil-demand-destruction', label: '去庫存壓平曲線', type: 'process' },
        { from: 'petrodollar-liquidity-cycle', to: 'oil-inflation-transmission', label: '輸入性通膨放大', type: 'process' },
        { from: 'petrodollar-liquidity-cycle', to: 'japan-hedged-ust-inversion', label: '惡化日資避險損益', type: 'macro' },
        { from: 'petrodollar-liquidity-cycle', to: 'asian-fx-intervention', label: '逼近匯率干預倒數', type: 'impact' },
        { from: 'petrodollar-liquidity-cycle', to: 'cross-asset-contagion', label: '引爆套息跨資產平倉', type: 'risk' },
        // Phase 5 零知識賽道補庫 (mental-models + spacex + tw)
        { from: 'dual-process-theory', to: 'bayes-theorem', label: '系統 2 貝氏機率校準', type: 'process' },
        { from: 'dual-process-theory', to: 'cortisol-prefrontal-dysregulation', label: '皮質醇劫持系統 2', type: 'risk' },
        { from: 'dual-process-theory', to: 'glymphatic-system', label: '睡眠修復前額葉頻寬', type: 'impact' },
        { from: 'dual-process-theory', to: 'kelly-criterion', label: '事前編譯倉位硬規則', type: 'metric' },
        { from: 'nash-equilibrium', to: 'market-microstructure', label: '目標函數驅動微結構定價', type: 'process' },
        { from: 'nash-equilibrium', to: 'margin-maintenance-ratio', label: '觸發 130% 融資清場均衡', type: 'risk' },
        { from: 'nash-equilibrium', to: 'short-selling-ban', label: '官方干預反成大戶對沖保護', type: 'impact' },
        { from: 'nash-equilibrium', to: 'active-etf-transparency', label: '主動揭露成為主力掠奪座標', type: 'risk' },
        { from: 'orbital-compute-tco', to: 'sotp-valuation', label: '納入分部估值基本面驗收', type: 'metric' },
        { from: 'orbital-compute-tco', to: 'time-to-power', label: '繞過地面電網併網瓶頸', type: 'impact' },
        { from: 'orbital-compute-tco', to: 'ai-capex-cycle', label: '拓展算力基建資本支出邊界', type: 'macro' },
        { from: 'orbital-compute-tco', to: 'inference-economics', label: '星上推論壓縮下行頻寬成本', type: 'tech' },
        { from: 'pre-ipo-secondary-discount', to: 'index-inclusion-squeeze', label: '超級掛牌連帶引爆被動指數抽水', type: 'macro' },
        { from: 'pre-ipo-secondary-discount', to: 'duration-mismatch', label: 'VC 存續期到期錯配強制變現', type: 'risk' },
        { from: 'pre-ipo-secondary-discount', to: 'dual-class-governance', label: '治理折價放大二級市場出清壓力', type: 'risk' },
        { from: 'pre-ipo-secondary-discount', to: 'liquidity-illusion', label: '未上市估值缺乏真實退場流動性', type: 'impact' },
        { from: 'dual-low-regime', to: 'foreign-capital-outflow', label: '外資撤離構成外資抽水機', type: 'macro' },
        { from: 'dual-low-regime', to: 'asian-fx-intervention', label: '央行拋匯阻貶消耗繳庫盈餘', type: 'process' },
        { from: 'dual-low-regime', to: 'equity-fx-spiral', label: '雙抽水引爆台股與台幣連動急挫', type: 'risk' },
        { from: 'dual-low-regime', to: 'life-insurer-fx-mismatch', label: '低利迫使壽險累積 22 兆美元債人質', type: 'derived' },
        { from: 'life-insurer-fx-mismatch', to: 'dual-low-regime', label: '低利體制與避險成本鎖死匯率政策', type: 'macro' },
        { from: 'life-insurer-fx-mismatch', to: 'equity-fx-spiral', label: '台幣劇烈波動反噬壽險淨值與台股', type: 'risk' },
        { from: 'life-insurer-fx-mismatch', to: 'duration-mismatch', label: '長短幣別暨存續期雙重結構錯配', type: 'risk' },
        { from: 'life-insurer-fx-mismatch', to: 'asian-fx-intervention', label: '形成央行阻升防線背後之金融人質', type: 'impact' },
        // tag:googl 知識抽髓：超大規模自研 AI ASIC 經濟學
        { from: 'hyperscaler-custom-asic', to: 'inference-economics', label: '壓低每 Token 推論邊際成本 30%–67%', type: 'metric' },
        { from: 'hyperscaler-custom-asic', to: 'ai-capex-cycle', label: '驅動雲端巨頭資本支出結構內化', type: 'macro' },
        { from: 'hyperscaler-custom-asic', to: 'duration-mismatch', label: '縮減外部 GPU 租賃誘發沉沒折舊風險', type: 'risk' },
        { from: 'hbm-wafer-cowos-bottleneck', to: 'hyperscaler-custom-asic', label: 'CoWoS 與 HBM 先進封裝產能配額競爭', type: 'tech' },
        { from: 'hyperscaler-custom-asic', to: 'tech-rerating', label: '雲端營業利益率擴張與硬體毛利重定價', type: 'impact' },
        // tag:eth 知識抽髓：以太坊 Blob 經濟學與 L2 價值捕獲
        { from: 'eth-blob-economics', to: 'eth', label: '解耦執行與 DA 計價重構 L1 結算租金', type: 'tech' },
        { from: 'eth-blob-economics', to: 'modular-blockchain', label: '推進 98.5% 交易遷移至 L2 執行層', type: 'process' },
        { from: 'eth-blob-economics', to: 'zk-rollup', label: '壓縮 Rollup 批發數據發佈成本逾九成', type: 'metric' },
        { from: 'eth-blob-economics', to: 'tokenized-treasuries', label: '機構 RWA 與銀行級結算推升 Blob 飽和度', type: 'impact' },
        { from: 'eth-blob-economics', to: 'metcalfe-network-effect', label: 'L2 活躍地址擴張與單鏈費率讓利背離', type: 'derived' },
        // P0 隱形樞紐拓撲關聯邊 (29 條：跨星系焊接)
        // 1. 信用利差與 CDS 定價樞紐
        { from: 'knl-macro-treasury-yield', to: 'credit-spreads-cds', label: '抬升無風險基準並測試企業再融資承受度', type: 'macro' },
        { from: 'interest-coverage-ratio', to: 'credit-spreads-cds', label: '償債能力惡化直接推升信用利差與 CDS 報價', type: 'metric' },
        { from: 'credit-spreads-cds', to: 'ai-credit-contagion', label: 'CDS 突破 300bps 引爆墮落天使與科技債鏈傳染', type: 'risk' },
        { from: 'credit-spreads-cds', to: 'credit-default', label: '利差急劇走闊領先定價實體企業違約週期', type: 'metric' },
        { from: 'credit-spreads-cds', to: 'private-credit', label: '公開債市利差倒逼重估私募信貸帳面風險溢價', type: 'impact' },
        { from: 'credit-spreads-cds', to: 'tech-rerating', label: '高信用利差推高加權資金成本並壓縮科技股倍數', type: 'impact' },
        // 2. 日圓套息交易樞紐
        { from: 'federal-funds-rate', to: 'yen-carry-trade', label: '美日短端利差決定跨境低息日圓套利空間', type: 'macro' },
        { from: 'japan-hedged-ust-inversion', to: 'yen-carry-trade', label: '日債殖利率攀升與日銀轉鷹觸發套息回流', type: 'macro' },
        { from: 'petrodollar-liquidity-cycle', to: 'yen-carry-trade', label: '輸入性通膨逼迫日銀緊縮並引爆套息平倉', type: 'process' },
        { from: 'yen-carry-trade', to: 'equity-fx-spiral', label: '套息逆轉放大亞幣波動與外資權值股賣壓', type: 'risk' },
        { from: 'yen-carry-trade', to: 'cross-asset-contagion', label: '跨幣別保證金追繳引發全球風險資產共振拋售', type: 'risk' },
        { from: 'yen-carry-trade', to: 'liquidation-selloff', label: '日圓急升迫使槓桿部位不計代價強制平倉', type: 'risk' },
        { from: 'yen-carry-trade', to: 'gold-liquidity-selloff', label: '套息去槓桿初期抽乾流動性造成黃金同步錯殺', type: 'impact' },
        // 3. 財政主導與金融抑制總綱
        { from: 'fiscal-dominance', to: 'scott-bessent-fiscal-reflexivity', label: '赤字壓力迫使政策重心由央行短率轉向長債控管', type: 'derived' },
        { from: 'fiscal-dominance', to: 'treasury-twist', label: '透過發短買長與長債回購人為壓抑長端期限溢價', type: 'process' },
        { from: 'fiscal-dominance', to: 'slr-treasury-reform', label: '以監管豁免實施金融抑制並引導本土銀行接盤美債', type: 'reg' },
        { from: 'fiscal-dominance', to: 'genius-stablecoin-demand', label: '藉合規穩定幣儲備開闢全球民間短債融資渠道', type: 'process' },
        { from: 'fiscal-dominance', to: 'tips-real-yield', label: '人為壓低或扭曲實質殖利率以減輕主權債務負擔', type: 'macro' },
        { from: 'fiscal-dominance', to: 'knl-macro-usd-devaluation', label: '長期隱性化債與債務貨幣化侵蝕法幣購買力', type: 'impact' },
        { from: 'fiscal-dominance', to: 'gold-hedge', label: '主權信用稀釋推動央行與資本轉向無對手方風險黃金', type: 'impact' },
        { from: 'fiscal-dominance', to: 'liquidity-sponge', label: '財政赤字與貨幣擴張驅動比特幣吸收過剩流動性', type: 'impact' },
        // 4. 反身性理論樞紐
        { from: 'dual-process-theory', to: 'soros-reflexivity', label: '系統 1 認知偏誤構成反身性認知函數的行為源頭', type: 'derived' },
        { from: 'soros-reflexivity', to: 'scott-bessent-fiscal-reflexivity', label: '將市場預期反饋升級為主權財政工程的政策槓桿', type: 'derived' },
        { from: 'soros-reflexivity', to: 'credit-spreads-cds', label: '股債暴跌推升融資成本並反向惡化企業真實償債能力', type: 'process' },
        { from: 'soros-reflexivity', to: 'short-squeeze-mechanics', label: '價格急漲迫使空頭回補形成自我強化的軋空正反饋', type: 'process' },
        { from: 'soros-reflexivity', to: 'gamma-squeeze-hedging', label: '造市商負 Gamma 追買將價格波動放大為非線性螺旋', type: 'process' },
        { from: 'soros-reflexivity', to: 'margin-maintenance-ratio', label: '下跌觸發 130% 斷頭賣壓並反身性加速多殺多清場', type: 'risk' },
        { from: 'soros-reflexivity', to: 'oil-demand-destruction', label: '高油價推升通膨與利率最終反向摧毀終端實體需求', type: 'impact' },
        { from: 'soros-reflexivity', to: 'pid-controller', label: '對照無阻尼正反饋發散與具微分阻尼之負反饋穩態', type: 'derived' },
        // 零邊孤島救援補邊補丁 (Orphan Rescue Links - 實際共 37 條高訊號有向邊)
        // A. 私募信貸唯一漏網孤島
        { from: 'mark-to-model', to: 'nav-reset', label: '長期帳面平滑終將在流動性衝擊下觸發淨值重估', type: 'risk' },
        { from: 'private-credit', to: 'mark-to-model', label: '缺乏次級市場報價而高度依賴模型估值', type: 'process' },
        // B. 宏觀基礎指標孤島焊接
        { from: 'us-exceptionalism', to: 'federal-funds-rate', label: '美國成長韌性支撐聯準會維持高利率區間', type: 'macro' },
        { from: 'us-exceptionalism', to: 'foreign-capital-outflow', label: '美元資產高回報虹吸新興市場與亞股資金', type: 'impact' },
        { from: 'knl-macro-m1', to: 'knl-macro-m2', label: '狹義流動性現金構成廣義貨幣供給核心底層', type: 'derived' },
        { from: 'knl-macro-m2', to: 'knl-global-liquidity', label: '美國廣義貨幣為全球宏觀流動性水位主引擎', type: 'macro' },
        { from: 'knl-global-liquidity', to: 'liquidity-cycle', label: '跨國央行擴表與債務再融資驅動三年流動性週期', type: 'macro' },
        { from: 'knl-global-liquidity', to: 'liquidity-sponge', label: '全球過剩貨幣供給推動比特幣發揮流動性海綿效應', type: 'impact' },
        { from: 'asset-correlation', to: 'cross-asset-contagion', label: '危機期跨資產相關係數趨近於正一引發同步拋售', type: 'risk' },
        { from: 'asset-correlation', to: 'btc-gold-ratio', label: '動態切換高 Beta 科技股與避險硬資產屬性', type: 'metric' },
        // C. 加密資產核心與基礎設施孤島焊接
        { from: 'blockchain', to: 'btc', label: '以去中心化帳本與 PoW 共識實現數位硬通貨', type: 'tech' },
        { from: 'blockchain', to: 'smart-contract', label: '可編程帳本促成免許可自動執行程式碼', type: 'tech' },
        { from: 'smart-contract', to: 'eth', label: '以太坊將智能合約推廣為全球去中心化結算電腦', type: 'tech' },
        { from: 'smart-contract', to: 'defi', label: '以自動化合約取代傳統銀行與券商信用中介', type: 'derived' },
        { from: 'eth', to: 'layer2-base', label: '透過 OP Stack 擴容並承接交易所 Web2 流量', type: 'tech' },
        { from: 'layer2-base', to: 'eth-blob-economics', label: '高度受益於 EIP-4844 壓低數據發佈成本', type: 'metric' },
        { from: 'coin-vs-token', to: 'btc', label: '原生主網幣具備獨立共識安全與貨幣溢價', type: 'derived' },
        { from: 'coin-vs-token', to: 'stablecoin', label: '法幣掛鉤應用代幣充當鏈上主要計價與結算媒介', type: 'derived' },
        { from: 'stablecoin', to: 'genius-act', label: '規模擴張促成美國聯邦級穩定幣監管立法', type: 'reg' },
        { from: 'defi', to: 'sky-protocol', label: '老牌去中心化借貸協議轉型以適應合規與 RWA 收益', type: 'process' },
        { from: 'sky-protocol', to: 'tokenized-treasuries', label: '引入美債儲備作為去中心化穩定幣底層生息資產', type: 'impact' },
        { from: 'clarity-act', to: 'btc', label: '釐清去中心化加密資產屬數位商品而非證券', type: 'reg' },
        { from: 'clarity-act', to: 'dats', label: '監管明朗化降低上市公司配置數位資產財庫之合規障礙', type: 'reg' },
        { from: 'dats', to: 'btc', label: '企業資產負債表將比特幣納入長期儲備創造被動買盤', type: 'impact' },
        { from: 'wallet-types', to: 'btc', label: '非託管自持私鑰實現抗審查與無對手方風險的資產主權', type: 'process' },
        { from: 'meme-coin', to: 'sir-model-r0', label: '社群迷因共識透過病毒再生數驅動極端注意力定價', type: 'derived' },
        { from: 'prediction-markets', to: 'bayes-theorem', label: '以真金白銀賠率聚合群體資訊動態更新事件後驗機率', type: 'derived' },
        { from: 'ai-agent', to: 'agentic-commerce', label: '具備自主決策能力的代理重塑跨平台比價與下單流程', type: 'derived' },
        // D. 比特幣週期、估值與鏈上指標孤島焊接
        { from: 'btc', to: 'btc-halving-cycle', label: '每四年區塊獎勵減半形成歷史供給側衝擊節律', type: 'cycle' },
        { from: 'btc-halving-cycle', to: 'liquidity-cycle', label: '機構 ETF 與全球流動性週期正逐步稀釋單純減半效應', type: 'macro' },
        { from: 'btc-halving-cycle', to: 'knl-s2f-model', label: '減半推升庫存流量比構成供給側稀缺性估值假設', type: 'metric' },
        { from: 'btc', to: 'knl-production-cost', label: '礦工電力與算力邊際成本提供週期底部物理支撐參考', type: 'metric' },
        { from: 'btc', to: 'knl-nvt-ratio', label: '以市值對鏈上結算額比率檢驗投機泡沫或網路效用', type: 'metric' },
        { from: 'btc', to: 'knl-onchain-mvrv-zscore', label: '衡量市場未實現盈虧極值以標定週期大底與逃頂區間', type: 'metric' },
        { from: 'btc', to: 'knl-onchain-investor-tool', label: '以兩年均線及其五倍乘數框定長線吸籌與過熱派發帶', type: 'metric' },
        { from: 'btc', to: 'knl-onchain-rsi', label: '月線級別動能指標輔助識別跨週期超買與超賣拐點', type: 'metric' },
        { from: 'btc', to: 'rainbow-chart', label: '對數回歸九色帶狀區間視覺化長線情緒與估值位階', type: 'metric' }
,
        // Wave 1B 策略母詞與 12 月爆款熱點 MVP 拓撲邊
        { from: 'options-greeks-iv', to: 'gamma-squeeze-hedging', label: '負 Gamma 觸發造市商追漲殺跌對沖擠壓', type: 'risk' },
        { from: 'options-greeks-iv', to: 'soros-reflexivity', label: '對沖買盤與價格波動形成自我強化正反饋', type: 'derived' },
        { from: 'fiscal-dominance', to: 'bond-duration-convexity', label: '赤字發債與期限溢價重塑長債久期風險定價', type: 'macro' },
        { from: 'bond-duration-convexity', to: 'duration-mismatch', label: '資產負債久期不對稱引爆利率衝擊資本損失', type: 'risk' },
        { from: 'pre-ipo-secondary-discount', to: 'ipo-lockup-expiration', label: '上市前折價轉讓延續至解禁後公開市場套利拋壓', type: 'impact' },
        { from: 'ipo-lockup-expiration', to: 'duration-mismatch', label: '創投基金存續期到期迫使解禁後集中變現 DPI', type: 'risk' },
        { from: 'grid-connection-delay', to: 'ev-per-mw-valuation', label: '高壓併網排隊稀缺性推升已通電兆瓦估值溢價', type: 'metric' },
        { from: 'time-to-power', to: 'ev-per-mw-valuation', label: '通電時序差異決定算力資產估值走廊上下緣', type: 'impact' },
        { from: 'ev-per-mw-valuation', to: 'duration-mismatch', label: '短債融資興建長週期電力基建考驗債務久期耐受度', type: 'risk' },
        // Wave 1A: topic-strategies-tools 策略與工具知識卡拓撲邊
        { from: 'federal-funds-rate', to: 'dcf-valuation-model', label: '無風險利率錨變動直接傳導至 WACC 折現率與終值', type: 'macro' },
        { from: 'knl-macro-treasury-yield', to: 'dcf-valuation-model', label: '長端殖利率定錨高存續期成長股現金流折價幅度', type: 'metric' },
        { from: 'dcf-valuation-model', to: 'tech-rerating', label: '折現率上行壓縮遠期終值現值引發成長股重定價', type: 'valuation' },
        { from: 'dcf-valuation-model', to: 'sotp-valuation', label: '結合分部現金流折現拆解複合體各業務真實估值', type: 'valuation' },
        { from: 'cftc-cot-report', to: 'yen-carry-trade', label: '槓桿基金日圓淨空單極值預警套息交易擁擠度與平倉', type: 'metric' },
        { from: 'cftc-cot-report', to: 'short-squeeze-mechanics', label: 'COT 投機空單擁擠極值構成軋空反轉之籌碼燃料', type: 'process' },
        { from: 'cftc-cot-report', to: 'gold-hedge', label: '追蹤管理基金與商業避險盤分化以辨識黃金波段拐點', type: 'impact' },
        { from: 'vwap-cvd-orderflow', to: 'market-microstructure', label: '以主動市價單淨差額與量能均價透視盤口流動性失衡', type: 'process' },
        { from: 'gamma-squeeze-hedging', to: 'vwap-cvd-orderflow', label: '負 Gamma 體制下造市商對沖放大單邊 CVD 失衡斜率', type: 'risk' },
        { from: 'vwap-cvd-orderflow', to: 'liquidity-illusion', label: 'CVD 吸收背離揭示訂單簿表面深度與真實承接意願落差', type: 'metric' },
        { from: 'expected-value', to: 'sharpe-sortino-ratio', label: '將單筆期望報酬依總波動與下行標準差標準化評估效率', type: 'derived' },
        { from: 'sharpe-sortino-ratio', to: 'kelly-criterion', label: '夏普比率與超額報酬變異數比構成連續凱利最佳槓桿基準', type: 'metric' },
        { from: 'sharpe-sortino-ratio', to: 'risk-parity-allocation', label: '透過等風險貢獻最大化跨資產組合之長期風險調整夏普', type: 'derived' },
        { from: 'kelly-criterion', to: 'risk-parity-allocation', label: '進攻型複利極大化與無預測防禦型等風險均衡互補邊界', type: 'process' },
        { from: 'tips-real-yield', to: 'risk-parity-allocation', label: '實質殖利率飆升與股債正相關衝擊槓桿債券防線', type: 'macro' },
        { from: 'risk-parity-allocation', to: 'cross-asset-contagion', label: '波動率目標化於危機期間觸發跨資產順週期降槓桿拋售', type: 'risk' },
        // Wave 1C: GA4 校準增補 — DCA、殖利率倒掛、SBC 稀釋、最大回撤拓撲邊
        { from: 'dca-dollar-cost-averaging', to: 'btc-halving-cycle', label: '週期性分批定投對沖減半前後之高波動擇時風險', type: 'process' },
        { from: 'liquidity-cycle', to: 'dca-dollar-cost-averaging', label: '全球流動性擴縮決定定投累積籌碼之微笑曲線深度', type: 'macro' },
        { from: 'dca-dollar-cost-averaging', to: 'max-drawdown-recovery', label: '持續定投於深幅回撤期攤低均價並加速淨值回本', type: 'derived' },
        { from: 'federal-funds-rate', to: 'yield-curve-inversion', label: '聯準會維持高政策利率推升短端殖利率壓過長端引發倒掛', type: 'macro' },
        { from: 'yield-curve-inversion', to: 'knl-macro-treasury-yield', label: '追蹤 10Y-2Y 與 10Y-3M 利差結構評估長短債定價分歧', type: 'metric' },
        { from: 'yield-curve-inversion', to: 'bond-duration-convexity', label: '倒掛解除牛陡階段放大長天期國債之久期資本利得', type: 'derived' },
        { from: 'sbc-dilution-fcf', to: 'dcf-valuation-model', label: '必須將 SBC 視為實質經濟費用扣除以修正 DCF 終值估值', type: 'valuation' },
        { from: 'sbc-dilution-fcf', to: 'sotp-valuation', label: '高成長 SaaS 與平台股分部估值需按稀釋後股數折算每股價值', type: 'metric' },
        { from: 'sbc-dilution-fcf', to: 'tech-rerating', label: '利率高檔與回購無法抵消股本膨脹時觸發成長股倍數下修', type: 'risk' },
        { from: 'kelly-criterion', to: 'max-drawdown-recovery', label: '過度下注跨越 2f* 紅線將引爆幾何級數最大回撤與破產風險', type: 'risk' },
        { from: 'expected-value', to: 'max-drawdown-recovery', label: '即使單筆期望值為正仍須控管連虧路徑下之非對稱回本門檻', type: 'derived' },
        { from: 'max-drawdown-recovery', to: 'sharpe-sortino-ratio', label: '結合 Calmar 與索提諾比率量化每單位深幅回撤之超額報酬', type: 'metric' },
        { from: 'max-drawdown-recovery', to: 'risk-parity-allocation', label: '風險平價透過波動平衡抑制單一資產崩跌對組合回撤的衝擊', type: 'process' },
        // Wave 2: 加密殖利率 / mNAV 飛輪 / 永續資金費率 / COT 未平倉量拓撲邊
        { from: 'eth', to: 'eth-staking-yield-lst', label: '權益證明共識下鎖倉 32 ETH 驗證者提供網路安全並賺取協議獎勵', type: 'mechanism' },
        { from: 'eth-blob-economics', to: 'eth-staking-yield-lst', label: 'EIP-4844 Blob 費率壓低主網手續費燃燒，壓縮質押浮動殖利率', type: 'impact' },
        { from: 'eth-staking-yield-lst', to: 'duration-mismatch', label: 'T+1 即時流動性承諾對決鏈上解押退出佇列引發流動性錯配', type: 'risk' },
        { from: 'eth-staking-yield-lst', to: 'defi', label: 'LST 流動性質押憑證 (stETH/weETH) 構成 DeFi 借貸底層抵押品', type: 'derived' },
        { from: 'dats', to: 'mnav-dat-flywheel', label: '數位資產財庫公司透過企業估值溢價乘數放大每股持幣量', type: 'metric' },
        { from: 'mnav-dat-flywheel', to: 'synthetic-leverage', label: '可轉債與優先股堆疊於溢價時放大上行，折價時觸發負凸性絞殺', type: 'risk' },
        { from: 'mnav-dat-flywheel', to: 'sbc-dilution-fcf', label: '股權增發與夾層優先股息構成類似稀釋稅的實質每股權益耗損', type: 'valuation' },
        { from: 'mnav-dat-flywheel', to: 'liquidation-selloff', label: 'mNAV 跌破 1 倍疊加債務賣回牆迫使財庫企業面臨減持風險', type: 'risk' },
        { from: 'perpetual-funding-rate', to: 'oil-backwardation-contango', label: '無到期日永續合約資金費率對應傳統期貨正逆價差之持有成本錨定', type: 'analog' },
        { from: 'perpetual-funding-rate', to: 'short-squeeze-mechanics', label: '極端負資金費率反映空頭擁擠與現貨折價，易引爆軋空連環回補', type: 'process' },
        { from: 'perpetual-funding-rate', to: 'liquidation-selloff', label: '正資金費率飆升推高多頭持倉成本，轉弱時加速槓桿多殺多去化', type: 'risk' },
        { from: 'yen-carry-trade', to: 'perpetual-funding-rate', label: '皆屬於利差與融資成本驅動的擁擠套利策略並具尾部反轉風險', type: 'analog' },
        { from: 'open-interest-futures', to: 'cftc-cot-report', label: 'CFTC COT 報告以總未平倉量 (OI) 作為分母拆解商業與投機淨部位', type: 'metric' },
        { from: 'open-interest-futures', to: 'perpetual-funding-rate', label: '未平倉量急升疊加資金費率極值構成衍生品槓桿過熱雙指標', type: 'metric' },
        { from: 'open-interest-futures', to: 'short-squeeze-mechanics', label: '空頭建倉推升未平倉量後價格突破，OI 驟降標誌軋空回補啟動', type: 'process' },
        { from: 'open-interest-futures', to: 'liquidation-selloff', label: '極高未平倉量於流動性稀薄時放大連環爆倉與去槓桿跌勢', type: 'risk' },
        { from: 'saas-rule-of-40', to: 'sbc-dilution-fcf', label: 'Rule of 40 常以 Non-GAAP FCF 掩蓋 SBC 股權稀釋成本，需還原真實每股自由現金流', type: 'risk' },
        { from: 'saas-rule-of-40', to: 'dcf-valuation-model', label: '高 40 法則分數透過自由現金流利潤率與成長率推升 EV/Sales 估值倍數', type: 'valuation' },
        { from: 'shiller-cape-ratio', to: 'tips-real-yield', label: 'CAPE 盈餘殖利率減去 TIPS 實質殖利率構成超額 CAPE 殖利率 (ECY) 風險溢酬基準', type: 'valuation' },
        { from: 'shiller-cape-ratio', to: 'dcf-valuation-model', label: '十年通膨調整平均盈餘平滑景氣週期波動，彌補單年本益比對估值高低的失真', type: 'metric' },
        { from: 'oil-inflation-transmission', to: 'stagflation-economics', label: '能源供給衝擊推升核心與整體 CPI 並壓縮企業利潤率，成為停滯性通膨典型導火線', type: 'mechanism' },
        { from: 'stagflation-economics', to: 'knl-macro-cpi', label: '高黏性通膨數據迫使央行維持緊縮利率，加劇實質 GDP 成長停滯與股債雙殺風險', type: 'risk' },
        { from: 'options-greeks-iv', to: 'gex-gamma-exposure', label: '彙總全市場履約價選擇權 Gamma 與未平倉量，量化造市商 Delta 中性對沖之淨流向', type: 'mechanism' },
        { from: 'gex-gamma-exposure', to: 'gamma-squeeze-hedging', label: '現貨跌破 Zero Gamma 翻轉線進入負 GEX 區間，迫使造市商追漲殺跌放大波動踩踏', type: 'risk' },
        { from: 'factor-investing-accruals', to: 'sbc-dilution-fcf', label: '現金流與營業淨利背離（高應計項目）及 SBC 稀釋同為識別低盈餘品質的關鍵財務紅旗', type: 'risk' },
        { from: 'factor-investing-accruals', to: 'sharpe-sortino-ratio', label: '多因子組合透過價值、品質與低應計暴露提升風險調整後報酬與 Sharpe 表現', type: 'metric' },
        { from: 'gold-aisc-cost-floor', to: 'gold-hedge', label: '礦商邊際全維持成本 (AISC) 決定金價長期供給硬地板，與宏觀避險需求共同定價', type: 'mechanism' },
        { from: 'gold-aisc-cost-floor', to: 'tips-real-yield', label: '實質利率決定黃金金融持有機會成本，AISC 則錨定實體礦業開採的邊際盈虧平衡線', type: 'valuation' },
        { from: 'pairs-trading-cointegration', to: 'factor-investing-accruals', label: '基本面多空配對結合盈餘品質與因子暴露，降低純統計價差遭遇結構性斷裂的風險', type: 'analog' },
        { from: 'pairs-trading-cointegration', to: 'kelly-criterion', label: '統計套利對價差回歸勝率與止損閾值之倉位上限須受半凱利資金控管約束', type: 'risk' },
        { from: 'spv-off-balance-sheet-financing', to: 'private-credit', label: '私募信貸基金透過無追索權 SPV 結構為高資本支出 AI 算力硬體提供表外專案融資', type: 'mechanism' },
        { from: 'spv-off-balance-sheet-financing', to: 'ai-credit-contagion', label: 'AI 算力折舊加速觸發 SPV 抵押品 LTV 違約條款時，將引爆 Loan-to-Own 與信用傳染', type: 'risk' },
        { from: 'cre-cmbs-maturity-wall', to: 'credit-default', label: '氣球貸集中到期遭遇高息與商辦空置雙殺，導致 DSCR 跌破底線並觸發實質違約', type: 'risk' },
        { from: 'cre-cmbs-maturity-wall', to: 'credit-spreads-cds', label: '次級 CMBS 與 CMBX 信用利差擴大領先反映商業地產再融資壓力與特別服務移轉潮', type: 'metric' },
        { from: 'neuroplasticity-myelination', to: 'glymphatic-system', label: '深度專注啟動白天髓鞘化重塑藍圖，夜間膠淋巴排毒與深睡期則負責突觸穩態固化', type: 'mechanism' },
        { from: 'neuroplasticity-myelination', to: 'kelly-criterion', label: '認知頻寬與時間精力皆屬有限資源，需透過單工專注與凱利配置極大化長期複利', type: 'analog' },
        { from: 'sec-rule-15c3-1-haircut', to: 'genius-act', label: '2% 優惠折價嚴格綁定《GENIUS Act》聯邦合規穩定幣發行人牌照資格', type: 'reg' },
        { from: 'sec-rule-15c3-1-haircut', to: 'tokenized-treasuries', label: '合規穩定幣 2% 折價打通代幣化美債 RWA 24/7 原子交割的鏈上現金腿', type: 'impact' },
        { from: 'sec-rule-15c3-1-haircut', to: 'genius-stablecoin-demand', label: '2% vs 100% 資本剪刀差驅動華爾街券商結構性導入合規穩定幣擴張短債買盤', type: 'derived' },
        { from: 'sec-rule-15c3-1-haircut', to: 'sec-treasury-clearing', label: '同屬 SEC 經紀自營商淨資本與保證金鎖倉微結構監管體系', type: 'reg' },
        { from: 'sec-rule-15c3-1-haircut', to: 'liquidity-coverage-ratio', label: '與銀行體系 SLR/LCR 擴表約束形成體外美債承接互補', type: 'macro' }
    ];

    const ID_ALIAS_MAP = {
        'knl-onchain-rainbow-chart': 'rainbow-chart',
        'knl-onchain-power-law': 'knl-power-law',
        'knl-mvrv-ratio': 'knl-onchain-mvrv-zscore',
        'knl-m2-hedge': 'liquidity-sponge',
        'knl-metcalfe': 'metcalfe-network-effect'
    };

    const TAG_LEGACY_MAP = {
        'assets': 'web3',
        'fi': 'web3',
        'scaling': 'web3',
        'onchain': 'web3',
        'security': 'web3',
        'culture': 'web3',
        'trading': 'microstructure',
        'infra': 'ai-infra',
        'app': 'ai-infra',
        'core': 'mental-model',
        'cycle': 'macro'
    };

    class CoreKnowledgeRepository {
        constructor() {
            this._categories = {
                'macro': '宏觀與大宗商品 (Macro & Commodities)',
                'credit': '私募信貸與信用週期 (Credit & Shadow Banking)',
                'ai-infra': 'AI 算力、能源與代理經濟 (AI Infra & Agents)',
                'web3': '加密資產與鏈上生態 (Crypto & Web3)',
                'mental-model': '心智模型與認知科學 (Mental Models & Neuro)',
                'microstructure': '市場微結構與交易賽局 (Microstructure & Trading)',
                'valuation': '企業估值與資本配置 (Valuation & Corp Finance)',
                'risk': '風險管理與系統傳染 (Risk & Contagion)',
                'reg': '監管政策與市場制度 (Regulation & Policy)'
            };
            this._idAliasMap = ID_ALIAS_MAP;
            this._tagLegacyMap = TAG_LEGACY_MAP;
        }

        getById(id) {
            if (!id) return undefined;
            const resolvedId = ID_ALIAS_MAP[id] || id;
            return _knowledgeData.find(item => item.id === resolvedId)
                || _knowledgeData.find(item => item.link === `knowledge/${resolvedId}.html`);
        }

        get all() {
            return _knowledgeData;
        }

        get links() {
            return _knowledgeLinks;
        }

        get categories() {
            return this._categories;
        }

        getByCategory(category) {
            if (category === 'all') return _knowledgeData;
            const resolvedTag = this._categories[category] ? category : (TAG_LEGACY_MAP[category] || category);
            return _knowledgeData.filter(item => item.tag === resolvedTag);
        }

        /**
         * Get graph topology representation (Nodes & Edges) for Force-Directed Knowledge Graph
         * Integrates tech-data-architecture.md & tech-graphify-guide.md standards.
         */
        getGraphTopology() {
            const nodes = [];
            const edges = [];
            const nodeSet = new Set();

            // 1. Add Category Nodes
            Object.entries(this._categories).forEach(([catId, catLabel]) => {
                const categoryNodeId = `cat-${catId}`;
                nodes.push({
                    id: categoryNodeId,
                    label: catLabel,
                    type: 'Category',
                    category: catId,
                    weight: 20
                });
                nodeSet.add(categoryNodeId);
            });

            // 2. Add Concept (Knowledge Card) Nodes
            _knowledgeData.forEach(item => {
                const conceptId = item.id;
                nodes.push({
                    id: conceptId,
                    label: item.title,
                    type: item.subtag === 'onchain' ? 'Metric' : 'Concept',
                    category: item.tag || 'mental-model',
                    subtag: item.subtag || null,
                    desc: item.desc || '',
                    summary: item.summary || '',
                    link: item.link || '',
                    relatedArticleId: item.relatedArticleId || null,
                    weight: 12
                });
                nodeSet.add(conceptId);

                // Category -> Concept Edge
                if (item.tag && this._categories[item.tag]) {
                    edges.push({
                        source: `cat-${item.tag}`,
                        target: conceptId,
                        relation: 'defines',
                        weight: 1.0
                    });
                }

                // Article Link Edge (if relatedArticleId exists)
                if (item.relatedArticleId) {
                    const articleNodeId = `art-${item.relatedArticleId}`;
                    if (!nodeSet.has(articleNodeId)) {
                        nodes.push({
                            id: articleNodeId,
                            label: item.relatedArticleId,
                            type: 'Article',
                            category: item.tag || 'mental-model',
                            weight: 10
                        });
                        nodeSet.add(articleNodeId);
                    }
                    edges.push({
                        source: articleNodeId,
                        target: conceptId,
                        relation: 'mentions',
                        weight: 0.8
                    });
                }
            });

            // 3. Add Explicit Directed Edges from _knowledgeLinks
            _knowledgeLinks.forEach(link => {
                if (nodeSet.has(link.from) && nodeSet.has(link.to)) {
                    edges.push({
                        source: link.from,
                        target: link.to,
                        relation: link.type || 'relatedTo',
                        label: link.label || '',
                        weight: 0.6
                    });
                }
            });

            return { nodes, edges };
        }

        /**
         * Get 1st-degree neighbors for a specific node ID (for AI Sub-graph Insight)
         */
        getRelatedGraphNeighbors(nodeId) {
            const topology = this.getGraphTopology();
            const targetNode = topology.nodes.find(n => n.id === nodeId);
            if (!targetNode) return { node: null, neighbors: [], connectedEdges: [] };

            const connectedEdges = topology.edges.filter(e => e.source === nodeId || e.target === nodeId);
            const neighborIds = new Set(connectedEdges.map(e => e.source === nodeId ? e.target : e.source));
            const neighbors = topology.nodes.filter(n => neighborIds.has(n.id));

            return { node: targetNode, neighbors, connectedEdges };
        }
    }

    global.CoreKnowledgeRepository = new CoreKnowledgeRepository();

    if (typeof window !== 'undefined') {
        window.CoreKnowledgeRepository = global.CoreKnowledgeRepository;
    }

})(window);
