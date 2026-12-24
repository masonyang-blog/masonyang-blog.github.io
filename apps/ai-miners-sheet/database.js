/**
 * AI 礦企核心數據對標總表 - 專屬獨立資料庫 (SSOT)
 * 
 * 檔案說明：
 * 本檔案為「AI 礦企核心數據對標總表工作站」的唯一核心數據源。
 * 格式為標準 JavaScript 物件陣列，支援直接在瀏覽器以 <script src="database.js"> 零編譯載入。
 * 更新基準：2026/12/21 (DB_VERSION = "2026.12.21"｜股價採 12/18 收盤 × 12/20 交付與合約核對)
 * 
 * 欄位定義說明 (Schema):
 * - ticker: 股票代號 (例: "BTBT")
 * - name: 公司全名與品牌別稱
 * - exchange: 上市交易所 (例: "NASDAQ")
 * - modelCategory: 商業模式分類代碼 ("Neocloud" | "Wholesale" | "Turnkey" | "PowerReserve")
 * - businessModel: 轉型商業模式詳細說明
 * - price: 當前現價 (USD)
 * - shares: 發行股數 (單位: 百萬股, M)
 * - marketCap: 總市值 (單位: 10億美元, $B)
 * - netDebt: 淨負債 (單位: 百萬美元, $M，負值代表淨現金)
 * - ev: 企業價值 Enterprise Value (單位: 10億美元, $B)
 * - beta: 貝他值 (6個月/1年市場波動敏感度)
 * - targetPrice: 法人共識目標價 (USD)
 * - upside: 隱含潛在漲幅 (百分比 %)
 * - range52w: 52週股價區間 (字串)
 * - opMw: 目前已營運帶電容量 (單位: MW)
 * - pipelineMw: 總規劃儲備管線電力 (單位: MW)
 * - contractedMw: 已簽訂 HPC/AI 租賃或專用容量 (單位: MW)
 * - deliveredMw: 已交付／實際計費 HPC/AI 容量 (單位: MW，2026/12/21 MVP 新增)
 * - hpcSplit: HPC/AI 業務／簽約管線佔比 (百分比 %)
 * - evMw: 企業價值除以營運電力倍數 (單位: $M / MW)
 * - facilities: 核心數據中心園區與地理位置
 * - energization: 變電站接入與通電進度時程
 * - cod: 商轉投產預計日期 (Commercial Operation Date)
 * - majorClients: 主要合作夥伴與科技巨頭租戶
 * - contracts: 標誌性在手合約、租賃協議細節與高風險警訊
 * - backlogValue: 在手合約確定總價值 (單位: 10億美元, $B)
 * - backlogText: 在手合約顯示字串 (例: "$35.4B")
 * - contractRatio: 產能或在手合約鎖定比例與交付兌現率
 * - yoy: 營收年增率 (百分比 %，負值為衰退)
 * - revenueHistory: 近四季季度營收趨勢 [Q-3, Q-2, Q-1, 最新季] (單位: $M)
 * - capexHistory: 近四季資本支出 CapEx 趨勢 [Q-3, Q-2, Q-1, 最新季] (單位: $M)
 * - latestEpsActual: 最新季度實際 EPS (USD)
 * - latestEpsEst: 最新季度市場預估 EPS (USD)
 * - epsSurprise: EPS 驚喜率 (百分比 %)
 * - colorBadge: 標籤視覺識別色彩 ("teal" | "cyan" | "amber" | "indigo" | "emerald" | "purple" | "rose")
 */

const DB_VERSION = "2026.12.21";

