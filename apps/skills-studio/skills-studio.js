/**
 * Cognitive Skills Studio — Entry & UI Orchestrator (Native ES Module)
 * -------------------------------------------------------------------------
 * 串接 studio-engine.js（純資料與編譯核心）並於切換至 5C 畫布時
 * 透過動態 import('./studio-canvas.js') 按需載入互動畫布模組。
 */

import {
    STUDIO_CANONICAL_URL,
    VALID_CANVAS_IDS,
    DEFAULT_SELECTED_IDS,
    LAYER_STYLES,
    CANVAS_META,
    escapeHtml,
    sanitizeRawUrl,
    resolveKnowledgeHref,
    normalizeSkill,
    showToast,
    trackStudioEvent,
    copyToClipboard,
    loadCustomSkillsSafe,
    saveCustomSkillsSafe,
    buildQueryString,
    readUrlParams,
    getManifest,
    hasPackLoaded,
    getPackSkills,
    getPackCountLoaded,
    isPackLoading,
    getLoadedSkills,
    findLoadedSkillById,
    formatLoadErrorMessage,
    loadManifest,
    fetchPackInternal,
    loadPackChunk,
    ensureSkillsLoaded,
    loadAllPacks,
    compileOrthogonalPrompt,
    downloadCompiledMarkdown
} from './studio-engine.js';

const CARD_SELECTED_CLASSES = ['bg-emerald-50/80', 'dark:bg-[#102124]', 'border-emerald-500/80', 'shadow-[0_0_20px_rgba(16,185,129,0.14)]'];
const CARD_IDLE_CLASSES = ['bg-white', 'dark:bg-[#0d1321]', 'border-slate-200', 'dark:border-slate-800/90', 'hover:border-slate-400', 'dark:hover:border-slate-600/90', 'hover:bg-slate-50', 'dark:hover:bg-[#11192b]'];
const CIRCLE_SELECTED_CLASSES = ['bg-emerald-500', 'text-white', 'dark:text-slate-950'];
const CIRCLE_IDLE_CLASSES = ['bg-slate-200', 'dark:bg-slate-800', 'text-slate-500', 'dark:text-slate-400', 'group-hover:bg-slate-300', 'dark:group-hover:bg-slate-700'];
const LABEL_SELECTED_CLASSES = ['text-emerald-700', 'dark:text-emerald-400'];
const LABEL_IDLE_CLASSES = ['text-slate-500'];

const CHECK_ICON_SELECTED = '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/></svg>';
const CHECK_ICON_IDLE = '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4"/></svg>';

const state = {
    view: 'studio',             // 'studio' | 'canvas'
    mode: 'stress_test',        // 由 manifest.modes 驗證
    outputFormat: 'system',     // 'system' | 'chat'
    activePackFilter: 'all',    // 'all' | packId
    searchQuery: '',
    selectedSkillIds: [...DEFAULT_SELECTED_IDS],
    userContext: '',
    customSkills: loadCustomSkillsSafe(),
    fatalError: null            // string | null
};

let activeCanvasId = 'showdown';
let canvasModulePromise = null;
let canvasRenderSeq = 0;
let searchDebounceTimer = null;
let lastFocusedBeforeModal = null;

function getCurrentQueryString() {
    return buildQueryString({
        activePackFilter: state.activePackFilter,
        mode: state.mode,
        selectedSkillIds: state.selectedSkillIds,
        view: state.view,
        activeCanvasId
    });
}

function updateUrlIndicator(qs) {
    const indicator = document.getElementById('url-state-indicator');
    if (indicator) indicator.textContent = `URL 狀態：${qs}`;
}

function syncUrlState(historyMode = 'replace') {
    const qs = getCurrentQueryString();
    updateUrlIndicator(qs);
    try {
        if (!window.history || window.location.protocol === 'about:') return;
        if (historyMode === 'push' && window.history.pushState && window.location.search !== qs) {
            window.history.pushState(null, '', qs);
        } else if (window.history.replaceState) {
            window.history.replaceState(null, '', qs);
        }
    } catch (e) {
        // 受限環境中靜默略過 history API
    }
}

function loadCanvasModule() {
    if (!canvasModulePromise) {
        canvasModulePromise = import('./studio-canvas.js').catch(err => {
            canvasModulePromise = null;
            throw err;
        });
    }
    return canvasModulePromise;
}

async function handleLoadPackOnDemand(packId, autoFocus = true) {
    if (hasPackLoaded(packId)) {
        if (autoFocus) {
            state.activePackFilter = (state.activePackFilter === packId) ? 'all' : packId;
            renderPackPills();
            renderSkillsGrid();
            syncUrlState();
        }
        return getPackSkills(packId);
    }

    try {
        const { packMeta, skills } = await loadPackChunk(packId, {
            silent: false,
            onStatusChange: renderPackPills
        });
        if (!packMeta) return [];
        if (autoFocus) state.activePackFilter = packId;
        const shortName = packMeta.label.split(' ')[0];
        showToast(`已按需載入「${shortName}」（${skills.length}${packMeta.unit || '模型'}）`, 'info');
        renderPackPills();
        renderSkillsGrid();
        renderCompiler();
        if (autoFocus) syncUrlState();
        return skills;
    } catch (err) {
        console.error('Failed to load pack:', packId, err);
        showToast(formatLoadErrorMessage(err), 'warn');
        renderPackPills();
        return [];
    }
}

