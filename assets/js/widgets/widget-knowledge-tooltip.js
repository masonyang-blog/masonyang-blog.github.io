/**
 * widget-knowledge-tooltip.js
 * 
 * Auto-links text in the document matching Knowledge Repository terms,
 * and provides a hover Tooltip using Shadow DOM to avoid CSS leaks.
 */

(function(global) {
    "use strict";

    const _currentScript = (typeof document !== 'undefined')
        ? (document.currentScript || document.querySelector('script[src*="widget-knowledge-tooltip.js"]'))
        : null;
    const _scriptSrcAttr = _currentScript ? (_currentScript.getAttribute('src') || '') : '';

    class KnowledgeTooltipWidget extends HTMLElement {
        constructor() {
            super();
            this._shadow = this.attachShadow({ mode: 'closed' });
            this._hideTimeout = null;
            this._isHovering = false;
        }

        connectedCallback() {
            // Listen for global events triggered by the span hover
            window.addEventListener('show-knowledge-tooltip', this.handleShow.bind(this));
            window.addEventListener('hide-knowledge-tooltip', this.handleHide.bind(this));
            
            // Allow hovering the tooltip itself
            this._shadow.addEventListener('mouseenter', () => {
                this._isHovering = true;
                if (this._hideTimeout) clearTimeout(this._hideTimeout);
            });
            this._shadow.addEventListener('mouseleave', () => {
                this._isHovering = false;
                this.handleHide();
            });
        }

        handleShow(e) {
            const { item, rect } = e.detail;
            if (this._hideTimeout) clearTimeout(this._hideTimeout);
            
            this._shadow.innerHTML = this.getStyles() + this.getTemplate(item);
            
            const tooltip = this._shadow.querySelector('.tooltip-container');
            if (!tooltip) return;

            // Compute position
            tooltip.style.display = 'block';
            
            // Assume 10px gap
            const gap = 12;
            let top = rect.top - tooltip.offsetHeight - gap + window.scrollY;
            let left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + window.scrollX;
            
            // Bottom fallback
            if (rect.top - tooltip.offsetHeight - gap < 0) {
                top = rect.bottom + gap + window.scrollY;
                tooltip.classList.add('tooltip-bottom');
            } else {
                tooltip.classList.add('tooltip-top');
            }

            // Screen boundaries for X
            if (left < 10) left = 10;
            if (left + tooltip.offsetWidth > window.innerWidth - 10) {
                left = window.innerWidth - tooltip.offsetWidth - 10;
            }

            tooltip.style.top = `${top}px`;
            tooltip.style.left = `${left}px`;

            // trigger animation
            requestAnimationFrame(() => {
                tooltip.classList.add('visible');
            });
            
            // Add click listener for 'Save to Notebook' if possible
            const saveBtn = this._shadow.querySelector('.save-btn');
            if(saveBtn) {
                saveBtn.addEventListener('click', (ev) => {
                    ev.preventDefault();
                    ev.stopPropagation();
                    this.saveToNotebook(item);
                    saveBtn.textContent = '已存入';
                    saveBtn.style.opacity = '0.5';
                    saveBtn.style.pointerEvents = 'none';
                });
            }
        }

        handleHide() {
            this._hideTimeout = setTimeout(() => {
                if (this._isHovering) return;
                const tooltip = this._shadow.querySelector('.tooltip-container');
                if (tooltip) {
                    tooltip.classList.remove('visible');
                    setTimeout(() => {
                        tooltip.style.display = 'none';
                    }, 200);
                }
            }, 250);
        }

        saveToNotebook(item) {
            const notebook = JSON.parse(localStorage.getItem('knowledge_notebook') || '[]');
            if (!notebook.some(n => n.id === item.id)) {
                notebook.push({
                    id: item.id,
                    title: item.title,
                    category: item.category,
                    timestamp: new Date().getTime()
                });
                localStorage.setItem('knowledge_notebook', JSON.stringify(notebook));
                window.dispatchEvent(new CustomEvent('notebook-updated', { detail: notebook }));
            }
        }

        getCategoryBadge(catKey) {
            const map = {
                'macro': { label: 'Macro', bg: '#e0f2fe', color: '#0369a1', border: '#bae6fd' },
                'credit': { label: 'Credit', bg: '#ffedd5', color: '#9a3412', border: '#fed7aa' },
                'ai-infra': { label: 'AI Infra', bg: '#f3e8ff', color: '#6b21a8', border: '#e9d5ff' },
                'web3': { label: 'Web3', bg: '#dcfce7', color: '#166534', border: '#bbf7d0' },
                'mental-model': { label: 'Mental Model', bg: '#ccfbf1', color: '#115e59', border: '#99f6e4' },
                'microstructure': { label: 'Microstructure', bg: '#e0e7ff', color: '#3730a3', border: '#c7d2fe' },
                'valuation': { label: 'Valuation', bg: '#fef9c3', color: '#854d0e', border: '#fef08a' },
                'risk': { label: 'Risk', bg: '#fee2e2', color: '#991b1b', border: '#fecaca' },
                'reg': { label: 'Regulation', bg: '#ffe4e6', color: '#be123c', border: '#fecdd3' },
                'onchain': { label: 'On-chain', bg: '#dcfce7', color: '#166534', border: '#bbf7d0' }
            };
            const m = map[catKey] || { label: 'Concept', bg: '#f1f5f9', color: '#475569', border: '#e2e8f0' };
            return `<span class="badge" style="background:${m.bg}; color:${m.color}; border: 1px solid ${m.border}">${m.label}</span>`;
        }

        _escapeHtml(str) {
            if (!str) return '';
            return String(str)
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replaceAll('"', '&quot;');
        }

        _getRootPrefix() {
            const marker = 'assets/js/widgets/widget-knowledge-tooltip.js';
            const idx = _scriptSrcAttr.indexOf(marker);
            if (idx !== -1 && !/^https?:\/\//i.test(_scriptSrcAttr)) {
                return _scriptSrcAttr.slice(0, idx) || './';
            }
            const scriptEl = document.querySelector('script[src*="widget-knowledge-tooltip.js"]');
            if (scriptEl) {
                const src = scriptEl.getAttribute('src') || '';
                const sIdx = src.indexOf('assets/');
                if (sIdx >= 0 && !/^https?:\/\//i.test(src)) {
                    return src.slice(0, sIdx) || './';
                }
            }
            if (typeof window === 'undefined' || !window.location) return './';
            const path = window.location.pathname || '/';
            const segments = path.split('/').filter(p => p.length > 0);
            if (segments.length > 0 && segments[segments.length - 1].includes('.')) {
                segments.pop();
            }
            if (segments.length === 0) return './';
            return '../'.repeat(segments.length);
        }

        _resolveItemAction(item) {
            const prefix = this._getRootPrefix();
            const rawLink = (item.link || '').trim();
            if (!rawLink) {
                return {
                    href: `${prefix}apps/topic-knowledge/topic-knowledge.html#${encodeURIComponent(item.id || '')}`,
                    label: '前往百科 &rarr;',
                    external: false
                };
            }
            if (/^https?:\/\//i.test(rawLink)) {
                return {
                    href: rawLink,
                    label: '深入閱讀 &rarr;',
                    external: true
                };
            }
            const cleanLink = rawLink.replace(/^\/+/, '').replace(/^\.\//, '');
            const isKnowledge = cleanLink.startsWith('knowledge/');
            return {
                href: `${prefix}${cleanLink}`,
                label: isKnowledge ? '前往詞條 &rarr;' : '深入閱讀 &rarr;',
                external: false
            };
        }

        getTemplate(item) {
            const tags = (item.keywords || '').split(',')
                .map(k => k.trim())
                .filter(Boolean)
                .slice(0, 2)
                .map(k => `<span class="tag">#${this._escapeHtml(k)}</span>`)
                .join('');
            const action = this._resolveItemAction(item);
            const targetAttr = action.external ? ' target="_blank" rel="noopener noreferrer"' : '';

            return `
                <div class="tooltip-container">
                    <div class="tooltip-header">
                        <h4 class="title">${this._escapeHtml(item.title)}</h4>
                        ${this.getCategoryBadge(item.tag || item.category)}
                    </div>
                    <div class="tooltip-body">
                        <p class="desc">${this._escapeHtml(item.desc)}</p>
                    </div>
                    ${tags ? `<div class="tooltip-tags">${tags}</div>` : ''}
                    <div class="tooltip-footer">
                        <a href="${this._escapeHtml(action.href)}" class="link-btn"${targetAttr}>${action.label}</a>
                        <button class="save-btn">存入收納盒</button>
                    </div>
                </div>
            `;
        }

        getStyles() {
            // Check for dark mode from parent
            const isDark = document.documentElement.classList.contains('dark') || document.body.classList.contains('dark');
            const bg = isDark ? '#0f172a' : '#ffffff';
            const border = isDark ? '#1e293b' : '#e2e8f0';
            const titleCol = isDark ? '#f8fafc' : '#0f172a';
            const descCol = isDark ? '#94a3b8' : '#475569';
            const shadow = isDark ? '0 20px 25px -5px rgba(0,0,0,0.5)' : '0 20px 25px -5px rgba(0,0,0,0.1)';
            const footerBorder = isDark ? '#1e293b' : '#f1f5f9';
            const btnBg = isDark ? '#1e293b' : '#f8fafc';
            const btnHover = isDark ? '#334155' : '#e2e8f0';

            return `
                <style>
                    .tooltip-container {
                        display: none;
                        position: absolute;
                        z-index: 99999;
                        width: 320px;
                        background: ${bg};
                        border: 1px solid ${border};
                        border-radius: 1rem;
                        box-shadow: ${shadow};
                        padding: 1.25rem;
                        font-family: 'Outfit', 'Noto Sans TC', sans-serif;
                        opacity: 0;
                        transform: translateY(5px);
                        transition: opacity 0.2s ease, transform 0.2s ease;
                        pointer-events: auto;
                    }
                    
                    .tooltip-container.visible {
                        opacity: 1;
                        transform: translateY(0);
                    }
                    
                    .tooltip-header {
                        display: flex;
                        justify-content: space-between;
                        align-items: flex-start;
                        margin-bottom: 0.75rem;
                        gap: 0.5rem;
                    }
                    
                    .title {
                        margin: 0;
                        font-size: 1.05rem;
                        font-weight: 800;
                        color: ${titleCol};
                        line-height: 1.3;
                    }
                    
                    .badge {
                        font-size: 0.65rem;
                        font-weight: 800;
                        padding: 0.15rem 0.5rem;
                        border-radius: 9999px;
                        text-transform: uppercase;
                        white-space: nowrap;
                    }
                    
                    .desc {
                        margin: 0;
                        font-size: 0.85rem;
                        color: ${descCol};
                        line-height: 1.6;
                        display: -webkit-box;
                        -webkit-line-clamp: 3;
                        -webkit-box-orient: vertical;
                        overflow: hidden;
                    }
                    
                    .tooltip-tags {
                        margin-top: 0.75rem;
                        display: flex;
                        gap: 0.4rem;
                        flex-wrap: wrap;
                    }
                    .tag {
                        font-size: 0.7rem;
                        color: #64748b;
                        font-weight: 600;
                    }
                    
                    .tooltip-footer {
                        margin-top: 1rem;
                        padding-top: 0.75rem;
                        border-top: 1px solid ${footerBorder};
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                    }
                    
                    .link-btn {
                        font-size: 0.75rem;
                        font-weight: 700;
                        color: #ea580c;
                        text-decoration: none;
                    }
                    .link-btn:hover { text-decoration: underline; }
                    
                    .save-btn {
                        background: ${btnBg};
                        border: 1px solid ${border};
                        border-radius: 0.5rem;
                        padding: 0.35rem 0.6rem;
                        font-size: 0.75rem;
                        font-weight: 700;
                        color: ${titleCol};
                        cursor: pointer;
                        transition: all 0.2s;
                    }
                    .save-btn:hover {
                        background: ${btnHover};
                    }
                </style>
            `;
        }
    }

    if (!customElements.get('knowledge-tooltip')) {
        customElements.define('knowledge-tooltip', KnowledgeTooltipWidget);
    }

    // Auto-Scanner Logic
    // 領域隔離 (Domain Guard)：與 tools/compiler/auto_link_knowledge.py 保持同步
    const CRYPTO_ONLY_TAGS = new Set(['web3', 'onchain', 'scaling', 'defi', 'crypto']);
    const CRYPTO_ONLY_TERM_IDS = new Set([
        'btc-halving-cycle', 'rainbow-chart', 'modular-blockchain', 'zk-rollup',
        'knl-sov-tam', 'knl-nvt-ratio', 'knl-s2f-model',
        'knl-production-cost', 'knl-onchain-mvrv-zscore', 'knl-power-law',
        'tokenized-treasuries', 'genius-act'
    ]);
    const CRYPTO_TERM_ID_RE = /(?:^knl-onchain-|\b(?:btc|eth|crypto|blockchain|rollup|mvrv|nvt|s2f|defi|web3|halving|staking)\b)/i;
    const CRYPTO_CONTEXT_RE = /(?:\b(?:btc|bitcoin|eth|ethereum|crypto|web3|blockchain|defi|stablecoin|usdt|usdc|rwa|onchain|on-chain|solana|coinbase|mstr|ethfi|eigenlayer|halving|zk-rollup|rollup)\b|比特幣|以太坊|加密貨幣|區塊鏈|穩定幣|去中心化金融|鏈上|代幣化)/i;

    class KnowledgeScanner {
        constructor() {
            this.termsMap = new Map();
            this.itemsById = new Map();
            this.matchedIds = new Set();
            this.allowedDomains = this.resolveArticleDomains();
            this.buildTermsMap();
            if (this.termsMap.size > 0 || this.itemsById.size > 0) {
                this.bindExistingLinks();
                this.scanDocument();
                this.injectTooltipElement();
            }
        }

        classifyTermDomain(item) {
            const explicit = (item && item.domain ? String(item.domain) : '').trim().toLowerCase();
            if (explicit) return explicit;
            const tag = (item && item.tag ? String(item.tag) : '').trim().toLowerCase();
            const subtag = (item && item.subtag ? String(item.subtag) : '').trim().toLowerCase();
            const id = (item && item.id ? String(item.id) : '').trim().toLowerCase();
            if (CRYPTO_ONLY_TAGS.has(tag) || CRYPTO_ONLY_TAGS.has(subtag) || CRYPTO_ONLY_TERM_IDS.has(id) || CRYPTO_TERM_ID_RE.test(id)) {
                return 'crypto';
            }
            return 'general';
        }

        resolveArticleDomains() {
            let overrideVal = '';
            const candidates = [
                document.querySelector('article'),
                document.querySelector('main'),
                document.body,
                document.documentElement
            ];
            for (const el of candidates) {
                if (el && el.getAttribute && el.getAttribute('data-knowledge-domains')) {
                    overrideVal = el.getAttribute('data-knowledge-domains').trim();
                    break;
                }
            }
            if (!overrideVal) {
                const metaDom = document.querySelector('meta[name="knowledge-domains"]');
                if (metaDom && metaDom.content) overrideVal = metaDom.content.trim();
            }
            if (overrideVal) {
                const tokens = new Set(overrideVal.split(/[,\s]+/).map(s => s.trim().toLowerCase()).filter(Boolean));
                if (tokens.has('all') || tokens.has('*')) return new Set(['general', 'crypto']);
                return tokens.size > 0 ? tokens : new Set(['general']);
            }

            const allowed = new Set(['general']);
            const metaTopic = document.querySelector('meta[name="topic"]');
            const topicVal = metaTopic && metaTopic.content ? metaTopic.content.trim().toLowerCase() : '';
            if (topicVal === 'topic-crypto-web3') {
                allowed.add('crypto');
                return allowed;
            }
            const metaKw = document.querySelector('meta[name="keywords"]');
            const kwText = metaKw && metaKw.content ? metaKw.content : '';
            const contextProbe = `${window.location.pathname || ''} ${document.title || ''} ${kwText}`;
            if (CRYPTO_CONTEXT_RE.test(contextProbe)) {
                allowed.add('crypto');
            }
            return allowed;
        }

        buildTermsMap() {
            if (!global.CoreKnowledgeRepository) return;
            const items = global.CoreKnowledgeRepository.all || [];
            items.forEach(item => {
                if (item.id === '5w1h-logic') return;
                if (item.id) {
                    this.itemsById.set(item.id, item);
                }
                if (!this.allowedDomains.has(this.classifyTermDomain(item))) return;
                if (item.title) {
                    const mainPart = item.title.split(/[：:]/)[0].trim();
                    const cleanTitle = mainPart.replace(/\(.*?\)|（.*?）/g, '').trim();
                    if (cleanTitle.length >= 2) this.termsMap.set(cleanTitle.toLowerCase(), item);
                }
                if (item.keywords) {
                    item.keywords.split(',').forEach(k => {
                        const kw = k.trim();
                        if (kw.length >= 3) this.termsMap.set(kw.toLowerCase(), item);
                    });
                }
            });
            // Sort keys by length descending to match longest first
            this.termKeys = Array.from(this.termsMap.keys()).sort((a, b) => b.length - a.length);
        }

        _attachTooltipEvents(el, item) {
            el.addEventListener('mouseenter', () => {
                const rect = el.getBoundingClientRect();
                window.dispatchEvent(new CustomEvent('show-knowledge-tooltip', {
                    detail: { item, rect }
                }));
            });
            el.addEventListener('mouseleave', () => {
                window.dispatchEvent(new CustomEvent('hide-knowledge-tooltip'));
            });
        }

        bindExistingLinks() {
            const container = document.querySelector('article') || document.querySelector('main') || document.body;
            if (!container) return;
            const links = container.querySelectorAll('a.knowledge-link[data-knowledge-id]');
            links.forEach(link => {
                if (link.closest('h1, h2, #section-5w1h-core, [data-no-knowledge], .no-knowledge')) return;
                const kid = link.getAttribute('data-knowledge-id');
                if (kid === '5w1h-logic') return;
                const item = this.itemsById.get(kid);
                if (item) {
                    this.matchedIds.add(kid);
                    this._attachTooltipEvents(link, item);
                }
            });
        }

        scanDocument() {
            const container = document.querySelector('article') || document.querySelector('main');
            if (!container) return;

            const skipSelector = 'a, code, pre, script, style, h1, h2, h3, h4, h5, h6, #section-5w1h-core, [data-no-knowledge], .no-knowledge, nav, header, footer, aside, svg, textarea, button, .knowledge-term, .knowledge-link, knowledge-tooltip, related-pulse-widget';
            const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null, false);
            const nodesToReplace = [];

            let node;
            while (node = walker.nextNode()) {
                if (node.parentElement && node.parentElement.closest(skipSelector)) {
                    continue;
                }
                
                const text = node.nodeValue;
                if (!text || !text.trim()) continue;

                // Match at most one unlinked term per text node
                for (let key of this.termKeys) {
                    const item = this.termsMap.get(key);
                    if (!item || this.matchedIds.has(item.id)) continue;

                    let regex;
                    if (/^[a-zA-Z0-9\s\-&.]+$/.test(key)) {
                        regex = new RegExp(`\\b(${this.escapeRegExp(key)})\\b`, 'i');
                    } else {
                        regex = new RegExp(`(${this.escapeRegExp(key)})`, 'i');
                    }

                    if (regex.test(text)) {
                        this.matchedIds.add(item.id);
                        nodesToReplace.push({ node, key, regex, item });
                        break;
                    }
                }
            }

            nodesToReplace.forEach(({ node, key, regex, item }) => {
                const parent = node.parentNode;
                if (!parent) return;
                const matchObj = node.nodeValue.match(regex);
                if (!matchObj) return;

                const parts = node.nodeValue.split(regex);
                const fragment = document.createDocumentFragment();
                let replaced = false;

                parts.forEach((part) => {
                    if (!replaced && part.toLowerCase() === key) {
                        replaced = true;
                        const span = document.createElement('span');
                        span.className = 'knowledge-term';
                        span.style.cursor = 'help';
                        span.style.borderBottom = '1px dashed #ea580c';
                        span.style.color = '#ea580c';
                        span.style.fontWeight = '600';
                        span.textContent = part;

                        this._attachTooltipEvents(span, item);
                        fragment.appendChild(span);
                    } else if (part) {
                        fragment.appendChild(document.createTextNode(part));
                    }
                });

                parent.replaceChild(fragment, node);
            });
        }

        escapeRegExp(string) {
            return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        }

        injectTooltipElement() {
            if (!document.querySelector('knowledge-tooltip')) {
                const el = document.createElement('knowledge-tooltip');
                el.style.position = 'absolute';
                el.style.top = '0';
                el.style.left = '0';
                el.style.width = '100%';
                el.style.height = '100%';
                el.style.pointerEvents = 'none'; 
                el.style.zIndex = '99999';
                document.body.appendChild(el);
            }
        }
    }

    // Initialize when DOM and dependencies are ready
    window.addEventListener('DOMContentLoaded', () => {
        const checkRepo = setInterval(() => {
            if (global.CoreKnowledgeRepository) {
                clearInterval(checkRepo);
                new KnowledgeScanner();
            }
        }, 100);
        setTimeout(() => clearInterval(checkRepo), 5000);
    });

})(window);
