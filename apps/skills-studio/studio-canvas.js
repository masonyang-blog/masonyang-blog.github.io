/**
 * Cognitive Skills Studio — 5C Interactive Spatial Canvas Module
 * -------------------------------------------------------------------------
 * 按需動態 import() 載入之獨立模組：管理 5 大空間降載畫布渲染、拖曳座標板、
 * 外環雜訊過濾與 localStorage 自動暫存，降低首屏 JS 解析負擔。
 */

import {
    CANVAS_STORAGE_KEY,
    CANVAS_META,
    escapeHtml
} from './studio-engine.js';

const QUAD_COLORS = ['bg-emerald-600', 'bg-sky-600', 'bg-indigo-600', 'bg-amber-600', 'bg-rose-600'];

function getCanvasExamples() {
    return {
        showdown: {
            topic: '通用範例：遠距工作是否全面降低跨部門創新效率？',
            left: '• 主流觀點認為實體辦公室能激發偶發交流與文化凝聚\n• 擔心遠距協作導致新人融入緩慢、溝通延遲',
            catalyst: '未來 12 個月「跨時區非同步文件文化」團隊的核心專案交付週期與離職率數據',
            right: '• 實證顯示深度工作時間增加 35%，減少無效打斷\n• 真正的瓶頸在於「缺乏文字化 SOP」，而非物理距離本身'
        },
        waterfall: {
            topic: '通用範例：生成式 AI 工具普及對知識型團隊產出的傳導',
            top: '團隊全員導入高階 AI 助理，單份初稿與程式碼生成時間縮短 70%。',
            middle: '【關鍵瓶頸】人類審核驗證速度（QA 頻寬）＋ 跨模組架構決策責任歸屬成為新卡點，低品質 AI 產出反而增加審查負擔。',
            bottom: '平庸執行力快速貶值；具備「高階問題定義、系統審計與紅隊排雷能力」的決策者槓桿倍增。'
        },
        quadrant: {
            topic: '通用範例：個人知識與學習工具定位對比',
            xLeft: '低維護成本 / 極速上手',
            xRight: '高配置門檻 / 高度客製',
            yTop: '高結構推理 / 複利效應強',
            yBottom: '偏向暫存 / 難以複用',
            nodes: [
                { id: 1, label: '雙鏈圖譜筆記', x: 76, y: 22, color: 'bg-emerald-600' },
                { id: 2, label: '5C 空間畫布', x: 26, y: 24, color: 'bg-sky-600' },
                { id: 3, label: '純文字清單', x: 22, y: 74, color: 'bg-amber-600' },
                { id: 4, label: '過度裝飾看板', x: 78, y: 76, color: 'bg-rose-600' }
            ]
        },
        bifurcation: {
            topic: '通用範例：評估一項新技術導入團隊的決策門檻',
            baseline: '目前團隊處於概念驗證（PoC）階段，每週投入 10 小時測試，舊流程尚可穩定運作。',
            threshold: '連續 4 週內，核心任務平均處理時間是否縮短 ≥ 30% 且錯誤率低於 2%',
            bullTitle: '突破門檻：全面標準化導入',
            bullDesc: '撰寫正式 SOP 並將其封裝成團隊共用 Skill，淘汰舊有手工流程。',
            bearTitle: '未過門檻：立即止損降級',
            bearDesc: '僅保留為個人選用輔助工具，停止投入團隊整合工時，避免沉沒成本擴散。'
        },
        coreRing: {
            topic: '通用範例：長期職涯護城河 vs. 短期工具焦慮',
            core: '1. 跨領域底層心智模型（數學函數、賽局、系統拆解）\n2. 清晰定義問題與抗干擾決策能力\n3. 可累積的公開作品與信任資產',
            trigger: '底層領域的價值交換邏輯徹底消失，且自身核心推理能力無法遷移至新介面',
            noises: [
                { id: 1, text: '每週冒出的數十個新 AI 套件焦慮', filtered: false },
                { id: 2, text: '社群媒體上的極端唱衰標題黨', filtered: true },
                { id: 3, text: '單一專案的短暫外部雜音', filtered: false }
            ]
        }
    };
}