async function handleLoadAllPacks() {
    const { failed, total, allLoaded } = await loadAllPacks({ onStatusChange: renderPackPills });
    if (failed.length > 0) {
        showToast(formatLoadErrorMessage(failed[0].reason), 'warn');
    }
    state.activePackFilter = 'all';
    renderPackPills();
    renderSkillsGrid();
    renderCompiler();
    syncUrlState();
    const manifest = getManifest();
    if (allLoaded) {
        showToast(`已載入全部 ${manifest.packs.length} 大純認知模型群組（共 ${total} 個模型與外掛）！`, 'success');
    }
}

/**
 * =====================================================================
 * Studio 介面渲染函式
 * =====================================================================
 */
function renderFatalError(errMsg) {
    const pillsEl = document.getElementById('pack-pills-container');
    if (pillsEl) {
        pillsEl.innerHTML = `<span class="text-xs font-medium text-rose-700 dark:text-rose-300">模型索引載入失敗，請檢視下方提示。</span>`;
    }
    const grid = document.getElementById('skills-card-grid');
    if (grid) {
        grid.innerHTML = `
            <div class="col-span-full bg-rose-50 dark:bg-rose-950/30 border border-rose-300 dark:border-rose-500/40 rounded-2xl p-6 space-y-3">
                <div class="flex items-start gap-2.5">
                    <span class="px-2 py-0.5 rounded bg-rose-500/15 text-rose-700 dark:text-rose-300 text-[11px] font-mono font-bold shrink-0">LOAD ERROR</span>
                    <div class="space-y-1.5">
                        <p class="text-sm font-bold text-rose-900 dark:text-rose-200">無法載入認知模型資料底座</p>
                        <p class="text-xs text-rose-800 dark:text-rose-200/90 leading-relaxed">${escapeHtml(errMsg)}</p>
                    </div>
                </div>
                <button id="btn-retry-bootstrap" type="button"
                    class="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold cursor-pointer">
                    重新嘗試載入
                </button>
            </div>`;
        const retryBtn = document.getElementById('btn-retry-bootstrap');
        if (retryBtn) {
            retryBtn.addEventListener('click', () => bootstrap());
        }
    }
}

function renderPackPills() {
    const container = document.getElementById('pack-pills-container');
    if (!container) return;
    const manifest = getManifest();

    if (manifest.packs.length === 0) {
        if (!state.fatalError) {
            container.innerHTML = `<span class="text-xs text-slate-500 dark:text-slate-400 font-mono">載入認知模型群組索引中...</span>`;
        }
        return;
    }

    const labelHtml = `<span class="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 mr-1">選擇模型群組：</span>`;

    const pillsHtml = manifest.packs.map(pack => {
        const loaded = hasPackLoaded(pack.id);
        const loading = isPackLoading(pack.id);
        const focused = state.activePackFilter === pack.id;
        const count = loaded ? getPackSkills(pack.id).length : (pack.count || 0);

        let pillClass = 'bg-slate-100 dark:bg-[#151e30] border-slate-300 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:border-slate-400 dark:hover:border-slate-500 hover:text-slate-900 dark:hover:text-white';
        let badgeClass = 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-300 dark:border-slate-700/70';

        if (focused) {
            pillClass = 'pill-active-glow font-semibold';
            badgeClass = 'bg-emerald-950/50 text-emerald-100 border border-emerald-300/30';
        } else if (loaded) {
            pillClass = 'bg-emerald-50 dark:bg-[#13202a] border-emerald-400/70 dark:border-emerald-500/35 text-emerald-900 dark:text-emerald-100 hover:border-emerald-500 dark:hover:border-emerald-400/70';
            badgeClass = 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30';
        }

        const badgeText = loading
            ? '載入中...'
            : (loaded ? `${count}${pack.unit || '模型'}` : '按需');

        return `
            <button type="button" data-pack-id="${escapeHtml(pack.id)}" aria-pressed="${focused ? 'true' : 'false'}" ${loading ? 'aria-busy="true"' : ''}
                class="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs sm:text-sm transition-all cursor-pointer ${pillClass}">
                <span>${escapeHtml(pack.label)}</span>
                <span class="px-2 py-0.5 rounded-full text-[11px] font-mono leading-tight ${badgeClass}">
                    ${escapeHtml(badgeText)}
                </span>
            </button>
        `;
    }).join('');

    container.innerHTML = labelHtml + pillsHtml;

    container.querySelectorAll('[data-pack-id]').forEach(btn => {
        btn.addEventListener('click', () => {
            handleLoadPackOnDemand(btn.dataset.packId, true);
        });
    });

    const allBtn = document.getElementById('btn-show-all-loaded');
    if (allBtn) {
        const isAll = state.activePackFilter === 'all';
        allBtn.setAttribute('aria-pressed', String(isAll));
        allBtn.className = `px-3 py-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
            isAll
                ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-700 dark:text-emerald-300'
                : 'bg-white dark:bg-[#0d1321] border-slate-300 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:border-slate-400 dark:hover:border-slate-700'
        }`;
    }
}