const DEFAULT_MINERS_DATA = [
  {
    ticker: "HUT",
    name: "Hut 8 Corp.",
    exchange: "NASDAQ",
    modelCategory: "Wholesale",
    businessModel: "獲 $7.5B 項目融資，超大型 AI 機房批發",
    price: 63.91,
    shares: 112,
    marketCap: 7.67,
    netDebt: 7503,
    ev: 15.17,
    beta: 5.93,
    targetPrice: 124.04,
    upside: 94.1,
    range52w: "$31.67 - $140.80",
    opMw: 1070,
    pipelineMw: 8929,
    contractedMw: 1149,
    deliveredMw: 0,
    hpcSplit: 12.9,
    evMw: 14.18,
    facilities: "德州 Nueces Beacon Point (1,000 MW Gross / 704 IT MW)；路易斯安那 River Bend (330 MW Gross / 245 IT MW，可擴至 1 GW)；12/01 自建園區 ~200 MW 公用電力 (支撐總公用電 1,530 MW)",
    energization: "Beacon Point: AEP 1 GW 併網審批就位；River Bend: Entergy LA 專案變電所建設中 (330 MW 供電配額)",
    cod: "尚未開始交付 (0 MW)；首座 River Bend 機房與 12/01 自建園區目標 2027 Q2 交付；Beacon Point 預計 2027 Q3 首批交付、2028 年全期滿載",
    majorClients: "前沿 AI 實驗室 (18年$7.2B自建), Fluidstack (River Bend), 高投資級客戶 (Beacon Point)",
    contracts: "Beacon Point: 雙份 352 MW 租約基礎總值 $19.6B；River Bend: 15年期 $7.0B 長約 (Google 信用擔保)；12/01 新簽 18年期 $7.2B 自建約 (~200 MW 公用電)；[口徑提醒] GAAP 淨負債未扣 ~$6.44B 受限現金與短期投資 (實質 EV 約 $8.73B)",
    backlogValue: 35.4,
    backlogText: "$35.4B (基礎租期; 949MW IT + 12/01 自建 200MW 電力)",
    contractRatio: "已簽約 949 MW IT + ~200 MW 公用電力 (按總公用電 1,530 MW EV/MW $9.92M；目前交付 0 MW)",
    yoy: -14.9,
    revenueHistory: [38, 45, 58, 72],
    capexHistory: [120, 180, 220, 250],
    latestEpsActual: -0.04,
    latestEpsEst: -0.09,
    epsSurprise: 55.6,
    colorBadge: "emerald"
  },
  {
    ticker: "RIOT",
    name: "Riot Platforms, Inc.",
    exchange: "NASDAQ",
    modelCategory: "Wholesale",
    businessModel: "批發機房地主 (零 GPU 折舊，純收高額 NOI)",
    price: 18.39,
    shares: 295,
    marketCap: 6.9,
    netDebt: 21,
    ev: 6.92,
    beta: 3.77,
    targetPrice: 32.89,
    upside: 78.8,
    range52w: "$11.50 - $30.32",
    opMw: 1100,
    pipelineMw: 2500,
    contractedMw: 1151,
    deliveredMw: 25,
    hpcSplit: 46.0,
    evMw: 6.29,
    facilities: "德州 Rockdale AI 園區 (700 MW Gross / 241 IT MW)；德州 Corsicana (Project Ditto 1 GW 架構 / 910 IT MW 供電土地三網租約專用園區)",
    energization: "Rockdale: 700 MW 變電所全面運作；Corsicana: 400 MW 變電已通電，擴建推進中",
    cod: "Rockdale: AMD 25 MW 已交付商轉 (Anthropic/前沿實驗室 191 MW 2027 年底)；Corsicana 910 MW: 2027/09 起分三批交付至 2028/07",
    majorClients: "前沿 AI 實驗室 (Corsicana 910MW + Rockdale 191MW), AMD (已交付 25MW)",
    contracts: "Corsicana 910 MW 供電土地三網租約 $28.0B (資本密度僅 $6M/IT MW、NOI 利潤率 99%、展期至 $54.0B)；Rockdale 191 MW $9.1B + AMD；全板塊財務最穩健 (近乎零淨負債，年初以來售出 20,264 BTC)",
    backlogValue: 38.0,
    backlogText: "$38.0B ~ $70.1B (Corsicana 910MW $28B + Rockdale 191MW + AMD)",
    contractRatio: "1,151 MW 關鍵 IT 負載 100% 簽約 (已交付 25 MW，兌現率 2.2%)",
    yoy: 0.7,
    revenueHistory: [78, 92, 118, 145],
    capexHistory: [55, 85, 110, 140],
    latestEpsActual: 0.14,
    latestEpsEst: 0.08,
    epsSurprise: 75.0,
    colorBadge: "cyan"
  },
  {
    ticker: "IREN",
    name: "IREN Limited",
    exchange: "NASDAQ",
    modelCategory: "Neocloud",
    businessModel: "垂直整合 Neocloud (自購 GPU + 超大租賃)",
    price: 14.18,
    shares: 195,
    marketCap: 6.02,
    netDebt: 6694,
    ev: 12.71,
    beta: 4.42,
    targetPrice: 49.24,
    upside: 247.2,
    range52w: "$12.06 - $70.71",
    opMw: 560,
    pipelineMw: 5000,
    contractedMw: 300,
    deliveredMw: 93,
    hpcSplit: 6.0,
    evMw: 22.7,
    facilities: "德州 4 案共 3.2 GW 獲最終 ERCOT Batch Zero 基載認定：Sweetwater 1 (1.4 GW)、Sweetwater 2 (0.6 GW)、Childress (0.6 GW，另補件申請 +0.15 GW)、Roscoe (0.6 GW)；加拿大 Mackenzie 等",
    energization: "12/18 德州 4 專案共 3.2 GW 獲最終 ERCOT Batch Zero 基載認定；Childress 變電所全面運作中",
    cod: "AI Cloud 計畫規模約 300 MW IT (9/30 已營運 93 MW)；12/17 Mackenzie 上線；>$4B ARR 達標時程微調至 2027/01-02",
    majorClients: "微軟 (Microsoft), NVIDIA, 前沿 AI 實驗室等 15 家客戶",
    contracts: "微軟 5 年 ~$9.7B (佔營收積壓 ~47%) + NVIDIA 等 15 家客戶；>$4B ARR 全額簽約；Q1 FY27 AI Cloud 季增 182% 至 $200M；[口徑提醒] GAAP 淨負債未扣 $2.21B 流動受限現金 (實質 EV 約 $10.51B)",
    backlogValue: 20.3,
    backlogText: "$20.3B 營收積壓 (微軟 5 年 ~$9.7B 佔 ~47%; >$4B ARR 全額簽約)",
    contractRatio: "300 MW IT 雲端計畫全額簽約 (已營運 93 MW，兌現率 31.0%)",
    yoy: -5.1,
    revenueHistory: [65, 88, 128, 165],
    capexHistory: [95, 140, 195, 240],
    latestEpsActual: 0.16,
    latestEpsEst: 0.11,
    epsSurprise: 45.5,
    colorBadge: "purple",
    projectUrl: "../../project/iren.html",
    deepValuation: {
      reportSource: "doc/draft/IREN Financial Valuation Metrics.md",
      unitEconomics: {
        msftRevenuePerMwYear: 9.70, // $M/MW/yr
        msftUnitPricePerKwMonth: 808.33, // $/kW/month
        nvdaRevenuePerMwYear: 11.33, // $M/MW/yr
        nvdaUnitPricePerKwMonth: 944.44, // $/kW/month
        wholesaleBenchmarkMwYear: "1.80 - 2.10", // $M/MW/yr (市場基準)
        contractStructure: "Take-or-Pay 固定費率算力服務 (GPU Cloud Fixed ARR)，無單方面終止權",
        rentEscalator: "5年期平攤固定年費 (Straight-line Fixed Fee)；儲備管線批發意向具 2.0%~3.0% 年遞增條款",
        btcDirectElectricityCostPerBtc: "20,000 - 26,259", // $/BTC
        btcAllInCashCostPerBtc: "29,000 - 31,000", // $/BTC
        btcAllInGaapCostPerBtc: "41,000 - 45,000", // $/BTC
        btcPowerTariff: "Childress 實質淨電價 0.031 - 0.033 $/kWh；能效比 15.0 J/TH",
        btcHodlStrategy: "嚴格執行 No-HODL 當日 100% 變現，資產負債表零持幣"
      },
      capexBreakdown: {
        tier3DlcBuildCostPerMw: "6.00 - 7.00", // $M/MW (中值 6.50)
        tier3DlcTotalInvestment: "1.2 - 1.4", // $B (200 MW Horizon 1-4)
        gpuServerHardwareCostPerMw: 29.05, // $M/MW (NVIDIA GB300)
        gpuHardwareTotalDeal: 5.81, // $B (Dell Technologies 採購協議)
        asicRetrofitCostPerMw: "1.50 - 2.50", // $M/MW (礦場改裝低階/空冷)
        msftCashPrepaymentPct: 20.0, // % ($1.94B 現金預付款)
        msftPrepaymentAmount: 1.94, // $B
        projectDebtFinancing: 3.65, // $B (高盛/摩根大通牽頭，投資級評等)
        externalNonDilutivePct: 96.2, // % (預付款+專案債涵蓋硬體 96.2%)
        irenSelfFundedHardwarePct: 3.8, // % ($2.2 億美元)
        future12To24mTotalCapexGuidance: "6.5 - 7.5", // $B
        prepaymentAccounting: "ASC 606 記入合約負債 (遞延收入)，商轉日起 5 年 (60 個月) 直線均勻確認為 GAAP 營收"
      },
      marginsAndOpex: {
        aiCloudProjectEbitdaMargin: 85.0, // % (NOI 利潤率)
        aiCloudAnnualCashEbitda: 1.65, // $B (微軟合約全功率投產後)
        aiCloudGaapOperatingMargin: "22% - 28%", // % (扣除約 60% 折舊後)
        realPowerCost: "3.1 - 3.3 ¢/kWh (ERCOT 長期購電 PPA + 負載響應 ERS 回售電網利潤對沖)",
        powerPassThroughMechanics: "非純託管，採 AI Cloud 全包模式，電費內含於算力收費並由長期 PPA 鎖定",
        quarterlyCashSga: "2,500 萬 - 3,000 萬美元 (年化 1.0 - 1.2 億美元)",
        quarterlySbc: "800 萬 - 1,200 萬美元 (非現金股權激勵)",
        btcCashGrossMargin: "52% - 56% (BTC $60k-$68k) / 68%+ (BTC >$90k)",
        btcGaapGrossMargin: "-15% 至 10% (ASIC 3 年加速折舊與轉型減損)"
      },
      depreciationPolicy: {
        land: "不折舊 (永久持有，100% 殘值)",
        buildings: "20 年直線法 (0% 殘值)",
        substationsAndGrid: "10 至 20 年直線法 (廠房及附屬電力設施)",
        coolingAndPowerEquipment: "3 至 10 年直線法 (UPS、冰水機組、DLC)",
        gpuHardware: "5 年直線法 (配合微軟 5 年合約週期，每年折舊 ~$1.16B)",
        asicMiners: "3 至 4 年直線法 (淘汰時一次性認列減損)",
        annualProjectDnaImpact: ">12.3 億美元/年 (Horizon 1-4 硬體 + 機房折舊合計)",
        accountingImpactSummary: "典型資本密集型特徵：營運現金流 (OCF) 極度充沛，但帳面因巨額硬體折舊而壓低 GAAP 淨利潤"
      },
      capitalStructure: {
        convertibleNotes2029: "$5.50 億 (票面 3.50%，到期 2029.06，轉換溢價 30%，Capped Call 上限 $20.98)",
        convertibleNotes2030: "$4.00 億 (票面 3.25%，到期 2030.12，轉換溢價 30%，Capped Call 上限 $25.86)",
        convertibleNotes2033: "$30.00 億 (票面 1.00%，到期 2033.12，轉換價 $73.07，Capped Call 上限 $110.30 消除翻倍內稀釋)",
        microsoftUsPrivatePlacement: "$21.00 億 (固定利率 SOFR+2.13%，Fitch A / DBRS A(low) 投資級，微軟合約質押)",
        microsoftDdtlLoan: "$15.50 億 (浮動利率 SOFR+2.25%，利率交換避險綜合借貸成本 6.00%)",
        blendedProjectCapitalCost: "3.31% (結合微軟預付款後專案全包加權資金成本)",
        hardwareLtc: "62.8% 專案貸款 / 計入預付款達 96.2%",
        lockboxWaterfall: "受託銀行控制閉鎖帳戶 (Cash Sweep Lockbox)，依瀑布優先支應現場電費、3-6 個月 DSRA 準備金與本息，超額 FCF 始回流母公司",
        cashAndLiquidity: "$18 億 - $26 億美元 (母公司現金與受限現金)",
        undrawnCreditLine: "$15.5 億美元 (DDTL 未提領額度)",
        fullyDilutedShares: "4.232 億股 (普通股 3.318 億 + 可轉債及股權激勵稀釋)",
        nvdaWarrant: "3,000 萬股認股權證 (5年期，行權價 $70.00/股，潛在權益資金 $21 億)",
        atmRemainingCapacity: "約 5 億美元未執行額度"
      },
      codMilestones: [
        { period: "2025 年底", billableMw: "380 - 510 MW", sites: "Childress 早期 + 加拿大 (160 MW)", category: "BTC 挖礦 (23-31 EH/s) + 早期 GPU", note: "啟動 ASIC 機架清退騰挪" },
        { period: "2026 Q2", billableMw: "560 MW", sites: "Horizon 1 (50 MW 液冷) + Mackenzie", category: "首批 50 MW AI 雲端商轉", note: "Sweetwater 1 號 1.4 GW 變電站通電" },
        { period: "2026 Q3", billableMw: "610 MW", sites: "Horizon 2 (50 MW 液冷) 交付", category: "AI 雲端營收佔比跨越 50%", note: "微軟第二批 GB300 集群驗收；ARR 突破 $1.2B - $1.5B" },
        { period: "2026 Q4", billableMw: "710 MW", sites: "Horizon 3 & 4 (各 50 MW) 交付", category: "微軟 200 MW 全面商轉，480 MW AI 專用", note: "淘汰最後 ASIC；鎖定 $1.94B ARR，全公司簽約 ARR 達 $3.7B - $4.4B" },
        { period: "2027 H1", billableMw: "950 MW", sites: "Childress Horizon 5-6 + Sweetwater 1 號初期", category: "AI Cloud (GB300 / B200 / Vera Rubin)", note: "啟動 NVIDIA 60 MW 氣冷合約及後續批發租賃" },
        { period: "2027 年底", billableMw: "1,210 MW", sites: "Sweetwater 1 號擴建投產", category: "超大規模 AI 運算中心群", note: "總營運容量突破 1.2 GW，年化營收挑戰 $8B - $10.7B" }
      ],
      fcfBreakevenPoint: "預估於 CY2027 Q3~Q4 迎來全包自由現金流 (FCF) 實質轉正拐點 (受惠於 200 MW 全功率運轉每年 ~$1.65B 淨現金流入與外部硬體墊付告一段落)",
      dcfDrivers: {
        wacc: { base: "8.5% - 9.2%", bull: "7.8%", bear: "10.5%", source: "投資級專案債降低總體加權資本成本" },
        gpuCloudNetRevenuePerMw: { base: "$9.70M / MW / 年", bull: "$11.33M", bear: "$8.50M", source: "微軟 / NVIDIA 合約換算" },
        tier3DlcBuildCapEx: { base: "$6.50M / MW", bull: "$6.00M", bear: "$7.00M", source: "Childress 官方指引 ($6-7M/MW)" },
        gb300HardwarePerMw: { base: "$29.05M / MW", bull: "$27.00M", bear: "$31.00M", source: "Dell 58.1 億美元採購合約" },
        msftCustomerPrepaymentRate: { base: "20.0% ($1.94B)", bull: "20.0%", bear: "15.0%", source: "合約條款明定" },
        aiCloudEbitdaMargin: { base: "85.0%", bull: "88.0%", bear: "80.0%", source: "華爾街共識與 PPA 電費鎖定模型" },
        quarterlyCashSga: { base: "$2,500 萬", bull: "$2,000 萬", bear: "$3,500 萬", source: "除外非現金 SBC 歷史申報" },
        btcDirectPowerCost: { base: "$26,000 / BTC", bull: "$20,000", bear: "$32,000", source: "Childress 3.3¢/kWh 淨電價" },
        buildingDepreciationYears: { base: "20 年 (直線法)", bull: "25 年", bear: "15 年", source: "SEC 10-K 會計政策" },
        gpuHardwareDepreciationYears: { base: "5 年 (直線法)", bull: "5 年", bear: "3 年", source: "配合合約週期與晶片迭代" },
        projectDebtInterestRate: { base: "6.00%", bull: "5.50%", bear: "6.50%", source: "Fitch A / DBRS A(low) 私募定價" },
        convertibleDebtCoupon: { base: "1.35% (加權)", bull: "1.00%", bear: "2.50%", source: "$30 億 1% 債券主導" },
        fullyDilutedSharesCount: { base: "4.23 億股", bull: "3.90 億股", bear: "4.60 億股", source: "含 NVDA 30M 認股權證與可轉債" }
      }
    }
  },
  {
    ticker: "WULF",
    name: "TeraWulf Inc.",
    exchange: "NASDAQ",
    modelCategory: "Wholesale",
    businessModel: "零碳水電/核電批發託管 (Google 信用支持，客戶自備晶片)",
    price: 11.24,
    shares: 395,
    marketCap: 5.64,
    netDebt: 3656,
    ev: 9.3,
    beta: 4.24,
    targetPrice: 23.8,
    upside: 111.7,
    range52w: "$9.51 - $29.84",
    opMw: 340,
    pipelineMw: 2500,
    contractedMw: 839,
    deliveredMw: 270,
    hpcSplit: 33.6,
    evMw: 27.34,
    facilities: "紐約州 Lake Mariner (零碳水電/核電直連，CB-1~4 已收租 270 MW)；肯塔基州 Hawesville Anthropic 園區 (401 MW)",
    energization: "Lake Mariner 345 kV 直連運作中；12/16 交付 168 MW CB-4；肯塔基園區推進 $5.25B 專案融資建設",
    cod: "12/16 交付 168 MW CB-4 推升已收租容量至 270 MW (年化租金 ~$500M)；CB-5 目標 2027 Q1 交付",
    majorClients: "Anthropic (肯塔基 401MW), Fluidstack (Lake Mariner, Google 擔保), Core42 (60MW)",
    contracts: "Anthropic 肯塔基 401 MW ~$19B + Fluidstack (Lake Mariner, Google 擔保) + Core42 (60 MW)；[高風險警訊] 12/15-16 推進 $5.25B 高收益債興建肯塔基園區 (Anthropic 分擔部分債息 + Google 擔保)，期後負債將大幅入表；Q3 含受限現金總流動性 $2.4B",
    backlogValue: 25.7,
    backlogText: "$25.7B ~ $44.0B (Anthropic 肯塔基 $19B + Lake Mariner Fluidstack/Core42)",
    contractRatio: "839 MW IT 已簽約 (12/16 已交付 270 MW，兌現率 32.2%；期後 +$5.25B 新債警訊)",
    yoy: 50.7,
    revenueHistory: [36, 48, 62, 85],
    capexHistory: [45, 78, 115, 165],
    latestEpsActual: 0.05,
    latestEpsEst: 0.03,
    epsSurprise: 66.7,
    colorBadge: "emerald",
    deepValuation: {
      reportSource: "doc/draft/AI Data Center Project Updates.md",
      unitEconomics: {
        fluidstackRevenuePerMwYear: 1.86, // $M/MW/yr
        fluidstackUnitPricePerKwMonth: 155.00, // $/kW/month
        wholesaleBenchmarkMwYear: "1.80 - 2.10", // $M/MW/yr (市場基準)
        contractStructure: "15年期 Take-or-Pay 批發租賃 (Triple-Net / NNN)，由 Google 提供 $1.73B 信用擔保 (Credit Backstop)",
        rentEscalator: "固定 15 年期，具備年化 2.5% 通膨與營運成本指數化遞增條款",
        btcDirectElectricityCostPerBtc: "19,500 - 23,000", // $/BTC
        btcAllInCashCostPerBtc: "27,500 - 30,000", // $/BTC
        btcPowerTariff: "Lake Mariner 零碳水電/核電實質淨電價 0.032 - 0.035 $/kWh",
        btcHodlStrategy: "逐步壓降比特幣算力佔比，全面轉向高確定性 AI 機房租金現金流"
      },
      capexBreakdown: {
        tier3DlcBuildCostPerMw: "4.50 - 5.50", // $M/MW
        tier3DlcTotalInvestment: "1.6 - 2.0", // $B (Lake Mariner 全期 DLC 機房建設)
        retrofitDlcBuildCostPerMw: "2.20 - 3.00", // $M/MW (既有建物改造)
        googleCreditBackstop: 1.73, // $B (Google 信用履約擔保額度)
        projectDebtFinancing: 3.20, // $B (2025 年發行 7.75% 綠色專案優先債)
        externalNonDilutivePct: 90.0, // % (專案債+客戶信用覆蓋率)
        terawulfSelfFundedPct: 10.0 // %
      },
      marginsAndOpex: {
        wholesaleColocationNoiMargin: 88.5, // %
        aiCloudProjectEbitdaMargin: 82.0, // %
        realPowerCost: "0.034 $/kWh (91% 零碳水電與核電混合)",
        annualizedNoiContribution: "$670M / 年 (滿載 360 MW IT 規模)"
      },
      depreciationPolicy: {
        buildingDepreciationYears: 30,
        coolingAndPowerYears: 20,
        miningRigDepreciationYears: 3
      },
      capitalStructure: {
        cashAndEquivalents: 0.18, // $B
        totalDebt: 0.39, // $B
        convertibleNotesCoupon: "2.75%",
        marketCap: 4.49, // $B
        dilutedShares: 395 // M
      },
      codMilestones: [
        { period: "2025 Q4", billableMw: "102 MW", sites: "Lake Mariner CB-3", category: "Commercial", note: "首期 102 MW IT 負載正式通電商轉，交付 Fluidstack" },
        { period: "2026 Q2", billableMw: "128 MW", sites: "Lake Mariner CB-4", category: "Testing", note: "第二期 128 MW DLC 高密度機房調試並啟動分期點交" },
        { period: "2026 Q4", billableMw: "130 MW", sites: "Lake Mariner CB-5", category: "Construction", note: "第三期 130 MW 液冷擴建滿載交付，達成 360 MW 全面商轉" },
        { period: "2027 H1", billableMw: "401 MW", sites: "Justified 園區", category: "Planning", note: "Anthropic 401 MW 超大型園區首期工程破土開工" }
      ],
      dcfDrivers: {
        wacc: { base: "8.5%", bull: "7.8%", bear: "9.8%", source: "Google 信用擔保顯著壓降折現率與融資成本" },
        terminalMultiple: { base: "18.0x", bull: "22.0x", bear: "14.0x", source: "對標數位基礎設施 REIT 退出倍數 (Equinix / Digital Realty)" },
        fluidstackLeaseRatePerKw: { base: "$155", bull: "$175", bear: "$135", source: "15 年期 NNN 長期批發託管平均月租金" },
        googleCreditGuaranteeAmount: { base: "$1.73B", bull: "$2.50B", bear: "$1.20B", source: "Google 提供之流動性與最低租金收繳法定擔保額度" }
      }
    }
  },
  {
    ticker: "CORZ",
    name: "Core Scientific, Inc.",
    exchange: "NASDAQ",
    modelCategory: "Turnkey",
    businessModel: "代工託管 Turnkey (CoreWeave 出資補貼 CapEx)",
    price: 11.96,
    shares: 275,
    marketCap: 3.85,
    netDebt: 3600,
    ev: 7.45,
    beta: 5.45,
    targetPrice: 27.24,
    upside: 127.8,
    range52w: "$11.20 - $30.46",
    opMw: 1250,
    pipelineMw: 1250,
    contractedMw: 1120,
    deliveredMw: 485,
    hpcSplit: 89.6,
    evMw: 5.96,
    facilities: "北卡 Marble、德州 Denton / Pecos / Austin 及奧克拉荷馬 Muskogee 五大基地 (跨 5 站點合計 1,120 MW IT)",
    energization: "CoreWeave 590 MW 變電所就緒 (485 MW 已實際計費)；AMD / Neocloud 跨 5 站點 530 MW 推進中",
    cod: "CoreWeave 已計費 485 MW 穩居全產業第一；AMD 與 Neocloud 530 MW IT 2027 H1 起分批交付至 2028 年底",
    majorClients: "CoreWeave (590MW, 已計費 485MW), AMD 與 AMD 背書之 Neocloud (跨 5 站點合計 530MW)",
    contracts: "CoreWeave 12年 ~$10.2B (590 MW) + 10-Q 確認 AMD 與 AMD 背書 Neocloud 15年 >$14B (530 MW IT)；Q3 代管營收 $215.4M (佔比 92.5%)、調整後 EBITDA 利潤率 57%",
    backlogValue: 24.2,
    backlogText: "$24.2B+ (CoreWeave 590MW ~$10.2B + AMD/Neocloud 530MW >$14B)",
    contractRatio: "1,120 MW IT 鎖定 (已計費 485 MW，兌現率 43.3% 居冠)",
    yoy: 187.0,
    revenueHistory: [120, 145, 178, 215],
    capexHistory: [45, 58, 72, 85],
    latestEpsActual: 0.12,
    latestEpsEst: 0.08,
    epsSurprise: 50.0,
    colorBadge: "indigo"
  },
  {
    ticker: "APLD",
    name: "Applied Digital Corporation",
    exchange: "NASDAQ",
    modelCategory: "Turnkey",
    businessModel: "代工託管 Turnkey (Macquarie $5B 融資支持，CoreWeave 旗艦租戶)",
    price: 12.27,
    shares: 298,
    marketCap: 3.71,
    netDebt: 3530,
    ev: 7.24,
    beta: 5.57,
    targetPrice: 50.35,
    upside: 310.4,
    range52w: "$13.12 - $50.73",
    opMw: 500,
    pipelineMw: 2200,
    contractedMw: 1560,
    deliveredMw: 300,
    hpcSplit: 70.9,
    evMw: 14.48,
    facilities: "北達科他州 Ellendale (Polaris Forge 1：已營運 250 MW)；Polaris Forge 2 (已就緒 50 MW)；Delta Forge 1 (Meta) 等總儲備 2.2 GW",
    energization: "12/16 Polaris Forge 2 再交付 25 MW 就緒，年底達成 300 MW 營運/就緒目標",
    cod: "已交付 300 MW (PF1 250 MW + PF2 50 MW)；其餘已簽約容量 2027–2028 年分批交付",
    majorClients: "Meta Platforms (Delta Forge 1), CoreWeave, 投資級 Hyperscalers, NVIDIA",
    contracts: "精校簽約 1,560 MW IT (75% 投資級客戶)，基礎合約 $41.1B，單位合約 EV ($4.64M/MW) 全場最低；[高風險警訊] 12/10 另定價 $1.49B (8.5%) 私募債，12 月賣方新目標價已收斂至 $18~$27 (遠低於全市場均值 $50.35)",
    backlogValue: 41.1,
    backlogText: "$41.1B (簽約 1,560MW IT; 75% 投資級客戶; 12/16 已交付 300MW)",
    contractRatio: "1,560 MW IT 已簽約 (12/16 已交付 300 MW，兌現率 19.2%；注意目標價落差)",
    yoy: 322.0,
    revenueHistory: [45, 58, 76, 98],
    capexHistory: [85, 110, 145, 185],
    latestEpsActual: -0.02,
    latestEpsEst: -0.06,
    epsSurprise: 66.7,
    colorBadge: "indigo",
    deepValuation: {
      reportSource: "doc/draft/AI Data Center Project Updates.md",
      unitEconomics: {
        coreweaveRevenuePerMwYear: 1.83, // $M/MW/yr
        coreweaveUnitPricePerKwMonth: 152.78, // $/kW/month
        wholesaleBenchmarkMwYear: "1.80 - 2.10", // $M/MW/yr (市場基準)
        contractStructure: "15年期 Take-or-Pay 託管代工合約 (Turnkey Colocation)，CoreWeave 負責伺服器硬體投入",
        rentEscalator: "15年固定基礎租金，附帶每 3 年 3.0% 之階梯式調升條款",
        btcDirectElectricityCostPerBtc: "21,000 - 24,500", // $/BTC
        btcAllInCashCostPerBtc: "29,000 - 32,000", // $/BTC
        btcPowerTariff: "北達科他州風力與電網低成本混合電價 0.035 - 0.038 $/kWh",
        btcHodlStrategy: "全面將傳統託管礦場升級為高效能 HPC 機房，徹底脫離加密貨幣波動"
      },
      capexBreakdown: {
        tier3DlcBuildCostPerMw: "5.50 - 6.50", // $M/MW
        tier3DlcTotalInvestment: "2.2 - 2.6", // $B (Ellendale 400 MW DLC 總機房投資)
        macquarieFacilityAmount: 5.0, // $B (Macquarie 永續特別股融資額度)
        projectDebtFinancing: 2.20, // $B (資產層級專案抵押貸款)
        externalNonDilutivePct: 95.0, // % (Macquarie 融資大幅免除母公司股權稀釋)
        apldSelfFundedPct: 5.0 // %
      },
      marginsAndOpex: {
        wholesaleColocationNoiMargin: 85.0, // %
        aiCloudProjectEbitdaMargin: 80.5, // %
        realPowerCost: "0.036 $/kWh (低溫極寒氣候具備自然冷卻 PUE 1.15 優勢)",
        annualizedNoiContribution: "$730M / 年 (400 MW CoreWeave 滿載)"
      },
      depreciationPolicy: {
        buildingDepreciationYears: 30,
        coolingAndPowerYears: 20,
        miningRigDepreciationYears: 3
      },
      capitalStructure: {
        cashAndEquivalents: 0.15, // $B
        totalDebt: 0.47, // $B
        macquariePreferredEquity: 0.50, // $B
        marketCap: 4.69, // $B
        dilutedShares: 298 // M
      },
      codMilestones: [
        { period: "2025 Q4", billableMw: "100 MW", sites: "Ellendale Building 1", category: "Commercial", note: "首座 100 MW 機房完成電力測試並點交予 CoreWeave" },
        { period: "2026 Q2", billableMw: "150 MW", sites: "Ellendale Building 2", category: "Testing", note: "第二座 150 MW DLC 機房完成高壓變電驗收並開始部署" },
        { period: "2026 Q4", billableMw: "150 MW", sites: "Ellendale Building 3", category: "Construction", note: "第三期 150 MW 擴建交付，達成 CoreWeave 400 MW 全部履約" },
        { period: "2027 H1", billableMw: "600 MW", sites: "Polaris Forge 擴建", category: "Planning", note: "啟動 Polaris Forge 1 GW 後續 600 MW 新期別規劃與招商" }
      ],
      dcfDrivers: {
        wacc: { base: "8.8%", bull: "8.0%", bear: "10.2%", source: "Macquarie 特別股注資降低財務槓桿壓力" },
        terminalMultiple: { base: "17.5x", bull: "21.0x", bear: "13.5x", source: "對標北美超大規模數據中心運營商 (Wholesale Data Center Multiples)" },
        coreweaveLeaseRatePerKw: { base: "$152", bull: "$170", bear: "$130", source: "CoreWeave 15 年期 400 MW 批發託管綜合月租金" },
        macquariePreferredFinancing: { base: "$5.0B", bull: "$5.0B", bear: "$3.5B", source: "Macquarie Asset Management 承諾之專案級別永續融資" }
      }
    }
  },
  {
    ticker: "CIFR",
    name: "Cipher Digital Inc.",
    exchange: "NASDAQ",
    modelCategory: "Wholesale",
    businessModel: "批發機房地主 (客戶自備晶片，零折舊)",
    price: 7.84,
    shares: 315,
    marketCap: 3.58,
    netDebt: 4964,
    ev: 8.54,
    beta: 3.56,
    targetPrice: 22.64,
    upside: 188.8,
    range52w: "$5.65 - $30.14",
    opMw: 540,
    pipelineMw: 3400,
    contractedMw: 454,
    deliveredMw: 18,
    hpcSplit: 13.4,
    evMw: 15.82,
    facilities: "西德州 Black Pearl、Barber Lake、Stingray 三園區 (毛電力 700 MW / 關鍵 IT 約 454 MW)；德州 Colchis 1 GW 基地",
    energization: "12/17 德州 1 GW Colchis 獲最終 ERCOT 基載批核；Black Pearl 345 kV 直連已帶電並交付 18 MW IT",
    cod: "Black Pearl 已交付 18 MW IT；[高風險警訊] Barber Lake 交付延至 2026 Q4–2027 Q1 (須自負前 $359.3M 預算超支)",
    majorClients: "AWS (Black Pearl & Stingray), Fluidstack / AI 實驗室 (Barber Lake, Google 擔保 $1.73B)",
    contracts: "三園區毛電力 700 MW 合計 $16.6B (Barber Lake $9.1B + Black Pearl $5.5B + Stingray $2.0B，預估年均 NOI $864M；按毛電 EV/MW $12.21M)；[高風險警訊] Barber Lake 延遲且須自負前 $359.3M 超支；Pro-forma 淨負債約 $3.1B",
    backlogValue: 16.6,
    backlogText: "$16.6B (700MW 毛電: Barber Lake $9.1B + Black Pearl $5.5B + Stingray $2.0B)",
    contractRatio: "700 MW 毛電力 / 454 MW IT (已交付 18 MW IT，兌現率 4.0%；Barber Lake 超支條款警訊)",
    yoy: -62.8,
    revenueHistory: [42, 48, 56, 65],
    capexHistory: [30, 52, 68, 95],
    latestEpsActual: -0.02,
    latestEpsEst: -0.05,
    epsSurprise: 60.0,
    colorBadge: "cyan"
  },
  {
    ticker: "MARA",
    name: "MARA Holdings, Inc.",
    exchange: "NASDAQ",
    modelCategory: "PowerReserve",
    businessModel: "合資共擔 (出地出電，零 GPU 折舊負擔)",
    price: 4.85,
    shares: 310,
    marketCap: 1.88,
    netDebt: 2133,
    ev: 4.01,
    beta: 5.24,
    targetPrice: 14.85,
    upside: 206.2,
    range52w: "$4.42 - $16.43",
    opMw: 1905,
    pipelineMw: 4500,
    contractedMw: 100,
    deliveredMw: 0,
    hpcSplit: 2.2,
    evMw: 2.11,
    facilities: "俄亥俄 Long Ridge 505 MW 天然氣電廠 (11/30 完成併購，營運電升至 1,905 MW)；Starwood SDV 合資基地；德州 Matagorda 2 GW 管道",
    energization: "11/30 完成收購 Long Ridge 505 MW 天然氣電廠；SDV / Matagorda 推進電網升級",
    cod: "尚未公告大型 AI 租約 (0 MW 交付)；Exaion 逾 30 MW 需求目標 2027 年底交付",
    majorClients: "Starwood Digital Ventures (SDV), Exaion 企業客戶",
    contracts: "11/30 完成併購 Long Ridge 505 MW 電廠；Q3 後售出 13,597 BTC (~$1.1B) 並全額還清 $750M 比特幣質押借款；截至 12/19 仍缺大型 AI 租約落地",
    backlogValue: 0,
    backlogText: "尚未公告大型 AI 租約 (Starwood JV / Exaion 逾 30MW 需求)",
    contractRatio: "尚未簽訂大型 AI 租約 (Exaion 逾 30 MW 洽談，已交付 0 MW)",
    yoy: -35.0,
    revenueHistory: [155, 168, 185, 202],
    capexHistory: [70, 90, 120, 150],
    latestEpsActual: -0.18,
    latestEpsEst: -0.24,
    epsSurprise: 25.0,
    colorBadge: "rose",
    projectUrl: "../../project/mara.html",
    deepValuation: {
      reportSource: "doc/draft/MARA Holdings Financial Modeling Research.md",
      unitEconomics: {
        wholesaleRevenuePerMwYear: "1.68 - 1.92", // $M/MW/yr (Starwood JV 批發託管產值，中值 1.80)
        wholesaleUnitPricePerKwMonth: "140 - 160", // $/kW/month
        gpuCloudRatePerGpuHour: "$1.80 - $2.40 / GPU-hour (Exaion 8卡伺服器年產值 $126k~$168k)",
        contractStructure: "10~15 年 Take-or-Pay 批發託管 (NNN)；Exaion 推進主權雲與企業 AI 推論平台",
        rentEscalator: "每年固定遞增 2.5% ~ 3.0% (或與 CPI-U 掛鉤上限 4.0%)",
        btcDirectElectricityCostPerBtc: "38,690 - 40,047", // $/BTC (Q2 為 $38,690)
        btcAllInCashCostPerBtc: "69,616", // $/BTC (含電力 $38,690 + 現場 O&M $11,108 + 現金 SG&A $19,818)
        btcAllInGaapCostPerBtc: "136,396", // $/BTC (含 Q2 D&A $161.74M 折合每顆 $66,780)
        btcPowerTariff: "自有站點加權電價 $0.04/kWh；Long Ridge 燃氣電廠表後直供成本 <$0.015/kWh (<$15/MWh)",
        btcHodlStrategy: "持幣 35,577 顆 (市值 ~$2.1B-$2.4B，其中 9,270 顆抵押)；處分約 1.5-2.0 萬顆比特幣買回可轉債"
      },
      capexBreakdown: {
        greenfieldDlcBuildCostPerMw: "8.50 - 10.50", // $M/MW (Tier-3 DLC 綠地新建)
        retrofitDlcBuildCostPerMw: "6.50 - 8.00", // $M/MW (既有礦場改裝)
        landAndPowerValuationPerMw: "1.50 - 2.00", // $M/MW (土地變電站作價折抵股權)
        starwoodJvEquityContribution: "以土地變電站實物注資獲 50% 股權，外部工程 CapEx 由專案債與 SDV 支應",
        maraSelfFundedCapexPct: "~0%", // % (合資機房建置母公司額外自籌現金接近 0%)
        tenantImprovementAccounting: "ASC 842 規範：TI 補貼記入遞延收入直線折抵租金；客戶端專屬硬體採淨額沖銷不計入 PP&E",
        future12To24mTotalCapexGuidance: "3.50 - 5.00", // 億美元 (母公司自身預算：Long Ridge 電廠交割、Hannibal 擴建與礦機迭代)
        projectDebtFinancing: "60% - 70% LTC 專案層級非追索權融資"
      },
      marginsAndOpex: {
        starwoodJvNoiMargin: "75% - 85%", // % (合約現金毛利率 / NOI 利潤率)
        starwoodJvAnnualNetNoi: "5,000 萬 - 1.0 億美元", // 200 MW 專案穩定後歸屬 MARA 50% 股權
        yieldOnCost: "9% - 15%", // %
        realPowerCost: "<1.5 ¢/kWh (Long Ridge 505 MW 燃氣發電廠表後發電)；批發託管採 100% Pass-Through 代收代付",
        quarterlyCashSga: "4,500 萬 - 4,800 萬美元 (年化約 1.8 億 - 1.9 億美元，反映裁員 15% 節省)",
        quarterlySbc: "5,500 萬 - 6,500 萬美元 (非現金股權激勵)",
        btcCashGrossMargin: "56.7% (2026 Q2 總營收 $174.9M，扣除電力 $48.75M 與 O&M $26.91M)",
        btcGaapGrossMargin: "-35.7% (計入 Q2 不動產與設備折舊 $161.74M 後營業毛利轉負)"
      },
      depreciationPolicy: {
        land: "不折舊 (永久持有，100% 殘值)",
        buildings: "15 至 25 年直線法 (資料中心外殼與開關站，0% 殘值)",
        substationsAndGrid: "10 至 15 年直線法 (機房電力與冷卻設備，0% 殘值)",
        powerPlantAsset: "25 至 30 年直線法 (Long Ridge CCGT 505 MW 燃氣機組，5%-10% 殘值)",
        asicMiners: "3 年直線法 (自 5 年壓縮至 3 年，0% 殘值，單季巨額折舊主因)",
        gpuHardware: "3 至 4 年直線法 (Exaion 雲端 H100/H200，0% 殘值)",
        annualProjectDnaImpact: "6.5 億 - 7.5 億美元/年 (單季 D&A 長年達 $160M - $192M)",
        accountingImpactSummary: "礦機 3 年加速折舊造成單季 $1.6 億+ 帳面折舊，壓低 GAAP 淨利；建構 DCF 現金流加回但自營挖礦需按 3 年扣除置換 CapEx"
      },
      capitalStructure: {
        convertibleNotes2026: "$4,808 萬 (票面 1.00%，經買回後流通在外僅剩小額，2026 年內完全到期清償)",
        convertibleNotes2031Fixed: "2.125% 票面利率，每半年付息一次，屬主要固定現金利息債務",
        convertibleNotes2031Zero: "初始發行 $8.5 億 - $10 億 (0.00% 票息)，2026 Q1 折價買回後剩餘面額約 $3.5 億 - $4.5 億",
        convertibleNotes2032Zero: "$9.5 億 - $10.25 億 (0.00% 零息，溢價 40%)",
        lineOfCredit: "短期循環信貸餘額自 $300M 降至 $150M",
        projectDebtTerms: "合資 SPV 目標 LTC 60%-70%；DSCR 底線 1.25x；維持 6 個月 DSRA；DSCR <1.15x 啟動 Cash Sweep Lockbox",
        cashAndLiquidity: "$3.0 億 - $5.1 億美元現金；持有 35,577 顆比特幣 (總流動性 >$25 億)",
        fullyDilutedShares: "4.363 億股 (基本加權 3.485 億 + 可轉債完全稀釋)",
        atmRemainingCapacity: "$20 億 ATM 增發計畫已用約 $3.5 億，剩餘近 $16.8 億額度 (模型建議 5%-10% 稀釋折價)"
      },
      codMilestones: [
        { period: "2026 H2", billableMw: "505 MW", sites: "Long Ridge CCGT 燃氣發電廠交割", category: "電網銷售 (76% 長約覆蓋)", note: "即刻為集團挹注每年約 $144M 年化調整後 EBITDA" },
        { period: "2027 H1", billableMw: "505 MW", sites: "Hannibal 園區首期 200 MW AI 機房破土動工", category: "AI / Critical IT 專屬機房工程", note: "基樁工程與長交期變壓器進場；Starwood JV 推進專案債與招租" },
        { period: "2028 年中", billableMw: "705 MW", sites: "Hannibal 首批 200 MW AI 機房通電商轉", category: "AI / Critical IT 計費容量", note: "基礎設施年化營收 Run-Rate 達 $340M-$400M，增加 $180M-$220M EBITDA" },
        { period: "2029-2030", billableMw: "1,105 MW", sites: "Hannibal 擴建至 600 MW AI 負載", category: "超大規模 AI 園區 (累積破 1 GW)", note: "基建年化營收突破 $850M-$1.0B，NOI 正式超越自營比特幣挖礦" },
        { period: "2031+", billableMw: "1,500+ MW", sites: "全球算力與數位能源基地滿載", category: "數位能源垂直整合運算群", note: "年化基建營收規模挑戰 $1.7B - $2.0B" }
      ],
      fcfBreakevenPoint: "預估營運自由現金流 (FCF) 於 2028 年 Q2~Q3 迎來結構性轉正 (受惠於首批 200 MW AI 託管容量通電起租，Starwood JV 現金股利常態回流覆蓋母公司費用與票息)",
      dcfDrivers: {
        wacc: { base: "7.5% - 8.5% (AI基建) / 13.0% - 16.0% (挖礦)", bull: "7.0% / 12.0%", bear: "9.0% / 18.0%", source: "SOTP 分部估值：AI 基建貼近 REITs，自營挖礦高貝塔" },
        terminalMultiple: { base: "16.0x - 20.0x (基建) / 3.0x - 4.5x (挖礦)", bull: "22.0x / 5.0x", bear: "14.0x / 2.5x", source: "反映受電權稀缺性溢價 vs 礦機折舊耗損" },
        starwoodJvNoiMargin: { base: "80.0%", bull: "85.0%", bear: "75.0%", source: "Starwood JV 指引與市場共識" },
        wholesaleLeaseRatePerKw: { base: "$150 / kW / 月 ($1.80M/MW/yr)", bull: "$160", bear: "$140", source: "市場共識同業基準 (Core Scientific / IREN)" },
        longRidgeEbitdaContribution: { base: "$144M / 年", bull: "$155M", bear: "$135M", source: "505 MW 複循環電廠 76% 長期合約保證" },
        quarterlyCashSga: { base: "$4,650 萬", bull: "$4,500 萬", bear: "$5,000 萬", source: "反映 15% 人力精簡後常態規模" },
        btcDirectPowerCost: { base: "$38,690 / BTC", bull: "$35,000", bear: "$42,000", source: "2026 Q2 申報加權電價 $0.04/kWh" },
        btcAllInCashCost: { base: "$69,616 / BTC", bull: "$62,000", bear: "$75,000", source: "含直接電費、現場 O&M 與常態現金 SG&A" },
        asicDepreciationYears: { base: "3 年 (直線法)", bull: "4 年", bear: "3 年", source: "SEC 10-K 會計政策 (原 5 年壓縮至 3 年)" },
        buildingDepreciationYears: { base: "20 年 (直線法)", bull: "25 年", bear: "15 年", source: "SEC 10-K 資料中心大廳與變電站" },
        fullyDilutedSharesCount: { base: "4.36 億股", bull: "3.90 億股", bear: "4.80 億股", source: "完全稀釋 436,271,805 股" },
        atmDilutionDiscount: { base: "5.0% - 10.0%", bull: "0.0%", bear: "15.0%", source: "$16.8 億未動用增發配額潛在折價" }
      }
    }
  },
  {
    ticker: "CLSK",
    name: "CleanSpark, Inc.",
    exchange: "NASDAQ",
    modelCategory: "PowerReserve",
    businessModel: "自研微電網調控，等待高溢價 CSP 整批出租",
    price: 5.5,
    shares: 245,
    marketCap: 1.43,
    netDebt: 3880,
    ev: 5.31,
    beta: 3.72,
    targetPrice: 17.7,
    upside: 221.8,
    range52w: "$5.66 - $19.17",
    opMw: 680,
    pipelineMw: 1800,
    contractedMw: 175,
    deliveredMw: 0,
    hpcSplit: 9.7,
    evMw: 7.81,
    facilities: "喬治亞 Sandersville (175 IT MW，Meta 租戶)；德州 Sealy (285 MW) 與 Brazoria (300 MW) 合計 585 MW",
    energization: "12/17 宣布德州 Sealy (285 MW) 與 Brazoria (300 MW) 共 585 MW 獲最終 ERCOT Batch Zero 基載核准 (另 300 MW Studied Load)",
    cod: "Sandersville 預計 2027 Q4 起交付；德州 Sealy 2027 年中 / Brazoria 2027 年底供電 (目前交付 0 MW)",
    majorClients: "Meta Platforms (Sandersville 租戶); 德州 Sealy & Brazoria 洽談中",
    contracts: "Sandersville 175 MW 20年期 NNN $6.6B (展期至 $11.6B，租戶 Meta Platforms)；12/17 出售 $372M BTC 資助資料中心建置；帳上含 $2.28B (7.875%) 2031 優先債；空單佔流通股 36.9% 全場最高",
    backlogValue: 6.6,
    backlogText: "$6.6B ~ $11.6B (Sandersville 175MW 20 年期 NNN)",
    contractRatio: "Sandersville 175 MW IT 已鎖定 (交付 0 MW)；空單佔比 36.9% 全場最高",
    yoy: -46.0,
    revenueHistory: [85, 98, 112, 128],
    capexHistory: [40, 62, 85, 110],
    latestEpsActual: -0.05,
    latestEpsEst: -0.09,
    epsSurprise: 44.4,
    colorBadge: "amber"
  },
  {
    ticker: "HIVE",
    name: "HIVE Digital Technologies Ltd.",
    exchange: "NASDAQ",
    modelCategory: "Neocloud",
    businessModel: "綠能 Neocloud (自購 GPU，毛利 60%+)",
    price: 1.58,
    shares: 118,
    marketCap: 0.44,
    netDebt: 224,
    ev: 0.66,
    beta: 3.58,
    targetPrice: 5.17,
    upside: 227.2,
    range52w: "$1.58 - $5.34",
    opMw: 440,
    pipelineMw: 578,
    contractedMw: 100,
    deliveredMw: 0,
    hpcSplit: 17.3,
    evMw: 1.51,
    facilities: "巴拉圭 300 MW 完工使全球綠電營運容量達 440 MW (EV/營運MW 僅 $1.51M 全場最低)；瑞典 Boden 與加拿大園區",
    energization: "巴拉圭 300 MW 綠電完工並網，全球營運綠電容量升至 440 MW",
    cod: "採 GPU 雲端部署模式 (4,320 顆 GB200/GB300 推動 BUZZ HPC ARR 邁向 $180M；總體營收 +7.3% QoQ、HPC +70.7% YoY)",
    majorClients: "Bell Canada (Bell AI Fabric), Cohere, BUZZ HPC 企業客戶",
    contracts: "$350M 企業雲 + $225M Bell/Cohere 主權 AI 合約合計 $575M+；4,320 顆 GB200/GB300 雲端合約推動 BUZZ HPC ARR 邁向 $180M；yoy 欄註：整體 +7.3% QoQ / HPC +70.7% YoY",
    backlogValue: 0.575,
    backlogText: "$575M+ ($350M 企業雲 + $225M Bell/Cohere 主權 AI)",
    contractRatio: "GPU 雲端部署模式 (BUZZ HPC ARR 邁向 $180M)",
    yoy: 70.7,
    revenueHistory: [32, 36, 40, 46],
    capexHistory: [15, 22, 30, 35],
    latestEpsActual: 0.01,
    latestEpsEst: -0.02,
    epsSurprise: 150.0,
    colorBadge: "emerald"
  },
  {
    ticker: "BTBT",
    name: "Bit Digital, Inc. / WhiteFiber",
    exchange: "NASDAQ",
    modelCategory: "Neocloud",
    businessModel: "自營 Neocloud (自購 GPU 承受折舊)",
    price: 0.5653,
    shares: 168,
    marketCap: 0.204,
    netDebt: 444,
    ev: 0.65,
    beta: 3.57,
    targetPrice: 3.25,
    upside: 474.9,
    range52w: "$0.71 - $3.31",
    opMw: 210,
    pipelineMw: 362,
    contractedMw: 40,
    deliveredMw: 40,
    hpcSplit: 11.0,
    evMw: 3.09,
    facilities: "WhiteFiber (NASDAQ: WYFI) 40 MW 全數投運；北卡新購 60 MW 擴張用地；蒙特婁、紐約州與冰島基地",
    energization: "WhiteFiber 40 MW 100% 通電投運；北卡新購 60 MW 推進中",
    cod: "WhiteFiber 40 MW 已全數投運 (兌現率 100%)；北卡新購 60 MW 目標 2027 Q3 上線",
    majorClients: "WhiteFiber (WYFI 40MW 100% 投運), Boosteroid, DNA AI Compute Fund",
    contracts: "WhiteFiber (WYFI) 已分拆上市且合約 $885M+；12/10 出售 LsETH 全額還清最後 $50M Galaxy 借款；持有 WYFI 59.7% 股權 (Q3末~$487M) 及 16.37 萬顆 ETH (Q3末~$439M)，母公司市值呈深度 SOTP 折價",
    backlogValue: 0.885,
    backlogText: "$885M+ (WhiteFiber NASDAQ: WYFI 已分拆上市; 40MW 全數投運)",
    contractRatio: "WhiteFiber 40 MW 100% 已投運 (兌現率 100.0%)",
    yoy: -11.1,
    revenueHistory: [28, 35, 52, 68],
    capexHistory: [22, 38, 48, 55],
    latestEpsActual: 0.06,
    latestEpsEst: 0.04,
    epsSurprise: 50.0,
    colorBadge: "teal"
  }
];

// 掛載至全域 window 物件
if (typeof window !== 'undefined') {
  window.DB_VERSION = DB_VERSION;
  window.DEFAULT_MINERS_DATA = DEFAULT_MINERS_DATA;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { DEFAULT_MINERS_DATA, DB_VERSION };
}