function getCanvasEmpty() {
    return {
        showdown: { topic: '', left: '', catalyst: '', right: '' },
        waterfall: { topic: '', top: '', middle: '', bottom: '' },
        quadrant: { topic: '', xLeft: 'X 軸左端', xRight: 'X 軸右端', yTop: 'Y 軸頂端', yBottom: 'Y 軸底端', nodes: [] },
        bifurcation: { topic: '', baseline: '', threshold: '', bullTitle: '過門檻劇本', bullDesc: '', bearTitle: '未過門檻劇本', bearDesc: '' },
        coreRing: { topic: '', core: '', trigger: '', noises: [] }
    };
}

function loadCanvasDataSafe() {
    const defaults = getCanvasExamples();
    try {
        const raw = localStorage.getItem(CANVAS_STORAGE_KEY);
        if (!raw) return defaults;
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return defaults;
        const merged = {};
        Object.keys(defaults).forEach(key => {
            const src = parsed[key];
            if (src && typeof src === 'object' && !Array.isArray(src)) {
                merged[key] = { ...defaults[key], ...src };
                if (key === 'quadrant' && !Array.isArray(merged[key].nodes)) {
                    merged[key].nodes = defaults.quadrant.nodes;
                }
                if (key === 'coreRing' && !Array.isArray(merged[key].noises)) {
                    merged[key].noises = defaults.coreRing.noises;
                }
            } else {
                merged[key] = defaults[key];
            }
        });
        return merged;
    } catch (e) {
        return defaults;
    }
}

let canvasData = loadCanvasDataSafe();
let canvasSaveTimer = null;
let lifecycleBound = false;

export function saveCanvasDataNow() {
    if (canvasSaveTimer) {
        clearTimeout(canvasSaveTimer);
        canvasSaveTimer = null;
    }
    try {
        localStorage.setItem(CANVAS_STORAGE_KEY, JSON.stringify(canvasData));
    } catch (e) {
        // 配額不足或隱私模式時靜默略過
    }
}

export function flushCanvasSave() {
    if (canvasSaveTimer) saveCanvasDataNow();
}

function scheduleSaveCanvasData(delayMs = 300) {
    if (canvasSaveTimer) clearTimeout(canvasSaveTimer);
    canvasSaveTimer = setTimeout(() => {
        canvasSaveTimer = null;
        try {
            localStorage.setItem(CANVAS_STORAGE_KEY, JSON.stringify(canvasData));
        } catch (e) {
            // 配額不足或隱私模式時靜默略過
        }
    }, delayMs);
}

export function initCanvasLifecycle() {
    if (lifecycleBound) return;
    lifecycleBound = true;
    window.addEventListener('pagehide', () => {
        flushCanvasSave();
    });
}

export function loadCanvasExample(activeCanvasId) {
    canvasData[activeCanvasId] = getCanvasExamples()[activeCanvasId];
    saveCanvasDataNow();
}

export function clearCanvas(activeCanvasId) {
    canvasData[activeCanvasId] = getCanvasEmpty()[activeCanvasId];
    saveCanvasDataNow();
}