function renderModesAndPresets() {
    const manifest = getManifest();
    const modeEl = document.getElementById('mode-selector');
    if (modeEl) {
        modeEl.innerHTML = manifest.modes.map(m => {
            const active = state.mode === m.id;
            return `
                <button type="button" data-mode-id="${escapeHtml(m.id)}" aria-pressed="${active ? 'true' : 'false'}"
                    class="px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                        active
                            ? 'bg-emerald-500/15 dark:bg-emerald-500/20 border-emerald-500/60 dark:border-emerald-400/70 text-emerald-800 dark:text-emerald-300 shadow-xs'
                            : 'bg-slate-50 dark:bg-[#070b14] border-slate-300 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:border-slate-400 dark:hover:border-slate-700'
                    }">
                    ${escapeHtml(m.label)}
                </button>
            `;
        }).join('');

        modeEl.querySelectorAll('[data-mode-id]').forEach(btn => {
            btn.addEventListener('click', () => {
                state.mode = btn.dataset.modeId;
                renderModesAndPresets();
                renderCompiler();
                syncUrlState();
            });
        });
    }

    const presetEl = document.getElementById('preset-combos');
    if (presetEl) {
        presetEl.innerHTML = manifest.presets.map((p, idx) => `
            <button type="button" data-preset-idx="${idx}"
                class="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-[#141d30] hover:bg-emerald-500/15 border border-emerald-300/80 dark:border-emerald-500/35 hover:border-emerald-500/70 text-emerald-900 dark:text-emerald-200 shadow-xs transition-all cursor-pointer">
                ${escapeHtml(p.name)}
            </button>
        `).join('');

        presetEl.querySelectorAll('[data-preset-idx]').forEach(btn => {
            btn.addEventListener('click', async () => {
                const preset = manifest.presets[Number(btn.dataset.presetIdx)];
                if (!preset || !Array.isArray(preset.skills)) return;
                await ensureSkillsLoaded(preset.skills, state.customSkills, { onStatusChange: renderPackPills });
                if (preset.mode && manifest.modes.some(m => m.id === preset.mode)) {
                    state.mode = preset.mode;
                }
                state.selectedSkillIds = preset.skills.filter(id => Boolean(findLoadedSkillById(id, state.customSkills)));
                state.activePackFilter = 'all';
                renderPackPills();
                renderModesAndPresets();
                renderSkillsGrid();
                renderCompiler();
                syncUrlState();
                trackStudioEvent('apply_preset', {
                    preset_name: preset.name,
                    mode: state.mode,
                    skill_count: state.selectedSkillIds.length
                });
                showToast(`已套用「${preset.name}」並按需載入所需群組`, 'success');
            });
        });
    }
}

function updateSkillCardSelectionDOM(id, isSelected) {
    const grid = document.getElementById('skills-card-grid');
    if (!grid) return;
    let card = null;
    for (const el of grid.querySelectorAll('[data-toggle-skill]')) {
        if (el.dataset.toggleSkill === id) {
            card = el;
            break;
        }
    }
    if (!card) return;

    card.dataset.selected = String(isSelected);
    card.classList.remove(...(isSelected ? CARD_IDLE_CLASSES : CARD_SELECTED_CLASSES));
    card.classList.add(...(isSelected ? CARD_SELECTED_CLASSES : CARD_IDLE_CLASSES));

    const checkBtn = card.querySelector('[data-check-btn]');
    if (checkBtn) {
        checkBtn.setAttribute('aria-pressed', String(isSelected));
        checkBtn.setAttribute('aria-label', isSelected ? '已加入編譯，點擊移除' : '點擊加入編譯組合');
        checkBtn.classList.remove(...(isSelected ? CIRCLE_IDLE_CLASSES : CIRCLE_SELECTED_CLASSES));
        checkBtn.classList.add(...(isSelected ? CIRCLE_SELECTED_CLASSES : CIRCLE_IDLE_CLASSES));
        checkBtn.innerHTML = isSelected ? CHECK_ICON_SELECTED : CHECK_ICON_IDLE;
    }

    const labelEl = card.querySelector('[data-select-label]');
    if (labelEl) {
        labelEl.classList.remove(...(isSelected ? LABEL_IDLE_CLASSES : LABEL_SELECTED_CLASSES));
        labelEl.classList.add(...(isSelected ? LABEL_SELECTED_CLASSES : LABEL_IDLE_CLASSES));
        labelEl.textContent = isSelected ? '✓ 已加入編譯' : '+ 加入組合';
    }
}

function toggleSkillSelection(id) {
    let isSelected;
    if (state.selectedSkillIds.includes(id)) {
        state.selectedSkillIds = state.selectedSkillIds.filter(x => x !== id);
        isSelected = false;
    } else {
        state.selectedSkillIds.push(id);
        isSelected = true;
    }
    updateSkillCardSelectionDOM(id, isSelected);
    renderCompiler();
    syncUrlState();
}

