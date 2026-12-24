---
ssot_dependencies: ["doc/core/tech-core-standards.md", "doc/core/tech-data-architecture.md", "doc/core/tech-api-reference.md"]
inputs: ["assets/js/**/*.js"]
outputs: []
---

# Front-end JavaScript Architecture & File Index

> **AI Context & SSOT Boundary**
> - **Purpose**: 全站 Zero-Build 原生 JS 模組、Closed Shadow DOM 元件與靜態資料庫的檔案清冊與掛載 API 速查（L3）。
> - **Boundary**: 只記錄 `assets/js/` 模組路徑、職責與公開 API；CSS 樣式與元件視覺規範見 `doc/core/tech-ui-library.md`。

TL;DR: This document serves as the Single Source of Truth (SSOT) index for all front-end JavaScript files within this Zero-Build, Shadow DOM-encapsulated project. Every script in the `assets/js/` directory must be registered and documented here to ensure maintainability, token efficiency, and modularity.

---

## 1. Architecture Overview

This project employs a Zero-Build engineering philosophy. All scripts are native JavaScript modules (ESM) or self-executing scripts that run directly in the browser without compilers (such as webpack or Vite). 

To prevent style pollution and class conflicts across dynamic templates, UI components are strictly encapsulated using Closed-mode Shadow DOM (`mode: 'closed'`).

All scripts are strictly categorized into semantic subdirectories under `assets/js/`:
- `core/`: Foundational engine, navigation, layout shells, routing, and theme state.
- `data/`: Pure static databases, full-text indexes, and static registries (400KB+ boundary).
- `apps/`: Complex standalone interactive applications occupying main page content.
- `topics/`: Thematic interactive research trees and knowledge matrices.
- `ui/`: Reusable layout utilities, table of contents (TOC), and micro-interaction controllers.
- `widgets/`: Embedded cards, charts, search modals, and dynamic article widgets.
- `components/`: Auto-probing renderers and utility components (e.g., LaTeX Math).
- `vendor/`: Isolated third-party external libraries.

---

## 2. Directory Index & Classification

### 2.1. Core Modules (`assets/js/core/` & `components/`)
These files form the foundational engine of the blog, handling data stores, routing, navigation, theme configurations, and core mathematical typography.

| File Name | Description |
| :--- | :--- |
| `assets/js/core/core-taxonomy.js` | Single Source of Truth for `CATEGORIES`, `TOPICS` (6 core topics), `TAGS`, `CONTENT_FORMATS`, and `LEGACY_TRACK_MAP` (backward-compatible `?track=` resolution). |
| `assets/js/core/core-theme.js` | Dark/Light mode state controller. Manages user preferences in LocalStorage and injects theme attributes before DOM rendering to prevent flashing. |
| `assets/js/core/core-events.js` | Global Event Bus for cross-component communication. Allows isolated Shadow DOM components to publish and subscribe to custom events without tight coupling. |
| `assets/js/core/core-header.js` | Global header component. Uses closed Shadow DOM to encapsulate the logo, main navigation, desktop/mobile menus, and responsive collapse logic. |
| `assets/js/core/core-footer.js` | Global footer component. Uses closed Shadow DOM to isolate copyright notices, legal disclaimers, and secondary navigation links. |
| `assets/js/core/docs-router.js` | Client-side routing engine. Maps dynamic markdown URL paths to corresponding files and triggers structural HTML re-renders. |
| `assets/js/components/smart-math-renderer.js` | Smart on-demand LaTeX math formula rendering engine. Features zero-overhead feature probing, anti-collision regex barriers for currencies/brackets, and markdown escape self-healing. |

### 2.2. Standalone Applications (`assets/js/apps/` & `assets/js/topics/`)
Heavy, stateful, or data-driven applications that occupy main content blocks and operate with complex user interactions or thematic knowledge trees.