function renderQuadNodes() {
    const layer = document.getElementById('d-quad-nodes');
    const board = document.getElementById('d-quad-board');
    if (!layer || !board) return;
    const nodes = canvasData.quadrant.nodes;
    layer.innerHTML = nodes.map(n => `
        <div class="quadrant-node absolute -translate-x-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing touch-none"
            data-nid="${n.id}" style="left:${n.x}%; top:${n.y}%;">
            <div class="flex items-center gap-1.5 px-2.5 py-1 rounded-full ${n.color} text-white text-xs font-semibold shadow-lg border border-white/20 whitespace-nowrap">
                <span>${escapeHtml(n.label)}</span>
                <button type="button" data-rm-nid="${n.id}" aria-label="移除 ${escapeHtml(n.label)}" class="ml-0.5 w-4 h-4 rounded-full bg-black/30 hover:bg-black/60 text-[10px] leading-none cursor-pointer">×</button>
            </div>
        </div>
    `).join('');

    layer.querySelectorAll('[data-rm-nid]').forEach(btn => {
        btn.addEventListener('pointerdown', e => e.stopPropagation());
        btn.addEventListener('click', e => {
            e.stopPropagation();
            const id = Number(btn.dataset.rmNid);
            canvasData.quadrant.nodes = canvasData.quadrant.nodes.filter(x => x.id !== id);
            renderQuadNodes();
            saveCanvasDataNow();
        });
    });

    layer.querySelectorAll('.quadrant-node').forEach(el => {
        el.addEventListener('pointerdown', e => {
            const id = Number(el.dataset.nid);
            const node = canvasData.quadrant.nodes.find(x => x.id === id);
            if (!node) return;
            el.setPointerCapture(e.pointerId);
            const rect = board.getBoundingClientRect();
            const onMove = ev => {
                node.x = Math.round(Math.max(8, Math.min(92, ((ev.clientX - rect.left) / rect.width) * 100)));
                node.y = Math.round(Math.max(8, Math.min(92, ((ev.clientY - rect.top) / rect.height) * 100)));
                el.style.left = `${node.x}%`;
                el.style.top = `${node.y}%`;
            };
            const onUp = () => {
                el.removeEventListener('pointermove', onMove);
                el.removeEventListener('pointerup', onUp);
                el.removeEventListener('pointercancel', onUp);
                saveCanvasDataNow();
            };
            el.addEventListener('pointermove', onMove);
            el.addEventListener('pointerup', onUp);
            el.addEventListener('pointercancel', onUp);
        });
    });
}

function renderNoiseChips() {
    const list = document.getElementById('d-cr-noises');
    if (!list) return;
    const noises = canvasData.coreRing.noises;
    if (noises.length === 0) {
        list.innerHTML = '<span class="text-xs text-slate-500 italic">目前沒有外環雜訊。</span>';
        return;
    }
    list.innerHTML = noises.map(item => `
        <div data-tg-n="${item.id}" role="button" tabindex="0" aria-pressed="${item.filtered ? 'true' : 'false'}" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs border cursor-pointer select-none transition-all ${
            item.filtered
                ? 'bg-slate-200/70 dark:bg-slate-900/60 border-slate-300 dark:border-slate-800 text-slate-400 dark:text-slate-600 line-through'
                : 'bg-white dark:bg-[#141d30] border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-200 hover:border-slate-500 dark:hover:border-slate-400'
        }">
            <span>${escapeHtml(item.text)}</span>
            <button type="button" data-del-n="${item.id}" aria-label="刪除雜訊 ${escapeHtml(item.text)}" class="text-slate-400 hover:text-rose-500 dark:hover:text-rose-400 font-bold cursor-pointer">×</button>
        </div>
    `).join('');

    list.querySelectorAll('[data-tg-n]').forEach(el => {
        const toggleNoise = () => {
            const target = canvasData.coreRing.noises.find(x => x.id === Number(el.dataset.tgN));
            if (target) {
                target.filtered = !target.filtered;
                renderNoiseChips();
                saveCanvasDataNow();
            }
        };
        el.addEventListener('click', toggleNoise);
        el.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleNoise();
            }
        });
    });
    list.querySelectorAll('[data-del-n]').forEach(btn => {
        btn.addEventListener('click', e => {
            e.stopPropagation();
            canvasData.coreRing.noises = canvasData.coreRing.noises.filter(x => x.id !== Number(btn.dataset.delN));
            renderNoiseChips();
            saveCanvasDataNow();
        });
    });
}