function renderSkillsGrid() {
    const grid = document.getElementById('skills-card-grid');
    if (!grid) return;
    if (state.fatalError) {
        renderFatalError(state.fatalError);
        return;
    }

    const query = state.searchQuery.trim().toLowerCase();
    const loaded = getLoadedSkills(state.customSkills);
    const filtered = loaded.filter(skill => {
        const matchPack = state.activePackFilter === 'all' || skill.pack === state.activePackFilter || skill.isCustom;
        const matchQuery = !query ||
            skill.name.toLowerCase().includes(query) ||
            skill.enName.toLowerCase().includes(query) ||
            skill.summary.toLowerCase().includes(query) ||
            (skill.formula && skill.formula.toLowerCase().includes(query)) ||
            (skill.badge && skill.badge.toLowerCase().includes(query)) ||
            (skill.canonicalEntity && skill.canonicalEntity.toLowerCase().includes(query)) ||
            (skill.slots && skill.slots.some(s => s.toLowerCase().includes(query))) ||
            (skill.coCitations && skill.coCitations.some(c => c.toLowerCase().includes(query)));
        return matchPack && matchQuery;
    });

    if (filtered.length === 0) {
        const msg = state.searchQuery
            ? `在已載入群組中找不到符合「${escapeHtml(state.searchQuery)}」的模型`
            : '此群組目前尚無模型可顯示';
        grid.innerHTML = `
            <div class="col-span-full bg-white dark:bg-[#0d1321] border border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-8 text-center space-y-2">
                <p class="text-sm text-slate-700 dark:text-slate-300 font-medium">${msg}</p>
                <p class="text-xs text-slate-500">試試點擊頂部標有「按需」的群組（如 10 大數學函數或賽局模型）載入更多算子。</p>
            </div>`;
        return;
    }

    grid.innerHTML = filtered.map(skill => {
        const isSelected = state.selectedSkillIds.includes(skill.id);
        const lStyle = LAYER_STYLES[skill.layer] || LAYER_STYLES.knowledge;
        const knowledgeHref = resolveKnowledgeHref(skill.knowledgeUrl);
        const cardCls = (isSelected ? CARD_SELECTED_CLASSES : CARD_IDLE_CLASSES).join(' ');
        const circleCls = (isSelected ? CIRCLE_SELECTED_CLASSES : CIRCLE_IDLE_CLASSES).join(' ');
        const lblCls = (isSelected ? LABEL_SELECTED_CLASSES : LABEL_IDLE_CLASSES).join(' ');

        return `
            <article data-toggle-skill="${escapeHtml(skill.id)}" data-selected="${isSelected ? 'true' : 'false'}"
                class="group relative rounded-2xl p-4 border transition-all cursor-pointer flex flex-col justify-between gap-3 ${cardCls}">
                <div class="space-y-2.5">
                    <div class="flex items-start justify-between gap-2">
                        <div class="min-w-0 space-y-1">
                            <div class="flex items-center gap-1.5 flex-wrap">
                                <span class="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold border ${lStyle.cls}">
                                    ${lStyle.tag}
                                </span>
                                <h3 class="text-sm font-bold text-slate-900 dark:text-white truncate">${escapeHtml(skill.name)}</h3>
                                ${skill.isCustom ? '<span class="px-1.5 py-0.5 text-[10px] rounded bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200">自訂</span>' : ''}
                            </div>
                            <div class="flex items-center gap-1.5 flex-wrap">
                                <span class="text-[11px] text-slate-500 dark:text-slate-400">${escapeHtml(skill.badge)}</span>
                                ${skill.formula ? `<span class="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-[#070b14] border border-slate-200 dark:border-slate-800 font-mono text-[10.5px] text-emerald-700 dark:text-emerald-300/90">${escapeHtml(skill.formula)}</span>` : ''}
                            </div>
                        </div>

                        <button type="button" data-check-btn="${escapeHtml(skill.id)}"
                            aria-pressed="${isSelected ? 'true' : 'false'}"
                            aria-label="${isSelected ? '已加入編譯，點擊移除' : '點擊加入編譯組合'}"
                            class="w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors cursor-pointer ${circleCls}">
                            ${isSelected ? CHECK_ICON_SELECTED : CHECK_ICON_IDLE}
                        </button>
                    </div>

                    <p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        ${escapeHtml(skill.summary)}
                    </p>

                    ${skill.slots && skill.slots.length > 0 ? `
                        <div class="flex flex-wrap gap-1.5">
                            ${skill.slots.map(slot => `
                                <span class="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-[#070b14]/90 border border-slate-200 dark:border-slate-800 text-[10.5px] text-slate-700 dark:text-slate-300">
                                    ${escapeHtml(slot)}
                                </span>
                            `).join('')}
                        </div>
                    ` : ''}
                </div>

                <div class="pt-2.5 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2">
                        <span data-select-label class="text-[11px] font-semibold ${lblCls}">
                            ${isSelected ? '✓ 已加入編譯' : '+ 加入組合'}
                        </span>
                        ${knowledgeHref ? `
                            <a href="${escapeHtml(knowledgeHref)}" target="_blank" rel="noopener noreferrer" data-stop-prop="true"
                                class="px-2 py-0.5 rounded-md bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/30 text-sky-700 dark:text-sky-300 text-[10.5px] font-medium transition-colors">
                                知識卡 ↗
                            </a>
                        ` : ''}
                    </div>
                    <div class="flex items-center gap-1">
                        ${skill.isCustom ? `
                            <button type="button" data-del-custom="${escapeHtml(skill.id)}"
                                class="p-1 rounded-lg text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-500/10 cursor-pointer" title="刪除自訂模型" aria-label="刪除自訂模型">
                                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                            </button>
                        ` : ''}
                        <button type="button" data-single-copy="${escapeHtml(skill.id)}"
                            class="px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/90 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-[11px] font-medium transition-colors cursor-pointer">
                            單獨複製
                        </button>
                    </div>
                </div>
            </article>
        `;
    }).join('');

    grid.querySelectorAll('[data-stop-prop]').forEach(el => {
        el.addEventListener('click', e => e.stopPropagation());
    });

    grid.querySelectorAll('[data-toggle-skill]').forEach(card => {
        card.addEventListener('click', () => {
            toggleSkillSelection(card.dataset.toggleSkill);
        });
    });

    grid.querySelectorAll('[data-check-btn]').forEach(btn => {
        btn.addEventListener('click', e => {
            e.stopPropagation();
            toggleSkillSelection(btn.dataset.checkBtn);
        });
    });

    grid.querySelectorAll('[data-single-copy]').forEach(btn => {
        btn.addEventListener('click', e => {
            e.stopPropagation();
            const id = btn.dataset.singleCopy;
            const single = compileOrthogonalPrompt([id], state.mode, state.outputFormat, state.userContext, state.customSkills);
            const model = findLoadedSkillById(id, state.customSkills);
            copyToClipboard(single.text, `已單獨複製「${model ? model.name : id}」指令！`);
        });
    });

    grid.querySelectorAll('[data-del-custom]').forEach(btn => {
        btn.addEventListener('click', e => {
            e.stopPropagation();
            const id = btn.dataset.delCustom;
            state.customSkills = state.customSkills.filter(s => s.id !== id);
            state.selectedSkillIds = state.selectedSkillIds.filter(x => x !== id);
            saveCustomSkillsSafe(state.customSkills);
            renderSkillsGrid();
            renderCompiler();
            syncUrlState();
            showToast('已移除自訂模型', 'info');
        });
    });
}

