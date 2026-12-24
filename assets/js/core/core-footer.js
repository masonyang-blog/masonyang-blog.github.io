/**
 * Footer 組件 - Shadow DOM 封裝
 * @class FooterComponent
 * @description Mason Yang Blog 部落格的標準頁尾組件
 */
(function (global) {
    "use strict";

    class FooterComponent {
        constructor(hostElement) {
            this.hostElement = hostElement || document.querySelector('#footer-host');
            if (!this.hostElement) {
                console.warn('FooterComponent: Host element not found');
                return;
            }
            this.shadowRoot = this.hostElement.attachShadow({ mode: "closed" });

            // Default Configuration
            this._config = {
                debug: false,
                copyrightYear: "2026",
                siteName: "Mason Yang Blog",
                disclaimer: "獨立量化研究與決策系統實驗室，錨定公開一手財報、總經與鏈上數據。<br>免責聲明：本站所有模型與文章僅供研究與方法論參考，不構成投資建議或醫療診斷。"
            };
        }

        getPathPrefix() {
            const path = window.location.pathname;
            const segments = path.split('/').filter(p => p.length > 0);
            if (segments.length > 0 && (segments[segments.length - 1].includes('.') || segments[segments.length - 1] === '')) {
                segments.pop();
            }
            if (segments.length === 0) return './';
            return '../'.repeat(segments.length);
        }

        init() {
            this.createStyles();
            this.createContent();
            this.bindEvents();
            this.setupLazyHydration();
            this.ensureResponsiveToc();
            this.ensureResponsiveTables();
            this.ensureArticleShell();
            if (this._config.debug) console.log("Footer initialized");
            return this;
        }

        _loadScriptOnce(src) {
            if (!FooterComponent._scriptCache) {
                FooterComponent._scriptCache = new Map();
            }
            if (FooterComponent._scriptCache.has(src)) {
                return FooterComponent._scriptCache.get(src);
            }
            const promise = new Promise((resolve, reject) => {
                const existing = document.querySelector(`script[src="${src}"]`);
                if (existing) {
                    resolve();
                    return;
                }
                const script = document.createElement("script");
                script.src = src;
                script.async = true;
                script.onload = () => resolve();
                script.onerror = (err) => reject(err);
                document.head.appendChild(script);
            });
            FooterComponent._scriptCache.set(src, promise);
            return promise;
        }

        setupLazyHydration() {
            const prefix = this.getPathPrefix();
            const run = () => this.hydratePulse(prefix);
            if ("IntersectionObserver" in window && this.hostElement) {
                const observer = new IntersectionObserver((entries) => {
                    if (entries.some((e) => e.isIntersecting)) {
                        observer.disconnect();
                        run();
                    }
                }, { rootMargin: "250px" });
                observer.observe(this.hostElement);
            } else {
                run();
            }
        }

        async hydratePulse(prefix) {
            const pulseTextEl = this.shadowRoot.getElementById("pulse-live-text");
            if (!pulseTextEl) return;
            try {
                if (!global.PULSE_DATA) {
                    await this._loadScriptOnce(`${prefix}assets/js/data/pulse-data.js`);
                }
                if (global.PULSE_DATA && global.PULSE_DATA.length > 0) {
                    const latest = global.PULSE_DATA.reduce((best, item) => {
                        if (!item) return best;
                        if (!best) return item;
                        return (item.date && (!best.date || String(item.date) > String(best.date))) ? item : best;
                    }, null) || global.PULSE_DATA[0];
                    pulseTextEl.textContent = `[${latest.date}] ${latest.title}`;
                } else {
                    pulseTextEl.textContent = "前往查看最新研究筆記 →";
                }
            } catch (e) {
                if (this._config.debug) console.warn("[FooterComponent] Pulse load skipped:", e);
                pulseTextEl.textContent = "前往查看最新研究筆記 →";
            }
        }

        ensureResponsiveToc() {
            // 自動為全站所有文章頁面確保載入並初始化 ResponsiveTocComponent
            const isArticlePage = document.querySelector('.article-body') || 
                                  document.querySelector('.article-body-content') || 
                                  document.querySelector('.prose') || 
                                  document.getElementById('toc-mobile-target');
            
            if (!isArticlePage) return;

            const initToc = () => {
                if (window.ResponsiveTocComponent) {
                    try {
                        new window.ResponsiveTocComponent()
                            .setContentSelector('.article-body, .article-body-content, .prose, article, main')
                            .setTocHostId('toc-desktop-host')
                            .init();
                    } catch (e) {
                        console.warn('[FooterComponent] Failed to initialize ResponsiveTocComponent:', e);
                    }
                }
            };

            if (window.ResponsiveTocComponent) {
                initToc();
            } else {
                const prefix = this.getPathPrefix();
                const script = document.createElement('script');
                script.src = `${prefix}assets/js/ui/ui-toc-responsive.js`;
                script.onload = () => {
                    initToc();
                };
                document.head.appendChild(script);
            }
        }

        /**
         * 漸進掛載文章共用外殼（#scroll-progress-bar、#back-to-top 與捲動監聽）
         * 採嚴格 DOM ID 存在性防呆：遇存量舊文既有元素即跳過，零副作用且不重複綁定事件
         */
        ensureArticleShell() {
            const isArticlePage = document.querySelector(
                '.article-body, .article-body-content, .prose, #toc-mobile-target, #toc-desktop-host'
            );
            if (!isArticlePage || !document.body) return;

            let progressBar = document.getElementById('scroll-progress-bar');
            let injectedProgress = false;
            if (!progressBar && !document.getElementById('scroll-progress-container')) {
                const container = document.createElement('div');
                container.id = 'scroll-progress-container';
                container.className = 'fixed top-0 left-0 w-full h-0.5 bg-transparent z-[60]';
                const bar = document.createElement('div');
                bar.id = 'scroll-progress-bar';
                bar.className = 'h-full bg-blue-500 w-full origin-left scale-x-0 transition-transform duration-150 ease-out';
                container.appendChild(bar);
                document.body.prepend(container);
                progressBar = bar;
                injectedProgress = true;
            }

            let bttBtn = document.getElementById('back-to-top');
            let injectedBtt = false;
            if (!bttBtn) {
                const btn = document.createElement('button');
                btn.id = 'back-to-top';
                btn.type = 'button';
                btn.setAttribute('aria-label', '回到頂部');
                btn.className = 'fixed bottom-8 right-8 z-50 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg transition-all duration-300 translate-y-20 opacity-0 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2';
                btn.innerHTML = '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 10l7-7m0 0l7 7m-7-7v18" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5"></path></svg>';
                document.body.appendChild(btn);
                bttBtn = btn;
                injectedBtt = true;
            }

            // 既有 DOM 全數存在（存量舊文）時直接跳過，避免重複綁定捲動與點擊監聽
            if (!injectedProgress && !injectedBtt) return;
            if (document.body.dataset.articleShellBound === '1') return;
            document.body.dataset.articleShellBound = '1';

            const bttSidebarBtn = injectedBtt ? document.getElementById('back-to-top-sidebar') : null;
            const updateShell = () => {
                const winScroll = document.documentElement.scrollTop || window.pageYOffset || 0;
                const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
                if (injectedProgress && progressBar) {
                    progressBar.style.transform = `scaleX(${height > 0 ? Math.min(1, Math.max(0, winScroll / height)) : 0})`;
                }
                const isScrolled = winScroll > 500;
                if (injectedBtt && bttBtn) {
                    bttBtn.classList.toggle('translate-y-20', !isScrolled);
                    bttBtn.classList.toggle('opacity-0', !isScrolled);
                    bttBtn.classList.toggle('translate-y-0', isScrolled);
                    bttBtn.classList.toggle('opacity-100', isScrolled);
                }
                if (bttSidebarBtn) {
                    bttSidebarBtn.classList.toggle('hidden', !isScrolled);
                }
            };

            let scrollRafPending = false;
            window.addEventListener('scroll', () => {
                if (scrollRafPending) return;
                scrollRafPending = true;
                window.requestAnimationFrame(() => {
                    scrollRafPending = false;
                    updateShell();
                });
            }, { passive: true });

            [injectedBtt ? bttBtn : null, bttSidebarBtn].forEach((btn) => {
                if (btn) btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
            });

            updateShell();
        }

        /**
         * 自動掃描全站文章表格，注入 data-label 並依結構分流為卡片模式或橫滑展開模式
         */
        ensureResponsiveTables() {
            const tables = document.querySelectorAll('.responsive-table-wrapper table, .responsive-card-table table, table.responsive-card-table');
            if (!tables || tables.length === 0) return;

            const visited = new Set();
            tables.forEach((table) => {
                if (visited.has(table)) return;
                visited.add(table);
                try {
                    this._enhanceResponsiveTable(table);
                } catch (e) {
                    if (this._config && this._config.debug) {
                        console.warn('[FooterComponent] Responsive table enhancement skipped:', e);
                    }
                }
            });
        }

        _getCleanTableText(el) {
            if (!el) return '';
            if (!el.querySelector('br')) {
                return (el.textContent || '').replace(/\s+/g, ' ').trim();
            }
            const clone = el.cloneNode(true);
            clone.querySelectorAll('br').forEach((br) => br.replaceWith(' '));
            return (clone.textContent || '').replace(/\s+/g, ' ').trim();
        }

        _enhanceResponsiveTable(table) {
            if (!table || table.dataset.responsiveTableReady === '1') return;
            if (table.parentElement && table.parentElement.closest('table')) return;
            table.dataset.responsiveTableReady = '1';

            const wrapper = table.closest('.responsive-table-wrapper');
            if (
                table.classList.contains('comparison-table') ||
                (wrapper && wrapper.classList.contains('comparison-table')) ||
                table.closest('.comparison-table')
            ) {
                return;
            }

            const isPreMarkedScroll =
                table.classList.contains('no-card-table') ||
                table.classList.contains('sticky-first-col') ||
                (wrapper && (
                    wrapper.classList.contains('no-card-table') ||
                    wrapper.classList.contains('sticky-first-col')
                )) ||
                Boolean(table.closest('.no-card-table, .sticky-first-col'));

            if (isPreMarkedScroll) {
                this._attachTableExpandButton(table, wrapper);
                return;
            }

            const bodyRows = Array.from(table.querySelectorAll('tbody tr'));
            if (bodyRows.length === 0) return;

            const hasSpans = Boolean(table.querySelector('thead [colspan], thead [rowspan], tbody [colspan], tbody [rowspan]'));
            const headerRow = table.querySelector('thead tr:last-child');
            const headers = headerRow
                ? Array.from(headerRow.children).map((cell) => this._getCleanTableText(cell))
                : [];

            const isPreMarkedCard =
                table.classList.contains('responsive-card-table') ||
                Boolean(table.closest('.responsive-card-table'));

            const applyModeClass = (cls) => {
                table.classList.add(cls);
                if (wrapper && wrapper.querySelectorAll('table').length === 1) {
                    wrapper.classList.add(cls);
                }
            };

            const injectDataLabels = () => {
                if (headers.length === 0 || hasSpans) return;
                bodyRows.forEach((row) => {
                    const cells = Array.from(row.children).filter((el) => el.tagName === 'TD' || el.tagName === 'TH');
                    if (cells.length !== headers.length) return;
                    cells.forEach((cell, idx) => {
                        if (cell.tagName === 'TD' && !cell.hasAttribute('data-label') && headers[idx]) {
                            cell.dataset.label = headers[idx];
                        }
                    });
                });
            };

            // 1. 已顯式標記 .responsive-card-table 者：保留卡片外觀並補齊缺漏 data-label
            if (isPreMarkedCard) {
                injectDataLabels();
                return;
            }

            // 2. 含合併儲存格者：維持橫向滑動並掛載全螢幕檢視按鈕，避免 data-label 錯位
            if (hasSpans) {
                applyModeClass('sticky-first-col');
                this._attachTableExpandButton(table, wrapper);
                return;
            }

            // 3. 無表頭之 2 欄 Key-Value 表（如知識庫 5W1H）：直接轉卡片；其餘無表頭表走橫滑
            if (headers.length === 0) {
                const isTwoColKeyValue = bodyRows.every((row) => {
                    const cells = Array.from(row.children).filter((el) => el.tagName === 'TD' || el.tagName === 'TH');
                    return cells.length === 2;
                });
                if (isTwoColKeyValue) {
                    applyModeClass('responsive-card-table');
                } else {
                    applyModeClass('sticky-first-col');
                    this._attachTableExpandButton(table, wrapper);
                }
                return;
            }

            // 4. 欄位數 < 2、> 5 或與表頭欄數不一致：走橫滑並掛載全螢幕檢視按鈕
            const colCount = headers.length;
            const hasRowMismatch = bodyRows.some((row) => {
                const cells = Array.from(row.children).filter((el) => el.tagName === 'TD' || el.tagName === 'TH');
                return cells.length !== colCount;
            });
            if (colCount < 2 || colCount > 5 || hasRowMismatch) {
                applyModeClass('sticky-first-col');
                this._attachTableExpandButton(table, wrapper);
                return;
            }

            // 5. 偵測純短數字矩陣（欄數 >= 4 且非首欄幾乎全為短數字/百分比/貨幣符號）➔ 保留橫滑對照並掛載全螢幕檢視按鈕
            if (colCount >= 4 && this._isPureShortNumericMatrix(bodyRows, colCount)) {
                applyModeClass('sticky-first-col');
                this._attachTableExpandButton(table, wrapper);
                return;
            }

            // 6. 其餘 <= 5 欄表格：注入 data-label 並升級為行動端結構化卡片
            injectDataLabels();
            applyModeClass('responsive-card-table');
        }

        _getTableColCount(table) {
            const rows = table.querySelectorAll('thead tr, tbody tr');
            let maxCols = 0;
            rows.forEach((row) => {
                let cols = 0;
                Array.from(row.children).forEach((cell) => {
                    if (cell.tagName === 'TH' || cell.tagName === 'TD') {
                        cols += Math.max(1, parseInt(cell.getAttribute('colspan') || '1', 10) || 1);
                    }
                });
                if (cols > maxCols) maxCols = cols;
            });
            return maxCols;
        }

        _resolveTableTitle(table, wrapper) {
            const caption = table.querySelector('caption');
            let rawTitle = (caption && this._getCleanTableText(caption)) ||
                table.getAttribute('aria-label') ||
                (table.dataset && table.dataset.tableTitle) ||
                '';

            if (!rawTitle) {
                let prev = (wrapper || table).previousElementSibling;
                for (let step = 0; step < 3 && prev; step += 1) {
                    if (/^H[2-4]$/.test(prev.tagName)) {
                        const mainSpan = prev.querySelector('.title-main');
                        rawTitle = this._getCleanTableText(mainSpan || prev);
                        break;
                    }
                    prev = prev.previousElementSibling;
                }
            }

            rawTitle = (rawTitle || '').replace(/\s+/g, ' ').trim();
            if (!rawTitle) return '數據表格全螢幕檢視';
            return rawTitle.length > 48 ? `${rawTitle.slice(0, 48)}…` : rawTitle;
        }

        _attachTableExpandButton(table, wrapper) {
            if (
                table.classList.contains('responsive-card-table') ||
                (wrapper && wrapper.classList.contains('responsive-card-table')) ||
                table.closest('.responsive-card-table, .comparison-table')
            ) {
                return;
            }

            const mountTarget = wrapper || table;
            const parent = mountTarget.parentNode;
            if (!parent) return;

            let bar = mountTarget.previousElementSibling;
            if (!bar || !bar.classList.contains('table-expand-bar')) {
                bar = document.createElement('div');
                bar.className = 'table-expand-bar';
                bar.innerHTML = `
                    <span class="table-expand-hint">↔ 可橫向滑動</span>
                    <button type="button" class="table-expand-btn" aria-label="展開全螢幕檢視表格">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <polyline points="15 3 21 3 21 9"></polyline>
                            <polyline points="9 21 3 21 3 15"></polyline>
                            <line x1="21" y1="3" x2="14" y2="10"></line>
                            <line x1="3" y1="21" x2="10" y2="14"></line>
                        </svg>
                        <span>展開全螢幕檢視</span>
                    </button>
                `;
                parent.insertBefore(bar, mountTarget);
            }

            const btn = bar.querySelector('.table-expand-btn');
            if (!btn || btn.dataset.bound === '1') return;
            btn.dataset.bound = '1';

            const colCount = this._getTableColCount(table);
            const syncVisibility = () => {
                if (
                    table.classList.contains('responsive-card-table') ||
                    (wrapper && wrapper.classList.contains('responsive-card-table'))
                ) {
                    bar.classList.remove('is-visible');
                    return;
                }
                const container = wrapper || table.parentElement;
                const containerWidth = container ? container.clientWidth : window.innerWidth;
                const scrollWidth = wrapper ? wrapper.scrollWidth : table.scrollWidth;
                const hasOverflow = containerWidth > 0 && (scrollWidth > containerWidth + 2 || table.scrollWidth > containerWidth + 2);
                const isMobileWide = window.innerWidth < 768 && colCount >= 4;
                bar.classList.toggle('is-visible', hasOverflow || isMobileWide);
            };

            btn.addEventListener('click', () => {
                this._openTableLightbox(table, wrapper, btn);
            });

            syncVisibility();
            if (typeof requestAnimationFrame === 'function') {
                requestAnimationFrame(syncVisibility);
            }
            if (document.readyState !== 'complete') {
                window.addEventListener('load', syncVisibility, { once: true });
            }
            if (typeof ResizeObserver === 'function') {
                const ro = new ResizeObserver(syncVisibility);
                ro.observe(mountTarget);
                if (wrapper && table !== wrapper) ro.observe(table);
            }
            window.addEventListener('resize', syncVisibility, { passive: true });
        }

        _ensureTableLightbox() {
            let overlay = document.getElementById('table-lightbox-overlay');
            if (!overlay) {
                overlay = document.createElement('div');
                overlay.id = 'table-lightbox-overlay';
                overlay.className = 'table-lightbox-overlay';
                overlay.setAttribute('role', 'dialog');
                overlay.setAttribute('aria-modal', 'true');
                overlay.setAttribute('aria-labelledby', 'table-lightbox-title');
                overlay.hidden = true;
                overlay.innerHTML = `
                    <div class="table-lightbox-panel">
                        <div class="table-lightbox-header">
                            <div class="table-lightbox-heading">
                                <span id="table-lightbox-title" class="table-lightbox-title">數據表格全螢幕檢視</span>
                                <span class="table-lightbox-subtitle">可雙向自由滑動檢視完整欄位</span>
                            </div>
                            <button type="button" class="table-lightbox-close" aria-label="關閉全螢幕檢視">✕</button>
                        </div>
                        <div class="table-lightbox-scroll"></div>
                    </div>
                `;
                document.body.appendChild(overlay);
            }

            if (overlay.dataset.bound !== '1') {
                overlay.dataset.bound = '1';
                const closeBtn = overlay.querySelector('.table-lightbox-close');
                if (closeBtn) {
                    closeBtn.addEventListener('click', () => this._closeTableLightbox());
                }
                overlay.addEventListener('click', (e) => {
                    if (e.target === overlay) {
                        this._closeTableLightbox();
                    }
                });
            }

            if (!FooterComponent._tableLightboxGlobalBound) {
                FooterComponent._tableLightboxGlobalBound = true;
                document.addEventListener('keydown', (e) => {
                    if (e.key === 'Escape') {
                        this._closeTableLightbox();
                    }
                });
                window.addEventListener('hashchange', () => this._closeTableLightbox());
                window.addEventListener('pagehide', () => this._closeTableLightbox());
            }

            return overlay;
        }

        _openTableLightbox(table, wrapper, triggerBtn) {
            const overlay = this._ensureTableLightbox();
            const titleEl = overlay.querySelector('#table-lightbox-title');
            const scrollEl = overlay.querySelector('.table-lightbox-scroll');
            const closeBtn = overlay.querySelector('.table-lightbox-close');
            if (!scrollEl) return;

            if (titleEl) {
                titleEl.textContent = this._resolveTableTitle(table, wrapper);
            }

            const cloned = table.cloneNode(true);
            cloned.removeAttribute('id');
            cloned.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'));

            scrollEl.innerHTML = '';
            scrollEl.appendChild(cloned);

            if (!overlay.classList.contains('is-open')) {
                overlay.dataset.prevBodyOverflow = document.body.style.overflow || '';
                document.body.style.overflow = 'hidden';
            }

            this._lastLightboxTrigger = triggerBtn || document.activeElement;
            overlay.hidden = false;
            overlay.classList.add('is-open');
            scrollEl.scrollTop = 0;
            scrollEl.scrollLeft = 0;

            if (closeBtn && typeof closeBtn.focus === 'function') {
                closeBtn.focus({ preventScroll: true });
            }
        }

        _closeTableLightbox() {
            const overlay = document.getElementById('table-lightbox-overlay');
            if (!overlay || !overlay.classList.contains('is-open')) return;

            overlay.classList.remove('is-open');
            overlay.hidden = true;

            const prevOverflow = overlay.dataset.prevBodyOverflow !== undefined ? overlay.dataset.prevBodyOverflow : '';
            document.body.style.overflow = prevOverflow;
            delete overlay.dataset.prevBodyOverflow;

            const scrollEl = overlay.querySelector('.table-lightbox-scroll');
            if (scrollEl) {
                scrollEl.innerHTML = '';
            }

            if (this._lastLightboxTrigger && typeof this._lastLightboxTrigger.focus === 'function') {
                this._lastLightboxTrigger.focus({ preventScroll: true });
                this._lastLightboxTrigger = null;
            }
        }

        _isPureShortNumericMatrix(bodyRows, colCount) {
            const numericTokenRe = /^[\s+\-~≈<>≤≥$€£¥₹₿%0-9.,/xX×kKmMbBtT億萬元天倍碼次bpsBPS()–—]+$/;
            let totalCells = 0;
            let totalLen = 0;
            let maxLen = 0;
            let numericCount = 0;

            bodyRows.forEach((row) => {
                const cells = Array.from(row.children).filter((el) => el.tagName === 'TD' || el.tagName === 'TH');
                for (let i = 1; i < colCount && i < cells.length; i += 1) {
                    const text = (cells[i].textContent || '').replace(/\s+/g, ' ').trim();
                    totalCells += 1;
                    totalLen += text.length;
                    if (text.length > maxLen) maxLen = text.length;
                    if (text.length <= 16 && /\d/.test(text) && numericTokenRe.test(text)) {
                        numericCount += 1;
                    }
                }
            });

            if (totalCells === 0) return false;
            const avgLen = totalLen / totalCells;
            const numericRatio = numericCount / totalCells;
            return avgLen <= 12 && maxLen <= 20 && numericRatio >= 0.75;
        }

        createStyles() {
            const style = document.createElement("style");
            style.textContent = `
                :host {
                    display: block;
                    font-family: 'Inter', 'Noto Sans TC', sans-serif;
                    margin-top: 5rem;
                }

                * { box-sizing: border-box; }

                footer {
                    background-color: var(--c-bg-footer);
                    color: var(--c-text-footer);
                    border-top: 1px solid var(--c-border-footer);
                    transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;
                }

                .container {
                    max-width: 80rem;
                    margin: 0 auto;
                    padding: 0 1.5rem;
                }

                /* --- 1. 閱讀延續探索條 --- */
                .discovery-bar {
                    border-bottom: 1px solid var(--c-divider-footer);
                    padding: 1.15rem 0;
                }

                .discovery-inner {
                    display: flex;
                    flex-wrap: wrap;
                    align-items: center;
                    justify-content: space-between;
                    gap: 1rem;
                }

                .pulse-live {
                    display: flex;
                    align-items: center;
                    gap: 0.65rem;
                    min-width: 0;
                    flex: 1 1 320px;
                    text-decoration: none;
                    color: var(--c-text-primary);
                    padding: 0.5rem 0.85rem;
                    border-radius: 0.6rem;
                    background: rgba(253, 186, 116, 0.06);
                    border: 1px solid rgba(253, 186, 116, 0.22);
                    transition: border-color 0.2s ease, background-color 0.2s ease;
                }

                .pulse-live:hover {
                    border-color: var(--c-primary);
                    background: rgba(253, 186, 116, 0.12);
                }

                .pulse-dot {
                    width: 8px;
                    height: 8px;
                    border-radius: 50%;
                    background: var(--c-bull, #089981);
                    flex-shrink: 0;
                    box-shadow: 0 0 0 3px rgba(8, 153, 129, 0.2);
                }

                .pulse-tag {
                    font-size: 0.7rem;
                    font-weight: 700;
                    color: var(--c-primary);
                    letter-spacing: 0.04em;
                    flex-shrink: 0;
                }

                .pulse-text {
                    font-size: 0.84rem;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    color: var(--c-text-primary);
                }

                .discovery-actions {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 0.6rem;
                }

                .action-btn {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.4rem;
                    padding: 0.5rem 0.9rem;
                    border-radius: 0.55rem;
                    font-size: 0.82rem;
                    font-weight: 500;
                    font-family: inherit;
                    cursor: pointer;
                    border: 1px solid var(--c-border-footer);
                    background: var(--c-bg-card);
                    color: var(--c-text-primary);
                    transition: all 0.2s ease;
                }

                .action-btn:hover {
                    border-color: var(--c-primary);
                    color: var(--c-primary);
                    transform: translateY(-1px);
                }

                .random-preview {
                    display: none;
                    margin-top: 0.85rem;
                    padding: 0.85rem 1rem;
                    border-radius: 0.65rem;
                    background: var(--c-bg-card);
                    border: 1px solid var(--c-border-footer);
                    align-items: center;
                    justify-content: space-between;
                    gap: 1rem;
                    flex-wrap: wrap;
                }

                .random-preview.show { display: flex; }

                .random-info {
                    display: flex;
                    flex-direction: column;
                    gap: 0.2rem;
                }

                .random-kicker {
                    font-size: 0.72rem;
                    color: var(--c-primary);
                    font-weight: 600;
                }

                .random-title {
                    font-size: 0.9rem;
                    color: var(--c-text-primary);
                    font-weight: 600;
                }

                .random-go {
                    font-size: 0.8rem;
                    font-weight: 600;
                    color: #131722;
                    background: var(--c-primary);
                    padding: 0.42rem 0.9rem;
                    border-radius: 0.45rem;
                    text-decoration: none;
                    white-space: nowrap;
                }

                .random-go:hover { background: var(--c-primary-hover); }

                /* --- 2. SEO 樞紐矩陣 + 留存轉換 --- */
                .footer-main {
                    padding: 2.75rem 0 2.25rem;
                    display: grid;
                    grid-template-columns: 1.35fr repeat(4, minmax(130px, 1fr));
                    gap: 2rem;
                }

                .brand-col {
                    display: flex;
                    flex-direction: column;
                    gap: 1rem;
                    padding-right: 1rem;
                }

                .brand-name {
                    font-size: 1.05rem;
                    font-weight: 700;
                    color: var(--c-text-primary);
                    letter-spacing: -0.01em;
                }

                .brand-desc {
                    font-size: 0.82rem;
                    line-height: 1.6;
                    color: var(--c-text-footer);
                }

                .newsletter-box {
                    background: var(--c-bg-card);
                    border: 1px solid var(--c-border-footer);
                    border-radius: 0.7rem;
                    padding: 0.85rem;
                }

                .newsletter-label {
                    display: block;
                    font-size: 0.78rem;
                    font-weight: 600;
                    color: var(--c-text-primary);
                    margin-bottom: 0.45rem;
                }

                .newsletter-form {
                    display: flex;
                    gap: 0.45rem;
                }

                .newsletter-input {
                    flex: 1;
                    min-width: 0;
                    padding: 0.48rem 0.7rem;
                    border-radius: 0.45rem;
                    border: 1px solid var(--c-border-footer);
                    background: var(--c-bg-body);
                    color: var(--c-text-primary);
                    font-size: 0.8rem;
                    font-family: inherit;
                    outline: none;
                }

                .newsletter-input:focus { border-color: var(--c-primary); }

                .newsletter-submit {
                    padding: 0.48rem 0.85rem;
                    border-radius: 0.45rem;
                    border: none;
                    background: var(--c-primary);
                    color: #131722;
                    font-size: 0.8rem;
                    font-weight: 700;
                    cursor: pointer;
                    white-space: nowrap;
                    font-family: inherit;
                }

                .newsletter-submit:hover { background: var(--c-primary-hover); }

                .social-row {
                    display: flex;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 0.5rem;
                }

                .social-chip {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.35rem;
                    padding: 0.36rem 0.68rem;
                    border-radius: 999px;
                    border: 1px solid var(--c-border-footer);
                    color: var(--c-text-footer);
                    text-decoration: none;
                    font-size: 0.76rem;
                    font-weight: 500;
                    background: transparent;
                    cursor: pointer;
                    font-family: inherit;
                    transition: all 0.2s ease;
                }

                .social-chip:hover {
                    color: var(--c-primary);
                    border-color: var(--c-primary);
                }

                .nav-col-header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    width: 100%;
                    background: none;
                    border: none;
                    padding: 0;
                    margin-bottom: 0.85rem;
                    color: var(--c-text-primary);
                    font-size: 0.84rem;
                    font-weight: 700;
                    letter-spacing: 0.02em;
                    font-family: inherit;
                    cursor: default;
                    text-align: left;
                }

                .chevron {
                    display: none;
                    font-size: 0.75rem;
                    transition: transform 0.2s ease;
                }

                .nav-list {
                    list-style: none;
                    margin: 0;
                    padding: 0;
                    display: flex;
                    flex-direction: column;
                    gap: 0.55rem;
                }

                .nav-link {
                    color: var(--c-text-footer);
                    text-decoration: none;
                    font-size: 0.82rem;
                    line-height: 1.4;
                    transition: color 0.2s ease, transform 0.2s ease;
                    display: inline-block;
                }

                .nav-link:hover {
                    color: var(--c-text-footer-hover);
                    transform: translateX(2px);
                }

                .ticker-pill {
                    display: inline-block;
                    font-size: 0.68rem;
                    font-weight: 600;
                    padding: 0.08rem 0.38rem;
                    border-radius: 0.25rem;
                    background: rgba(148, 163, 184, 0.14);
                    color: var(--c-text-primary);
                    margin-right: 0.35rem;
                }

                /* --- 3. Bottom Bar --- */
                .footer-bottom {
                    border-top: 1px solid var(--c-divider-footer);
                    padding: 1.5rem 0 2rem;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    text-align: center;
                    gap: 0.5rem;
                }

                .copyright {
                    font-size: 0.8rem;
                    color: var(--c-text-footer-dim);
                    margin: 0;
                }

                .disclaimer {
                    font-size: 0.74rem;
                    color: var(--c-text-footer-decline);
                    line-height: 1.6;
                    max-width: 44rem;
                    margin: 0;
                }

                .toast {
                    position: fixed;
                    bottom: 1.5rem;
                    right: 1.5rem;
                    z-index: 9999;
                    background: var(--c-bg-card);
                    color: var(--c-text-primary);
                    border: 1px solid var(--c-primary);
                    padding: 0.65rem 1.05rem;
                    border-radius: 0.6rem;
                    font-size: 0.82rem;
                    font-weight: 500;
                    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.35);
                    opacity: 0;
                    transform: translateY(10px);
                    pointer-events: none;
                    transition: opacity 0.22s ease, transform 0.22s ease;
                }

                .toast.show {
                    opacity: 1;
                    transform: translateY(0);
                }

                @media (max-width: 1024px) {
                    .footer-main {
                        grid-template-columns: repeat(2, 1fr);
                    }
                    .brand-col {
                        grid-column: 1 / -1;
                        padding-right: 0;
                    }
                }

                @media (max-width: 640px) {
                    .footer-main {
                        grid-template-columns: 1fr;
                        gap: 0.25rem;
                        padding: 1.75rem 0 1.25rem;
                    }
                    .brand-col { margin-bottom: 1.25rem; }
                    .nav-col {
                        border-top: 1px solid var(--c-divider-footer);
                        padding: 0.85rem 0;
                    }
                    .nav-col-header {
                        margin-bottom: 0;
                        cursor: pointer;
                    }
                    .chevron { display: inline-block; }
                    .nav-col.open .chevron { transform: rotate(180deg); }
                    .nav-list {
                        display: none;
                        padding-top: 0.75rem;
                    }
                    .nav-col.open .nav-list { display: flex; }
                }
            `;
            this.shadowRoot.appendChild(style);
        }

        createContent() {
            const footer = document.createElement("footer");
            const prefix = this.getPathPrefix();

            footer.innerHTML = `
                <div class="discovery-bar">
                    <div class="container">
                        <div class="discovery-inner">
                            <a href="${prefix}pulse.html" class="pulse-live">
                                <span class="pulse-dot"></span>
                                <span class="pulse-tag">最新研究筆記</span>
                                <span class="pulse-text" id="pulse-live-text">前往查看最新研究筆記 →</span>
                            </a>
                            <div class="discovery-actions">
                                <button type="button" class="action-btn" id="btn-random-article">🎲 隨機深潛一篇</button>
                                <button type="button" class="action-btn" id="btn-quick-search">🔍 站內搜尋</button>
                            </div>
                        </div>
                        <div class="random-preview" id="random-preview">
                            <div class="random-info">
                                <span class="random-kicker" id="random-kicker">隨機推薦研究</span>
                                <span class="random-title" id="random-title"></span>
                            </div>
                            <a href="#" class="random-go" id="random-go">前往閱讀 →</a>
                        </div>
                    </div>
                </div>

                <div class="container">
                    <div class="footer-main">
                        <div class="brand-col">
                            <div class="brand-name">${this._config.siteName}</div>
                            <p class="brand-desc">
                                專注於總體經濟流動性、AI 算力基建、美股估值重定價與比特幣鏈上結構的獨立投研空間。
                            </p>
                            <div class="newsletter-box">
                                <label class="newsletter-label" for="nl-email">📩 訂閱深度投研週報（免費）</label>
                                <form class="newsletter-form" id="newsletter-form">
                                    <input type="email" id="nl-email" class="newsletter-input" placeholder="you@example.com" required>
                                    <button type="submit" class="newsletter-submit">訂閱</button>
                                </form>
                            </div>
                            <div class="social-row">
                                <a href="${prefix}sitemap.xml" class="social-chip" title="網站地圖">📡 Sitemap</a>
                                <button type="button" class="social-chip" id="btn-copy-link">🔗 複製本頁連結</button>
                            </div>
                        </div>

                        <div class="nav-col open">
                            <button type="button" class="nav-col-header">
                                <span>專題研究樞紐</span>
                                <span class="chevron">▾</span>
                            </button>
                            <ul class="nav-list">
                                <li><a href="${prefix}post/topic-winter-is-coming.html" class="nav-link">宏觀經濟、地緣與硬資產</a></li>
                                <li><a href="${prefix}post/topic-ai-economy.html" class="nav-link">AI 大經濟全景：算力、基建與商業應用</a></li>
                                <li><a href="${prefix}post/topic-us-equities.html" class="nav-link">美股個股與估值重定價</a></li>
                                <li><a href="${prefix}post/topic-crypto.html" class="nav-link">比特幣、加密資產與 Web3</a></li>
                                <li><a href="${prefix}post/topic-strategies-tools.html" class="nav-link">投研策略與實戰工具</a></li>
                                <li><a href="${prefix}apps/archive/index.html#topic=topic-personal" class="nav-link">行為金融與決策系統</a></li>
                            </ul>
                        </div>

                        <div class="nav-col">
                            <button type="button" class="nav-col-header">
                                <span>資料庫與實戰工具</span>
                                <span class="chevron">▾</span>
                            </button>
                            <ul class="nav-list">
                                <li><a href="${prefix}pulse.html" class="nav-link">研究筆記 (Research Notes)</a></li>
                                <li><a href="${prefix}apps/topic-knowledge/topic-knowledge.html" class="nav-link">金融與鏈上知識百科</a></li>
                                <li><a href="${prefix}post/trading-strategies-dcf-valuation-model.html" class="nav-link">DCF 現金流估值模型</a></li>
                                <li><a href="${prefix}index.html" class="nav-link">全站文章總覽</a></li>
                            </ul>
                        </div>

                        <div class="nav-col">
                            <button type="button" class="nav-col-header">
                                <span>熱門標的追蹤</span>
                                <span class="chevron">▾</span>
                            </button>
                            <ul class="nav-list">
                                <li><a href="${prefix}project/orcl.html" class="nav-link"><span class="ticker-pill">ORCL</span>甲骨文現金流與 CDS</a></li>
                                <li><a href="${prefix}project/crwv.html" class="nav-link"><span class="ticker-pill">CRWV</span>CoreWeave 資本結構</a></li>
                                <li><a href="${prefix}project/iren.html" class="nav-link"><span class="ticker-pill">IREN</span>AI 能源與算力重估</a></li>
                                <li><a href="${prefix}project/anthropic.html" class="nav-link"><span class="ticker-pill">ANT</span>Anthropic 算力與估值</a></li>
                                <li><a href="${prefix}project/btc.html" class="nav-link"><span class="ticker-pill">BTC</span>比特幣研究檔案</a></li>
                                <li><a href="${prefix}project/mstr.html" class="nav-link"><span class="ticker-pill">MSTR</span>Strategy 槓桿結構</a></li>
                                <li><a href="${prefix}project/eth.html" class="nav-link"><span class="ticker-pill">ETH</span>以太坊 PoS 與質押</a></li>
                                <li><a href="${prefix}project/palantir.html" class="nav-link"><span class="ticker-pill">PLTR</span>Palantir AI 作業系統</a></li>
                            </ul>
                        </div>

                        <div class="nav-col">
                            <button type="button" class="nav-col-header">
                                <span>關於與網站資訊</span>
                                <span class="chevron">▾</span>
                            </button>
                            <ul class="nav-list">
                                <li><a href="${prefix}about.html" class="nav-link">關於 Mason Yang</a></li>
                                <li><a href="${prefix}post/topic-core.html" class="nav-link">核心投資哲學</a></li>
                                <li><a href="${prefix}disclaimer.html" class="nav-link">免責與利益揭露</a></li>
                                <li><a href="${prefix}privacy.html" class="nav-link">隱私權政策</a></li>
                                <li><a href="${prefix}sitemap.xml" class="nav-link">網站地圖 (Sitemap)</a></li>
                            </ul>
                        </div>
                    </div>

                    <div class="footer-bottom">
                        <p class="copyright">&copy; ${this._config.copyrightYear} ${this._config.siteName}. All Rights Reserved.</p>
                        <p class="disclaimer">${this._config.disclaimer}</p>
                    </div>
                </div>
                <div class="toast" id="footer-toast"></div>
            `;

            this.shadowRoot.appendChild(footer);
        }

        showToast(msg) {
            const toast = this.shadowRoot.getElementById("footer-toast");
            if (!toast) return;
            toast.textContent = msg;
            toast.classList.add("show");
            clearTimeout(this._toastTimer);
            this._toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
        }

        bindEvents() {
            const prefix = this.getPathPrefix();

            // 手機版手風琴折疊
            this.shadowRoot.querySelectorAll(".nav-col-header").forEach((btn) => {
                btn.addEventListener("click", () => {
                    if (window.innerWidth > 640) return;
                    const col = btn.closest(".nav-col");
                    if (col) col.classList.toggle("open");
                });
            });

            // 🎲 隨機深潛一篇
            const randomBtn = this.shadowRoot.getElementById("btn-random-article");
            const randomPreview = this.shadowRoot.getElementById("random-preview");
            const randomKicker = this.shadowRoot.getElementById("random-kicker");
            const randomTitle = this.shadowRoot.getElementById("random-title");
            const randomGo = this.shadowRoot.getElementById("random-go");

            if (randomBtn) {
                randomBtn.addEventListener("click", async () => {
                    try {
                        if (!global.ArticleRepository) {
                            await this._loadScriptOnce(`${prefix}assets/js/data/core-articles-data.js`);
                            await this._loadScriptOnce(`${prefix}assets/js/data/core-articles-repository.js`);
                        }
                        const pool = (global.ArticleRepository && Array.isArray(global.ArticleRepository.all))
                            ? global.ArticleRepository.all
                            : [];
                        if (pool.length === 0) {
                            this.showToast("目前無法取得文章清單，請稍後再試");
                            return;
                        }
                        const pick = pool[Math.floor(Math.random() * pool.length)];
                        randomKicker.textContent = `🎲 隨機推薦 · ${pick.category || "深度研究"} (${pick.date || ""})`;
                        randomTitle.textContent = pick.title;
                        randomGo.href = pick.link ? `${prefix}${pick.link}` : `${prefix}index.html`;
                        randomPreview.classList.add("show");
                    } catch (e) {
                        if (this._config.debug) console.warn("[FooterComponent] Random pick failed:", e);
                        this.showToast("載入文章資料庫失敗");
                    }
                });
            }

            // 🔍 站內搜尋
            const searchBtn = this.shadowRoot.getElementById("btn-quick-search");
            if (searchBtn) {
                searchBtn.addEventListener("click", async () => {
                    try {
                        if (!global.GlobalSearch) {
                            await this._loadScriptOnce(`${prefix}assets/js/widgets/widget-global-search.js`);
                        }
                        if (global.GlobalSearch && typeof global.GlobalSearch.open === "function") {
                            global.GlobalSearch.open();
                        } else {
                            this.showToast("請使用 Ctrl+K / Cmd+K 開啟全站搜尋");
                        }
                    } catch (e) {
                        if (this._config.debug) console.warn("[FooterComponent] Search load failed:", e);
                        this.showToast("搜尋模組載入失敗");
                    }
                });
            }

            // 📩 電子報訂閱（靜態提示，待串接外部表單服務）
            const nlForm = this.shadowRoot.getElementById("newsletter-form");
            if (nlForm) {
                nlForm.addEventListener("submit", (e) => {
                    e.preventDefault();
                    const input = this.shadowRoot.getElementById("nl-email");
                    if (!input || !input.value.trim()) return;
                    this.showToast(`感謝訂閱意向 (${input.value.trim()})！週報發送系統建置中`);
                    input.value = "";
                });
            }

            // 🔗 一鍵複製本頁連結
            const copyBtn = this.shadowRoot.getElementById("btn-copy-link");
            if (copyBtn) {
                copyBtn.addEventListener("click", async () => {
                    try {
                        await navigator.clipboard.writeText(window.location.href);
                        this.showToast("🔗 已複製本頁連結，歡迎分享！");
                    } catch (e) {
                        this.showToast("無法自動複製，請從瀏覽器網址列複製連結");
                    }
                });
            }
        }

        // --- Chainable Setters ---

        setDebug(debug) {
            this._config.debug = !!debug;
            return this;
        }

        setCopyrightYear(year) {
            this._config.copyrightYear = year;
            return this;
        }

        setSiteName(name) {
            this._config.siteName = name;
            return this;
        }

        setDisclaimer(text) {
            this._config.disclaimer = text;
            return this;
        }
    }

    global.FooterComponent = FooterComponent;

})(window);