| File Name | Description |
| :--- | :--- |
| `assets/js/apps/app-articles-spreadsheet.js` | Interactive multi-column article spreadsheet (`ArticlesSpreadsheetComponent`). Encapsulates closed Shadow DOM for client-side search, column sorting, and orthogonal Topic × Research Perspective & multi-tag filtering. |
| `assets/js/apps/engine-articles-filter.js` | Multi-dimensional article filtering, dynamic sorting, and URL search parameter management engine (`ArticlesFilterEngine`). Completely decoupled from DOM. |
| `assets/js/apps/app-dcf-demo.js` | Discounted Cash Flow (DCF) valuation model simulator. Computes financial metrics dynamically based on user-adjusted growth and discount rates. |
| `assets/js/apps/app-knowledge-core.js` | Knowledge Base interactive hub core. Handles loading, filtering, searching, and network navigation within the Topic Knowledge system. |
| `assets/js/apps/app-knowledge-graph.js` | `<mason-knowledge-graph>` Custom Element. Implements a 2D force-directed knowledge graph visualization engine with topology and tree modes. |
| `assets/js/apps/app-mandala-core.js` | Mandala Thinking Method (3x3 grid) visual renderer. Manages viewport scaling, grid navigation, and detailed card presentation states. |
| `assets/js/topics/topic-hub-renderer.js` | Layer 1C 專題知識中樞共用渲染引擎 (`TopicHubRenderer` UMD 模組)，負責 KPI Strip、Pillar Tabs、Bento 矩陣與概念膠囊抽屜渲染。 |
| `assets/js/topics/topic-ai-economy-tree.js` | AI Economy & Compute Capital Cycle Master Matrix and CoT Research Studio interactive knowledge tree (paired with `topic-ai-cot-data.js`, fallback `topic-ai-economy-cot-data.js`). |
| `assets/js/topics/topic-crypto-tree.js` | Cryptocurrency & Blockchain Architecture interactive knowledge tree and research matrix (paired with `topic-crypto-cot-data.js`). |
| `assets/js/topics/topic-gold-currency-tree.js` | Gold & Monetary System Evolution Master Matrix and CoT Research Studio interactive knowledge tree (paired with `topic-gold-cot-data.js`). |
| `assets/js/topics/topic-winter-tree.js` | Macro Economy, Geopolitics & Hard Assets ("Winter Is Coming") interactive knowledge tree and research matrix (paired with `topic-winter-cot-data.js` & `topic-hub-renderer.js`). |

*Note: `assets/js/dcf/dcf-engine.js` provides the core DCF calculation engine; `apps/dca-simulator/app-dca-simulator.js` is physically located under `apps/dca-simulator/` for specialized tool isolation.*

### 2.3. UI & Layout Control (`assets/js/ui/`)
Visual utilities and structural components that manage micro-interactions, sidebars, and structural navigation layouts.

| File Name | Description |
| :--- | :--- |
| `assets/js/ui/ui-collapsible-section.js` | Custom collapsibility component (`<collapsible-section>`). Implements smooth sliding transitions and toggle buttons inside an encapsulated Shadow DOM. |
| `assets/js/ui/ui-section-wrapper.js` | Article section wrapper utility. Automatically groups `<h2>` content blocks into cardified container sections within `#main-content-area`. |
| `assets/js/ui/ui-sidebar-control.js` | Slide-out panel coordinator. Resolves layout shifts and overlays when drawers open or close on mobile devices. |
| `assets/js/ui/ui-toc-desktop.js` | Desktop Table of Contents (TOC) generator (`ArticleTOC`). Automatically scrapes page headings, tracks scrolling position, and updates active state anchors. |
| `assets/js/ui/ui-toc-responsive.js` | Mobile-optimized floatable Table of Contents (`ResponsiveTocComponent`). Provides slide-in menus or overlays for reading progress tracking on small viewports. |

### 2.4. Widgets (`assets/js/widgets/`)
Embedded interactive cards and dynamic widgets injected into articles or specific page layouts.