function renderCompiler() {
    const count = state.selectedSkillIds.filter(id => Boolean(findLoadedSkillById(id, state.customSkills))).length;
    const badgeCount = document.getElementById('stack-badge-count');
    const mobileCount = document.getElementById('mobile-stack-num');
    if (badgeCount) badgeCount.textContent = String(count);
    if (mobileCount) mobileCount.textContent = String(count);

    const chipsArea = document.getElementById('selected-chips-area');
    if (chipsArea) {
        if (count === 0) {
            chipsArea.innerHTML = '<span class="text-xs text-slate-500 italic">尚未選取模型，點擊左側卡片即時疊加...</span>';
        } else {
            chipsArea.innerHTML = state.selectedSkillIds.map(id => {
                const s = findLoadedSkillById(id, state.customSkills);
                if (!s) return '';
                const dot = (LAYER_STYLES[s.layer] && LAYER_STYLES[s.layer].dot) || 'bg-slate-400';
                return `
                    <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-[#14222c] border border-emerald-500/35 text-slate-800 dark:text-slate-100 text-[11px] font-medium">
                        <span class="w-1.5 h-1.5 rounded-full ${dot}"></span>
                        <span>${escapeHtml(s.name)}</span>
                        <button type="button" data-rm-skill="${escapeHtml(s.id)}" aria-label="移除 ${escapeHtml(s.name)}" class="text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 font-bold ml-0.5 cursor-pointer">&times;</button>
                    </span>
                `;
            }).join('');

            chipsArea.querySelectorAll('[data-rm-skill]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const id = btn.dataset.rmSkill;
                    state.selectedSkillIds = state.selectedSkillIds.filter(x => x !== id);
                    updateSkillCardSelectionDOM(id, false);
                    renderCompiler();
                    syncUrlState();
                });
            });
        }
    }

    document.querySelectorAll('.out-mode-btn').forEach(btn => {
        const active = btn.dataset.out === state.outputFormat;
        btn.setAttribute('aria-pressed', String(active));
        btn.className = `out-mode-btn px-3 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
            active
                ? 'bg-emerald-500/15 dark:bg-emerald-500/20 border-emerald-500/60 dark:border-emerald-400/70 text-emerald-800 dark:text-emerald-300'
                : 'bg-slate-50 dark:bg-[#070b14] border-slate-300 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
        }`;
    });

    const ctxBox = document.getElementById('chat-context-box');
    if (ctxBox) {
        ctxBox.classList.toggle('hidden', state.outputFormat !== 'chat');
    }

    const compiled = compileOrthogonalPrompt(state.selectedSkillIds, state.mode, state.outputFormat, state.userContext, state.customSkills);
    const previewEl = document.getElementById('compiled-prompt-preview');
    const charsEl = document.getElementById('metric-chars');
    const tokensEl = document.getElementById('metric-tokens');
    const refEl = document.getElementById('knowledge-ref-count');

    if (previewEl) previewEl.textContent = compiled.text;
    const chars = compiled.text.length;
    const estTokens = Math.max(1, Math.round(chars * 0.72));
    if (charsEl) charsEl.textContent = `${chars} 字`;
    if (tokensEl) tokensEl.textContent = `~${estTokens} tokens`;
    if (refEl) refEl.textContent = `引用知識卡：${compiled.knowledgeUrls.length} 篇`;
}

/**
 * =====================================================================
 * 雙視圖切換、手機底列同步與動態載入 5C 畫布
 * =====================================================================
 */
function updateMobileBottomBar() {
    const studioBar = document.getElementById('mobile-bar-studio');
    const canvasBar = document.getElementById('mobile-bar-canvas');
    const canvasNameEl = document.getElementById('mobile-canvas-name');
    const isCanvas = state.view === 'canvas';
    if (studioBar) {
        studioBar.classList.toggle('hidden', isCanvas);
        studioBar.classList.toggle('flex', !isCanvas);
    }
    if (canvasBar) {
        canvasBar.classList.toggle('hidden', !isCanvas);
        canvasBar.classList.toggle('flex', isCanvas);
    }
    if (isCanvas && canvasNameEl) {
        const meta = CANVAS_META.find(m => m.id === activeCanvasId);
        canvasNameEl.textContent = meta ? meta.label : '5C 畫布演練';
    }
}

