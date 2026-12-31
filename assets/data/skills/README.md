# Skills Studio 模組化資料底座 (`assets/data/skills/`)

> **SSOT 定位**：供 [`apps/skills-studio/`](../../../apps/skills-studio/README.md) 與未來 `assets/js/apps/skill-bridge.js` 共用的純靜態按需載入 JSON 資料源。

## 預計檔案結構（由 Phase A 建立）

| 檔案 | 載入時機 | 內容說明 |
| :--- | :--- | :--- |
| `manifest.json` | 首屏必載 | 5 大模型群組索引 (`packs`)、執行模式 (`modes`) 與預設組合 (`presets`) |
| `canvas-5c.json` | 首屏預設 | 5C 空間降載畫布算子與 AEO 實體定義 |
| `math-10.json` | 點擊按需 | 數學函數心智模型算子 |
| `game-prob.json` | 點擊按需 | 機率更新與賽局博弈算子 |
| `neuro-bias.json` | 點擊按需 | 神經硬體與認知偏誤防禦算子 |
| `audit-format.json` | 點擊按需 | 推理審計與輸出降載格式外掛 |

## 契約紅線
1. **全局唯一 ID**：跨 5 份群組檔之 `skills[].id` 嚴禁重複。
2. **知識卡連結零死鏈**：`knowledgeUrl` 採相對站點路徑（如 `knowledge/exponential-function.html`），且必須通過實體檔案存在性檢查；無對應實體頁者一律設為 `null`，由前端優雅隱藏外鏈按鈕。
3. **建置任務連結**：[`task_1231_01_skills_data_architecture.md`](../../../doc/doc_task/task_1231_01_skills_data_architecture.md)
