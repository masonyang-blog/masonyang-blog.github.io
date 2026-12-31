/**
 * Skill Bridge Bar Component (Closed Shadow DOM)
 *
 * Bridges static /knowledge/*.html atomic cards to /apps/skills-studio/
 * by loading the matching skill definition from ../assets/data/skills/*.json
 * (Single Source of Truth) and rendering a zero-leak action bar with:
 *   1) One-click Copy Operator Prompt
 *   2) Launch in Skills Studio (?pack=...&skills=...&view=studio)
 *
 * Usage:
 *   <skill-bridge-bar skill-id="kn-exponential" pack-id="math10" data-managed="skill-bridge"></skill-bridge-bar>
 */
(function () {
    'use strict';

    if (typeof window === 'undefined' || !window.customElements) return;
    if (window.customElements.get('skill-bridge-bar')) return;

    const DATA_BASE_URL = '../assets/data/skills/';
    const STUDIO_BASE_URL = '../apps/skills-studio/index.html';

    // Fast-path pack file mapping aligned with assets/data/skills/manifest.json
    const PACK_FILE_MAP = {
        canvas: 'canvas-5c.json',
        math10: 'math-10.json',
        game: 'game-prob.json',
        neuro: 'neuro-bias.json',
        audit: 'audit-format.json'
    };

    const jsonPromiseCache = new Map();

    function fetchJsonCached(url) {
        if (!jsonPromiseCache.has(url)) {
            const req = fetch(url, { credentials: 'same-origin' })
                .then((res) => {
                    if (!res.ok) throw new Error(`HTTP ${res.status}`);
                    return res.json();
                })
                .catch((err) => {
                    jsonPromiseCache.delete(url);
                    throw err;
                });
            jsonPromiseCache.set(url, req);
        }
        return jsonPromiseCache.get(url);
    }

    async function resolveSkillData(skillId, packId) {
        if (!skillId) return null;

        // 1. Direct pack lookup when pack-id is provided
        if (packId && PACK_FILE_MAP[packId]) {
            const chunk = await fetchJsonCached(`${DATA_BASE_URL}${PACK_FILE_MAP[packId]}`);
            const list = Array.isArray(chunk && chunk.skills) ? chunk.skills : [];
            const hit = list.find((item) => item && item.id === skillId);
            if (hit) return { skill: hit, packId };
        }

        // 2. Fallback via manifest.json
        const manifest = await fetchJsonCached(`${DATA_BASE_URL}manifest.json`);
        const packs = Array.isArray(manifest && manifest.packs) ? manifest.packs : [];
        for (const pack of packs) {
            if (!pack || !pack.file) continue;
            if (packId && pack.id !== packId) continue;
            const chunk = await fetchJsonCached(`${DATA_BASE_URL}${pack.file}`);
            const list = Array.isArray(chunk && chunk.skills) ? chunk.skills : [];
            const hit = list.find((item) => item && item.id === skillId);
            if (hit) return { skill: hit, packId: pack.id };
        }

        return null;
    }

    function escapeHtml(str) {
        return String(str == null ? '' : str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    async function copyToClipboard(text) {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            await navigator.clipboard.writeText(text);
            return true;
        }
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        ta.style.pointerEvents = 'none';
        document.body.appendChild(ta);
        ta.select();
        let ok = false;
        try {
            ok = document.execCommand('copy');
        } finally {
            document.body.removeChild(ta);
        }
        return ok;
    }

    function trackBridgeEvent(eventName, params) {
        try {
            if (typeof window.gtag === 'function') {
                window.gtag('event', eventName, Object.assign({
                    app_name: 'skill_bridge',
                    page_path: window.location.pathname
                }, params || {}));
            }
        } catch (_) {
            // Defensive: never interrupt UI interactions
        }
    }

    function buildStudioUrl(packId, skillId) {
        const params = new URLSearchParams();
        if (packId) params.set('pack', packId);
        if (skillId) params.set('skills', skillId);
        params.set('view', 'studio');
        return `${STUDIO_BASE_URL}?${params.toString()}`;
    }

    const STYLES = `
        :host {
            display: block;
            margin: 2rem 0 2.5rem;
            font-family: 'Inter', 'Noto Sans TC', -apple-system, BlinkMacSystemFont, sans-serif;
            -webkit-font-smoothing: antialiased;
        }

        .sb-card {
            --sb-bg: linear-gradient(135deg, #f0fdfa 0%, #f8fafc 55%, #ffffff 100%);
            --sb-border: #99f6e4;
            --sb-shadow: 0 4px 18px -6px rgba(15, 118, 110, 0.14);
            --sb-title: #0f172a;
            --sb-text: #475569;
            --sb-muted: #64748b;
            --sb-badge-bg: #ccfbf1;
            --sb-badge-fg: #0f766e;
            --sb-formula-bg: #ffffff;
            --sb-formula-border: #cbd5e1;
            --sb-formula-fg: #0f172a;
            --sb-slot-bg: #ffffff;
            --sb-slot-border: #e2e8f0;
            --sb-slot-fg: #334155;
            --sb-btn-primary-bg: #0f766e;
            --sb-btn-primary-hover: #115e59;
            --sb-btn-primary-fg: #ffffff;
            --sb-btn-secondary-bg: #ffffff;
            --sb-btn-secondary-hover: #f0fdfa;
            --sb-btn-secondary-border: #0d9488;
            --sb-btn-secondary-fg: #0f766e;

            position: relative;
            border-radius: 0.875rem;
            border: 1px solid var(--sb-border);
            background: var(--sb-bg);
            box-shadow: var(--sb-shadow);
            padding: 1.25rem;
            color: var(--sb-title);
            box-sizing: border-box;
        }

        .sb-card.is-dark {
            --sb-bg: linear-gradient(135deg, rgba(19, 78, 74, 0.28) 0%, rgba(15, 23, 42, 0.92) 60%, rgba(30, 41, 59, 0.9) 100%);
            --sb-border: rgba(45, 212, 191, 0.35);
            --sb-shadow: 0 6px 22px -6px rgba(0, 0, 0, 0.45);
            --sb-title: #f8fafc;
            --sb-text: #cbd5e1;
            --sb-muted: #94a3b8;
            --sb-badge-bg: rgba(20, 184, 166, 0.18);
            --sb-badge-fg: #5eead4;
            --sb-formula-bg: rgba(15, 23, 42, 0.72);
            --sb-formula-border: rgba(148, 163, 184, 0.28);
            --sb-formula-fg: #e2e8f0;
            --sb-slot-bg: rgba(30, 41, 59, 0.75);
            --sb-slot-border: rgba(148, 163, 184, 0.24);
            --sb-slot-fg: #cbd5e1;
            --sb-btn-primary-bg: #14b8a6;
            --sb-btn-primary-hover: #2dd4bf;
            --sb-btn-primary-fg: #042f2e;
            --sb-btn-secondary-bg: rgba(15, 23, 42, 0.65);
            --sb-btn-secondary-hover: rgba(20, 184, 166, 0.16);
            --sb-btn-secondary-border: rgba(45, 212, 191, 0.55);
            --sb-btn-secondary-fg: #5eead4;
        }

        .sb-top {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 0.5rem;
            margin-bottom: 0.625rem;
        }

        .sb-eyebrow {
            display: inline-flex;
            align-items: center;
            gap: 0.375rem;
            font-size: 0.72rem;
            font-weight: 700;
            letter-spacing: 0.05em;
            text-transform: uppercase;
            color: var(--sb-badge-fg);
            background: var(--sb-badge-bg);
            padding: 0.2rem 0.6rem;
            border-radius: 9999px;
        }

        .sb-formula {
            font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
            font-size: 0.75rem;
            font-weight: 600;
            color: var(--sb-formula-fg);
            background: var(--sb-formula-bg);
            border: 1px solid var(--sb-formula-border);
            border-radius: 0.375rem;
            padding: 0.15rem 0.5rem;
            max-width: 100%;
            overflow-x: auto;
            white-space: nowrap;
        }

        .sb-title {
            margin: 0 0 0.35rem;
            font-size: 1.05rem;
            font-weight: 800;
            line-height: 1.35;
            color: var(--sb-title);
        }

        .sb-summary {
            margin: 0 0 0.75rem;
            font-size: 0.875rem;
            line-height: 1.6;
            color: var(--sb-text);
        }

        .sb-slots {
            display: flex;
            flex-wrap: wrap;
            gap: 0.4rem;
            margin: 0 0 1rem;
            padding: 0;
            list-style: none;
        }

        .sb-slot {
            font-size: 0.75rem;
            font-weight: 600;
            color: var(--sb-slot-fg);
            background: var(--sb-slot-bg);
            border: 1px solid var(--sb-slot-border);
            border-radius: 0.5rem;
            padding: 0.2rem 0.55rem;
        }

        .sb-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 0.625rem;
            align-items: center;
        }

        .sb-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 0.4rem;
            border-radius: 0.625rem;
            padding: 0.58rem 1rem;
            font-size: 0.84rem;
            font-weight: 700;
            line-height: 1.25;
            text-decoration: none;
            cursor: pointer;
            transition: background-color 0.16s ease, border-color 0.16s ease, transform 0.12s ease;
            box-sizing: border-box;
        }

        .sb-btn:active {
            transform: translateY(1px);
        }

        .sb-btn:focus-visible {
            outline: 2px solid #14b8a6;
            outline-offset: 2px;
        }

        .sb-btn-primary {
            background: var(--sb-btn-primary-bg);
            color: var(--sb-btn-primary-fg);
            border: 1px solid transparent;
        }

        .sb-btn-primary:hover {
            background: var(--sb-btn-primary-hover);
        }

        .sb-btn-secondary {
            background: var(--sb-btn-secondary-bg);
            color: var(--sb-btn-secondary-fg);
            border: 1px solid var(--sb-btn-secondary-border);
        }

        .sb-btn-secondary:hover {
            background: var(--sb-btn-secondary-hover);
        }

        .sb-status {
            margin: 0.5rem 0 0;
            font-size: 0.75rem;
            color: var(--sb-muted);
            min-height: 1em;
        }

        .sb-loading {
            font-size: 0.84rem;
            color: var(--sb-muted);
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 0.75rem;
        }

        @media (max-width: 520px) {
            .sb-card {
                padding: 1rem;
            }
            .sb-actions {
                flex-direction: column;
                align-items: stretch;
            }
            .sb-btn {
                width: 100%;
            }
        }
    `;

    class SkillBridgeBar extends HTMLElement {
        constructor() {
            super();
            this._shadow = this.attachShadow({ mode: 'closed' });
            this._themeObserver = null;
            this._copyTimer = null;
            this._mounted = false;
        }

        connectedCallback() {
            if (this._mounted) return;
            this._mounted = true;

            const skillId = (this.getAttribute('skill-id') || '').trim();
            const packId = (this.getAttribute('pack-id') || '').trim();
            if (!skillId) return;

            this._renderLoading(packId, skillId);
            this._observeTheme();

            resolveSkillData(skillId, packId)
                .then((result) => {
                    if (!this.isConnected) return;
                    if (!result || !result.skill) {
                        this._renderFallback(packId, skillId);
                        return;
                    }
                    this._renderSkill(result.skill, result.packId);
                })
                .catch(() => {
                    if (!this.isConnected) return;
                    this._renderFallback(packId, skillId);
                });
        }

        disconnectedCallback() {
            if (this._themeObserver) {
                this._themeObserver.disconnect();
                this._themeObserver = null;
            }
            if (this._copyTimer) {
                clearTimeout(this._copyTimer);
                this._copyTimer = null;
            }
        }

        _isDark() {
            return document.documentElement.classList.contains('dark');
        }

        _syncThemeClass() {
            const card = this._shadow.querySelector('.sb-card');
            if (card) {
                card.classList.toggle('is-dark', this._isDark());
            }
        }

        _observeTheme() {
            if (typeof MutationObserver === 'undefined') return;
            this._themeObserver = new MutationObserver(() => this._syncThemeClass());
            this._themeObserver.observe(document.documentElement, {
                attributes: true,
                attributeFilter: ['class']
            });
        }

        _renderLoading(packId, skillId) {
            const darkCls = this._isDark() ? ' is-dark' : '';
            const studioUrl = buildStudioUrl(packId, skillId);
            this._shadow.innerHTML = `
                <style>${STYLES}</style>
                <section class="sb-card${darkCls}" aria-label="AI 認知算子橋接列">
                    <div class="sb-loading">
                        <span>正在載入對應 AI 認知算子…</span>
                        <a class="sb-btn sb-btn-secondary" href="${escapeHtml(studioUrl)}">前往 Skills Studio →</a>
                    </div>
                </section>
            `;
        }

        _renderFallback(packId, skillId) {
            const darkCls = this._isDark() ? ' is-dark' : '';
            const studioUrl = buildStudioUrl(packId, skillId);
            this._shadow.innerHTML = `
                <style>${STYLES}</style>
                <section class="sb-card${darkCls}" aria-label="AI 認知算子橋接列">
                    <div class="sb-top">
                        <span class="sb-eyebrow">⚡ Skills Studio 算子橋接</span>
                    </div>
                    <h3 class="sb-title">將此知識模型轉化為可執行 AI 審計算子</h3>
                    <p class="sb-summary">前往認知算子工作台載入對應 Prompt，組合 5C 降載畫布與紅隊壓力測試。</p>
                    <div class="sb-actions">
                        <a class="sb-btn sb-btn-primary" href="${escapeHtml(studioUrl)}">⚡ 帶入 Skills Studio 演練 →</a>
                    </div>
                </section>
            `;
        }

        _renderSkill(skill, packId) {
            const darkCls = this._isDark() ? ' is-dark' : '';
            const studioUrl = buildStudioUrl(packId, skill.id);
            const badgeText = skill.badge ? `⚡ AI 認知算子 · ${skill.badge}` : '⚡ AI 認知算子';
            const slots = Array.isArray(skill.slots) ? skill.slots : [];
            const slotsHtml = slots.length > 0
                ? `<ul class="sb-slots" aria-label="檢核維度">${slots.map((s) => `<li class="sb-slot"># ${escapeHtml(s)}</li>`).join('')}</ul>`
                : '';
            const formulaHtml = skill.formula
                ? `<code class="sb-formula">${escapeHtml(skill.formula)}</code>`
                : '';

            this._shadow.innerHTML = `
                <style>${STYLES}</style>
                <section class="sb-card${darkCls}" aria-label="AI 認知算子橋接列">
                    <div class="sb-top">
                        <span class="sb-eyebrow">${escapeHtml(badgeText)}</span>
                        ${formulaHtml}
                    </div>
                    <h3 class="sb-title">${escapeHtml(skill.name)}</h3>
                    <p class="sb-summary">${escapeHtml(skill.summary || '')}</p>
                    ${slotsHtml}
                    <div class="sb-actions">
                        <button type="button" class="sb-btn sb-btn-primary" data-action="copy">
                            📋 一鍵複製算子 Prompt
                        </button>
                        <a class="sb-btn sb-btn-secondary" data-action="launch" href="${escapeHtml(studioUrl)}">
                            ⚡ 帶入 Skills Studio 演練 →
                        </a>
                    </div>
                    <div class="sb-status" role="status" aria-live="polite"></div>
                </section>
            `;

            const copyBtn = this._shadow.querySelector('[data-action="copy"]');
            const launchLink = this._shadow.querySelector('[data-action="launch"]');
            const statusEl = this._shadow.querySelector('.sb-status');

            if (copyBtn) {
                copyBtn.addEventListener('click', async () => {
                    const promptText = String(skill.prompt || '').trim();
                    if (!promptText) return;
                    try {
                        const ok = await copyToClipboard(promptText);
                        if (!ok) throw new Error('copy failed');
                        copyBtn.textContent = '✅ 已複製算子 Prompt';
                        if (statusEl) statusEl.textContent = '已寫入剪貼簿，可直接貼入 ChatGPT / Claude / Gemini 執行審計。';
                        trackBridgeEvent('skill_bridge_copy', {
                            skill_id: skill.id,
                            pack_id: packId
                        });
                        if (this._copyTimer) clearTimeout(this._copyTimer);
                        this._copyTimer = setTimeout(() => {
                            copyBtn.textContent = '📋 一鍵複製算子 Prompt';
                            if (statusEl) statusEl.textContent = '';
                        }, 2600);
                    } catch (_) {
                        if (statusEl) statusEl.textContent = '瀏覽器限制剪貼簿存取，請點擊右側按鈕於 Skills Studio 複製。';
                    }
                });
            }

            if (launchLink) {
                launchLink.addEventListener('click', () => {
                    trackBridgeEvent('skill_bridge_launch', {
                        skill_id: skill.id,
                        pack_id: packId
                    });
                });
            }
        }
    }

    window.customElements.define('skill-bridge-bar', SkillBridgeBar);
})();