async function mountCanvasView() {
    const seq = ++canvasRenderSeq;
    const stage = document.getElementById('canvas-interactive-stage');
    if (stage && !canvasModulePromise) {
        stage.innerHTML = '<div class="py-12 text-center text-xs font-mono text-slate-500 dark:text-slate-400">正在按需載入 5C 互動空間畫布模組...</div>';
    }
    try {
        const mod = await loadCanvasModule();
        if (seq !== canvasRenderSeq || state.view !== 'canvas') return;
        mod.renderCanvasView({
            activeCanvasId,
            onSelectCanvas: nextId => {
                if (!VALID_CANVAS_IDS.has(nextId)) return;
                activeCanvasId = nextId;
                updateMobileBottomBar();
                mountCanvasView();
                if (state.view === 'canvas') syncUrlState('push');
            }
        });
    } catch (err) {
        console.error('Failed to load studio-canvas.js:', err);
        if (stage && seq === canvasRenderSeq) {
            stage.innerHTML = '<div class="py-10 text-center text-xs text-rose-600 dark:text-rose-400">無法載入 5C 互動畫布模組，請重新整理或確認網路連線。</div>';
        }
        showToast('載入 5C 互動畫布模組失敗', 'warn');
    }
}

function switchMainView(viewName, skipUrlSync = false) {
    state.view = viewName === 'canvas' ? 'canvas' : 'studio';
    const studioEl = document.getElementById('view-studio-container');
    const canvasEl = document.getElementById('view-canvas-container');

    if (studioEl && canvasEl) {
        studioEl.classList.toggle('hidden', state.view !== 'studio');
        canvasEl.classList.toggle('hidden', state.view !== 'canvas');
    }

    document.querySelectorAll('.view-switch-btn').forEach(btn => {
        const active = btn.dataset.view === state.view;
        btn.setAttribute('aria-pressed', String(active));
        btn.className = `view-switch-btn px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
            active
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
        }`;
    });

    updateMobileBottomBar();

    if (state.view === 'canvas') {
        mountCanvasView();
    } else {
        canvasRenderSeq++;
    }

    if (!skipUrlSync) {
        syncUrlState('push');
        trackStudioEvent('switch_view', { view: state.view });
    }
}

/**
 * =====================================================================
 * 事件綁定與非同步啟動
 * =====================================================================
 */