| File Name | Description |
| :--- | :--- |
| `assets/js/widgets/algo-article-recommender.js` | Pure algorithmic calculation engine (`ArticleRecommender`) for 6-dimensional institutional correlation, exponential time decay, dual-track quota allocation, and `getKnowledgeRelatedItems()` reverse lookup from `knowledge/` concepts to `post/news/project/apps`. Decoupled from DOM. |
| `assets/js/widgets/widget-article-series.js` | Series navigation box (`ArticleSeriesComponent`). Groups related parts of a multi-post essay series, rendering previous/next links and current reading milestones. |
| `assets/js/widgets/widget-compute-investment-charts.js` | AI Compute Infrastructure Investment Interactive Charts Widget (`ComputeInvestmentChartsWidget`). Encapsulated interactive Chart.js visualizations in closed Shadow DOM. |
| `assets/js/widgets/widget-crypto-data.js` | Cryptocurrency price data parser. Manages calculations and numerical formatting for coins referenced in articles. |
| `assets/js/widgets/widget-datacenter-charts.js` | Data Center Power & Energy Infrastructure interactive Chart.js visualizations (`DatacenterChartsWidget`) encapsulated in closed Shadow DOM. |
| `assets/js/widgets/widget-global-search.js` | `<global-search>` Custom Element (`window.GlobalSearch.open()`). Provides global Cmd+K / Ctrl+K Spotlight search modal using closed Shadow DOM encapsulation, lazy-loading `ArticleRepository` and `CoreKnowledgeRepository`. |
| `assets/js/widgets/widget-knowledge-graph.js` | Inline knowledge connection graph. Renders lightweight node charts visually demonstrating concept linkages inside post contexts. |
| `assets/js/widgets/widget-knowledge-tooltip.js` | `<widget-knowledge-tooltip>` Custom Element. Automatically scans text and binds `a.knowledge-link[data-knowledge-id]` for knowledge repository terms, providing cross-depth hover cards with closed Shadow DOM isolation. |
| `assets/js/widgets/widget-lightbox.js` | Article image lightbox component (`LightboxComponent`). Provides click-to-zoom modal with ESC dismissal and closed Shadow DOM isolation. |
| `assets/js/widgets/widget-price-ticker.js` | Asset price ticker bar (`RealTimePriceComponent`). Scrolls prices horizontally across the viewport, handling DOM recycling for smooth marquee effects. |
| `assets/js/widgets/widget-related-articles.js` | Smart recommended posts module (`RelatedArticlesComponent`). Orchestrates `ArticleRecommender` and `RelatedArticlesStyles` to render correlation cards (including `data-knowledge-id` reverse case lookup) in closed Shadow DOM. |
| `assets/js/widgets/widget-related-articles-styles.js` | Shadow DOM style provider (`RelatedArticlesStyles`) for Related Articles widget. Generates Grid/List layout CSS and dark mode theme rules. |
| `assets/js/widgets/widget-related-coins.js` | Contextual tokens widget (`RelatedCoinsComponent`). Shows interactive profiles and basic specs of crypto tokens matching article themes. |
| `assets/js/widgets/widget-related-pulse.js` | Contextual pulse widget (`<related-pulse-widget>`). Recommends bite-sized news and market pulse items related to the current context. |
| `assets/js/widgets/widget-track-navigator.js` | Core Topic Navigator Component (`TrackNavigatorComponent`, filename preserved for backward compatibility). Reads `topicId` / `topicName` and adapts to sidebar and article body with previous/next bidirectional navigation. |

### 2.5. Data Registry & Vendor Libraries (`assets/js/data/` & `assets/js/vendor/`)
Pure static databases, registry mappings, and isolated vendor libraries.

| File Name | Description |
| :--- | :--- |
| `assets/js/data/core-articles-data.js` | Static database of all articles (`window._ARTICLES_RAW`). Acts as the pure data SSOT for client-side queries. |
| `assets/js/data/core-articles-repository.js` | Query and recommendation layer (`window.ArticleRepository`). Decouples filtering, 6-dim matching, and lazy-loading from raw data. |
| `assets/js/data/pulse-data.js` | Lightweight metadata database for market pulse items (`window.pulseData`). Full HTML fragments are lazy-loaded from `assets/data/pulse-html-cache.json`. |
| `assets/js/data/app-knowledge-data.js` | Database for the Knowledge Base (`CoreKnowledgeRepository`). Stores nodes, directed links, 9-pillar Taxonomy v2.0 (`_categories` + optional `subtag`), `ID_ALIAS_MAP`, and `TAG_LEGACY_MAP` for backward-compatible resolution. |
| `assets/js/data/app-mandala-data.js` | Structured grid data for the Mandala tool. Stores hierarchical card text and relations. |
| `assets/js/data/data-dcf-registry.js` | Static registration definitions for DCF models. Maps predefined sector growth rates. |
| `assets/js/data/search-index.json` | Pre-compiled JSON full-text search index consumed by client-side search. |
| `assets/js/vendor/instantpage.js` | High-performance page preloader. Pre-fetches links on mouse hover to minimize latency. |

