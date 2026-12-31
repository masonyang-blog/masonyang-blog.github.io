/**
 * Cognitive Skills Studio — Core Engine (Zero-Build Native ES Module)
 * -------------------------------------------------------------------------
 * 純資料、Fetch/Cache 引擎、四維正交提示詞編譯器、Markdown 匯出器與安全/GA4 工具。
 * 保持單向無循環依賴，零全域 DOM 渲染耦合。
 */

export const DATA_BASE_URL = '../../assets/data/skills/';
export const MANIFEST_URL = `${DATA_BASE_URL}manifest.json`;
export const CANONICAL_BASE = 'https://masonyang-blog.github.io/';
export const STUDIO_CANONICAL_URL = `${CANONICAL_BASE}apps/skills-studio/index.html`;
export const HUB_CANONICAL_URL = `${CANONICAL_BASE}post/topic-mental-models.html`;
export const CUSTOM_STORAGE_KEY = 'mason_cognitive_studio_custom_v5';
export const CANVAS_STORAGE_KEY = 'mason_cognitive_studio_canvas_v5';
export const VALID_CANVAS_IDS = new Set(['showdown', 'waterfall', 'quadrant', 'bifurcation', 'coreRing']);
export const DEFAULT_SELECTED_IDS = ['cv-waterfall', 'ln-redteam', 'fm-4chunk'];

