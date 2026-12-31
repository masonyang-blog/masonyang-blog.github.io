# Cognitive Skills Studio — 純認知模型 Skills 工具箱

> **定位**：公開互動投研與思考降載工作台（Zero-Build 純靜態架構，公開收錄於 `sitemap.xml` 與 `llms.txt`）。
> **系統邊界**：與既有 [`CoT Studio`](../cot-studio/index.html)（裝載六大領域知識語料：What to think about）乾淨解耦；本工具專注於**跨領域通用的思考與降載演算法（How to think）**——整合「5C 空間降載畫布」、「`/knowledge/` 原子心智模型算子」與「四維正交提示詞編譯引擎」。

---

## 1. 目標資料夾與模組架構

```text
masonyang-blog/
├── apps/
│   └── skills-studio/
│       ├── README.md                  # 本文件（架構導覽與推進任務總表）
│       ├── index.html                 # 工具台主頁（全站外殼 + Static-First 折疊區 + JSON-LD + a11y）
│       ├── skills-studio.js           # 原生 ES Module 入口（Studio UI、局部卡片更新、防抖搜尋、URL 同步與動態載入）
│       ├── studio-engine.js           # 原生 ES Module 核心（Fetch/Cache、正交編譯器、SKILL.md 匯出與 GA4 封裝）
│       └── studio-canvas.js           # 原生 ES Module 畫布（按需動態 import()：5C 互動拖曳與 localStorage 暫存）
├── assets/
│   ├── data/
│   │   └── skills/                    # [Phase A] 單一資料源 (SSOT · 按需分塊載入)
│   │       ├── README.md              # 資料契約與連結校準規範
│   │       ├── manifest.json          # 群組索引、執行模式 (modes) 與預設組合 (presets)
│   │       ├── canvas-5c.json         # 5C 空間降載畫布（首屏預設載入）
│   │       ├── math-10.json           # 數學函數心智模型算子
│   │       ├── game-prob.json         # 機率更新與賽局博弈算子
│   │       ├── neuro-bias.json        # 神經硬體與認知偏誤防禦算子
│   │       └── audit-format.json      # 推理審計與輸出降載格式外掛
│   └── js/
│       └── apps/
│           └── skill-bridge.js        # [Phase D · L3] 封閉式 Shadow DOM 知識卡橋接元件
├── post/
│   └── topic-mental-models.html       # [Phase C] 心智模型中樞（最小侵入式雙終端導流 CTA）
├── llms.txt                           # [Phase C] 根目錄 AI 導航圖譜（增量追加，嚴禁覆寫）
└── tools/
    ├── validate_skills_data.py        # JSON 契約、ID 唯一性與 /knowledge/ 實存驗證工具
    └── inject_skill_bridge.py         # [Phase D · L3] 冪等批次注入腳本（強制 --dry-run）
```

---

## 2. 四階段推進任務總表 (Rollout Tasks)

本專案採 **MVP 垂直切片（Phase A–C · `L2`）＋ 高風險隔離（Phase D · `L3` 上鎖）** 分階段推進，所有實體任務皆為唯一狀態真理源：

| 階段 | 任務文件 | 分級 / 門禁 | 核心交付 | 序列依賴 |
| :--- | :--- | :---: | :--- | :--- |
| **Phase A** | [`task_1231_01_skills_data_architecture.md`](../../doc/doc_task/task_1231_01_skills_data_architecture.md) | `L2` / `[x]` | 抽出 `assets/data/skills/` 6 份 JSON 分塊、修復原型 7 條 `knowledge/` 死鏈（無實存檔設 `null`）、補齊 AEO 實體欄位 | 起點 ➔ Phase B |
| **Phase B** | [`task_1231_02_skills_studio_app.md`](../../doc/doc_task/task_1231_02_skills_studio_app.md) | `L2` / `[x]` | 上線 `index.html` + `skills-studio.js`（接入 `core-theme`/`header`/`footer`、真按需 `fetch`、Static-First 折疊區、`SoftwareApplication` JSON-LD、`sitemap` + `check-mesh`） | 相依 A ➔ Phase C |
| **Phase C** | [`task_1231_03_hub_llms_seo_integration.md`](../../doc/doc_task/task_1231_03_hub_llms_seo_integration.md) | `L2` / `[x]` | `post/topic-mental-models.html` 輕量導流入口 + `llms.txt` 增量擴充 + 全站閉環驗證，**啟動 14 天觀察窗** | 相依 B ➔ ⛔ 停步 |
| **Phase D** | [`task_1231_04_knowledge_skill_bridge.md`](../../doc/doc_task/task_1231_04_knowledge_skill_bridge.md) | **`L3` / `[ ]` 上鎖** | 封閉式 Shadow DOM `skill-bridge.js` + `tools/inject_skill_bridge.py`（`--dry-run` + 3 篇試點 → 批次橋接 `/knowledge/*.html`）+ 歸檔原始草稿 | 須經 14 天驗證與紅隊解鎖 |

> **序列接力說明**：Phase A–C 已設定 `next_task` 鏈式串接；Phase C 刻意不自動接力 Phase D，須待 14 天觀察窗確認互動效益並完成 `L3` 紅隊四項檢核後，由 BOSS 拍板解鎖。

---

## 3. URL Query 深層連結協議

| 參數 | 範例 | 說明 |
| :--- | :--- | :--- |
| `pack` | `canvas,math10` | 逗號分隔之按需載入模型群組 ID |
| `mode` | `offload` / `stress_test` / `decompose` / `decision` | 四維正交編譯器之執行模式 |
| `skills` | `cv-showdown,kn-exponential` | 逗號分隔之預選模型算子 ID |
| `view` | `studio` / `canvas` | 切換「多模型提示詞編譯台」或「5C 互動空間畫布」 |
| `canvas` | `showdown` / `waterfall` / `quadrant` / `bifurcation` / `coreRing` | `view=canvas` 時鎖定特定 5C 畫布分頁（支援 `popstate` 還原） |

---

## 4. 原始企劃與原型參考

- 系統主企劃：[`doc/draft/skills_v5_0.md`](../../doc/draft/skills_v5_0.md)
- SEO / AEO 補強規格：[`doc/draft/skills_v2_0_seo_aeo.md`](../../doc/draft/skills_v2_0_seo_aeo.md)
- 單檔互動原型：[`doc/draft/cognitive_skills_studio.html`](../../doc/draft/cognitive_skills_studio.html)
- 既有外殼範本參考：[`apps/cot-studio/index.html`](../cot-studio/index.html)