function bindStaticEvents() {
    const bindClick = (id, fn) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('click', fn);
    };

    const handleCopyMain = () => {
        const compiled = compileOrthogonalPrompt(state.selectedSkillIds, state.mode, state.outputFormat, state.userContext, state.customSkills);
        if (compiled.selected.length === 0) {
            showToast('請先勾選至少 1 個認知模型', 'warn');
            return;
        }
        const estTokens = Math.round(compiled.text.length * 0.72);
        copyToClipboard(compiled.text, `已複製系統 Prompt（組合 ${compiled.selected.length} 個模型，~${estTokens} tokens）！`);
        trackStudioEvent('copy_prompt', {
            mode: state.mode,
            skill_count: compiled.selected.length,
            output_format: state.outputFormat,
            est_tokens: estTokens
        });
    };

    const handleDownloadMain = () => {
        downloadCompiledMarkdown({
            selectedSkillIds: state.selectedSkillIds,
            mode: state.mode,
            activePackFilter: state.activePackFilter,
            view: state.view,
            activeCanvasId,
            customSkills: state.customSkills
        });
    };

    bindClick('btn-top-copy-prompt', handleCopyMain);
    bindClick('mobile-copy-btn', handleCopyMain);
    bindClick('btn-top-download-md', handleDownloadMain);
    bindClick('mobile-download-btn', handleDownloadMain);

    document.querySelectorAll('.view-switch-btn').forEach(btn => {
        btn.addEventListener('click', () => switchMainView(btn.dataset.view));
    });

    const searchInput = document.getElementById('skill-search-input');
    if (searchInput) {
        searchInput.addEventListener('input', e => {
            const nextVal = e.target.value;
            if (searchDebounceTimer) clearTimeout(searchDebounceTimer);
            searchDebounceTimer = setTimeout(() => {
                searchDebounceTimer = null;
                state.searchQuery = nextVal;
                renderSkillsGrid();
            }, 150);
        });
    }

    bindClick('btn-show-all-loaded', () => {
        state.activePackFilter = 'all';
        renderPackPills();
        renderSkillsGrid();
        syncUrlState();
    });
    bindClick('btn-load-all-packs', () => { handleLoadAllPacks(); });

    document.querySelectorAll('.out-mode-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            state.outputFormat = btn.dataset.out;
            renderCompiler();
        });
    });

    const txtInput = document.getElementById('user-text-input');
    if (txtInput) {
        txtInput.addEventListener('input', e => {
            state.userContext = e.target.value;
            renderCompiler();
        });
    }
    bindClick('btn-clear-text', () => {
        if (txtInput) txtInput.value = '';
        state.userContext = '';
        renderCompiler();
    });

    bindClick('btn-clear-selected', () => {
        state.selectedSkillIds = [];
        renderSkillsGrid();
        renderCompiler();
        syncUrlState();
        showToast('已清空目前模型組合', 'info');
    });

    const handleShareUrl = () => {
        const shareUrl = `${STUDIO_CANONICAL_URL}${getCurrentQueryString()}`;
        copyToClipboard(shareUrl, '已複製帶參數的組合深層連結！');
    };
    bindClick('btn-copy-share-url', handleShareUrl);
    bindClick('btn-top-copy-share-url', handleShareUrl);

    bindClick('mobile-jump-compiler', () => {
        if (state.view !== 'studio') switchMainView('studio');
        const aside = document.getElementById('compiler-aside');
        if (aside) aside.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // 5C 互動畫布按鈕（桌機與手機共用 handler，透過動態 import 調用）
    const handleCopyCanvasSummary = async () => {
        try {
            const mod = await loadCanvasModule();
            copyToClipboard(mod.generateCanvasSummaryText(activeCanvasId), '已複製畫布結構化摘要！');
            trackStudioEvent('copy_canvas_summary', { canvas_id: activeCanvasId });
        } catch (err) {
            showToast('無法讀取畫布摘要，請稍後重試', 'warn');
        }
    };

    const handleSendCanvasToRedteam = async () => {
        try {
            const mod = await loadCanvasModule();
            mod.saveCanvasDataNow();
            const summary = mod.generateCanvasSummaryText(activeCanvasId);
            const meta = CANVAS_META.find(m => m.id === activeCanvasId);
            const needed = ['ln-redteam'];
            if (meta) needed.unshift(meta.skillId);
            await ensureSkillsLoaded(needed, state.customSkills, { onStatusChange: renderPackPills });
            if (meta && findLoadedSkillById(meta.skillId, state.customSkills) && !state.selectedSkillIds.includes(meta.skillId)) {
                state.selectedSkillIds.unshift(meta.skillId);
            }
            if (findLoadedSkillById('ln-redteam', state.customSkills) && !state.selectedSkillIds.includes('ln-redteam')) {
                state.selectedSkillIds.push('ln-redteam');
            }
            state.outputFormat = 'chat';
            state.userContext = summary;
            if (txtInput) txtInput.value = summary;
            renderSkillsGrid();
            renderCompiler();
            switchMainView('studio');
            requestAnimationFrame(() => {
                const aside = document.getElementById('compiler-aside');
                if (aside) aside.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
            showToast('已將畫布草稿與紅隊算子送進編譯器，立即複製開始拷問！', 'success');
        } catch (err) {
            showToast('送進 AI 紅隊失敗，請稍後重試', 'warn');
        }
    };

    bindClick('cv-btn-example', async () => {
        try {
            const mod = await loadCanvasModule();
            mod.loadCanvasExample(activeCanvasId);
            mountCanvasView();
            showToast('已載入跨領域通用範例並更新暫存', 'info');
        } catch (err) {
            showToast('載入範例失敗', 'warn');
        }
    });
    bindClick('cv-btn-clear', async () => {
        try {
            const mod = await loadCanvasModule();
            mod.clearCanvas(activeCanvasId);
            mountCanvasView();
            showToast('已清空目前畫布並更新暫存', 'info');
        } catch (err) {
            showToast('清空畫布失敗', 'warn');
        }
    });
    bindClick('cv-btn-copy-summary', handleCopyCanvasSummary);
    bindClick('mobile-cv-copy-btn', handleCopyCanvasSummary);
    bindClick('cv-btn-send-studio', handleSendCanvasToRedteam);
    bindClick('mobile-cv-send-btn', handleSendCanvasToRedteam);

    // 自訂模型 Modal（含 aria-modal、Esc 關閉、背景滾動鎖定與焦點還原）
    const modal = document.getElementById('custom-modal');
    const customForm = document.getElementById('custom-skill-form');
    const isModalOpen = () => Boolean(modal && !modal.classList.contains('hidden'));
    const openModal = () => {
        if (!modal) return;
        lastFocusedBeforeModal = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        document.body.classList.add('overflow-hidden');
        const nameInput = document.getElementById('cs-name');
        if (nameInput) nameInput.focus();
    };
    const closeModal = () => {
        if (!modal || !isModalOpen()) return;
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.classList.remove('overflow-hidden');
        if (customForm) customForm.reset();
        if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
            lastFocusedBeforeModal.focus();
            lastFocusedBeforeModal = null;
        }
    };

    bindClick('btn-open-custom', openModal);
    bindClick('btn-close-custom', closeModal);
    bindClick('btn-cancel-custom', closeModal);
    if (modal) modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && isModalOpen()) {
            e.preventDefault();
            closeModal();
        }
    });

    if (customForm) {
        customForm.addEventListener('submit', e => {
            e.preventDefault();
            const name = document.getElementById('cs-name').value.trim();
            const layer = document.getElementById('cs-layer').value;
            const formula = document.getElementById('cs-formula').value.trim();
            const url = document.getElementById('cs-url').value.trim();
            const desc = document.getElementById('cs-desc').value.trim();
            const promptText = document.getElementById('cs-prompt').value.trim();
            if (!name || !desc || !promptText) return;

            if (url && !sanitizeRawUrl(url)) {
                showToast('知識卡來源網址格式不安全，請使用 http:// 或 https://', 'warn');
                return;
            }

            const newSkill = normalizeSkill({
                id: `custom-${Date.now()}`,
                pack: 'custom',
                layer,
                name,
                badge: '個人自訂模型',
                formula: formula || null,
                knowledgeUrl: url || null,
                summary: desc,
                slots: [],
                prompt: `### [自訂認知模型：${name}]\n${promptText}`
            }, 'custom', true);

            state.customSkills.push(newSkill);
            saveCustomSkillsSafe(state.customSkills);
            state.selectedSkillIds.push(newSkill.id);
            state.activePackFilter = 'all';
            closeModal();
            renderPackPills();
            renderSkillsGrid();
            renderCompiler();
            syncUrlState();
            showToast(`已新增自訂模型「${name}」並加入編譯組合！`, 'success');
        });
    }

    // JSON 備份與匯入
    bindClick('btn-export-custom-json', () => {
        if (state.customSkills.length === 0) {
            showToast('目前尚無個人自訂模型可備份', 'warn');
            return;
        }
        const blob = new Blob([JSON.stringify(state.customSkills, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `cognitive-custom-skills-${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast(`已匯出 ${state.customSkills.length} 個自訂模型備份檔`, 'success');
    });

    const importInput = document.getElementById('input-import-json');
    if (importInput) {
        importInput.addEventListener('change', e => {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = ev => {
                try {
                    const parsed = JSON.parse(ev.target.result);
                    if (!Array.isArray(parsed)) throw new Error('Invalid format');
                    const valid = parsed
                        .map(item => normalizeSkill(item, 'custom', true))
                        .filter(item => item && item.name && item.prompt);
                    state.customSkills = [...state.customSkills, ...valid];
                    saveCustomSkillsSafe(state.customSkills);
                    renderSkillsGrid();
                    renderCompiler();
                    showToast(`已成功匯入 ${valid.length} 個自訂模型！`, 'success');
                } catch (err) {
                    showToast('JSON 檔案格式不符，匯入失敗', 'warn');
                }
                e.target.value = '';
            };
            reader.readAsText(file);
        });
    }
}

async function applyUrlStateFromLocation(isPopState = false) {
    const manifest = getManifest();
    const urlState = readUrlParams();
    if (urlState.canvas && VALID_CANVAS_IDS.has(urlState.canvas)) {
        activeCanvasId = urlState.canvas;
    }
    state.view = urlState.view === 'canvas' ? 'canvas' : 'studio';

    if (urlState.mode && manifest.modes.some(m => m.id === urlState.mode)) {
        state.mode = urlState.mode;
    }

    if (urlState.pack === 'all') {
        await Promise.allSettled(
            manifest.packs.filter(p => !hasPackLoaded(p.id)).map(p => fetchPackInternal(p, renderPackPills))
        );
        state.activePackFilter = 'all';
    } else if (urlState.pack && manifest.packs.some(p => p.id === urlState.pack)) {
        try {
            await loadPackChunk(urlState.pack, { silent: true, onStatusChange: renderPackPills });
        } catch (err) {
            showToast(formatLoadErrorMessage(err), 'warn');
        }
        state.activePackFilter = urlState.pack;
    } else {
        state.activePackFilter = 'all';
    }

    if (urlState.skills && urlState.skills.length > 0) {
        await ensureSkillsLoaded(urlState.skills, state.customSkills, { onStatusChange: renderPackPills });
        const validIds = urlState.skills.filter(id => Boolean(findLoadedSkillById(id, state.customSkills)));
        if (validIds.length > 0) {
            state.selectedSkillIds = validIds;
        }
    } else if (!isPopState) {
        state.selectedSkillIds = DEFAULT_SELECTED_IDS.filter(id => Boolean(findLoadedSkillById(id, state.customSkills)));
    }

    switchMainView(state.view, true);
    renderPackPills();
    renderModesAndPresets();
    renderSkillsGrid();
    renderCompiler();
    if (isPopState) {
        updateUrlIndicator(getCurrentQueryString());
    } else {
        syncUrlState('replace');
    }
}

async function bootstrap() {
    state.fatalError = null;
    const urlState = readUrlParams();
    if (urlState.canvas && VALID_CANVAS_IDS.has(urlState.canvas)) {
        activeCanvasId = urlState.canvas;
    }
    if (urlState.view === 'canvas' || urlState.view === 'studio') {
        state.view = urlState.view;
    }
    switchMainView(state.view, true);

    let manifest;
    try {
        manifest = await loadManifest();
    } catch (err) {
        console.error('Failed to load manifest:', err);
        state.fatalError = formatLoadErrorMessage(err);
        renderFatalError(state.fatalError);
        showToast(state.fatalError, 'warn');
        return;
    }

    if (!manifest.modes.some(m => m.id === state.mode) && manifest.modes.length > 0) {
        state.mode = manifest.modes[0].id;
    }

    const preloadPacks = manifest.packs.filter(p => p.preload);
    if (preloadPacks.length > 0) {
        const preloadResults = await Promise.allSettled(
            preloadPacks.map(p => fetchPackInternal(p, renderPackPills))
        );
        const firstErr = preloadResults.find(r => r.status === 'rejected');
        if (firstErr && getPackCountLoaded() === 0) {
            state.fatalError = formatLoadErrorMessage(firstErr.reason);
            renderFatalError(state.fatalError);
            showToast(state.fatalError, 'warn');
            return;
        }
    }

    await applyUrlStateFromLocation(false);

    window.addEventListener('popstate', () => {
        const currentManifest = getManifest();
        if (!currentManifest.packs || currentManifest.packs.length === 0) return;
        applyUrlStateFromLocation(true);
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        bindStaticEvents();
        bootstrap();
    });
} else {
    bindStaticEvents();
    bootstrap();
}