---

## 3. AI Quick Reference: Components & Mounting API

> [!TIP]
> **Token Conservation Notice for AI Agents**:
> Do NOT read the entire 20KB~100KB JavaScript source file when integrating standard components.
> Use this high-density Quick Reference table below to obtain the Mount ID, Class / Tag, and Init snippet immediately.

| Component / Subdir Path | Class / Element Tag | Mount Target (DOM) | Init Snippet / Syntax | Dependencies |
| :--- | :--- | :--- | :--- | :--- |
| **Header** (`core/core-header.js`) | `HeaderComponent` | `#header-host` | `new HeaderComponent().init();` | None (Auto-loads Lightbox) |
| **Footer** (`core/core-footer.js`) | `FooterComponent` | `#footer-host` | `new FooterComponent().init();` | None |
| **Desktop TOC** (`ui/ui-toc-desktop.js`) | `ArticleTOC` | `#toc-desktop-host` | `new ArticleTOC().init();` | Scans `.prose` or `.article-body` |
| **Mobile TOC** (`ui/ui-toc-responsive.js`) | `ResponsiveTocComponent` | `#toc-mobile-target` | `new ResponsiveTocComponent().init();` | Scans `h2, h3` |
| **Lightbox** (`widgets/widget-lightbox.js`) | `LightboxComponent` | Scans `.prose img` | `new LightboxComponent().init();` | None |
| **Related Articles** (`widgets/widget-related-articles.js`) | `RelatedArticlesComponent` | `#related-articles-container` | `new RelatedArticlesComponent().init();` | `widgets/algo-article-recommender.js`, `widgets/widget-related-articles-styles.js`, `data/core-articles-data.js`, `body[data-article-id]` |
| **Article Recommender Engine** (`widgets/algo-article-recommender.js`) | `ArticleRecommender` | Standalone Engine | `new ArticleRecommender().getRelatedItems({ dataSource, currentArticleId, maxItems: 3 });` | Pure calculation (Zero DOM dependency) |
| **Related Pulse** (`widgets/widget-related-pulse.js`) | `<related-pulse-widget>` | Self-mounting tag | `<related-pulse-widget tags='["ai", "crypto"]'></related-pulse-widget>` | `data/pulse-data.js` |
| **Track Navigator** (`widgets/widget-track-navigator.js`) | `TrackNavigatorComponent` | `#track-navigator-container` | `new TrackNavigatorComponent().init();` | `data/core-articles-data.js`, `body[data-article-id]` |
| **Global Search** (`widgets/widget-global-search.js`) | `<global-search>` | Self-mounting tag | `<global-search></global-search>` / `window.GlobalSearch.open()` (Cmd+K) | `data/core-articles-data.js`, `data/core-articles-repository.js`, `data/app-knowledge-data.js` (Auto-lazy-loaded) |
| **Knowledge Tooltip** (`widgets/widget-knowledge-tooltip.js`) | `<widget-knowledge-tooltip>` | Self-mounting tag | `<widget-knowledge-tooltip></widget-knowledge-tooltip>` | `data/app-knowledge-data.js` |
| **Article Series** (`widgets/widget-article-series.js`) | `ArticleSeriesComponent` | Auto / Target | `new ArticleSeriesComponent().setSeriesName('Series Name').init();` | `data/core-articles-data.js` |
| **Collapsible Section** (`ui/ui-collapsible-section.js`) | `<collapsible-section>` | Self-mounting tag | `<collapsible-section title="..." chapter-id="sec-1" expanded></collapsible-section>` | None |
| **Math Renderer** (`components/smart-math-renderer.js`) | Auto-Probe IIFE | Automatic scan | Self-executing on `DOMContentLoaded` (Zero overhead if no LaTeX) | None (Auto-fetches KaTeX CDN) |
| **Knowledge Graph** (`apps/app-knowledge-graph.js`) | `<mason-knowledge-graph>` | Self-mounting tag | `<mason-knowledge-graph></mason-knowledge-graph>` | `data/app-knowledge-data.js` |
| **RealTime Price Ticker** (`widgets/widget-price-ticker.js`) | `RealTimePriceComponent` | `#crypto-ticker-target` | `new RealTimePriceComponent().init();` | Binance WebSocket |
| **Related Coins** (`widgets/widget-related-coins.js`) | `RelatedCoinsComponent` | Container Element | `new RelatedCoinsComponent(hostEl, assetId, cryptoAssetsData).init();` | `widgets/widget-crypto-data.js` |
| **Articles Spreadsheet** (`apps/app-articles-spreadsheet.js`) | `ArticlesSpreadsheetComponent` | `#spreadsheet-host` | `new ArticlesSpreadsheetComponent().init();` | `apps/engine-articles-filter.js`, `data/core-articles-data.js`, `core/core-taxonomy.js` |
| **Articles Filter Engine** (`apps/engine-articles-filter.js`) | `ArticlesFilterEngine` | Standalone Engine | `new ArticlesFilterEngine().filterArticles(articles, filterState);` | Pure calculation (Zero DOM dependency) |
| **DCF Calculator** (`apps/app-dcf-demo.js`) | `DcfDemoComponent` | `#dcf-demo-host` | `new DcfDemoComponent().init();` | `data/data-dcf-registry.js` |
| **Bitcoin Mandala** (`apps/app-mandala-core.js`) | `MandalaComponent` | `#mandala-host` | `new MandalaComponent().init();` | `data/app-mandala-data.js` |
| **Core Knowledge Hub** (`apps/app-knowledge-core.js`) | `CoreKnowledgeComponent` | Host ID string | `new CoreKnowledgeComponent('knowledge-host').init();` | `data/app-knowledge-data.js` |