export const LAYER_STYLES = {
    canvas:    { tag: 'cv', dot: 'bg-emerald-500 dark:bg-emerald-400', cls: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30' },
    knowledge: { tag: 'kn', dot: 'bg-sky-500 dark:bg-sky-400',         cls: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30' },
    lens:      { tag: 'ln', dot: 'bg-amber-500 dark:bg-amber-400',     cls: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30' },
    format:    { tag: 'fm', dot: 'bg-violet-500 dark:bg-violet-400',   cls: 'bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30' }
};

export const SKILL_PREFIX_PACK_HINT = [
    { prefix: 'cv-', packId: 'canvas' },
    { prefix: 'ln-', packId: 'audit' },
    { prefix: 'fm-', packId: 'audit' }
];

export const CANVAS_META = [
    { id: 'showdown',    skillId: 'cv-showdown',    label: '1. 左右對決槽', badge: '預期差畫布',   title: '左右對決槽（共識 vs. 現實）',         desc: '將長文壓縮成「左槽主流共識」與「右槽底層現實」，只抓中線勝負判決點。',       tip: '讀文章只做分類題：支持左邊還是右邊？兩邊都不影響就直接丟棄。' },
    { id: 'waterfall',   skillId: 'cv-waterfall',   label: '2. 三層傳導槽', badge: '因果瀑布畫布', title: '三層傳導槽（驅動 → 瓶頸 → 落點）',     desc: '拆解複雜系統的垂直因果傳導鏈，把大腦焦點完全鎖定在中層瓶頸。',           tip: '上下層通常充滿故事修飾，只要中層瓶頸斷裂，下層結論就會自動失效。' },
    { id: 'quadrant',    skillId: 'cv-quadrant',    label: '3. 象限座標槽', badge: '定位權衡畫布', title: '象限座標槽（二維空間定位）',           desc: '萃取兩條核心權衡軸線，將多個標的拖曳至對應象限角落以壓縮文字記憶。',     tip: '記住「某方案在右上角」就能反推兩個核心維度，大幅減少工作記憶負荷。' },
    { id: 'bifurcation', skillId: 'cv-bifurcation', label: '4. 門檻分岔槽', badge: '情境推演畫布', title: '門檻分岔槽（關鍵閘門與劇本）',         desc: '過濾模糊形容詞，專門獵捕決定未來分岔走向的具體數字或事件閘門。',       tip: '大腦只要死記中間那顆「閘門閾值」，整個多空劇本架構就不會散。' },
    { id: 'coreRing',    skillId: 'cv-corering',    label: '5. 內核外環槽', badge: '結構降噪畫布', title: '內核外環槽（長期結構 vs. 雜訊）',       desc: '區分不可動搖的結構內核與短期外環干擾，點擊雜訊標籤模擬大腦過濾。',       tip: '把 80% 短期波動丟到外環劃掉，大腦只維持內核 1–2 條底層邏輯。' }
];

/** @type {{ packs: Array<any>, modes: Array<any>, presets: Array<any> }} */
let manifest = { packs: [], modes: [], presets: [] };
/** @type {Map<string, Array<any>>} 已載入群組記憶體快取 */
const packCache = new Map();
/** @type {Map<string, Promise<Array<any>>>} 進行中請求去重表 */
const inflightPacks = new Map();
/** @type {Set<string>} 正在載入中的群組 ID */
const loadingPacks = new Set();

/**
 * =====================================================================
 * 1. 安全工具函式（跳脫、URL 校驗、資料正規化、Toast、剪貼簿、GA4）
 * =====================================================================
 */
export function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

export function escapeYamlString(str) {
    return String(str || '')
        .replace(/\\/g, '\\\\')
        .replace(/"/g, '\\"')
        .replace(/\r?\n/g, ' ');
}

export function sanitizeRawUrl(rawUrl) {
    if (typeof rawUrl !== 'string') return null;
    const trimmed = rawUrl.trim();
    if (!trimmed) return null;
    if (/^(javascript|vbscript|data):/i.test(trimmed)) return null;
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    if (/^(\.\.\/|\.\/|\/|[a-zA-Z0-9_-]+\/)/.test(trimmed) && !trimmed.startsWith('//')) {
        return trimmed;
    }
    return null;
}

export function resolveKnowledgeHref(rawUrl) {
    const clean = sanitizeRawUrl(rawUrl);
    if (!clean) return null;
    if (/^https?:\/\//i.test(clean)) return clean;
    if (clean.startsWith('../') || clean.startsWith('./')) return clean;
    if (clean.startsWith('/')) return `../..${clean}`;
    return `../../${clean}`;
}

export function resolveCanonicalKnowledgeUrl(rawUrl) {
    const clean = sanitizeRawUrl(rawUrl);
    if (!clean) return null;
    if (/^https?:\/\//i.test(clean)) return clean;
    const stripped = clean.replace(/^(\.\.\/)+|^\.\/|^\/+/, '');
    return `${CANONICAL_BASE}${stripped}`;
}

export function normalizeSkill(raw, fallbackPack, isCustom = false) {
    if (!raw || typeof raw !== 'object') return null;
    const promptText = typeof raw.prompt === 'string' && raw.prompt.trim()
        ? raw.prompt
        : (typeof raw.promptInstruction === 'string' ? raw.promptInstruction : '');
    const summaryText = typeof raw.summary === 'string' && raw.summary.trim()
        ? raw.summary
        : (typeof raw.desc === 'string' ? raw.desc : '');
    const urlCandidate = raw.knowledgeUrl !== undefined ? raw.knowledgeUrl : raw.knowledge_url;
    const layer = LAYER_STYLES[raw.layer] ? raw.layer : 'knowledge';

    return {
        id: String(raw.id || (`custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`)),
        pack: String(raw.pack || fallbackPack || (isCustom ? 'custom' : '')),
        name: String(raw.name || '未命名模型'),
        enName: String(raw.enName || ''),
        layer,
        badge: String(raw.badge || (isCustom ? '個人自訂模型' : '認知模型')),
        formula: raw.formula ? String(raw.formula) : null,
        summary: summaryText,
        slots: Array.isArray(raw.slots) ? raw.slots.map(String) : [],
        prompt: promptText,
        knowledgeUrl: sanitizeRawUrl(urlCandidate),
        canonicalEntity: raw.canonicalEntity ? String(raw.canonicalEntity) : null,
        coCitations: Array.isArray(raw.coCitations) ? raw.coCitations.map(String) : [],
        isCustom: Boolean(isCustom || raw.isCustom)
    };
}

export function showToast(msg, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    const styleMap = {
        success: 'bg-emerald-600/95 border-emerald-400/50 text-white',
        info: 'bg-slate-800/95 border-slate-600/80 text-slate-100',
        warn: 'bg-amber-600/95 border-amber-400/50 text-white'
    };
    el.className = `${styleMap[type] || styleMap.info} border text-xs font-semibold px-4 py-2.5 rounded-xl shadow-2xl transform transition-all duration-300 translate-y-2 opacity-0 pointer-events-auto`;
    el.textContent = msg;
    container.appendChild(el);
    requestAnimationFrame(() => el.classList.remove('translate-y-2', 'opacity-0'));
    setTimeout(() => {
        el.classList.add('translate-y-2', 'opacity-0');
        setTimeout(() => el.remove(), 300);
    }, 2800);
}

export function fallbackCopyText(text) {
    try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.top = '-9999px';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(ta);
        return ok;
    } catch (e) {
        return false;
    }
}

export function trackStudioEvent(eventName, params = {}) {
    try {
        if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
            window.gtag('event', eventName, {
                app_name: 'skills_studio',
                ...params
            });
        }
    } catch (e) {
        // 忽略廣告攔截器或離線環境錯誤，避免中斷互動流程
    }
}

export function copyToClipboard(text, successMsg) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function' && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(
            () => showToast(successMsg, 'success'),
            () => {
                if (fallbackCopyText(text)) showToast(successMsg, 'success');
                else showToast('複製失敗，請手動選取內容', 'warn');
            }
        );
        return;
    }
    if (fallbackCopyText(text)) showToast(successMsg, 'success');
    else showToast('瀏覽器限制剪貼簿操作，請手動選取', 'warn');
}

/**
 * =====================================================================
 * 2. LocalStorage 自訂模型管理與 URL Query 輔助
 * =====================================================================
 */
export function loadCustomSkillsSafe() {
    try {
        const raw = localStorage.getItem(CUSTOM_STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];
        return parsed
            .map(item => normalizeSkill(item, 'custom', true))
            .filter(s => s && s.name && s.prompt);
    } catch (e) {
        return [];
    }
}

export function saveCustomSkillsSafe(list) {
    try {
        localStorage.setItem(CUSTOM_STORAGE_KEY, JSON.stringify(list));
    } catch (e) {
        console.warn('localStorage unavailable:', e);
    }
}

export function buildQueryString({ activePackFilter, mode, selectedSkillIds, view, activeCanvasId }) {
    const params = new URLSearchParams();
    if (activePackFilter && activePackFilter !== 'all') params.set('pack', activePackFilter);
    if (mode) params.set('mode', mode);
    if (Array.isArray(selectedSkillIds) && selectedSkillIds.length > 0) {
        params.set('skills', selectedSkillIds.join(','));
    }
    params.set('view', view === 'canvas' ? 'canvas' : 'studio');
    if (view === 'canvas' && VALID_CANVAS_IDS.has(activeCanvasId)) {
        params.set('canvas', activeCanvasId);
    }
    return `?${params.toString()}`;
}

export function readUrlParams() {
    try {
        const params = new URLSearchParams(window.location.search);
        const rawSkills = params.get('skills');
        const rawCanvas = params.get('canvas');
        return {
            pack: params.get('pack'),
            mode: params.get('mode'),
            view: params.get('view'),
            canvas: rawCanvas && VALID_CANVAS_IDS.has(rawCanvas) ? rawCanvas : null,
            skills: rawSkills
                ? rawSkills.split(',').map(s => s.trim()).filter(Boolean)
                : null
        };
    } catch (e) {
        return { pack: null, mode: null, view: null, canvas: null, skills: null };
    }
}

/**
 * =====================================================================
 * 3. 真按需 Fetch 引擎與記憶體快取
 * =====================================================================
 */
export function getManifest() {
    return manifest;
}

export function hasPackLoaded(packId) {
    return packCache.has(packId);
}

export function getPackSkills(packId) {
    return packCache.get(packId) || [];
}

export function getPackCountLoaded() {
    return packCache.size;
}

export function isPackLoading(packId) {
    return loadingPacks.has(packId);
}

export function getLoadedSkills(customSkills = []) {
    const list = [];
    manifest.packs.forEach(p => {
        if (packCache.has(p.id)) {
            list.push(...packCache.get(p.id));
        }
    });
    return [...list, ...customSkills];
}

export function findLoadedSkillById(id, customSkills = []) {
    for (const arr of packCache.values()) {
        const found = arr.find(s => s.id === id);
        if (found) return found;
    }
    return customSkills.find(s => s.id === id) || null;
}

export async function fetchJson(url) {
    const res = await fetch(url, { cache: 'default' });
    if (!res.ok) {
        throw new Error(`HTTP ${res.status} (${url})`);
    }
    return res.json();
}

export function formatLoadErrorMessage(err) {
    const isFileProtocol = typeof window !== 'undefined' && window.location.protocol === 'file:';
    if (isFileProtocol) {
        return '目前以本地 file:// 直接開啟，瀏覽器 CORS 政策會阻擋 fetch 讀取 ../../assets/data/skills/*.json。請改用本機伺服器（例如 py -m http.server）或線上站點開啟。';
    }
    const detail = err && err.message ? `（${err.message}）` : '';
    return `無法讀取認知模型資料檔${detail}。請確認網路連線與相對路徑 ../../assets/data/skills/ 是否正確。`;
}

export async function loadManifest() {
    const data = await fetchJson(MANIFEST_URL);
    if (!data || !Array.isArray(data.packs) || !Array.isArray(data.modes)) {
        throw new Error('manifest.json 格式不符預期');
    }
    manifest = {
        packs: data.packs,
        modes: data.modes,
        presets: Array.isArray(data.presets) ? data.presets : []
    };
    return manifest;
}

export function fetchPackInternal(packMeta, onStatusChange) {
    if (packCache.has(packMeta.id)) {
        return Promise.resolve(packCache.get(packMeta.id));
    }
    if (inflightPacks.has(packMeta.id)) {
        return inflightPacks.get(packMeta.id);
    }

    loadingPacks.add(packMeta.id);
    if (onStatusChange) onStatusChange();

    const req = fetchJson(`${DATA_BASE_URL}${packMeta.file}`)
        .then(payload => {
            const rawSkills = Array.isArray(payload.skills) ? payload.skills : [];
            const normalized = rawSkills
                .map(item => normalizeSkill(item, packMeta.id, false))
                .filter(Boolean);
            packCache.set(packMeta.id, normalized);
            return normalized;
        })
        .finally(() => {
            loadingPacks.delete(packMeta.id);
            inflightPacks.delete(packMeta.id);
            if (onStatusChange) onStatusChange();
        });

    inflightPacks.set(packMeta.id, req);
    return req;
}

export async function loadPackChunk(packId, { silent = false, onStatusChange } = {}) {
    const packMeta = manifest.packs.find(p => p.id === packId);
    if (!packMeta) return { packMeta: null, skills: [], fromCache: false };

    if (packCache.has(packId)) {
        return { packMeta, skills: packCache.get(packId), fromCache: true };
    }

    const skills = await fetchPackInternal(packMeta, onStatusChange);
    trackStudioEvent('load_pack', {
        pack_id: packId,
        skill_count: skills.length,
        silent: Boolean(silent)
    });
    return { packMeta, skills, fromCache: false };
}

export async function ensureSkillsLoaded(skillIds, customSkills = [], { onStatusChange } = {}) {
    const missingIds = () => skillIds.filter(id => !findLoadedSkillById(id, customSkills));
    let remaining = missingIds();
    if (remaining.length === 0) return;

    const hintedPackIds = new Set();
    remaining.forEach(id => {
        const rule = SKILL_PREFIX_PACK_HINT.find(h => id.startsWith(h.prefix));
        if (rule && !packCache.has(rule.packId)) hintedPackIds.add(rule.packId);
    });
    if (hintedPackIds.size > 0) {
        await Promise.allSettled(
            [...hintedPackIds].map(pid => loadPackChunk(pid, { silent: true, onStatusChange }))
        );
    }

    remaining = missingIds();
    if (remaining.length === 0) return;
    for (const packMeta of manifest.packs) {
        if (packCache.has(packMeta.id)) continue;
        try {
            await loadPackChunk(packMeta.id, { silent: true, onStatusChange });
        } catch (err) {
            console.error('Failed to load pack:', packMeta.id, err);
        }
        remaining = missingIds();
        if (remaining.length === 0) break;
    }
}

export async function loadAllPacks({ onStatusChange } = {}) {
    const unloaded = manifest.packs.filter(p => !packCache.has(p.id));
    let failed = [];
    if (unloaded.length > 0) {
        const results = await Promise.allSettled(
            unloaded.map(p => fetchPackInternal(p, onStatusChange))
        );
        failed = results.filter(r => r.status === 'rejected');
    }
    const total = manifest.packs.reduce((sum, p) => sum + (packCache.get(p.id)?.length || 0), 0);
    const allLoaded = manifest.packs.every(p => packCache.has(p.id));
    return { failed, total, allLoaded };
}

/**
 * =====================================================================
 * 4. 四維正交提示詞編譯器與 Markdown (.md) 匯出器
 * =====================================================================
 */
export function compileOrthogonalPrompt(skillIds, modeId, outputFormat, contextText, customSkills = []) {
    const selected = skillIds.map(id => findLoadedSkillById(id, customSkills)).filter(Boolean);
    const modeObj = manifest.modes.find(m => m.id === modeId) || manifest.modes[0] || {
        label: '預設模式',
        directive: ''
    };

    if (selected.length === 0) {
        return {
            text: '（尚未勾選任何認知模型。請點擊左側模型卡片或套用上方經典套餐，系統將即時編譯四維正交提示詞。）',
            knowledgeUrls: [],
            selected: []
        };
    }

    const canvases = selected.filter(s => s.layer === 'canvas');
    const knowledges = selected.filter(s => s.layer === 'knowledge');
    const lenses = selected.filter(s => s.layer === 'lens');
    const formats = selected.filter(s => s.layer === 'format');
    const names = selected.map(s => s.name).join(' ⊕ ');
    const knowledgeUrls = [...new Set(
        selected.map(s => resolveCanonicalKnowledgeUrl(s.knowledgeUrl)).filter(Boolean)
    )];

    const sections = [];

    if (outputFormat === 'system') {
        sections.push(`# Cognitive Skill Protocol：${names}\n你是一座跨領域通用的「認知降載與高階推理引擎」。\n每當使用者提供任何文章、研究、策略難題或決策情境時，請嚴格依照以下正交協議執行拆解。`);
    } else {
        sections.push(`請啟動跨領域「認知降載與高階推理引擎」，套用以下模型組合（${names}）深度拆解文末提供的內容：`);
    }

    if (modeObj.directive) {
        sections.push(modeObj.directive);
    }

    let stepNum = 1;
    if (canvases.length > 0) {
        sections.push(`## ${stepNum++}. 空間降載骨架（Spatial Canvas）\n` + canvases.map(s => s.prompt).join('\n\n'));
    }
    if (knowledges.length > 0) {
        sections.push(`## ${stepNum++}. 原子心智模型算子（Knowledge Operators）\n` + knowledges.map(s => s.prompt).join('\n\n'));
    }
    if (lenses.length > 0) {
        sections.push(`## ${stepNum++}. 推理審計外掛（Audit Lenses）\n` + lenses.map(s => s.prompt).join('\n\n'));
    }
    if (formats.length > 0) {
        sections.push(`## ${stepNum++}. 工作記憶降載與輸出規範（Output Format）\n` + formats.map(s => s.prompt).join('\n\n'));
    }

    if (outputFormat === 'chat') {
        const body = (contextText || '').trim()
            ? contextText.trim()
            : '[請在此貼上任何領域的文章、報告、想法或決策問題]';
        sections.push(`---\n## 待分析內容：\n${body}`);
    } else {
        sections.push('---\n## 系統啟動規則\n當使用者輸入任何文本或問題時，直接輸出上述結構化分析；若原文缺少關鍵槽位資訊，請明確標示「原文未提及（潛在盲點）」，切勿自行捏造數據。');
    }

    return {
        text: sections.join('\n\n'),
        knowledgeUrls,
        selected
    };
}

export function downloadCompiledMarkdown({ selectedSkillIds, mode, activePackFilter, view, activeCanvasId, customSkills = [] }) {
    const compiled = compileOrthogonalPrompt(selectedSkillIds, mode, 'system', '', customSkills);
    if (compiled.selected.length === 0) {
        showToast('請先勾選至少 1 個認知模型再下載 .md', 'warn');
        return;
    }

    const today = new Date().toISOString().slice(0, 10);
    const modeObj = manifest.modes.find(m => m.id === mode);
    const modeLabel = modeObj ? modeObj.label : mode;
    const skillNames = compiled.selected.map(s => s.name).join(' + ');
    const safeModeSlug = String(mode || 'default').toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '') || 'default';
    const skillSlug = `cognitive-skill-${safeModeSlug}-${compiled.selected.length}models`;
    const skillDescription = `跨領域四層正交認知技能（${modeLabel}）：組合 ${skillNames}。適用於需要結構化拆解、紅隊審計與工作記憶降載的文本分析與決策情境。`;
    const yamlSources = compiled.knowledgeUrls.length > 0
        ? compiled.knowledgeUrls.map(u => `  - "${escapeYamlString(u)}"`).join('\n')
        : `  - "${HUB_CANONICAL_URL}"`;
    const qs = buildQueryString({ activePackFilter, mode, selectedSkillIds, view, activeCanvasId });

    const mdContent = `---
name: "${escapeYamlString(skillSlug)}"
description: "${escapeYamlString(skillDescription)}"
title: "Cognitive Skill — ${escapeYamlString(skillNames)}"
studio: "${STUDIO_CANONICAL_URL}${qs}"
hub: "${HUB_CANONICAL_URL}"
mode: "${escapeYamlString(mode)}"
skills: [${compiled.selected.map(s => `"${escapeYamlString(s.id)}"`).join(', ')}]
knowledge_sources:
${yamlSources}
generated_at: "${today}"
---

${compiled.text}
`;

    try {
        const blob = new Blob([mdContent], { type: 'text/markdown;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${skillSlug}.md`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        trackStudioEvent('download_md', {
            mode,
            skill_count: compiled.selected.length,
            source_count: compiled.knowledgeUrls.length
        });
        showToast(`已下載標準 Skill 檔案（含 ${compiled.knowledgeUrls.length} 筆知識卡溯源）！`, 'success');
    } catch (e) {
        showToast('檔案下載失敗', 'warn');
    }
}
