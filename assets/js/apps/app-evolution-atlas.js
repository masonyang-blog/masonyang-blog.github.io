/**
 * Content Evolution Atlas 協調層 (Zero-Build)
 * 職責：
 * 1. Join window.__EVOLUTION_ATLAS__、ArticleRepository、PULSE_DATA 與 _knowledgeData
 * 2. 渲染視圖 A（四級演化漏斗、Top 5 行動佇列、Topic 狀態矩陣、Tag 賽道熱圖）
 * 3. 驅動視圖 C（<mason-knowledge-graph> Topology/Tree 切換、點線面色盤、濾鏡、1-Hop 展開）
 * 4. 驅動 Inspector Drawer（In/Out-Links、修補建議、複製 Markdown 修補清單）
 * 5. 雙向同步頂部 Header 搜尋框與 URL Query 參數
 */
(function (global) {
    'use strict';

    const SITE_ORIGIN = 'https://masonyang-blog.github.io';
    const LAYER_ORDER = ['L1C_PLANE_TOPIC', 'L2_LINE_POST', 'L2_LINE_NEWS', 'L2_LINE_AI_WORKFLOW', 'L1B_POINT_KNOWLEDGE', 'L1A_POINT_PROJECT', 'L0_PULSE'];

    const LAYER_CONFIG = {
        L1C_PLANE_TOPIC: { label: '面 · 專題中樞', short: 'Topic Hub', color: '#8b5cf6', dotClass: 'bg-violet-500', badgeClass: 'bg-violet-100 text-violet-800 dark:bg-violet-900/40 dark:text-violet-300', defaultOn: true, baseWeight: 10 },
        L2_LINE_POST: { label: '線 · 長青文', short: 'Post', color: '#2563eb', dotClass: 'bg-blue-600', badgeClass: 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300', defaultOn: true, baseWeight: 5 },
        L2_LINE_NEWS: { label: '線 · 研報切片', short: 'News', color: '#06b6d4', dotClass: 'bg-cyan-500', badgeClass: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/40 dark:text-cyan-300', defaultOn: true, baseWeight: 2 },
        L2_LINE_AI_WORKFLOW: { label: '線 · AI 工作流', short: 'AI Workflow', color: '#14b8a6', dotClass: 'bg-teal-500', badgeClass: 'bg-teal-100 text-teal-800 dark:bg-teal-900/40 dark:text-teal-300', defaultOn: true, baseWeight: 2 },
        L1B_POINT_KNOWLEDGE: { label: '點 · 知識卡片', short: 'Knowledge', color: '#f59e0b', dotClass: 'bg-amber-500', badgeClass: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300', defaultOn: false, baseWeight: 1 },
        L1A_POINT_PROJECT: { label: '點 · 專案實體', short: 'Project', color: '#ec4899', dotClass: 'bg-pink-500', badgeClass: 'bg-pink-100 text-pink-800 dark:bg-pink-900/40 dark:text-pink-300', defaultOn: false, baseWeight: 1 },
        L0_PULSE: { label: '脈衝 · Pulse', short: 'Pulse', color: '#64748b', dotClass: 'bg-slate-500', badgeClass: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300', defaultOn: false, baseWeight: 0 }
    };

    const EDGE_STYLE = {
        callout_backfill: { label: 'Callout 回灌', color: '#10b981', dashed: false, badgeClass: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300' },
        timeline_cite: { label: '時間軸引用', color: '#3b82f6', dashed: false, badgeClass: 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300' },
        hub_aggregate: { label: '中樞聚合', color: '#8b5cf6', dashed: false, badgeClass: 'bg-violet-100 text-violet-800 dark:bg-violet-900/40 dark:text-violet-300' },
        body_link: { label: '內文互連', color: '#94a3b8', dashed: false, badgeClass: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300' },
        entity_link: { label: '點實體連結', color: '#f59e0b', dashed: false, badgeClass: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300' },
        pulse_ref: { label: 'Pulse 導流', color: '#64748b', dashed: false, badgeClass: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300' },
        gap_suggest: { label: '缺口修補建議', color: '#ef4444', dashed: true, badgeClass: 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300' }
    };

    const STATUS_BADGE = {
        POST_ACTIVE: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300',
        TOPIC_READY: 'bg-violet-100 text-violet-800 dark:bg-violet-900/40 dark:text-violet-300',
        READY_FOR_POST: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
        ACCUMULATING: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
    };

    function escapeHtml(str) {
        return String(str == null ? '' : str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/\x22/g, '&quot;')
            .replace(/\x27/g, '&#39;');
    }

    function normalizeLink(raw) {
        if (!raw) return '';
        return String(raw).trim().replace(/^(\.\.\/)+/, '').replace(/^\.\//, '').replace(/^\//, '');
    }

    // 執行期衍生「搜尋意圖密度」推斷規則（與 tools/analyze_content_evolution.py INTENT_TRIGGER_RULES 對齊）
    const INTENT_PATTERNS = {
        whatIs: /(是什麼|何謂|意思|定義|名詞|百科|原理|核心機制|機制|概念|基礎|入門|架構|框架|模型|faq|what\s+is|meaning|glossary)/i,
        howTo: /(如何|怎麼|教學|步驟|指南|攻略|手冊|實戰|實務|工作站|策略|how\s+to|guide|playbook|handbook)/i,
        why: /(為何|為什麼|原因|真相|宿命|危機|崩塌|崩盤|暴跌|大跌|背後|解析|why)/i,
        vs: /(\bvs\.?\b|比較|對比|對決|優缺點|差異|差別|哪個好|同業對標|對標|跨資產|分工)/i
    };

    function slugToTitle(key) {
        const clean = String(key).replace(/^pulse:/, '').replace(/^[^/]+\//, '').replace(/\.html$/, '');
        return clean.replace(/[-_]+/g, ' ');
    }

    class EvolutionAtlasApp {
        constructor() {
            this.atlas = null;
            this.nodesMap = new Map();
            this.inEdgesMap = new Map();
            this.outEdgesMap = new Map();
            this.backfillMap = new Map();
            this.freshnessMap = new Map();
            this.sameWaveMap = new Map();
            this.graphEl = null;
            this.toastTimer = null;

            this.state = {
                view: 'dashboard', // 'dashboard' | 'graph'
                mode: 'topology',  // 'topology' | 'tree'
                topic: 'all',
                layers: new Set(Object.keys(LAYER_CONFIG).filter(k => LAYER_CONFIG[k].defaultOn)),
                filter: 'all',     // 'all' | 'orphan' | 'no_callout' | 'no_timeline'
                showEntity: false,
                showGap: false,
                search: '',
                selectedNodeId: null
            };
        }

        init() {
            this.atlas = global.__EVOLUTION_ATLAS__;
            if (!this.atlas || !this.atlas.meta || !this.atlas.layers) {
                this._showError('找不到全站演化資料 (window.__EVOLUTION_ATLAS__)，請先執行 `py apps/content-evolution-atlas/build_evolution_atlas.py`。');
                return this;
            }

            this.graphEl = document.getElementById('atlas-graph-engine');
            this._buildJoinedIndex();
            this._readUrlState();
            this._renderMetaHeader();
            this._renderFilterControls();
            this._bindUIEvents();
            this._bindHeaderSearchIntercept();
            this._renderDashboard();
            this._applyViewState(false);

            return this;
        }

        _showError(msg) {
            const el = document.getElementById('atlas-error-banner');
            if (!el) return;
            el.textContent = msg;
            el.classList.remove('hidden');
        }

        _showToast(msg) {
            const el = document.getElementById('atlas-toast');
            if (!el) return;
            el.textContent = msg;
            el.classList.remove('hidden');
            if (this.toastTimer) clearTimeout(this.toastTimer);
            this.toastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
        }

        // =====================================================================
        // 1. Join SSOT 資料層（不重複儲存 title/topicId/tags）
        // =====================================================================
        _buildJoinedIndex() {
            const taxonomy = global.TaxonomyManager || null;
            const articles = (global.ArticleRepository && Array.isArray(global.ArticleRepository.all))
                ? global.ArticleRepository.all
                : (Array.isArray(global._ARTICLES_RAW) ? global._ARTICLES_RAW : []);
            const pulses = Array.isArray(global.PULSE_DATA) ? global.PULSE_DATA : [];
            const knowledgeList = Array.isArray(global._knowledgeData) ? global._knowledgeData : [];

            const articleByLink = new Map();
            articles.forEach(a => {
                const key = normalizeLink(a.link);
                if (key) articleByLink.set(key, a);
            });

            const pulseByKey = new Map();
            pulses.forEach(p => {
                if (p && p.id) pulseByKey.set(`pulse:${p.id}`, p);
            });

            const knowledgeByLink = new Map();
            knowledgeList.forEach(k => {
                const link = normalizeLink(k.link || (k.id ? `knowledge/${k.id}.html` : ''));
                if (link) knowledgeByLink.set(link, k);
            });

            const layers = this.atlas.layers || {};
            const metrics = this.atlas.metrics || {};

            Object.keys(layers).forEach(key => {
                const layer = layers[key];
                const cfg = LAYER_CONFIG[layer] || LAYER_CONFIG.L0_PULSE;
                const m = metrics[key] || { inDegree: 0, outDegree: 0, hasCallout: false, hasTimeline: false, uncitedNewerNewsCount: 0 };

                let title = slugToTitle(key);
                let topicId = 'topic-uncategorized';
                let tags = [];
                let date = '';
                let desc = '';
                let url = key.startsWith('pulse:') ? '../../pulse.html' : `../../${key}`;

                if (key.startsWith('pulse:')) {
                    const p = pulseByKey.get(key);
                    if (p) {
                        title = p.title || title;
                        tags = Array.isArray(p.tags) ? p.tags : [];
                        date = p.date || '';
                        desc = p.plain_text || '';
                        if (taxonomy && typeof taxonomy.resolveTopic === 'function') {
                            const resolved = taxonomy.resolveTopic({ tags });
                            if (resolved && resolved.id) topicId = resolved.id;
                        }
                    }
                } else {
                    const art = articleByLink.get(key);
                    const kn = knowledgeByLink.get(key);
                    if (art) {
                        title = art.title || title;
                        tags = Array.isArray(art.tags) ? art.tags : [];
                        date = art.date || '';
                        desc = art.desc || art.summary || '';
                        if (art.topicId) {
                            topicId = art.topicId;
                        } else if (taxonomy && typeof taxonomy.resolveTopic === 'function') {
                            const resolved = taxonomy.resolveTopic(art);
                            if (resolved && resolved.id) topicId = resolved.id;
                        }
                    } else if (kn) {
                        title = kn.title || kn.name || title;
                        desc = kn.summary || kn.desc || '';
                        if (kn.topicId) {
                            topicId = kn.topicId;
                        } else if (kn.category && taxonomy && typeof taxonomy.resolveTopic === 'function') {
                            const resolved = taxonomy.resolveTopic(kn);
                            if (resolved && resolved.id) topicId = resolved.id;
                        }
                    }
                }

                this.nodesMap.set(key, {
                    id: key,
                    label: title,
                    title,
                    layer,
                    type: cfg.short,
                    color: cfg.color,
                    topicId,
                    category: topicId,
                    tags,
                    date,
                    desc,
                    url,
                    metrics: m
                });
                this.inEdgesMap.set(key, []);
                this.outEdgesMap.set(key, []);
            });

            // 索引邊（In/Out）
            (this.atlas.edges || []).forEach(e => {
                if (!this.nodesMap.has(e.source) || !this.nodesMap.has(e.target)) return;
                this.outEdgesMap.get(e.source).push(e);
                this.inEdgesMap.get(e.target).push(e);
            });

            // 索引演化缺口以供 Inspector 快速查詢
            const evo = this.atlas.evolution || {};
            (evo.backfill_candidates || []).forEach(item => {
                if (item.news_link) this.backfillMap.set(item.news_link, item);
            });
            (evo.freshness_gaps || []).forEach(item => {
                if (item.post_link) this.freshnessMap.set(item.post_link, item);
            });
            (evo.same_wave_clusters || []).forEach(item => {
                if (!item.consolidated) {
                    [item.earlier_link, item.later_link].forEach(lk => {
                        if (!lk) return;
                        if (!this.sameWaveMap.has(lk)) this.sameWaveMap.set(lk, []);
                        this.sameWaveMap.get(lk).push(item);
                    });
                }
            });
        }

        // =====================================================================
        // 2. URL 參數同步
        // =====================================================================
        _readUrlState() {
            const params = new URLSearchParams(global.location.search);
            const view = params.get('view');
            if (view === 'dashboard' || view === 'graph') this.state.view = view;

            const mode = params.get('mode');
            if (mode === 'topology' || mode === 'tree') this.state.mode = mode;

            const topic = params.get('topic');
            if (topic) this.state.topic = topic;

            const layerParam = params.get('layer');
            if (layerParam) {
                const parsed = layerParam.split(',').filter(l => LAYER_CONFIG[l]);
                if (parsed.length > 0) this.state.layers = new Set(parsed);
            }

            const filter = params.get('filter');
            if (['all', 'orphan', 'no_callout', 'no_timeline'].includes(filter)) {
                this.state.filter = filter;
            }

            if (params.get('entity') === '1') this.state.showEntity = true;
            if (params.get('gap') === '1') this.state.showGap = true;

            const q = params.get('q');
            if (q) this.state.search = q.trim();

            const node = params.get('node');
            if (node && this.nodesMap.has(node)) {
                this.state.selectedNodeId = node;
                if (!view) this.state.view = 'graph';
            }
        }

        _syncUrlState() {
            if (!global.history || typeof global.history.replaceState !== 'function') return;
            const params = new URLSearchParams();
            if (this.state.view !== 'dashboard') params.set('view', this.state.view);
            if (this.state.mode !== 'topology') params.set('mode', this.state.mode);
            if (this.state.topic !== 'all') params.set('topic', this.state.topic);

            const defaultLayers = Object.keys(LAYER_CONFIG).filter(k => LAYER_CONFIG[k].defaultOn).sort().join(',');
            const currentLayers = Array.from(this.state.layers).sort().join(',');
            if (currentLayers !== defaultLayers) params.set('layer', currentLayers);

            if (this.state.filter !== 'all') params.set('filter', this.state.filter);
            if (this.state.showEntity) params.set('entity', '1');
            if (this.state.showGap) params.set('gap', '1');
            if (this.state.search) params.set('q', this.state.search);
            if (this.state.selectedNodeId) params.set('node', this.state.selectedNodeId);

            const qs = params.toString();
            const nextUrl = qs ? `${global.location.pathname}?${qs}` : global.location.pathname;
            global.history.replaceState(null, '', nextUrl);
        }

        // =====================================================================
        // 3. Header Meta & Filter Controls 渲染
        // =====================================================================
        _renderMetaHeader() {
            const meta = this.atlas.meta || {};
            const gen = meta.generated || {};
            const counts = meta.counts || {};

            const genEl = document.getElementById('atlas-meta-generated');
            if (genEl) {
                const gscTag = gen.gsc_source ? ` · GSC: ${gen.gsc_source}` : ' · GSC: 未載入';
                genEl.textContent = `資料基準日 ${gen.date || '—'} · 節點 ${counts.total_nodes ?? 0} · 真實邊 ${counts.real_edges ?? 0}${gscTag}`;
            }

            const edgeSummaryEl = document.getElementById('atlas-edge-summary');
            if (edgeSummaryEl) {
                edgeSummaryEl.textContent = `真實連結 ${counts.real_edges ?? 0} 條 / 缺口建議 ${counts.gap_edges ?? 0} 條 / 孤兒 ${counts.orphan_nodes ?? 0} 篇`;
            }
        }

        _renderFilterControls() {
            // Topic 下拉選單
            const topicSelect = document.getElementById('filter-topic-select');
            if (topicSelect) {
                const topics = (this.atlas.evolution && this.atlas.evolution.topics) || [];
                const optionsHtml = ['<option value="all">全部主題 (All Topics)</option>']
                    .concat(topics.map(t => `<option value="${escapeHtml(t.topicId)}">${escapeHtml(t.topicName || t.topicId)} (${t.news_count}N / ${t.post_count}P)</option>`))
                    .join('');
                topicSelect.innerHTML = optionsHtml;
                topicSelect.value = this.state.topic;
            }

            // 層級開關群組
            const layerGroup = document.getElementById('layer-filter-group');
            if (layerGroup) {
                const layerCounts = (this.atlas.meta && this.atlas.meta.counts && this.atlas.meta.counts.layers) || {};
                layerGroup.innerHTML = Object.keys(LAYER_CONFIG).map(layerKey => {
                    const cfg = LAYER_CONFIG[layerKey];
                    const checked = this.state.layers.has(layerKey) ? 'checked' : '';
                    const cnt = layerCounts[layerKey] ?? 0;
                    return `
                      <label class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs cursor-pointer select-none">
                        <input type="checkbox" data-layer="${layerKey}" ${checked} class="rounded text-blue-600 focus:ring-blue-500" />
                        <span class="w-2 h-2 rounded-full ${cfg.dotClass}"></span>
                        <span class="text-slate-700 dark:text-slate-200">${escapeHtml(cfg.short)}</span>
                        <span class="text-[11px] font-mono text-slate-400">${cnt}</span>
                      </label>
                    `;
                }).join('');
            }

            // 同步其他輸入控件
            const anomalySelect = document.getElementById('filter-anomaly-select');
            if (anomalySelect) anomalySelect.value = this.state.filter;

            const entityToggle = document.getElementById('toggle-entity-link');
            if (entityToggle) entityToggle.checked = this.state.showEntity;

            const gapToggle = document.getElementById('toggle-gap-suggest');
            if (gapToggle) gapToggle.checked = this.state.showGap;

            const searchInput = document.getElementById('atlas-search-input');
            if (searchInput) searchInput.value = this.state.search;
        }

        // =====================================================================
        // 4. 視圖 A：演化總覽 Dashboard
        // =====================================================================
        _renderDashboard() {
            this._renderKpiGrid();
            this._renderActionQueue();
            this._renderMetricsFreshness();
            this._renderMatrixOpportunities();
            this._renderIntentOpportunities();
            this._renderTopicMatrix();
            this._renderTagHeatmap();
        }

        _renderKpiGrid() {
            const el = document.getElementById('atlas-kpi-grid');
            if (!el) return;
            const ov = (this.atlas.evolution && this.atlas.evolution.overview) || {};
            const counts = (this.atlas.meta && this.atlas.meta.counts) || {};
            const layerCounts = counts.layers || {};

            const newsCount = ov.news_count || 0;
            const calloutPct = newsCount > 0 ? Math.round(((ov.news_with_callout_count || 0) / newsCount) * 100) : 0;
            const postCount = ov.evergreen_post_count || 0;
            const timelinePct = postCount > 0 ? Math.round(((ov.posts_with_timeline_count || 0) / postCount) * 100) : 0;

            let noCalloutGap = 0;
            let noTimelineGap = 0;
            this.nodesMap.forEach(node => {
                if (node.layer === 'L2_LINE_NEWS' && !node.metrics.hasCallout) noCalloutGap++;
                if (node.layer === 'L2_LINE_POST' && (!node.metrics.hasTimeline || (node.metrics.uncitedNewerNewsCount || 0) > 0)) noTimelineGap++;
            });

            const cards = [
                { title: 'L0 脈衝快訊', value: ov.pulse_count ?? layerCounts.L0_PULSE ?? 0, sub: 'Pulse 訊號池', accent: 'text-slate-700 dark:text-slate-200', filterAction: () => this._jumpToLayer('L0_PULSE') },
                { title: 'L2 研報切片', value: newsCount, sub: `Callout 回灌 ${ov.news_with_callout_count ?? 0} (${calloutPct}%)`, accent: 'text-cyan-600 dark:text-cyan-400', filterAction: () => noCalloutGap === 0 ? this._jumpToLayer('L2_LINE_NEWS') : this._jumpToFilter('no_callout') },
                { title: 'L2 長青文', value: postCount, sub: `時間軸保鮮 ${ov.posts_with_timeline_count ?? 0} (${timelinePct}%)`, accent: 'text-blue-600 dark:text-blue-400', filterAction: () => noTimelineGap === 0 ? this._jumpToLayer('L2_LINE_POST') : this._jumpToFilter('no_timeline') },
                { title: 'L1C 專題中樞', value: ov.topic_hub_count ?? layerCounts.L1C_PLANE_TOPIC ?? 0, sub: '面級聚合頁', accent: 'text-violet-600 dark:text-violet-400', filterAction: () => this._jumpToLayer('L1C_PLANE_TOPIC') },
                { title: 'L1 點實體庫', value: (layerCounts.L1B_POINT_KNOWLEDGE ?? 0) + (layerCounts.L1A_POINT_PROJECT ?? 0), sub: `知識 ${layerCounts.L1B_POINT_KNOWLEDGE ?? 0} · 專案 ${layerCounts.L1A_POINT_PROJECT ?? 0}`, accent: 'text-amber-600 dark:text-amber-400', filterAction: () => this._jumpToLayer('L1B_POINT_KNOWLEDGE') },
                { title: '孤兒節點', value: counts.orphan_nodes ?? 0, sub: '站內連入 In=0', accent: 'text-rose-600 dark:text-rose-400', filterAction: () => this._jumpToFilter('orphan') }
            ];

            el.innerHTML = cards.map((c, idx) => `
              <button type="button" data-kpi-idx="${idx}" class="text-left bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-600 shadow-sm p-4 transition-all group">
                <div class="text-xs font-medium text-slate-500 dark:text-slate-400">${escapeHtml(c.title)}</div>
                <div class="text-2xl sm:text-3xl font-extrabold font-mono mt-1 ${c.accent}">${c.value}</div>
                <div class="text-[11px] text-slate-500 dark:text-slate-400 mt-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">${escapeHtml(c.sub)} ➔</div>
              </button>
            `).join('');

            el.querySelectorAll('[data-kpi-idx]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const idx = Number(btn.getAttribute('data-kpi-idx'));
                    if (cards[idx] && cards[idx].filterAction) cards[idx].filterAction();
                });
            });
        }

        _renderActionQueue() {
            const el = document.getElementById('atlas-action-queue');
            if (!el) return;
            const queue = (this.atlas.evolution && this.atlas.evolution.action_queue) || [];
            if (queue.length === 0) {
                el.innerHTML = '<p class="text-xs text-slate-500 col-span-full">目前無待辦行動項目。</p>';
                return;
            }

            el.innerHTML = queue.map(item => {
                const node = this.nodesMap.get(item.target);
                const title = node ? node.title : item.target;
                const relatedNode = item.related ? this.nodesMap.get(item.related) : null;
                return `
                  <button type="button" data-action-target="${escapeHtml(item.target)}" class="text-left flex flex-col justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 hover:bg-blue-50/70 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-500 transition-all">
                    <div>
                      <div class="flex items-center justify-between gap-2 mb-2">
                        <span class="px-2 py-0.5 rounded-md text-[11px] font-bold bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300">P${escapeHtml(item.priority)}</span>
                        <span class="text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">${escapeHtml(item.mode || item.category)}</span>
                      </div>
                      <div class="text-xs font-bold text-slate-900 dark:text-white line-clamp-2 leading-snug mb-1.5">${escapeHtml(title)}</div>
                      <div class="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">${escapeHtml(item.reason || '')}</div>
                    </div>
                    ${relatedNode ? `<div class="mt-2.5 pt-2 border-t border-slate-200/70 dark:border-slate-700/70 text-[11px] text-slate-500 dark:text-slate-400 truncate">關聯：${escapeHtml(relatedNode.title)}</div>` : ''}
                  </button>
                `;
            }).join('');

            el.querySelectorAll('[data-action-target]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const target = btn.getAttribute('data-action-target') || '';
                    if (!target) return;
                    if (target.startsWith('tag:')) {
                        this.state.search = target.slice(4);
                        this.state.topic = 'all';
                        this.state.filter = 'all';
                        this.state.view = 'graph';
                        this._renderFilterControls();
                        this._applyViewState(true);
                        return;
                    }
                    this.focusNodeInGraph(target, { showGap: true });
                });
            });
        }

        _renderMetricsFreshness() {
            const summaryEl = document.getElementById('atlas-metrics-freshness-summary');
            const gridEl = document.getElementById('atlas-metrics-freshness-grid');
            const gapsEl = document.getElementById('atlas-metrics-evergreen-gaps');
            if (!gridEl) return;

            const mf = this.atlas.evolution && this.atlas.evolution.metrics_freshness;
            if (!mf || !mf.available || !Array.isArray(mf.topics) || mf.topics.length === 0) {
                if (summaryEl) summaryEl.innerHTML = '';
                gridEl.innerHTML = '<p class="text-xs text-slate-500 col-span-full">尚無中央指標新鮮度資料，請重新執行 build_evolution_atlas.py。</p>';
                if (gapsEl) gapsEl.innerHTML = '';
                return;
            }

            const sum = mf.summary || {};
            if (summaryEl) {
                summaryEl.innerHTML = `
                  <span class="px-2 py-0.5 rounded-md font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300">FRESH ${sum.fresh_count ?? 0}</span>
                  <span class="px-2 py-0.5 rounded-md font-bold bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300">STALE ${sum.stale_count ?? 0}</span>
                  <span class="px-2 py-0.5 rounded-md font-bold bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">STATIC ${sum.static_count ?? 0}</span>
                  <span class="px-2 py-0.5 rounded-md font-medium bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">長青落後 ${sum.evergreen_gap_count ?? 0}</span>
                  ${mf.registry_updated_at ? `<span class="font-mono text-slate-400 dark:text-slate-500 ml-1">帳本 ${escapeHtml(mf.registry_updated_at)}</span>` : ''}
                `;
            }

            const freshnessBadge = {
                FRESH: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300',
                STALE: 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300',
                STATIC: 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
            };

            gridEl.innerHTML = mf.topics.map(item => {
                const hubNode = this.nodesMap.get(item.hub_page);
                const hubTitle = hubNode ? hubNode.title : item.topic;
                const badgeCls = freshnessBadge[item.status] || freshnessBadge.STATIC;
                const borderCls = item.status === 'STALE'
                    ? 'border-rose-300/90 dark:border-rose-800/80 hover:border-rose-500'
                    : 'border-slate-200 dark:border-slate-700 hover:border-blue-400';

                return `
                  <button type="button" data-freshness-hub="${escapeHtml(item.hub_page)}" class="text-left flex flex-col justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-blue-50/60 dark:hover:bg-slate-800 border ${borderCls} transition-all">
                    <div>
                      <div class="flex items-center justify-between gap-2 mb-1.5">
                        <span class="text-[11px] font-mono font-semibold text-slate-500 dark:text-slate-400 truncate">${escapeHtml(item.topic)}</span>
                        <span class="px-2 py-0.5 rounded-md text-[10px] font-bold flex-shrink-0 ${badgeCls}">${escapeHtml(item.status)}</span>
                      </div>
                      <div class="text-xs font-bold text-slate-900 dark:text-white line-clamp-1 mb-2">${escapeHtml(hubTitle)}</div>
                      <div class="grid grid-cols-2 gap-1.5 text-[11px] mb-2">
                        <div class="rounded-lg bg-white dark:bg-slate-900 px-2 py-1 border border-slate-200/70 dark:border-slate-700/70">
                          <div class="text-slate-400 text-[10px]">帳本最新指標</div>
                          <div class="font-mono font-bold text-slate-800 dark:text-slate-200">${escapeHtml(item.ledger_max_updated_at || '—')}</div>
                        </div>
                        <div class="rounded-lg bg-white dark:bg-slate-900 px-2 py-1 border border-slate-200/70 dark:border-slate-700/70">
                          <div class="text-slate-400 text-[10px]">Hub 最新引用</div>
                          <div class="font-mono font-bold ${item.status === 'STALE' ? 'text-rose-600 dark:text-rose-400' : 'text-slate-800 dark:text-slate-200'}">${escapeHtml(item.latest_cited_news_date || '—')}</div>
                        </div>
                      </div>
                    </div>
                    <div class="text-[11px] text-slate-500 dark:text-slate-400 leading-snug line-clamp-2">${escapeHtml(item.message || '')}</div>
                  </button>
                `;
            }).join('');

            gridEl.querySelectorAll('[data-freshness-hub]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const hubPage = btn.getAttribute('data-freshness-hub');
                    if (hubPage) this.focusNodeInGraph(hubPage);
                });
            });

            if (gapsEl) {
                const gaps = Array.isArray(mf.evergreen_gaps_top10) ? mf.evergreen_gaps_top10 : [];
                if (gaps.length === 0) {
                    gapsEl.innerHTML = '<div class="text-xs text-emerald-600 dark:text-emerald-400">所有受管長青文皆無待收錄之新研報落差。</div>';
                    return;
                }
                gapsEl.innerHTML = `
                  <div class="flex items-center justify-between gap-2 mb-2.5">
                    <h3 class="text-xs font-bold text-slate-700 dark:text-slate-200">Top ${gaps.length} 長青文更新落後清單 (Evergreen Freshness Gaps)</h3>
                    <span class="text-[11px] font-mono text-slate-400 dark:text-slate-500">共 ${sum.evergreen_gap_count ?? gaps.length} 篇</span>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
                    ${gaps.map(g => {
                        const postNode = this.nodesMap.get(g.post_link);
                        const postTitle = postNode ? postNode.title : g.post_link;
                        return `
                          <button type="button" data-gap-post="${escapeHtml(g.post_link)}" class="text-left flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/50 hover:bg-amber-50/70 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 hover:border-amber-400 transition-all">
                            <div class="min-w-0">
                              <div class="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate">${escapeHtml(postTitle)}</div>
                              <div class="text-[11px] font-mono text-slate-400 dark:text-slate-500">更新日 ${escapeHtml(g.date_modified || '—')}</div>
                            </div>
                            <span class="px-2 py-0.5 rounded-md text-[11px] font-bold font-mono flex-shrink-0 bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">+${Number(g.uncited_newer_news_count || 0)} 篇</span>
                          </button>
                        `;
                    }).join('')}
                  </div>
                `;

                gapsEl.querySelectorAll('[data-gap-post]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        const postLink = btn.getAttribute('data-gap-post');
                        if (postLink) this.focusNodeInGraph(postLink, { showGap: true });
                    });
                });
            }
        }

        _renderMatrixOpportunities() {
            const sectionEl = document.getElementById('atlas-matrix-opportunities-section');
            const summaryEl = document.getElementById('atlas-matrix-opportunities-summary');
            const accEl = document.getElementById('atlas-matrix-accumulating');
            const imbEl = document.getElementById('atlas-matrix-imbalance');
            const gapEl = document.getElementById('atlas-matrix-intent-gaps');
            if (!sectionEl || !accEl || !imbEl || !gapEl) return;

            const matrix = (this.atlas.evolution && this.atlas.evolution.content_matrix_opportunities) || null;
            const acc = (matrix && Array.isArray(matrix.accumulating_tracks)) ? matrix.accumulating_tracks : [];
            const imb = (matrix && Array.isArray(matrix.knowledge_imbalances)) ? matrix.knowledge_imbalances : [];
            const gaps = (matrix && Array.isArray(matrix.topic_intent_gaps)) ? matrix.topic_intent_gaps : [];

            if (!matrix || (acc.length === 0 && imb.length === 0 && gaps.length === 0)) {
                sectionEl.classList.add('hidden');
                return;
            }
            sectionEl.classList.remove('hidden');

            if (summaryEl) {
                summaryEl.innerHTML = `
                  <span class="px-2 py-0.5 rounded-md font-mono bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">準蒸餾 ${acc.length}</span>
                  <span class="px-2 py-0.5 rounded-md font-mono bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300">知識失衡 ${imb.length}</span>
                  <span class="px-2 py-0.5 rounded-md font-mono bg-violet-100 text-violet-800 dark:bg-violet-900/40 dark:text-violet-300">意圖缺口 ${gaps.length}</span>
                `;
            }

            const renderCotBtn = (topicId, tag, hubLink) => {
                const url = this._resolveCotUnbundleLink({
                    topicId: topicId || '',
                    tags: tag ? [tag] : [],
                    id: hubLink || ''
                });
                return `<a href="${escapeHtml(url)}" target="_blank" rel="noopener" class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-amber-50 hover:bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:hover:bg-amber-900/50 dark:text-amber-300 border border-amber-200 dark:border-amber-800/70 transition-colors">CoT 拆髓 →</a>`;
            };

            // 1. 準蒸餾賽道
            if (acc.length === 0) {
                accEl.innerHTML = '<p class="text-xs text-slate-500 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">目前無待推進之準蒸餾賽道。</p>';
            } else {
                accEl.innerHTML = acc.map(item => `
                  <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 space-y-1.5">
                    <div class="flex items-center justify-between gap-2">
                      <button type="button" data-matrix-tag="${escapeHtml(item.tag)}" class="text-xs font-bold font-mono text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 truncate">#${escapeHtml(item.tag)}</button>
                      <span class="px-1.5 py-0.5 rounded text-[10px] font-bold font-mono bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300 flex-shrink-0">差 ${Number(item.news_needed || 0)} 篇升格</span>
                    </div>
                    <div class="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                      <span class="font-mono">News ${Number(item.news_count || 0)} · ${Number(item.wave_months || 0)} 波段 · KB ${Number(item.knowledge_count || 0)}</span>
                      ${renderCotBtn(item.topicId, item.tag, '')}
                    </div>
                  </div>
                `).join('');
            }

            // 2. 知識抽髓失衡
            const imbBadgeMap = {
                BOTH: { text: '知識+長青雙缺', cls: 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300' },
                KNOWLEDGE_DEFICIT: { text: '知識詞條偏低', cls: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300' },
                SINGLE_POST_BOTTLENECK: { text: '單一長青瓶頸', cls: 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300' }
            };
            if (imb.length === 0) {
                imbEl.innerHTML = '<p class="text-xs text-slate-500 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">目前無高密度賽道知識失衡。</p>';
            } else {
                imbEl.innerHTML = imb.map(item => {
                    const b = imbBadgeMap[item.imbalance_type] || { text: item.imbalance_type || '失衡', cls: 'bg-slate-100 text-slate-700' };
                    const ratioPct = Math.round(Number(item.kb_to_news_ratio || 0) * 100);
                    return `
                      <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 space-y-1.5">
                        <div class="flex items-center justify-between gap-2">
                          <button type="button" data-matrix-tag="${escapeHtml(item.tag)}" class="text-xs font-bold font-mono text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 truncate">#${escapeHtml(item.tag)}</button>
                          <span class="px-1.5 py-0.5 rounded text-[10px] font-bold flex-shrink-0 ${b.cls}">${escapeHtml(b.text)}</span>
                        </div>
                        <div class="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                          <span class="font-mono">N:${Number(item.news_count || 0)} · P:${Number(item.post_count || 0)} · KB:${Number(item.knowledge_count || 0)} (${ratioPct}%)</span>
                          ${renderCotBtn(item.topicId, item.tag, '')}
                        </div>
                      </div>
                    `;
                }).join('');
            }

            // 3. 主題意圖矩陣缺口
            if (gaps.length === 0) {
                gapEl.innerHTML = '<p class="text-xs text-slate-500 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">目前無主題意圖缺口。</p>';
            } else {
                gapEl.innerHTML = gaps.map(item => {
                    const ic = item.intent_counts || {};
                    const weak = item.primary_weak_intent || 'VS';
                    const hubLink = normalizeLink(item.hub_link || '');
                    const hasHub = hubLink && this.nodesMap.has(hubLink);
                    const dims = ['WHAT IS', 'HOW TO', 'WHY', 'VS'];
                    const pills = dims.map(d => {
                        const cnt = Number(ic[d] || 0);
                        const isWeak = d === weak || cnt === 0;
                        const cls = isWeak
                            ? 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300 font-bold'
                            : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300';
                        return `<span class="px-1.5 py-0.5 rounded border border-slate-200/70 dark:border-slate-700/70 font-mono text-[10px] ${cls}">${escapeHtml(d)}:${cnt}</span>`;
                    }).join('');
                    return `
                      <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 space-y-1.5">
                        <div class="flex items-center justify-between gap-2">
                          ${hasHub
                            ? `<button type="button" data-matrix-node="${escapeHtml(hubLink)}" class="text-xs font-bold text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 truncate text-left">${escapeHtml(item.topicName || item.topicId)}</button>`
                            : `<span class="text-xs font-bold text-slate-900 dark:text-white truncate">${escapeHtml(item.topicName || item.topicId)}</span>`}
                          <span class="px-1.5 py-0.5 rounded text-[10px] font-bold font-mono bg-violet-100 text-violet-800 dark:bg-violet-900/40 dark:text-violet-300 flex-shrink-0">缺 ${escapeHtml(weak)}</span>
                        </div>
                        <div class="flex flex-wrap items-center justify-between gap-1.5">
                          <div class="flex flex-wrap gap-1">${pills}</div>
                          ${renderCotBtn(item.topicId, '', hubLink)}
                        </div>
                      </div>
                    `;
                }).join('');
            }

            sectionEl.querySelectorAll('[data-matrix-tag]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const tag = btn.getAttribute('data-matrix-tag') || '';
                    if (!tag) return;
                    this.state.search = tag;
                    this.state.topic = 'all';
                    this.state.filter = 'all';
                    this.state.view = 'graph';
                    this._renderFilterControls();
                    this._applyViewState(true);
                });
            });

            sectionEl.querySelectorAll('[data-matrix-node]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const nodeId = btn.getAttribute('data-matrix-node');
                    if (nodeId) this.focusNodeInGraph(nodeId);
                });
            });
        }

        _renderIntentOpportunities() {
            const sectionEl = document.getElementById('atlas-intent-opportunities-section');
            const summaryEl = document.getElementById('atlas-intent-opportunities-summary');
            const listEl = document.getElementById('atlas-intent-opportunities-list');
            if (!sectionEl || !listEl) return;

            const opp = (this.atlas.evolution && this.atlas.evolution.intent_opportunities) || null;
            if (!opp || !opp.available || !Array.isArray(opp.items) || opp.items.length === 0) {
                sectionEl.classList.add('hidden');
                return;
            }

            sectionEl.classList.remove('hidden');

            if (summaryEl) {
                summaryEl.innerHTML = `
                  <span class="px-2 py-0.5 rounded-md font-mono bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">掃描 ${Number(opp.total_queries_scanned || 0)} 詞</span>
                  <span class="px-2 py-0.5 rounded-md font-mono bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300">命中意圖 ${Number(opp.intent_matched_count || 0)}</span>
                  <span class="px-2 py-0.5 rounded-md font-mono font-semibold bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300">缺口 ${Number(opp.gap_count || opp.items.length)}（顯示 Top ${opp.items.length}）</span>
                `;
            }

            const intentTone = {
                'WHAT IS': 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300',
                'HOW TO': 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',
                'VS': 'bg-violet-100 text-violet-800 dark:bg-violet-900/40 dark:text-violet-300',
                'WHY': 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300'
            };

            listEl.innerHTML = opp.items.map((item, idx) => {
                const badgeCls = intentTone[item.intent] || 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300';
                const isUncovered = item.coverage === 'UNCOVERED';
                const covBadge = isUncovered
                    ? '<span class="px-1.5 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300">空白缺口</span>'
                    : '<span class="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">部分覆蓋</span>';
                const posText = (item.position !== null && item.position !== undefined) ? `排名 ${Number(item.position).toFixed(1)}` : '排名 —';
                const refLink = item.matched_ref && item.matched_ref.link ? normalizeLink(item.matched_ref.link) : '';
                const refTitle = item.matched_ref && item.matched_ref.title ? item.matched_ref.title : '';
                const hasRefNode = refLink && this.nodesMap.has(refLink);

                return `
                  <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div class="min-w-0 space-y-1">
                      <div class="flex flex-wrap items-center gap-1.5">
                        <span class="text-[11px] font-mono font-bold text-slate-400">#${idx + 1}</span>
                        <span class="px-1.5 py-0.5 rounded text-[10px] font-bold font-mono ${badgeCls}">${escapeHtml(item.intent)}</span>
                        ${covBadge}
                        <span class="text-sm font-bold text-slate-900 dark:text-white break-all">${escapeHtml(item.query)}</span>
                      </div>
                      <div class="text-xs text-slate-600 dark:text-slate-300">
                        建議動作：${escapeHtml(item.suggested_action || '補齊對應意圖內容')}
                      </div>
                      ${refTitle ? `
                        <div class="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          既有相關頁：${hasRefNode
                            ? `<button type="button" data-opp-node="${escapeHtml(refLink)}" class="underline hover:text-blue-600 dark:hover:text-blue-400">${escapeHtml(refTitle)}</button>`
                            : `<span>${escapeHtml(refTitle)}</span>`}
                        </div>
                      ` : ''}
                    </div>
                    <div class="flex flex-wrap sm:flex-col items-start sm:items-end justify-between gap-1.5 flex-shrink-0">
                      <div class="flex items-center gap-2 text-[11px] font-mono text-slate-600 dark:text-slate-300">
                        <span>曝光 <strong class="text-slate-900 dark:text-white">${Number(item.impressions || 0)}</strong></span>
                        <span>點擊 ${Number(item.clicks || 0)}</span>
                        <span>CTR ${Number(item.ctr || 0).toFixed(2)}%</span>
                        <span class="text-slate-400">${posText}</span>
                      </div>
                      <a href="../cot-studio/index.html?mode=intent_unbundle" target="_blank" rel="noopener" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-amber-50 hover:bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:hover:bg-amber-900/50 dark:text-amber-300 border border-amber-200 dark:border-amber-800/70 transition-colors">
                        前往 CoT Studio 拆髓 →
                      </a>
                    </div>
                  </div>
                `;
            }).join('');

            listEl.querySelectorAll('[data-opp-node]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const nodeId = btn.getAttribute('data-opp-node');
                    if (nodeId) this.focusNodeInGraph(nodeId);
                });
            });
        }

        // 執行期衍生計算單一主題的 WHAT IS / HOW TO / WHY / VS 意圖密度與長青攔截比
        _computeTopicIntentDensity(topicId, topicMeta) {
            let whatIs = 0;
            let howTo = 0;
            let why = 0;
            let vs = 0;
            let extraEvergreen = 0;

            this.nodesMap.forEach(node => {
                if (!node || node.topicId !== topicId) return;
                if (node.layer === 'L0_PULSE' || node.layer === 'L1C_PLANE_TOPIC') return;

                const title = String(node.title || '');
                if (node.layer === 'L1B_POINT_KNOWLEDGE' || INTENT_PATTERNS.whatIs.test(title)) whatIs += 1;
                if (INTENT_PATTERNS.howTo.test(title)) howTo += 1;
                if (INTENT_PATTERNS.why.test(title)) why += 1;
                if (INTENT_PATTERNS.vs.test(title)) vs += 1;

                if (node.layer === 'L2_LINE_AI_WORKFLOW' || node.layer === 'L1B_POINT_KNOWLEDGE') {
                    extraEvergreen += 1;
                }
            });

            const totalHits = whatIs + howTo + why + vs;
            const toPct = (n) => (totalHits > 0 ? Math.round((n / totalHits) * 100) : 0);
            const newsCount = (topicMeta && topicMeta.news_count) ? Number(topicMeta.news_count) : 0;
            const postCount = (topicMeta && topicMeta.post_count) ? Number(topicMeta.post_count) : 0;
            const evergreenCount = postCount + extraEvergreen;
            const denom = newsCount + evergreenCount;
            const evergreenRatio = denom > 0 ? Math.round((evergreenCount / denom) * 100) : 0;
            const isImbalanced = newsCount >= 6 && evergreenRatio < 25;

            return {
                whatIs,
                howTo,
                why,
                vs,
                totalHits,
                whatIsPct: toPct(whatIs),
                howToPct: toPct(howTo),
                whyPct: toPct(why),
                vsPct: toPct(vs),
                evergreenCount,
                evergreenRatio,
                isImbalanced
            };
        }

        _renderTopicMatrix() {
            const el = document.getElementById('atlas-topic-matrix');
            if (!el) return;
            const topics = (this.atlas.evolution && this.atlas.evolution.topics) || [];
            if (topics.length === 0) {
                el.innerHTML = '<p class="text-xs text-slate-500">尚無主題資料。</p>';
                return;
            }

            el.innerHTML = topics.map(t => {
                const badgeCls = STATUS_BADGE[t.status] || STATUS_BADGE.ACCUMULATING;
                const calloutRate = t.news_count > 0 ? Math.round((t.callout_count / t.news_count) * 100) : 0;
                const density = this._computeTopicIntentDensity(t.topicId, t);
                const cardCls = density.isImbalanced
                    ? 'bg-amber-50/50 dark:bg-amber-950/20 hover:bg-amber-50 dark:hover:bg-amber-950/35 border-amber-400/80 dark:border-amber-500/60 hover:border-amber-500'
                    : 'bg-slate-50 dark:bg-slate-800/60 hover:bg-blue-50/60 dark:hover:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-blue-400';
                const ratioCls = density.isImbalanced
                    ? 'text-amber-700 dark:text-amber-300 font-bold'
                    : 'text-emerald-600 dark:text-emerald-400 font-semibold';

                return `
                  <button type="button" data-topic-id="${escapeHtml(t.topicId)}" class="w-full text-left p-3.5 rounded-xl border transition-all ${cardCls}">
                    <div class="flex items-center justify-between gap-2 mb-2">
                      <span class="text-sm font-bold text-slate-900 dark:text-white truncate">${escapeHtml(t.topicName || t.topicId)}</span>
                      <div class="flex items-center gap-1.5 flex-shrink-0">
                        ${density.isImbalanced ? '<span class="px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200 border border-amber-300/70 dark:border-amber-600/50" title="時事新聞多但長青結構頁攔截比例低，建議前往 CoT Studio 拆髓選題">時事多・長青少</span>' : ''}
                        <span class="px-2 py-0.5 rounded-md text-[10px] font-bold ${badgeCls}">${escapeHtml(t.status)}</span>
                      </div>
                    </div>
                    <div class="grid grid-cols-5 gap-1.5 text-center text-[11px]">
                      <div class="rounded-lg bg-white dark:bg-slate-900 py-1 border border-slate-200/70 dark:border-slate-700/70">
                        <div class="text-slate-400">Hub</div>
                        <div class="font-bold font-mono text-violet-600 dark:text-violet-400">${t.hub_count ?? 0}</div>
                      </div>
                      <div class="rounded-lg bg-white dark:bg-slate-900 py-1 border border-slate-200/70 dark:border-slate-700/70">
                        <div class="text-slate-400">Post</div>
                        <div class="font-bold font-mono text-blue-600 dark:text-blue-400">${t.post_count ?? 0}</div>
                      </div>
                      <div class="rounded-lg bg-white dark:bg-slate-900 py-1 border border-slate-200/70 dark:border-slate-700/70">
                        <div class="text-slate-400">News</div>
                        <div class="font-bold font-mono text-cyan-600 dark:text-cyan-400">${t.news_count ?? 0}</div>
                      </div>
                      <div class="rounded-lg bg-white dark:bg-slate-900 py-1 border border-slate-200/70 dark:border-slate-700/70">
                        <div class="text-slate-400">Pulse</div>
                        <div class="font-bold font-mono text-slate-600 dark:text-slate-300">${t.pulse_count ?? 0}</div>
                      </div>
                      <div class="rounded-lg bg-white dark:bg-slate-900 py-1 border border-slate-200/70 dark:border-slate-700/70">
                        <div class="text-slate-400">Callout</div>
                        <div class="font-bold font-mono text-emerald-600 dark:text-emerald-400">${calloutRate}%</div>
                      </div>
                    </div>
                    <div class="mt-2.5 pt-2 border-t border-slate-200/70 dark:border-slate-700/70">
                      <div class="flex items-center justify-between text-[10px] mb-1">
                        <span class="font-semibold text-slate-500 dark:text-slate-400">意圖密度 (衍生推斷)</span>
                        <span class="font-mono ${ratioCls}">長青攔截 ${density.evergreenRatio}%</span>
                      </div>
                      <div class="h-1.5 w-full rounded-full overflow-hidden flex bg-slate-200 dark:bg-slate-700/80 mb-1.5" aria-hidden="true">
                        <div style="width:${density.whatIsPct}%" class="bg-sky-500" title="WHAT IS: ${density.whatIs} 篇 (${density.whatIsPct}%)"></div>
                        <div style="width:${density.howToPct}%" class="bg-emerald-500" title="HOW TO: ${density.howTo} 篇 (${density.howToPct}%)"></div>
                        <div style="width:${density.whyPct}%" class="bg-violet-500" title="WHY: ${density.why} 篇 (${density.whyPct}%)"></div>
                        <div style="width:${density.vsPct}%" class="bg-amber-500" title="VS: ${density.vs} 篇 (${density.vsPct}%)"></div>
                      </div>
                      <div class="grid grid-cols-4 gap-1 text-[10px] font-mono text-center">
                        <span class="px-1 py-0.5 rounded bg-sky-500/10 text-sky-700 dark:text-sky-300" title="WHAT IS 命中 ${density.whatIs} 篇">W ${density.whatIsPct}%</span>
                        <span class="px-1 py-0.5 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" title="HOW TO 命中 ${density.howTo} 篇">H ${density.howToPct}%</span>
                        <span class="px-1 py-0.5 rounded bg-violet-500/10 text-violet-700 dark:text-violet-300" title="WHY 命中 ${density.why} 篇">Y ${density.whyPct}%</span>
                        <span class="px-1 py-0.5 rounded bg-amber-500/10 text-amber-700 dark:text-amber-300" title="VS 命中 ${density.vs} 篇">VS ${density.vsPct}%</span>
                      </div>
                    </div>
                  </button>
                `;
            }).join('');

            el.querySelectorAll('[data-topic-id]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const tid = btn.getAttribute('data-topic-id');
                    this.state.topic = tid || 'all';
                    this.state.filter = 'all';
                    this.state.search = '';
                    this.state.view = 'graph';
                    this._renderFilterControls();
                    this._applyViewState(true);
                });
            });
        }

        _renderTagHeatmap() {
            const el = document.getElementById('atlas-tag-heatmap');
            if (!el) return;
            const tags = (this.atlas.evolution && this.atlas.evolution.tags) || [];
            if (tags.length === 0) {
                el.innerHTML = '<p class="text-xs text-slate-500 col-span-full">尚無標籤賽道資料。</p>';
                return;
            }

            el.innerHTML = tags.map(tg => {
                const badgeCls = STATUS_BADGE[tg.status] || STATUS_BADGE.ACCUMULATING;
                return `
                  <button type="button" data-tag-id="${escapeHtml(tg.tag)}" class="text-left p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-blue-50/60 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-400 transition-all">
                    <div class="flex items-center justify-between gap-1.5 mb-1.5">
                      <span class="text-xs font-bold font-mono text-slate-800 dark:text-slate-100 truncate">#${escapeHtml(tg.tag)}</span>
                      <span class="px-1.5 py-0.5 rounded text-[10px] font-semibold flex-shrink-0 ${badgeCls}">${escapeHtml(tg.status)}</span>
                    </div>
                    <div class="flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      <span>N:${tg.news_count ?? 0}</span>
                      <span>P:${tg.post_count ?? 0}</span>
                      <span>C:${tg.callout_count ?? 0}</span>
                      <span>W:${tg.wave_months ?? 0}m</span>
                    </div>
                  </button>
                `;
            }).join('');

            el.querySelectorAll('[data-tag-id]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const tag = btn.getAttribute('data-tag-id') || '';
                    this.state.search = tag;
                    this.state.topic = 'all';
                    this.state.filter = 'all';
                    this.state.view = 'graph';
                    this._renderFilterControls();
                    this._applyViewState(true);
                });
            });
        }

        // =====================================================================
        // 5. 視圖 C：圖譜建構與濾鏡（含 1-Hop 自動展開與 Tree View 支援）
        // =====================================================================
        _buildFilteredTopology() {
            const q = this.state.search.toLowerCase();
            const baseNodeIds = new Set();

            this.nodesMap.forEach((node, id) => {
                if (!this.state.layers.has(node.layer)) return;
                if (this.state.topic !== 'all' && node.topicId !== this.state.topic) return;

                if (this.state.filter === 'orphan' && (node.metrics.inDegree || 0) !== 0) return;
                if (this.state.filter === 'no_callout' && !(node.layer === 'L2_LINE_NEWS' && !node.metrics.hasCallout)) return;
                if (this.state.filter === 'no_timeline' && !(node.layer === 'L2_LINE_POST' && (!node.metrics.hasTimeline || (node.metrics.uncitedNewerNewsCount || 0) > 0))) return;

                if (q) {
                    const hay = `${node.title} ${node.id} ${(node.tags || []).join(' ')}`.toLowerCase();
                    if (!hay.includes(q)) return;
                }

                baseNodeIds.add(id);
            });

            // 若有選中節點，確保該節點與其 1-Hop 鄰居一併展開顯示
            const visibleIds = new Set(baseNodeIds);
            let expandedHopCount = 0;
            if (this.state.selectedNodeId && this.nodesMap.has(this.state.selectedNodeId)) {
                const sid = this.state.selectedNodeId;
                visibleIds.add(sid);
                const considerEdge = (e) => {
                    if (e.type === 'gap_suggest' && !this.state.showGap) return false;
                    return true;
                };
                (this.inEdgesMap.get(sid) || []).forEach(e => {
                    if (considerEdge(e) && !visibleIds.has(e.source)) {
                        visibleIds.add(e.source);
                        expandedHopCount++;
                    }
                });
                (this.outEdgesMap.get(sid) || []).forEach(e => {
                    if (considerEdge(e) && !visibleIds.has(e.target)) {
                        visibleIds.add(e.target);
                        expandedHopCount++;
                    }
                });
            }

            const graphNodes = [];
            visibleIds.forEach(id => {
                const n = this.nodesMap.get(id);
                if (!n) return;
                const layerCfg = LAYER_CONFIG[n.layer];
                const baseWeight = layerCfg?.baseWeight ?? 0;
                const inDegree = n.metrics?.inDegree || 0;
                const outDegree = n.metrics?.outDegree || 0;
                const score = Math.max(0, baseWeight + inDegree * 2 + outDegree * 0.5);
                const radius = Number(Math.max(6, Math.min(24, 5.5 + Math.sqrt(score) * 2.4)).toFixed(2));
                const alwaysShowLabel = n.layer === 'L1C_PLANE_TOPIC' || radius >= 16;
                graphNodes.push({
                    id: n.id,
                    label: n.label,
                    type: n.type,
                    category: n.topicId,
                    color: n.color,
                    radius,
                    alwaysShowLabel,
                    desc: `${layerCfg?.label || n.layer} · In:${inDegree} / Out:${outDegree}`
                });
            });

            const graphEdges = [];
            (this.atlas.edges || []).forEach(e => {
                if (!visibleIds.has(e.source) || !visibleIds.has(e.target)) return;
                if (e.type === 'entity_link' && !this.state.showEntity) {
                    // 選中節點的 1-Hop 實體連結仍可顯示，否則隱藏
                    const isSelectedEdge = this.state.selectedNodeId && (e.source === this.state.selectedNodeId || e.target === this.state.selectedNodeId);
                    if (!isSelectedEdge) return;
                }
                if (e.type === 'gap_suggest' && !this.state.showGap) return;

                const style = EDGE_STYLE[e.type] || EDGE_STYLE.body_link;
                graphEdges.push({
                    source: e.source,
                    target: e.target,
                    type: e.type,
                    color: style.color,
                    dashed: style.dashed
                });
            });

            // Tree View 需注入 Category 根節點 (cat-<topicId>)
            if (this.state.mode === 'tree') {
                const usedTopics = new Set(graphNodes.map(n => n.category));
                const topicNameMap = new Map();
                ((this.atlas.evolution && this.atlas.evolution.topics) || []).forEach(t => {
                    topicNameMap.set(t.topicId, t.topicName || t.topicId);
                });

                usedTopics.forEach(tid => {
                    const catId = `cat-${tid}`;
                    graphNodes.unshift({
                        id: catId,
                        label: topicNameMap.get(tid) || tid,
                        type: 'Category',
                        category: tid,
                        color: '#6366f1',
                        desc: '核心主題分類中樞'
                    });
                });

                graphNodes.forEach(n => {
                    if (n.type !== 'Category') {
                        graphEdges.push({
                            source: `cat-${n.category}`,
                            target: n.id,
                            type: 'tree_group',
                            color: '#cbd5e1',
                            dashed: false
                        });
                    }
                });
            }

            return { nodes: graphNodes, edges: graphEdges, expandedHopCount };
        }

        _renderGraph() {
            if (!this.graphEl || typeof this.graphEl.setData !== 'function') return;
            const { nodes, edges, expandedHopCount } = this._buildFilteredTopology();

            this.graphEl.setData({ nodes, edges });
            if (typeof this.graphEl.setViewMode === 'function') {
                this.graphEl.setViewMode(this.state.mode, { silent: true });
            }
            if (this.state.selectedNodeId && typeof this.graphEl.selectNode === 'function') {
                this.graphEl.selectNode(this.state.selectedNodeId, { silent: true });
            }

            const realNodeCount = nodes.filter(n => n.type !== 'Category').length;

            const emptyStateEl = document.getElementById('graph-empty-state');
            if (emptyStateEl) {
                emptyStateEl.classList.toggle('hidden', realNodeCount > 0);
                if (realNodeCount === 0) {
                    const emptyTitleEl = document.getElementById('graph-empty-title');
                    const emptyDescEl = document.getElementById('graph-empty-desc');
                    const emptyCopyMap = {
                        no_timeline: {
                            title: '長青文皆已完成時間軸保鮮',
                            desc: '目前篩選條件下無缺少時間軸或待補錄新研報的長青文章，所有長青文均維持最新狀態。'
                        },
                        no_callout: {
                            title: '研報皆已完成 Callout 回灌',
                            desc: '目前篩選條件下無缺少 Callout 關聯的研報切片，所有研報均已完成知識回灌。'
                        },
                        orphan: {
                            title: '目前無孤兒節點',
                            desc: '目前篩選條件下所有節點皆具備站內連入（In-Degree > 0），知識網路連通狀態良好。'
                        }
                    };
                    const copy = emptyCopyMap[this.state.filter] || {
                        title: '查無符合條件的節點',
                        desc: '目前的層級、主題或搜尋條件未命中任何節點，請調整條件或一鍵重設檢視全部拓樸。'
                    };
                    if (emptyTitleEl) emptyTitleEl.textContent = copy.title;
                    if (emptyDescEl) emptyDescEl.textContent = copy.desc;
                }
            }

            const statsEl = document.getElementById('graph-live-stats');
            if (statsEl) {
                const hopNote = expandedHopCount > 0 ? ` (+${expandedHopCount} 1-Hop)` : '';
                statsEl.textContent = `顯示 ${realNodeCount} 節點${hopNote} · ${edges.length} 條邊`;
            }

            // 同步一鍵複製按鈕狀態（若有選中節點則反映 1-Hop 聚焦範圍）
            const { realNodes: snapNodes, isFocused } = this._getSnapshotTopology({ nodes, edges });
            const copyBtn = document.getElementById('btn-copy-structure');
            const copyLabel = document.getElementById('copy-structure-label');
            if (copyBtn) {
                const snapCount = snapNodes.length;
                if (copyLabel) copyLabel.textContent = `AI 快照 (${isFocused ? '聚焦 ' : ''}${snapCount})`;
                copyBtn.disabled = snapCount === 0;
                copyBtn.classList.toggle('opacity-40', snapCount === 0);
                copyBtn.classList.toggle('cursor-not-allowed', snapCount === 0);
            }

            this._renderInspector();
        }

        // 解析節點所屬 topicId 對應之 CoT Studio 主題鍵值
        _resolveCotTopicKey(node) {
            if (!node) return 'winter';
            const topicMap = {
                'topic-crypto-web3': 'crypto',
                'topic-ai': 'ai',
                'topic-us-equities': 'us-equities',
                'topic-strategies-tools': 'strategies-tools'
            };
            let cotTopic = topicMap[node.topicId] || '';
            if (!cotTopic && node.topicId === 'topic-macro') {
                const hasGold = (Array.isArray(node.tags) && node.tags.some(t => /gold|黃金/i.test(String(t))))
                    || /gold/i.test(String(node.id || ''));
                cotTopic = hasGold ? 'gold' : 'winter';
            }
            return cotTopic || 'winter';
        }

        // 解析節點對應之 CoT Studio 深連結 (?topic=&article=)
        _resolveCotStudioLink(node) {
            if (!node) return '';
            const cotTopic = this._resolveCotTopicKey(node);
            const idStr = String(node.id || '');
            if (!idStr || idStr.startsWith('pulse:') || node.layer === 'L1C_PLANE_TOPIC') {
                return `../cot-studio/index.html?topic=${encodeURIComponent(cotTopic)}`;
            }
            const articleSlug = idStr.replace(/^.*\//, '').replace(/\.html$/i, '');
            return `../cot-studio/index.html?topic=${encodeURIComponent(cotTopic)}&article=${encodeURIComponent(articleSlug)}`;
        }

        // 解析節點對應之 CoT Studio 意圖拆髓深連結 (?topic=&mode=intent_unbundle)
        _resolveCotUnbundleLink(node) {
            if (!node) return '';
            const cotTopic = this._resolveCotTopicKey(node);
            return `../cot-studio/index.html?topic=${encodeURIComponent(cotTopic)}&mode=intent_unbundle`;
        }

        // =====================================================================
        // 6. Inspector Drawer（In/Out-Links + 修補建議 + 複製 Markdown 清單）
        // =====================================================================
        _renderInspector() {
            const emptyEl = document.getElementById('inspector-empty');
            const contentEl = document.getElementById('inspector-content');
            if (!emptyEl || !contentEl) return;

            const sid = this.state.selectedNodeId;
            if (!sid || !this.nodesMap.has(sid)) {
                emptyEl.classList.remove('hidden');
                contentEl.classList.add('hidden');
                return;
            }

            const node = this.nodesMap.get(sid);
            const cfg = LAYER_CONFIG[node.layer] || LAYER_CONFIG.L0_PULSE;
            const m = node.metrics || {};
            const inEdges = this.inEdgesMap.get(sid) || [];
            const outEdges = this.outEdgesMap.get(sid) || [];
            const suggestions = this._buildRepairSuggestions(node);
            const cotStudioUrl = this._resolveCotStudioLink(node);
            const cotUnbundleUrl = this._resolveCotUnbundleLink(node);

            const gscText = (m.gscImpressions !== undefined && m.gscImpressions !== null)
                ? Number(m.gscImpressions).toLocaleString()
                : '—';

            const renderEdgeList = (edges, dir) => {
                if (edges.length === 0) {
                    return '<p class="text-xs text-slate-400 py-1">無</p>';
                }
                return `<ul class="space-y-1.5 max-h-44 overflow-y-auto pr-1">${edges.map(e => {
                    const peerId = dir === 'in' ? e.source : e.target;
                    const peer = this.nodesMap.get(peerId);
                    const estyle = EDGE_STYLE[e.type] || EDGE_STYLE.body_link;
                    return `
                      <li>
                        <button type="button" data-jump-node="${escapeHtml(peerId)}" class="w-full text-left flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800/70 hover:bg-blue-50 dark:hover:bg-slate-800 border border-slate-200/70 dark:border-slate-700/70 transition-colors">
                          <span class="text-xs text-slate-700 dark:text-slate-200 truncate">${escapeHtml(peer ? peer.title : peerId)}</span>
                          <span class="px-1.5 py-0.5 rounded text-[10px] font-medium flex-shrink-0 ${estyle.badgeClass}">${escapeHtml(estyle.label)}</span>
                        </button>
                      </li>
                    `;
                }).join('')}</ul>`;
            };

            contentEl.innerHTML = `
              <div class="flex items-start justify-between gap-2">
                <div class="min-w-0">
                  <div class="flex flex-wrap items-center gap-1.5 mb-1.5">
                    <span class="px-2 py-0.5 rounded-md text-[11px] font-semibold ${cfg.badgeClass}">${escapeHtml(cfg.label)}</span>
                    <span class="px-2 py-0.5 rounded-md text-[11px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">${escapeHtml(node.topicId)}</span>
                  </div>
                  <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug break-words">${escapeHtml(node.title)}</h3>
                  <div class="mt-1 flex items-center gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    <span class="truncate">${escapeHtml(node.id)}</span>
                    <a href="${escapeHtml(node.url)}" target="_blank" rel="noopener" class="text-blue-600 dark:text-blue-400 hover:underline flex-shrink-0">開啟頁面 ↗</a>
                  </div>
                </div>
                <button id="btn-close-inspector" type="button" aria-label="關閉 Inspector" class="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">
                  ✕
                </button>
              </div>

              ${(cotStudioUrl || cotUnbundleUrl) ? `
              <!-- CoT Studio Deep-Link Actions -->
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                ${cotStudioUrl ? `
                <a href="${escapeHtml(cotStudioUrl)}" target="_blank" rel="noopener" class="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-teal-600 hover:bg-teal-700 text-white shadow-sm transition-colors">
                  <span>在 CoT Studio 開啟推演</span>
                  <span aria-hidden="true">↗</span>
                </a>
                ` : ''}
                ${cotUnbundleUrl ? `
                <a href="${escapeHtml(cotUnbundleUrl)}" target="_blank" rel="noopener" class="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition-colors">
                  <span>前往 CoT Studio 拆髓選題</span>
                  <span aria-hidden="true">↗</span>
                </a>
                ` : ''}
              </div>
              ` : ''}

              <!-- Metrics Grid -->
              <div class="grid grid-cols-3 gap-2 text-center">
                <div class="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700/70">
                  <div class="text-[11px] text-slate-500 dark:text-slate-400">In-Links</div>
                  <div class="text-lg font-bold font-mono ${m.inDegree === 0 ? 'text-rose-600 dark:text-rose-400' : 'text-slate-900 dark:text-white'}">${m.inDegree ?? 0}</div>
                </div>
                <div class="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700/70">
                  <div class="text-[11px] text-slate-500 dark:text-slate-400">Out-Links</div>
                  <div class="text-lg font-bold font-mono text-slate-900 dark:text-white">${m.outDegree ?? 0}</div>
                </div>
                <div class="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700/70">
                  <div class="text-[11px] text-slate-500 dark:text-slate-400">GSC 曝光</div>
                  <div class="text-lg font-bold font-mono text-slate-900 dark:text-white">${gscText}</div>
                </div>
              </div>

              <!-- Evolution Flags -->
              <div class="flex flex-wrap gap-1.5 text-[11px]">
                ${node.layer === 'L2_LINE_NEWS' ? `<span class="px-2 py-0.5 rounded-md ${m.hasCallout ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300' : 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300'}">Callout: ${m.hasCallout ? '已有' : '缺漏'}</span>` : ''}
                ${node.layer === 'L2_LINE_POST' ? `<span class="px-2 py-0.5 rounded-md ${m.hasTimeline ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300' : 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300'}">時間軸: ${m.hasTimeline ? '已有' : '缺漏'}</span>` : ''}
                ${(m.uncitedNewerNewsCount || 0) > 0 ? `<span class="px-2 py-0.5 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300">待補錄新研報: ${m.uncitedNewerNewsCount}</span>` : ''}
                ${(node.tags || []).slice(0, 5).map(t => `<span class="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-mono">#${escapeHtml(t)}</span>`).join('')}
              </div>

              <!-- Repair Suggestions + Copy Markdown -->
              <div class="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/60 space-y-2.5">
                <div class="flex items-center justify-between gap-2">
                  <h4 class="text-xs font-bold text-amber-900 dark:text-amber-200">修補與治理建議 (${suggestions.length})</h4>
                  <button id="btn-copy-repair-md" type="button" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-amber-600 hover:bg-amber-700 text-white transition-colors">
                    複製修補清單 (MD)
                  </button>
                </div>
                ${suggestions.length === 0
                    ? '<p class="text-xs text-emerald-700 dark:text-emerald-300">此節點目前無明顯演化或孤兒缺口。</p>'
                    : `<ul class="space-y-1.5 text-xs text-slate-700 dark:text-slate-200 list-disc pl-4">${suggestions.map(s => `<li>${escapeHtml(s)}</li>`).join('')}</ul>`
                }
              </div>

              <!-- In-Links -->
              <div class="space-y-1.5">
                <h4 class="text-xs font-bold text-slate-700 dark:text-slate-300">連入清單 In-Links (${inEdges.length})</h4>
                ${renderEdgeList(inEdges, 'in')}
              </div>

              <!-- Out-Links -->
              <div class="space-y-1.5">
                <h4 class="text-xs font-bold text-slate-700 dark:text-slate-300">連出清單 Out-Links (${outEdges.length})</h4>
                ${renderEdgeList(outEdges, 'out')}
              </div>
            `;

            emptyEl.classList.add('hidden');
            contentEl.classList.remove('hidden');

            const closeBtn = document.getElementById('btn-close-inspector');
            if (closeBtn) {
                closeBtn.addEventListener('click', () => {
                    this.state.selectedNodeId = null;
                    this._syncUrlState();
                    this._renderGraph();
                });
            }

            const copyBtn = document.getElementById('btn-copy-repair-md');
            if (copyBtn) {
                copyBtn.addEventListener('click', () => this._copyRepairMarkdown(node, suggestions));
            }

            contentEl.querySelectorAll('[data-jump-node]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const nextId = btn.getAttribute('data-jump-node');
                    if (nextId) this.focusNodeInGraph(nextId);
                });
            });
        }

        _buildRepairSuggestions(node) {
            const list = [];
            const m = node.metrics || {};

            if ((m.inDegree || 0) === 0 && node.layer !== 'L0_PULSE') {
                list.push('孤兒節點（In-Degree = 0）：建議自同主題專題中樞或相關長青文補入指向連結。');
            }

            const bf = this.backfillMap.get(node.id);
            if (bf) {
                const targets = (bf.target_posts || []).slice(0, 3).join('、');
                list.push(`補入 \`.evergreen-callout\` 向下回灌區塊，導流至長青文：${targets || '同主題長青文'}。`);
            } else if (node.layer === 'L2_LINE_NEWS' && !m.hasCallout) {
                list.push('尚未插入 `.evergreen-callout`：確認同主題是否已有長青文可承接權重。');
            }

            const fg = this.freshnessMap.get(node.id);
            if (fg) {
                if (!fg.has_timeline) {
                    list.push('缺「歷史實證時間軸」區塊：建議補建時間軸以承接後續 news/ 切片。');
                }
                if ((fg.uncited_newer_news_count || 0) > 0) {
                    const newer = (fg.uncited_newer_news || []).slice(0, 3).join('、');
                    list.push(`時間軸保鮮缺口：有 ${fg.uncited_newer_news_count} 篇較新研報尚未引用（${newer}）。`);
                }
            }

            const swList = this.sameWaveMap.get(node.id) || [];
            swList.slice(0, 2).forEach(sw => {
                const peer = sw.earlier_link === node.id ? sw.later_link : sw.earlier_link;
                list.push(`同波段 1–7 天切片未匯流（#${sw.tag}）：建議與 \`${peer}\` 建立單向匯流連結。`);
            });

            return list;
        }

        _copyRepairMarkdown(node, suggestions) {
            const items = suggestions.length > 0
                ? suggestions.map(s => `- [ ] ${s}`).join('\n')
                : '- [x] 目前無急迫演化缺口';
            const md = [
                `### 修補清單：${node.title}`,
                `- 路徑：\`${node.id}\``,
                `- 層級：\`${node.layer}\` | 主題：\`${node.topicId}\``,
                `- 連結度：In=${node.metrics.inDegree ?? 0} / Out=${node.metrics.outDegree ?? 0}`,
                '',
                items
            ].join('\n');
            this._copyTextToClipboard(md, '已複製 Markdown 修補清單至剪貼簿');
        }

        _copyTextToClipboard(text, successMsg) {
            if (global.isSecureContext && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
                navigator.clipboard.writeText(text)
                    .then(() => this._showToast(successMsg))
                    .catch(() => {
                        if (!this._fallbackCopy(text, successMsg)) {
                            this._showToast('剪貼簿權限受限，請改用 HTTPS 安全連線開啟或手動複製');
                        }
                    });
            } else {
                this._fallbackCopy(text, successMsg);
            }
        }

        _fallbackCopy(text, successMsg) {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.setAttribute('readonly', '');
            ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0;';
            document.body.appendChild(ta);
            ta.focus({ preventScroll: true });
            ta.select();
            ta.setSelectionRange(0, text.length);
            let ok = false;
            try {
                ok = document.execCommand('copy');
            } catch (_) {
                ok = false;
            }
            document.body.removeChild(ta);
            if (ok) {
                this._showToast(successMsg || '已複製至剪貼簿');
            } else {
                this._showToast('剪貼簿權限受限，請改用 HTTPS 安全連線開啟或手動複製');
            }
            return ok;
        }

        // ---- AI 結構快照序列化 ----
        _toAbsoluteUrl(node) {
            const id = node.id;
            if (id.startsWith('pulse:')) {
                return `${SITE_ORIGIN}/pulse.html (Pulse ID: ${id.replace('pulse:', '')})`;
            }
            if (id.startsWith('http://') || id.startsWith('https://')) return id;
            const path = id.startsWith('/') ? id : `/${id}`;
            return `${SITE_ORIGIN}${path}`;
        }

        _getSnapshotTopology(topology) {
            const { nodes, edges } = topology || this._buildFilteredTopology();
            // 過濾虛擬節點與虛擬邊
            const realNodes = nodes.filter(n => n.type !== 'Category');
            const realEdges = edges.filter(e => e.type !== 'tree_group');

            const sid = this.state.selectedNodeId;
            if (sid && this.nodesMap.has(sid)) {
                const focusIds = new Set([sid]);
                realEdges.forEach(e => {
                    if (e.source === sid) focusIds.add(e.target);
                    else if (e.target === sid) focusIds.add(e.source);
                });
                return {
                    realNodes: realNodes.filter(n => focusIds.has(n.id)),
                    realEdges: realEdges.filter(e => focusIds.has(e.source) && focusIds.has(e.target)),
                    isFocused: true,
                    focusNode: this.nodesMap.get(sid)
                };
            }
            return { realNodes, realEdges, isFocused: false, focusNode: null };
        }

        _buildStructureMarkdown() {
            const { realNodes, realEdges, isFocused, focusNode } = this._getSnapshotTopology();

            if (realNodes.length === 0) return null;

            const lines = [];
            // AI 提示詞前綴
            lines.push('> **AI 掃描指令**：請逐一連網開啟下方「樹狀目錄」的所有網址，');
            lines.push('> 彙整各頁面的最新資訊與更新狀態，並根據「拓樸關聯」');
            lines.push('> 指出任何缺失連結或可強化的內容交叉引用。');
            lines.push('');

            // Context Header
            const now = new Date();
            const ts = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
            lines.push(`## Content Evolution Atlas — 結構快照`);
            lines.push(`- 匯出時間：${ts}`);
            lines.push(`- 篩選節點：${realNodes.length} 個 · 關聯邊：${realEdges.length} 條`);

            // 篩選條件語境
            const topicNames = new Map();
            ((this.atlas.evolution && this.atlas.evolution.topics) || []).forEach(t => {
                topicNames.set(t.topicId, t.topicName || t.topicId);
            });
            const curTopic = this.state.topic === 'all' ? '全部' : (topicNames.get(this.state.topic) || this.state.topic);
            const curLayers = Array.from(this.state.layers).map(k => LAYER_CONFIG[k]?.short || k).join(', ');
            const curFilter = this.state.filter === 'all' ? '無' : this.state.filter;
            const curSearch = this.state.search || '無';
            const focusSuffix = (isFocused && focusNode) ? ` · Focus=${focusNode.title}` : '';
            lines.push(`- 篩選條件：Topic=${curTopic} · Layer=[${curLayers}] · Filter=${curFilter} · Search=${curSearch}${focusSuffix}`);
            lines.push('');

            // 樹狀目錄：按 Topic → Layer 分群
            lines.push('## 樹狀目錄');
            lines.push('');
            const topicMap = new Map();
            realNodes.forEach(n => {
                const node = this.nodesMap.get(n.id);
                if (!node) return;
                const tid = node.topicId || '_ungrouped';
                if (!topicMap.has(tid)) topicMap.set(tid, []);
                topicMap.get(tid).push(node);
            });

            const topicNameMap = new Map();
            ((this.atlas.evolution && this.atlas.evolution.topics) || []).forEach(t => {
                topicNameMap.set(t.topicId, t.topicName || t.topicId);
            });

            topicMap.forEach((nodesInTopic, tid) => {
                const topicLabel = topicNameMap.get(tid) || tid;
                lines.push(`### ${topicLabel}`);
                // 依 LAYER_ORDER 排序
                nodesInTopic.sort((a, b) => {
                    const ai = LAYER_ORDER.indexOf(a.layer);
                    const bi = LAYER_ORDER.indexOf(b.layer);
                    return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
                });
                nodesInTopic.forEach(node => {
                    const layerShort = LAYER_CONFIG[node.layer]?.short || node.layer;
                    const url = this._toAbsoluteUrl(node);
                    lines.push(`- **[${layerShort}]** ${node.title}  `);
                    lines.push(`  ${url}`);
                });
                lines.push('');
            });

            // 拓樸關聯鄰接表
            lines.push('## 拓樸關聯');
            lines.push('');
            const normalEdges = realEdges.filter(e => e.type !== 'gap_suggest');
            const gapEdges = realEdges.filter(e => e.type === 'gap_suggest');

            if (normalEdges.length > 0) {
                lines.push('### 既有連結');
                normalEdges.forEach(e => {
                    const srcNode = this.nodesMap.get(e.source);
                    const tgtNode = this.nodesMap.get(e.target);
                    const srcLabel = srcNode ? srcNode.title : e.source;
                    const tgtLabel = tgtNode ? tgtNode.title : e.target;
                    const edgeLabel = EDGE_STYLE[e.type]?.label || e.type;
                    lines.push(`- ${srcLabel} → ${tgtLabel}（${edgeLabel}）`);
                });
                lines.push('');
            }

            if (gapEdges.length > 0) {
                lines.push('### 缺口建議 (gap_suggest)');
                gapEdges.forEach(e => {
                    const srcNode = this.nodesMap.get(e.source);
                    const tgtNode = this.nodesMap.get(e.target);
                    const srcLabel = srcNode ? srcNode.title : e.source;
                    const tgtLabel = tgtNode ? tgtNode.title : e.target;
                    lines.push(`- ⚠️ ${srcLabel} → ${tgtLabel}（建議補連）`);
                });
                lines.push('');
            }

            return { markdown: lines.join('\n'), realCount: realNodes.length };
        }

        _copyCurrentStructure() {
            const result = this._buildStructureMarkdown();
            if (!result) {
                this._showToast('目前無可複製的節點，請調整篩選條件');
                return;
            }
            const { markdown, realCount } = result;
            const suffix = realCount > 100 ? '（範圍較大，建議分段掃描）' : '';
            this._copyTextToClipboard(markdown, `已複製 ${realCount} 節點的 AI 結構快照${suffix}`);
        }

        // =====================================================================
        // 7. 互動綁定、跳轉輔助與 Header 搜尋攔截
        // =====================================================================
        focusNodeInGraph(nodeId, opts = {}) {
            if (!this.nodesMap.has(nodeId)) return;
            const node = this.nodesMap.get(nodeId);
            this.state.view = 'graph';
            this.state.selectedNodeId = nodeId;
            this.state.layers.add(node.layer);
            if (opts.showGap) this.state.showGap = true;
            if (opts.showEntity) this.state.showEntity = true;

            this._renderFilterControls();
            this._applyViewState(true);
        }

        _jumpToLayer(layerKey) {
            this.state.view = 'graph';
            this.state.filter = 'all';
            this.state.topic = 'all';
            this.state.layers = new Set([layerKey]);
            if (layerKey === 'L1B_POINT_KNOWLEDGE' || layerKey === 'L1A_POINT_PROJECT') {
                this.state.showEntity = true;
            }
            this._renderFilterControls();
            this._applyViewState(true);
        }

        _jumpToFilter(filterKey) {
            this.state.view = 'graph';
            this.state.filter = filterKey;
            this.state.topic = 'all';
            if (filterKey === 'no_callout') {
                this.state.layers = new Set(['L2_LINE_NEWS', 'L2_LINE_POST']);
                this.state.showGap = true;
            } else if (filterKey === 'no_timeline') {
                this.state.layers = new Set(['L2_LINE_POST', 'L2_LINE_NEWS']);
                this.state.showGap = true;
            } else if (filterKey === 'orphan') {
                this.state.layers = new Set(Object.keys(LAYER_CONFIG).filter(k => k !== 'L0_PULSE'));
            }
            this._renderFilterControls();
            this._applyViewState(true);
        }

        _resetFilters() {
            this.state.mode = 'topology';
            this.state.topic = 'all';
            this.state.layers = new Set(Object.keys(LAYER_CONFIG).filter(k => LAYER_CONFIG[k].defaultOn));
            this.state.filter = 'all';
            this.state.showEntity = false;
            this.state.showGap = false;
            this.state.search = '';
            this.state.selectedNodeId = null;
            this._renderFilterControls();
            this._applyViewState(true);
        }

        _applyViewState(shouldSyncUrl) {
            const dashEl = document.getElementById('atlas-view-dashboard');
            const graphViewEl = document.getElementById('atlas-view-graph');
            const tabDash = document.getElementById('tab-btn-dashboard');
            const tabGraph = document.getElementById('tab-btn-graph');

            const isGraph = this.state.view === 'graph';
            if (dashEl) dashEl.classList.toggle('hidden', isGraph);
            if (graphViewEl) graphViewEl.classList.toggle('hidden', !isGraph);

            const activeCls = ['bg-white', 'dark:bg-slate-700', 'text-blue-600', 'dark:text-blue-300', 'shadow-sm'];
            const idleCls = ['text-slate-600', 'dark:text-slate-300'];

            if (tabDash && tabGraph) {
                tabDash.setAttribute('aria-selected', String(!isGraph));
                tabGraph.setAttribute('aria-selected', String(isGraph));
                activeCls.forEach(c => {
                    tabDash.classList.toggle(c, !isGraph);
                    tabGraph.classList.toggle(c, isGraph);
                });
                idleCls.forEach(c => {
                    tabDash.classList.toggle(c, isGraph);
                    tabGraph.classList.toggle(c, !isGraph);
                });
            }

            // 同步 Topology / Tree 按鈕外觀
            const btnTopo = document.getElementById('graph-mode-topology');
            const btnTree = document.getElementById('graph-mode-tree');
            if (btnTopo && btnTree) {
                const isTree = this.state.mode === 'tree';
                activeCls.forEach(c => {
                    btnTopo.classList.toggle(c, !isTree);
                    btnTree.classList.toggle(c, isTree);
                });
                idleCls.forEach(c => {
                    btnTopo.classList.toggle(c, isTree);
                    btnTree.classList.toggle(c, !isTree);
                });
            }

            if (shouldSyncUrl) this._syncUrlState();
            if (isGraph) {
                // 等待容器從 hidden 恢復寬高後再觸發渲染
                requestAnimationFrame(() => this._renderGraph());
            }
        }

        _bindUIEvents() {
            // 視圖切換
            document.querySelectorAll('[data-view]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const nextView = btn.getAttribute('data-view');
                    if (nextView && nextView !== this.state.view) {
                        this.state.view = nextView;
                        this._applyViewState(true);
                    }
                });
            });

            // Topology / Tree 切換
            document.querySelectorAll('[data-mode]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const nextMode = btn.getAttribute('data-mode');
                    if (nextMode && nextMode !== this.state.mode) {
                        this.state.mode = nextMode;
                        this._applyViewState(true);
                    }
                });
            });

            // Topic 篩選
            const topicSelect = document.getElementById('filter-topic-select');
            if (topicSelect) {
                topicSelect.addEventListener('change', (e) => {
                    this.state.topic = e.target.value || 'all';
                    this._syncUrlState();
                    this._renderGraph();
                });
            }

            // 異常篩選
            const anomalySelect = document.getElementById('filter-anomaly-select');
            if (anomalySelect) {
                anomalySelect.addEventListener('change', (e) => {
                    this.state.filter = e.target.value || 'all';
                    this._syncUrlState();
                    this._renderGraph();
                });
            }

            // 層級勾選
            const layerGroup = document.getElementById('layer-filter-group');
            if (layerGroup) {
                layerGroup.addEventListener('change', (e) => {
                    const cb = e.target;
                    const layerKey = cb && cb.getAttribute && cb.getAttribute('data-layer');
                    if (!layerKey) return;
                    if (cb.checked) this.state.layers.add(layerKey);
                    else this.state.layers.delete(layerKey);
                    this._syncUrlState();
                    this._renderGraph();
                });
            }

            // 邊開關
            const entityToggle = document.getElementById('toggle-entity-link');
            if (entityToggle) {
                entityToggle.addEventListener('change', (e) => {
                    this.state.showEntity = Boolean(e.target.checked);
                    this._syncUrlState();
                    this._renderGraph();
                });
            }

            const gapToggle = document.getElementById('toggle-gap-suggest');
            if (gapToggle) {
                gapToggle.addEventListener('change', (e) => {
                    this.state.showGap = Boolean(e.target.checked);
                    this._syncUrlState();
                    this._renderGraph();
                });
            }

            // 重置篩選（工具列 + 空狀態覆蓋層共用）
            const resetBtn = document.getElementById('btn-reset-filters');
            if (resetBtn) {
                resetBtn.addEventListener('click', () => this._resetFilters());
            }
            const emptyResetBtn = document.getElementById('btn-empty-reset');
            if (emptyResetBtn) {
                emptyResetBtn.addEventListener('click', () => this._resetFilters());
            }

            // 一鍵複製 AI 結構快照
            const copyStructBtn = document.getElementById('btn-copy-structure');
            if (copyStructBtn) {
                copyStructBtn.addEventListener('click', () => this._copyCurrentStructure());
            }

            // 頁內搜尋框
            const searchInput = document.getElementById('atlas-search-input');
            if (searchInput) {
                searchInput.addEventListener('input', (e) => {
                    this.state.search = e.target.value.trim();
                    if (this.state.search && this.state.view !== 'graph') {
                        this.state.view = 'graph';
                        this._applyViewState(true);
                    } else {
                        this._syncUrlState();
                        if (this.state.view === 'graph') this._renderGraph();
                    }
                });
            }

            // 監聽圖譜模式切換與節點選取事件
            if (this.graphEl) {
                this.graphEl.addEventListener('graph-mode-change', (e) => {
                    const nextMode = e && e.detail && e.detail.mode;
                    if (nextMode && ['topology', 'tree'].includes(nextMode) && nextMode !== this.state.mode) {
                        this.state.mode = nextMode;
                        this._applyViewState(true);
                    }
                });

                this.graphEl.addEventListener('node-selected', (e) => {
                    const node = e && e.detail;
                    if (!node) return;
                    if (node.type === 'Category') {
                        const tid = node.category || String(node.id || '').replace(/^cat-/, '');
                        if (!tid) return;
                        this.state.topic = (this.state.topic === tid) ? 'all' : tid;
                        this.state.selectedNodeId = null;
                        const topicSelect = document.getElementById('filter-topic-select');
                        if (topicSelect) topicSelect.value = this.state.topic;
                        this._syncUrlState();
                        this._renderGraph();
                        return;
                    }
                    if (this.nodesMap.has(node.id)) {
                        if (this.state.selectedNodeId === node.id) return;
                        this.state.selectedNodeId = node.id;
                        this._syncUrlState();
                        this._renderGraph();
                    }
                });
            }
        }

        // 複製自 apps/archive/index.html（依三次法則，第二次使用直接複用邏輯）
        _bindHeaderSearchIntercept() {
            const checkHeader = setInterval(() => {
                const headerHost = document.querySelector('#header-host');
                if (headerHost && headerHost.shadowRoot) {
                    const searchInputs = headerHost.shadowRoot.querySelectorAll('.header-search-input, .mobile-search-input');
                    if (searchInputs.length > 0) {
                        clearInterval(checkHeader);
                        searchInputs.forEach(input => {
                            if (this.state.search) input.value = this.state.search;

                            input.addEventListener('input', (e) => {
                                this.state.search = e.target.value.trim();
                                const pageSearch = document.getElementById('atlas-search-input');
                                if (pageSearch) pageSearch.value = this.state.search;
                                if (this.state.search && this.state.view !== 'graph') {
                                    this.state.view = 'graph';
                                    this._applyViewState(true);
                                } else {
                                    this._syncUrlState();
                                    if (this.state.view === 'graph') this._renderGraph();
                                }
                            });

                            input.addEventListener('keydown', (e) => {
                                if (e.key === 'Enter') {
                                    e.preventDefault();
                                    e.stopPropagation();
                                }
                            });
                        });
                    }
                }
            }, 100);

            setTimeout(() => clearInterval(checkHeader), 10000);
        }
    }

    global.EvolutionAtlasApp = EvolutionAtlasApp;
})(window);