export function renderCanvasView({ activeCanvasId, onSelectCanvas }) {
    initCanvasLifecycle();

    const tabsEl = document.getElementById('canvas-subtabs');
    if (tabsEl) {
        tabsEl.innerHTML = CANVAS_META.map(m => {
            const active = m.id === activeCanvasId;
            return `
                <button type="button" data-cv-tab="${m.id}" aria-pressed="${active ? 'true' : 'false'}"
                    class="shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        active
                            ? 'pill-active-glow'
                            : 'bg-slate-100 dark:bg-[#141d30] border-slate-300 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }">
                    ${escapeHtml(m.label)}
                </button>
            `;
        }).join('');

        tabsEl.querySelectorAll('[data-cv-tab]').forEach(btn => {
            btn.addEventListener('click', () => {
                if (activeCanvasId === btn.dataset.cvTab) return;
                if (onSelectCanvas) onSelectCanvas(btn.dataset.cvTab);
            });
        });
    }

    const meta = CANVAS_META.find(m => m.id === activeCanvasId);
    const badgeEl = document.getElementById('cv-meta-badge');
    const titleEl = document.getElementById('cv-meta-title');
    const descEl = document.getElementById('cv-meta-desc');
    const tipEl = document.getElementById('cv-meta-tip');
    if (meta) {
        if (badgeEl) badgeEl.textContent = meta.badge;
        if (titleEl) titleEl.textContent = meta.title;
        if (descEl) descEl.textContent = meta.desc;
        if (tipEl) tipEl.textContent = meta.tip;
    }

    const stage = document.getElementById('canvas-interactive-stage');
    if (!stage) return;
    const d = canvasData[activeCanvasId];
    const topicCls = 'w-full text-center font-bold text-sm sm:text-base bg-slate-50 dark:bg-[#070b14] border border-slate-300 dark:border-slate-700/90 rounded-xl px-4 py-2.5 text-slate-900 dark:text-white dark-slot';
    const areaCls = 'bg-white dark:bg-[#070b14] border border-slate-300 dark:border-slate-800 rounded-xl p-3 text-xs sm:text-sm text-slate-800 dark:text-slate-200 resize-none dark-slot';

    if (activeCanvasId === 'showdown') {
        stage.innerHTML = `
            <div class="space-y-4">
                <input id="d-sd-topic" type="text" value="${escapeHtml(d.topic)}" placeholder="輸入分析主題..." class="${topicCls}" />
                <div class="grid grid-cols-1 lg:grid-cols-11 gap-4 items-stretch">
                    <div class="lg:col-span-4 bg-slate-50 dark:bg-[#11192b] border border-slate-200 dark:border-slate-700/80 rounded-2xl p-4 flex flex-col">
                        <span class="text-xs font-bold text-slate-600 dark:text-slate-400 mb-2">左槽：主流共識 / 舊認知</span>
                        <textarea id="d-sd-left" rows="6" placeholder="主流觀點預設了什麼？" class="flex-1 ${areaCls}">${escapeHtml(d.left)}</textarea>
                    </div>
                    <div class="lg:col-span-3 flex items-center">
                        <div class="w-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-400/70 dark:border-emerald-500/50 rounded-2xl p-4 text-center space-y-2">
                            <span class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-500/15 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold">VS. 中線勝負判決點</span>
                            <textarea id="d-sd-cat" rows="4" placeholder="迫使認知反轉的驗證指標..." class="w-full bg-white dark:bg-[#070b14]/90 border border-emerald-300 dark:border-emerald-500/30 rounded-xl p-2.5 text-xs sm:text-sm text-emerald-950 dark:text-emerald-100 resize-none dark-slot">${escapeHtml(d.catalyst)}</textarea>
                        </div>
                    </div>
                    <div class="lg:col-span-4 bg-emerald-50/50 dark:bg-[#0d1f22] border border-emerald-300/80 dark:border-emerald-500/35 rounded-2xl p-4 flex flex-col">
                        <span class="text-xs font-bold text-emerald-700 dark:text-emerald-400 mb-2">右槽：反方證據 / 底層現實</span>
                        <textarea id="d-sd-right" rows="6" placeholder="有哪些硬核證據打臉左槽？" class="flex-1 bg-white dark:bg-[#070b14] border border-emerald-200 dark:border-emerald-500/25 rounded-xl p-3 text-xs sm:text-sm text-slate-900 dark:text-slate-100 resize-none dark-slot">${escapeHtml(d.right)}</textarea>
                    </div>
                </div>
            </div>`;
        document.getElementById('d-sd-topic').addEventListener('input', e => { d.topic = e.target.value; scheduleSaveCanvasData(); });
        document.getElementById('d-sd-left').addEventListener('input', e => { d.left = e.target.value; scheduleSaveCanvasData(); });
        document.getElementById('d-sd-cat').addEventListener('input', e => { d.catalyst = e.target.value; scheduleSaveCanvasData(); });
        document.getElementById('d-sd-right').addEventListener('input', e => { d.right = e.target.value; scheduleSaveCanvasData(); });
    } else if (activeCanvasId === 'waterfall') {
        stage.innerHTML = `
            <div class="max-w-3xl mx-auto space-y-3">
                <input id="d-wf-topic" type="text" value="${escapeHtml(d.topic)}" placeholder="輸入傳導分析主題..." class="${topicCls}" />
                <div class="bg-sky-50/60 dark:bg-[#11192b] border border-sky-300 dark:border-sky-500/30 rounded-2xl p-4">
                    <span class="text-xs font-bold text-sky-700 dark:text-sky-400 block mb-1.5">1. 上層：外部變數 / 驅動源</span>
                    <textarea id="d-wf-top" rows="2" class="w-full ${areaCls}">${escapeHtml(d.top)}</textarea>
                </div>
                <div class="text-center text-slate-400 dark:text-slate-500 text-lg leading-none">↓</div>
                <div class="bg-amber-50 dark:bg-amber-950/25 border-2 border-amber-400 dark:border-amber-500/60 rounded-2xl p-4">
                    <div class="flex items-center justify-between mb-1.5">
                        <span class="text-xs font-bold text-amber-800 dark:text-amber-400">2. 中層：傳導機制與核心瓶頸（生死線）</span>
                        <span class="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-800 dark:text-amber-300 text-[10px] font-bold">大腦聚焦區</span>
                    </div>
                    <textarea id="d-wf-mid" rows="3" class="w-full bg-white dark:bg-[#070b14] border border-amber-300 dark:border-amber-500/30 rounded-xl p-3 text-xs sm:text-sm text-amber-950 dark:text-amber-50 resize-none dark-slot">${escapeHtml(d.middle)}</textarea>
                </div>
                <div class="text-center text-slate-400 dark:text-slate-500 text-lg leading-none">↓</div>
                <div class="bg-emerald-50/60 dark:bg-[#0d1f22] border border-emerald-300 dark:border-emerald-500/35 rounded-2xl p-4">
                    <span class="text-xs font-bold text-emerald-700 dark:text-emerald-400 block mb-1.5">3. 下層：最終結果落點</span>
                    <textarea id="d-wf-bot" rows="2" class="w-full ${areaCls}">${escapeHtml(d.bottom)}</textarea>
                </div>
            </div>`;
        document.getElementById('d-wf-topic').addEventListener('input', e => { d.topic = e.target.value; scheduleSaveCanvasData(); });
        document.getElementById('d-wf-top').addEventListener('input', e => { d.top = e.target.value; scheduleSaveCanvasData(); });
        document.getElementById('d-wf-mid').addEventListener('input', e => { d.middle = e.target.value; scheduleSaveCanvasData(); });
        document.getElementById('d-wf-bot').addEventListener('input', e => { d.bottom = e.target.value; scheduleSaveCanvasData(); });
    } else if (activeCanvasId === 'quadrant') {
        stage.innerHTML = `
            <div class="space-y-4">
                <div class="flex flex-col sm:flex-row gap-2.5">
                    <input id="d-qd-topic" type="text" value="${escapeHtml(d.topic)}" placeholder="輸入比較主題..."
                        class="flex-1 font-bold text-sm bg-slate-50 dark:bg-[#070b14] border border-slate-300 dark:border-slate-700/90 rounded-xl px-4 py-2 text-slate-900 dark:text-white dark-slot" />
                    <div class="flex gap-2">
                        <input id="d-qd-new" type="text" placeholder="輸入標的名稱..."
                            class="w-40 text-xs bg-slate-50 dark:bg-[#070b14] border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-slate-900 dark:text-white dark-slot" />
                        <button id="d-qd-add" type="button" class="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer shrink-0">+ 放置座標</button>
                    </div>
                </div>
                <div class="flex justify-center">
                    <input id="d-qd-ytop" type="text" value="${escapeHtml(d.yTop)}" class="text-center text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-[#070b14] border border-emerald-400/60 dark:border-emerald-500/30 rounded-lg px-3 py-1 w-60 dark-slot" />
                </div>
                <div class="flex flex-col md:flex-row items-center gap-3">
                    <input id="d-qd-xleft" type="text" value="${escapeHtml(d.xLeft)}" class="text-center text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-[#070b14] border border-slate-300 dark:border-slate-700 rounded-lg px-2 py-1.5 w-full md:w-36 shrink-0 dark-slot" />
                    <div id="d-quad-board" class="relative w-full h-72 sm:h-80 bg-slate-50 dark:bg-[#070b14] border border-slate-300 dark:border-slate-700 rounded-2xl overflow-hidden select-none touch-none">
                        <div class="absolute inset-x-0 top-1/2 h-px bg-slate-300 dark:bg-slate-700/90 pointer-events-none"></div>
                        <div class="absolute inset-y-0 left-1/2 w-px bg-slate-300 dark:bg-slate-700/90 pointer-events-none"></div>
                        <div id="d-quad-nodes" class="absolute inset-0"></div>
                    </div>
                    <input id="d-qd-xright" type="text" value="${escapeHtml(d.xRight)}" class="text-center text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-[#070b14] border border-slate-300 dark:border-slate-700 rounded-lg px-2 py-1.5 w-full md:w-36 shrink-0 dark-slot" />
                </div>
                <div class="flex justify-center">
                    <input id="d-qd-ybot" type="text" value="${escapeHtml(d.yBottom)}" class="text-center text-xs text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-[#070b14] border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-1 w-60 dark-slot" />
                </div>
            </div>`;
        document.getElementById('d-qd-topic').addEventListener('input', e => { d.topic = e.target.value; scheduleSaveCanvasData(); });
        document.getElementById('d-qd-ytop').addEventListener('input', e => { d.yTop = e.target.value; scheduleSaveCanvasData(); });
        document.getElementById('d-qd-ybot').addEventListener('input', e => { d.yBottom = e.target.value; scheduleSaveCanvasData(); });
        document.getElementById('d-qd-xleft').addEventListener('input', e => { d.xLeft = e.target.value; scheduleSaveCanvasData(); });
        document.getElementById('d-qd-xright').addEventListener('input', e => { d.xRight = e.target.value; scheduleSaveCanvasData(); });

        const addQuadNode = () => {
            const inp = document.getElementById('d-qd-new');
            const lbl = inp.value.trim();
            if (!lbl) return;
            d.nodes.push({
                id: Date.now(),
                label: lbl,
                x: 50 + (Math.floor(Math.random() * 14) - 7),
                y: 50 + (Math.floor(Math.random() * 14) - 7),
                color: QUAD_COLORS[d.nodes.length % QUAD_COLORS.length]
            });
            inp.value = '';
            renderQuadNodes();
            saveCanvasDataNow();
        };
        document.getElementById('d-qd-add').addEventListener('click', addQuadNode);
        document.getElementById('d-qd-new').addEventListener('keydown', e => { if (e.key === 'Enter') addQuadNode(); });
        renderQuadNodes();
    } else if (activeCanvasId === 'bifurcation') {
        stage.innerHTML = `
            <div class="space-y-4">
                <input id="d-bf-topic" type="text" value="${escapeHtml(d.topic)}" placeholder="輸入情境推演主題..." class="${topicCls}" />
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                    <div class="lg:col-span-4 bg-slate-50 dark:bg-[#11192b] border border-slate-200 dark:border-slate-700/80 rounded-2xl p-4">
                        <span class="text-xs font-bold text-slate-600 dark:text-slate-400 block mb-2">1. 當前基準（Baseline）</span>
                        <textarea id="d-bf-base" rows="5" class="w-full ${areaCls}">${escapeHtml(d.baseline)}</textarea>
                    </div>
                    <div class="lg:col-span-3 bg-violet-50 dark:bg-violet-950/50 border-2 border-violet-400 dark:border-violet-500/60 rounded-2xl p-4 text-center space-y-2">
                        <span class="inline-block px-2.5 py-0.5 rounded-full bg-violet-500/15 dark:bg-violet-500/25 text-violet-800 dark:text-violet-200 text-[11px] font-bold">◆ 2. 觸發閾值閘門</span>
                        <textarea id="d-bf-th" rows="4" class="w-full bg-white dark:bg-[#070b14]/90 border border-violet-300 dark:border-violet-500/40 rounded-xl p-2.5 text-xs sm:text-sm text-violet-950 dark:text-violet-100 resize-none dark-slot">${escapeHtml(d.threshold)}</textarea>
                    </div>
                    <div class="lg:col-span-5 flex flex-col gap-3">
                        <div class="bg-emerald-50/60 dark:bg-[#0d1f22] border border-emerald-300 dark:border-emerald-500/40 rounded-2xl p-3.5 space-y-2">
                            <div class="flex items-center gap-2">
                                <span class="px-2 py-0.5 rounded bg-emerald-600 text-white text-[10px] font-bold shrink-0">↗ 過門檻</span>
                                <input id="d-bf-bt" type="text" value="${escapeHtml(d.bullTitle)}" class="flex-1 min-w-0 bg-transparent text-xs sm:text-sm font-bold text-emerald-800 dark:text-emerald-300 focus:outline-none" />
                            </div>
                            <textarea id="d-bf-bd" rows="2" class="w-full bg-white dark:bg-[#070b14] border border-emerald-200 dark:border-slate-800 rounded-xl p-2.5 text-xs text-slate-800 dark:text-slate-200 resize-none dark-slot">${escapeHtml(d.bullDesc)}</textarea>
                        </div>
                        <div class="bg-rose-50/60 dark:bg-rose-950/25 border border-rose-300 dark:border-rose-500/40 rounded-2xl p-3.5 space-y-2">
                            <div class="flex items-center gap-2">
                                <span class="px-2 py-0.5 rounded bg-rose-600 text-white text-[10px] font-bold shrink-0">↘ 未過門檻</span>
                                <input id="d-bf-rt" type="text" value="${escapeHtml(d.bearTitle)}" class="flex-1 min-w-0 bg-transparent text-xs sm:text-sm font-bold text-rose-800 dark:text-rose-300 focus:outline-none" />
                            </div>
                            <textarea id="d-bf-rd" rows="2" class="w-full bg-white dark:bg-[#070b14] border border-rose-200 dark:border-slate-800 rounded-xl p-2.5 text-xs text-slate-800 dark:text-slate-200 resize-none dark-slot">${escapeHtml(d.bearDesc)}</textarea>
                        </div>
                    </div>
                </div>
            </div>`;
        document.getElementById('d-bf-topic').addEventListener('input', e => { d.topic = e.target.value; scheduleSaveCanvasData(); });
        document.getElementById('d-bf-base').addEventListener('input', e => { d.baseline = e.target.value; scheduleSaveCanvasData(); });
        document.getElementById('d-bf-th').addEventListener('input', e => { d.threshold = e.target.value; scheduleSaveCanvasData(); });
        document.getElementById('d-bf-bt').addEventListener('input', e => { d.bullTitle = e.target.value; scheduleSaveCanvasData(); });
        document.getElementById('d-bf-bd').addEventListener('input', e => { d.bullDesc = e.target.value; scheduleSaveCanvasData(); });
        document.getElementById('d-bf-rt').addEventListener('input', e => { d.bearTitle = e.target.value; scheduleSaveCanvasData(); });
        document.getElementById('d-bf-rd').addEventListener('input', e => { d.bearDesc = e.target.value; scheduleSaveCanvasData(); });
    } else if (activeCanvasId === 'coreRing') {
        stage.innerHTML = `
            <div class="space-y-4">
                <input id="d-cr-topic" type="text" value="${escapeHtml(d.topic)}" placeholder="輸入主題..." class="${topicCls}" />
                <div class="border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-[#070b14]/60 rounded-3xl p-4 sm:p-5 space-y-4">
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <span class="text-xs font-bold text-slate-600 dark:text-slate-400">OUTER RING · 點擊雜訊標籤將其過濾劃掉</span>
                        <div class="flex gap-2">
                            <input id="d-cr-new" type="text" placeholder="新增短期雜訊..." class="w-40 text-xs bg-white dark:bg-[#0d1321] border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-1.5 text-slate-900 dark:text-white dark-slot" />
                            <button id="d-cr-add" type="button" class="px-3 py-1.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-white text-xs font-semibold cursor-pointer">+ 丟入外環</button>
                        </div>
                    </div>
                    <div id="d-cr-noises" class="flex flex-wrap gap-2"></div>
                    <div class="bg-emerald-50/60 dark:bg-[#0d1f22] border-2 border-emerald-500/70 rounded-2xl p-4 max-w-2xl mx-auto space-y-3">
                        <span class="text-xs sm:text-sm font-bold text-emerald-800 dark:text-emerald-300 block">● 結構內核（唯一需長記區）</span>
                        <textarea id="d-cr-core" rows="4" class="w-full bg-white dark:bg-[#070b14] border border-emerald-300 dark:border-emerald-500/30 rounded-xl p-3 text-xs sm:text-sm text-slate-900 dark:text-slate-100 resize-none dark-slot">${escapeHtml(d.core)}</textarea>
                        <div class="bg-rose-50 dark:bg-rose-950/30 border border-rose-300 dark:border-rose-500/40 rounded-xl p-3 space-y-1">
                            <span class="text-[11px] font-bold text-rose-700 dark:text-rose-300 block">⚠ 邊界擊穿紅線（什麼事件會實質破壞內核？）</span>
                            <input id="d-cr-trig" type="text" value="${escapeHtml(d.trigger)}" class="w-full bg-white dark:bg-[#070b14] border border-rose-200 dark:border-rose-500/30 rounded-lg px-3 py-1.5 text-xs text-slate-800 dark:text-slate-200 dark-slot" />
                        </div>
                    </div>
                </div>
            </div>`;
        document.getElementById('d-cr-topic').addEventListener('input', e => { d.topic = e.target.value; scheduleSaveCanvasData(); });
        document.getElementById('d-cr-core').addEventListener('input', e => { d.core = e.target.value; scheduleSaveCanvasData(); });
        document.getElementById('d-cr-trig').addEventListener('input', e => { d.trigger = e.target.value; scheduleSaveCanvasData(); });
        const addNoise = () => {
            const inp = document.getElementById('d-cr-new');
            const t = inp.value.trim();
            if (!t) return;
            d.noises.push({ id: Date.now(), text: t, filtered: false });
            inp.value = '';
            renderNoiseChips();
            saveCanvasDataNow();
        };
        document.getElementById('d-cr-add').addEventListener('click', addNoise);
        document.getElementById('d-cr-new').addEventListener('keydown', e => { if (e.key === 'Enter') addNoise(); });
        renderNoiseChips();
    }
}

