/**
 * widget-global-search.js
 * 
 * Provides a global Cmd+K Spotlight search modal using Shadow DOM.
 * Retrieves data from ArticleRepository and CoreKnowledgeRepository.
 */

(function(global) {
    "use strict";

    const _currentScript = document.currentScript || document.querySelector('script[src*="widget-global-search.js"]');
    const _scriptSrcAttr = _currentScript ? (_currentScript.getAttribute('src') || '') : '';

    class GlobalSearchWidget extends HTMLElement {
        constructor() {
            super();
            // closed mode does not assign this.shadowRoot; store the reference manually
            this._shadowRoot = this.attachShadow({ mode: 'closed' });
            this._isOpen = false;
            this._results = [];
            this._selectedIndex = -1;
            this._dataPromise = null;
            this._isDataLoading = false;
        }

        connectedCallback() {
            this.render();
            this._syncTheme();
            this.elements = {
                overlay: this._shadowRoot.querySelector('.search-overlay'),
                modal: this._shadowRoot.querySelector('.search-modal'),
                input: this._shadowRoot.querySelector('.search-input'),
                resultsContainer: this._shadowRoot.querySelector('.search-results')
            };

            this.attachEvents();
        }

        _syncTheme() {
            const isDark = document.documentElement.classList.contains('dark') || document.body.classList.contains('dark');
            this.classList.toggle('dark', isDark);
        }

        open() {
            // Cancel any pending close-cleanup timer to avoid race condition
            if (this._closeTimer) {
                clearTimeout(this._closeTimer);
                this._closeTimer = null;
            }
            if (this._isOpen) return;
            this._isOpen = true;
            this._syncTheme();
            // Clear previous search state before opening
            this.elements.input.value = '';
            this.elements.resultsContainer.innerHTML = '';
            this._results = [];
            this._selectedIndex = -1;
            this.style.display = 'block';
            this.elements.overlay.classList.add('active');
            
            // Allow display block to render before opacity transition
            requestAnimationFrame(() => {
                this.elements.modal.classList.add('active');
                this.elements.input.focus();
            });

            if (!global.ArticleRepository || !global.CoreKnowledgeRepository) {
                this._isDataLoading = true;
                this._ensureDataLoaded()
                    .then(() => {
                        this._isDataLoading = false;
                        if (this._isOpen) {
                            const currentQuery = this.elements.input.value.trim();
                            if (currentQuery) {
                                this.search(currentQuery);
                            } else {
                                this.renderResults();
                            }
                        }
                    })
                    .catch((err) => {
                        this._isDataLoading = false;
                        console.warn('[GlobalSearchWidget] Lazy load failed:', err);
                        if (this._isOpen) {
                            this.renderResults();
                        }
                    });
            }
            
            this.search(''); // Load default state
        }

        close() {
            if (!this._isOpen) return;
            this._isOpen = false;
            this.elements.modal.classList.remove('active');
            this.elements.overlay.classList.remove('active');
            
            // Store timer reference so open() can cancel it if user reopens quickly
            this._closeTimer = setTimeout(() => {
                this._closeTimer = null;
                this.style.display = 'none';
                this.elements.input.value = '';
                this.elements.resultsContainer.innerHTML = '';
            }, 300); // match transition duration
        }

        attachEvents() {
            // Close on overlay click
            this.elements.overlay.addEventListener('click', () => this.close());

            // Close on ESC
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && this._isOpen) {
                    this.close();
                }
            });

            // Input changes
            this.elements.input.addEventListener('input', (e) => {
                this.search(e.target.value.trim());
            });

            // Keyboard navigation
            this.elements.input.addEventListener('keydown', (e) => {
                if (e.isComposing || e.keyCode === 229) return;
                if (!this._isOpen || this._results.length === 0) return;

                if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    this._selectedIndex = (this._selectedIndex + 1) % this._results.length;
                    this.updateSelection();
                } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    this._selectedIndex = (this._selectedIndex - 1 + this._results.length) % this._results.length;
                    this.updateSelection();
                } else if (e.key === 'Enter') {
                    e.preventDefault();
                    if (this._selectedIndex >= 0 && this._selectedIndex < this._results.length) {
                        this.navigateTo(this._results[this._selectedIndex]);
                    }
                }
            });
        }

        getPathPrefix() {
            const marker = 'assets/js/widgets/widget-global-search.js';
            const idx = _scriptSrcAttr.indexOf(marker);
            if (idx !== -1) {
                const prefix = _scriptSrcAttr.slice(0, idx);
                return prefix === '' ? './' : prefix;
            }

            const path = (window.location && window.location.pathname) || '/';
            const segments = path.split('/').filter(p => p.length > 0);
            if (segments.length > 0 && segments[segments.length - 1].includes('.')) {
                segments.pop();
            }
            if (segments.length === 0) return './';
            return '../'.repeat(segments.length);
        }

        _loadScriptOnce(src) {
            if (!GlobalSearchWidget._scriptCache) {
                GlobalSearchWidget._scriptCache = new Map();
            }
            if (GlobalSearchWidget._scriptCache.has(src)) {
                return GlobalSearchWidget._scriptCache.get(src);
            }
            const promise = new Promise((resolve, reject) => {
                const existing = document.querySelector(`script[src="${src}"]`);
                if (existing) {
                    resolve();
                    return;
                }
                const script = document.createElement('script');
                script.src = src;
                script.async = true;
                script.onload = () => resolve();
                script.onerror = (err) => {
                    GlobalSearchWidget._scriptCache.delete(src);
                    reject(err);
                };
                document.head.appendChild(script);
            });
            GlobalSearchWidget._scriptCache.set(src, promise);
            return promise;
        }

        _ensureDataLoaded() {
            if (this._dataPromise) return this._dataPromise;
            const prefix = this.getPathPrefix();
            const tasks = [];

            if (!global.ArticleRepository) {
                tasks.push((async () => {
                    if (!global._ARTICLES_RAW) {
                        await this._loadScriptOnce(`${prefix}assets/js/data/core-articles-data.js`);
                    }
                    if (!global.ArticleRepository) {
                        await this._loadScriptOnce(`${prefix}assets/js/data/core-articles-repository.js`);
                    }
                })());
            }

            if (!global.CoreKnowledgeRepository) {
                tasks.push(this._loadScriptOnce(`${prefix}assets/js/data/app-knowledge-data.js`));
            }

            if (tasks.length === 0) return Promise.resolve();

            this._dataPromise = Promise.all(tasks).catch((err) => {
                this._dataPromise = null;
                throw err;
            });
            return this._dataPromise;
        }

        _escapeHtml(str) {
            if (str === null || str === undefined) return '';
            return String(str)
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;');
        }

        search(query) {
            query = query.toLowerCase();
            this._results = [];
            this._selectedIndex = -1;

            if (!query) {
                this.renderResults();
                return;
            }

            const prefix = this.getPathPrefix();

            // Search Articles
            if (global.ArticleRepository && Array.isArray(global.ArticleRepository.all)) {
                const articles = global.ArticleRepository.all;
                const matchedArticles = articles.filter(a => {
                    const t = a.title ? a.title.toLowerCase() : '';
                    const tags = Array.isArray(a.tags)
                        ? a.tags.join(' ').toLowerCase()
                        : (a.tag ? String(a.tag).toLowerCase() : '');
                    const topic = a.topicName ? a.topicName.toLowerCase() : '';
                    return t.includes(query) || tags.includes(query) || topic.includes(query);
                }).map(a => ({
                    type: 'article',
                    title: a.title || '',
                    desc: a.topicName || a.category || 'Article',
                    url: a.link ? (a.link.startsWith('http') ? a.link : prefix + a.link) : `${prefix}index.html`,
                    icon: ''
                }));
                this._results.push(...matchedArticles);
            }

            // Search Knowledge
            if (global.CoreKnowledgeRepository && Array.isArray(global.CoreKnowledgeRepository.all)) {
                const items = global.CoreKnowledgeRepository.all;
                const matchedItems = items.filter(i => {
                    const t = i.title ? i.title.toLowerCase() : '';
                    const k = i.keywords ? i.keywords.toLowerCase() : '';
                    return t.includes(query) || k.includes(query);
                }).map(i => ({
                    type: 'knowledge',
                    title: i.title || '',
                    desc: i.desc ? i.desc.substring(0, 60) + '...' : 'Knowledge Base',
                    url: `${prefix}apps/topic-knowledge/topic-knowledge.html?q=${encodeURIComponent(i.title || '')}`,
                    icon: ''
                }));
                this._results.push(...matchedItems);
            }

            // Limit results
            this._results = this._results.slice(0, 10);
            if (this._results.length > 0) this._selectedIndex = 0;
            this.renderResults();
        }

        updateSelection() {
            const items = this.elements.resultsContainer.querySelectorAll('.result-item');
            items.forEach((item, index) => {
                if (index === this._selectedIndex) {
                    item.classList.add('selected');
                    item.scrollIntoView({ block: 'nearest' });
                } else {
                    item.classList.remove('selected');
                }
            });
        }

        navigateTo(resultObj) {
            if (!resultObj || !resultObj.url) return;
            this.close();
            window.location.href = resultObj.url;
        }

        renderResults() {
            if (this._results.length === 0) {
                const query = this.elements.input.value.trim();
                const safeQuery = this._escapeHtml(query);
                if (this._isDataLoading) {
                    this.elements.resultsContainer.innerHTML = `<div class="empty-state">載入搜尋索引中...</div>`;
                } else {
                    this.elements.resultsContainer.innerHTML = query
                        ? `<div class="empty-state">無符合「${safeQuery}」的結果。</div>`
                        : `<div class="empty-state">試著搜尋文章標題、術語或標籤...</div>`;
                }
                return;
            }

            this.elements.resultsContainer.innerHTML = this._results.map((r, index) => {
                const isArticle = r.type === 'article';
                const badgeClass = isArticle ? 'badge-article' : 'badge-knowledge';
                const badgeLabel = isArticle ? '文章' : '知識';
                return `
                <div class="result-item ${index === this._selectedIndex ? 'selected' : ''}" data-index="${index}">
                    <span class="result-badge ${badgeClass}">${badgeLabel}</span>
                    <div class="result-content">
                        <div class="result-title">${this._escapeHtml(r.title)}</div>
                        <div class="result-desc">${this._escapeHtml(r.desc)}</div>
                    </div>
                    <div class="result-action">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
                    </div>
                </div>
            `;
            }).join('');

            // Mouse hover handling for results
            const items = this.elements.resultsContainer.querySelectorAll('.result-item');
            items.forEach((item) => {
                item.addEventListener('mouseenter', () => {
                    this._selectedIndex = parseInt(item.getAttribute('data-index'), 10);
                    this.updateSelection();
                });
                item.addEventListener('click', () => {
                    const idx = parseInt(item.getAttribute('data-index'), 10);
                    if (idx >= 0 && idx < this._results.length) {
                        this.navigateTo(this._results[idx]);
                    }
                });
            });
        }

        getStyles() {
            return `
                <style>
                    :host {
                        --gs-bg: #ffffff;
                        --gs-border: #e2e8f0;
                        --gs-title: #0f172a;
                        --gs-desc: #64748b;
                        --gs-hover-bg: #f1f5f9;
                        --gs-input-bg: #f8fafc;
                        --gs-badge-article-bg: #fff7ed;
                        --gs-badge-article-text: #ea580c;
                        --gs-badge-article-border: #fed7aa;
                        --gs-badge-knowledge-bg: #eff6ff;
                        --gs-badge-knowledge-text: #2563eb;
                        --gs-badge-knowledge-border: #bfdbfe;
                        display: none;
                        position: fixed;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 100%;
                        z-index: 999999;
                        font-family: 'Inter', 'Noto Sans TC', sans-serif;
                    }

                    :host(.dark) {
                        --gs-bg: #0f172a;
                        --gs-border: #1e293b;
                        --gs-title: #f8fafc;
                        --gs-desc: #94a3b8;
                        --gs-hover-bg: #1e293b;
                        --gs-input-bg: #1e293b;
                        --gs-badge-article-bg: rgba(234, 88, 12, 0.15);
                        --gs-badge-article-text: #fb923c;
                        --gs-badge-article-border: rgba(234, 88, 12, 0.35);
                        --gs-badge-knowledge-bg: rgba(37, 99, 235, 0.15);
                        --gs-badge-knowledge-text: #60a5fa;
                        --gs-badge-knowledge-border: rgba(37, 99, 235, 0.35);
                    }
                    
                    .search-overlay {
                        position: absolute;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 100%;
                        background: rgba(0, 0, 0, 0.4);
                        backdrop-filter: blur(4px);
                        opacity: 0;
                        transition: opacity 0.3s ease;
                        z-index: 1;
                        pointer-events: none;
                    }
                    
                    .search-overlay.active {
                        opacity: 1;
                        pointer-events: auto;
                    }

                    .search-modal {
                        position: absolute;
                        top: 15%;
                        left: 50%;
                        transform: translate(-50%, -20px) scale(0.98);
                        width: 90%;
                        max-width: 600px;
                        background: var(--gs-bg);
                        border: 1px solid var(--gs-border);
                        border-radius: 1rem;
                        box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
                        display: flex;
                        flex-direction: column;
                        overflow: hidden;
                        opacity: 0;
                        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                        z-index: 2;
                        pointer-events: auto;
                    }

                    .search-modal.active {
                        opacity: 1;
                        transform: translate(-50%, 0) scale(1);
                    }

                    .search-header {
                        display: flex;
                        align-items: center;
                        padding: 1rem 1.5rem;
                        border-bottom: 1px solid var(--gs-border);
                    }

                    .search-icon {
                        color: var(--gs-desc);
                        margin-right: 1rem;
                    }

                    .search-input {
                        flex: 1;
                        border: none;
                        background: transparent;
                        font-size: 1.125rem;
                        color: var(--gs-title);
                        outline: none;
                        padding: 0.5rem 0;
                    }
                    
                    .search-input::placeholder {
                        color: var(--gs-desc);
                    }

                    .search-results {
                        max-height: 400px;
                        overflow-y: auto;
                        padding: 0.5rem;
                    }

                    .result-item {
                        display: flex;
                        align-items: center;
                        padding: 0.75rem 1rem;
                        border-radius: 0.5rem;
                        cursor: pointer;
                        transition: background-color 0.15s ease;
                    }

                    .result-item.selected {
                        background-color: var(--gs-hover-bg);
                    }

                    .result-badge {
                        flex-shrink: 0;
                        font-size: 0.7rem;
                        font-weight: 600;
                        padding: 0.15rem 0.45rem;
                        border-radius: 0.375rem;
                        margin-right: 0.75rem;
                        border: 1px solid transparent;
                        line-height: 1.2;
                    }

                    .result-badge.badge-article {
                        background: var(--gs-badge-article-bg);
                        color: var(--gs-badge-article-text);
                        border-color: var(--gs-badge-article-border);
                    }

                    .result-badge.badge-knowledge {
                        background: var(--gs-badge-knowledge-bg);
                        color: var(--gs-badge-knowledge-text);
                        border-color: var(--gs-badge-knowledge-border);
                    }

                    .result-content {
                        flex: 1;
                        overflow: hidden;
                    }

                    .result-title {
                        font-size: 0.95rem;
                        font-weight: 600;
                        color: var(--gs-title);
                        margin-bottom: 0.25rem;
                        white-space: nowrap;
                        overflow: hidden;
                        text-overflow: ellipsis;
                    }

                    .result-desc {
                        font-size: 0.75rem;
                        color: var(--gs-desc);
                        white-space: nowrap;
                        overflow: hidden;
                        text-overflow: ellipsis;
                    }

                    .result-action {
                        color: var(--gs-desc);
                        opacity: 0;
                        transition: opacity 0.2s ease;
                    }

                    .result-item.selected .result-action {
                        opacity: 1;
                        color: #ea580c; /* primary orange */
                    }

                    .empty-state {
                        padding: 2rem;
                        text-align: center;
                        color: var(--gs-desc);
                        font-size: 0.875rem;
                    }

                    .search-footer {
                        padding: 0.75rem 1.5rem;
                        border-top: 1px solid var(--gs-border);
                        background: var(--gs-input-bg);
                        display: flex;
                        align-items: center;
                        gap: 1rem;
                        font-size: 0.7rem;
                        color: var(--gs-desc);
                    }
                    
                    .kbd {
                        background: var(--gs-bg);
                        border: 1px solid var(--gs-border);
                        border-radius: 4px;
                        padding: 0.1rem 0.4rem;
                        font-family: monospace;
                        font-weight: bold;
                        box-shadow: 0 1px 1px rgba(0,0,0,0.1);
                    }
                </style>
            `;
        }

        render() {
            this._shadowRoot.innerHTML = this.getStyles() + `
                <div class="search-overlay"></div>
                <div class="search-modal">
                    <div class="search-header">
                        <svg class="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                            <circle cx="11" cy="11" r="8"></circle>
                            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                        </svg>
                        <input type="text" class="search-input" placeholder="搜尋文章、知識庫或指標..." spellcheck="false" autocomplete="off">
                    </div>
                    <div class="search-results">
                        <!-- Results will be injected here -->
                    </div>
                    <div class="search-footer">
                        <span><span class="kbd">↑</span> <span class="kbd">↓</span> 導覽</span>
                        <span><span class="kbd">Enter</span> 開啟</span>
                        <span><span class="kbd">ESC</span> 關閉</span>
                    </div>
                </div>
            `;
        }
    }

    if (!customElements.get('global-search')) {
        customElements.define('global-search', GlobalSearchWidget);
    }
    
    // Global Keyboard Listener to open search
    let widgetInstance = null;
    
    const openSearch = () => {
        if (!widgetInstance) {
            widgetInstance = document.createElement('global-search');
            document.body.appendChild(widgetInstance);
        }
        widgetInstance.open();
    };

    document.addEventListener('keydown', (e) => {
        // Cmd + K or Ctrl + K
        if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
            e.preventDefault();
            openSearch();
        }
    });
    
    // Expose API
    global.GlobalSearch = { open: openSearch };

})(window);