---

## 4. Pure Data Stores & Schemas (400KB+ Data Boundary)

> [!IMPORTANT]
> **Data Inspection Policy (SSOT Delegation)**:
> - Files under `assets/js/data/` and `assets/data/` are static databases storing historical content and indexes. **AI Agents MUST NEVER read these full files** during routine UI development or page publishing.
> - **Single Source of Truth for Data Schemas**: All record schemas (`core-articles-data.js`, `core-articles-details.json`, `pulse-data.js`, `pulse-html-cache.json`) and sync workflows are maintained exclusively in `doc/core/tech-data-architecture.md` to prevent dual-maintenance drift.
> - For component queries, always access articles via `window.ArticleRepository` (`assets/js/data/core-articles-repository.js`) instead of reading raw `_ARTICLES_RAW` directly.

---

## 5. Maintenance Rules

1. **Subdirectory Enforcement & Prefixes**: All new scripts MUST be placed within their corresponding semantic subdirectory:
   - `core/`: Core architecture, theme, routing, global events, or global layout pieces.
   - `data/`: Pure data registries, article databases, pulse records, or static JSON indexes.
   - `apps/`: Complex standalone applications occupying main content areas.
   - `topics/`: Topic interactive knowledge matrices and research trees.
   - `ui/`: Reusable UI components handling structural layouts or micro-interactions.
   - `widgets/`: Embedded dynamic modules and cards injected within content.
   - `components/`: Self-contained, auto-probing renderers or utility components (e.g., `smart-math-renderer.js`).
   - `vendor/`: All third-party external libraries MUST be isolated within `assets/js/vendor/`.
2. **Data Formats (JS vs JSON)**: 
   - Use `data/*.js` (ESM / Native Global) for structural core data that benefits from browser module caching and direct imports.
   - Use `data/*.json` for heavy, asynchronous, or rarely needed data (e.g., `search-index.json`) fetched via `fetch()`.
3. **Token & AI Context Guardrail**:
   - AI Agents MUST consult Section 3 (AI Quick Reference) and Section 4 (Schemas) rather than inspecting full source code for component calls.
   - Searching or viewing `data/pulse-data.js` or `data/core-articles-data.js` in their entirety is strictly prohibited unless modifying data schema definitions.
4. **Type Safety & Documentation (JSDoc)**: Because this project uses a Zero-Build architecture, all `core/*` and shared utility modules MUST include JSDoc type annotations (e.g., `@param`, `@returns`, `@type`) to guarantee IDE autocomplete and maintainability.
5. **Registry Sync**: When creating a new script, it must be added to this index immediately under its respective subdirectory.
6. **Shadow DOM Enforcement**: All scripts creating interactive visual blocks must use Shadow DOM (`mode: 'closed'`) to isolate styles.