export function generateCanvasSummaryText(activeCanvasId) {
    const d = canvasData;
    switch (activeCanvasId) {
        case 'showdown':
            return `【左右對決槽】${d.showdown.topic}\n[左槽：共識]\n${d.showdown.left}\n[中線：判決點]\n${d.showdown.catalyst}\n[右槽：現實]\n${d.showdown.right}`;
        case 'waterfall':
            return `【三層傳導槽】${d.waterfall.topic}\n[上層]\n${d.waterfall.top}\n↓\n[中層瓶頸]\n${d.waterfall.middle}\n↓\n[下層落點]\n${d.waterfall.bottom}`;
        case 'quadrant': {
            const lines = d.quadrant.nodes.map(n => `• ${n.label}：(${n.x >= 50 ? d.quadrant.xRight : d.quadrant.xLeft} / ${n.y <= 50 ? d.quadrant.yTop : d.quadrant.yBottom})`).join('\n');
            return `【象限座標槽】${d.quadrant.topic}\nX：${d.quadrant.xLeft} ↔ ${d.quadrant.xRight}\nY：${d.quadrant.yBottom} ↕ ${d.quadrant.yTop}\n${lines}`;
        }
        case 'bifurcation':
            return `【門檻分岔槽】${d.bifurcation.topic}\n[基準] ${d.bifurcation.baseline}\n[◆閘門] ${d.bifurcation.threshold}\n[↗ ${d.bifurcation.bullTitle}] ${d.bifurcation.bullDesc}\n[↘ ${d.bifurcation.bearTitle}] ${d.bifurcation.bearDesc}`;
        case 'coreRing': {
            const active = d.coreRing.noises.filter(n => !n.filtered).map(n => `• ${n.text}`).join('\n');
            return `【內核外環槽】${d.coreRing.topic}\n[結構內核]\n${d.coreRing.core}\n[擊穿紅線] ${d.coreRing.trigger}\n[未過濾雜訊]\n${active || '(無)'}`;
        }
    }
    return '';
}
