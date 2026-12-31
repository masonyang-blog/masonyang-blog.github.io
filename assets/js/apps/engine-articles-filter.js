/**
 * Articles Spreadsheet Filter & Sorting Engine
 * @class ArticlesFilterEngine
 * @description Decoupled calculation and state management engine for multi-dimensional 
 * article filtering, text search, dynamic column sorting, and URL search parameter synchronization.
 * Completely independent of DOM rendering and UI components.
 */
(function (global) {
    "use strict";

    const VALID_SEARCH_INTENTS = ['WHAT IS', 'HOW TO', 'WHY', 'VS'];
    const SEARCH_INTENT_PATTERNS = {
        vs: /(\bvs\.?\b|對決|比較|對比|差異|優缺點|同業對標|跨資產|分工)/i,
        howTo: /(實戰指南|操作指南|生存指南|實戰全書|指南|教學|攻略|實務|步驟|工作站|策略|手冊|怎麼|how\s+to|handbook|guide|如何(?:定價|估值|配置|投資|操作|重估|落地|建構|計算|進入|選擇|買|做|用))/i,
        whatIs: /(是什麼|何謂|定義|名詞|百科|原理|核心機制|概念|基礎|入門|faq|what\s+is|glossary|框架|模型)/i
    };

    function deriveSearchIntent(item) {
        if (!item) return 'WHY';
        const link = String(item.link || '').trim().replace(/^(\.\.\/)+/, '').replace(/^\.\//, '').replace(/^\//, '');
        const title = String(item.title || '');
        if (link.startsWith('knowledge/')) return 'WHAT IS';
        if (SEARCH_INTENT_PATTERNS.vs.test(title)) return 'VS';
        if (item.category === 'playbook-engineering' || SEARCH_INTENT_PATTERNS.howTo.test(title)) return 'HOW TO';
        if (SEARCH_INTENT_PATTERNS.whatIs.test(title)) return 'WHAT IS';
        return 'WHY';
    }

    class ArticlesFilterEngine {
        /**
         * @param {Object} [options]
         * @param {Object} [options.topics]
         * @param {Object} [options.categories]
         * @param {Object} [options.tags]
         * @param {Object} [options.taxonomyConfig]
         */
        constructor(options = {}) {
            this.topics = options.topics || {};
            this.categories = options.categories || {};
            this.tags = options.tags || {};
            this.taxonomyConfig = options.taxonomyConfig || (global.TaxonomyConfig || null);
        }

        /**
         * Normalize raw article database items into structured tabular schema
         * @param {Array<Object>} rawArticles 
         * @returns {{ articles: Array<Object>, years: Array<String>, allKeywords: Array<{name: String, count: Number}> }}
         */
        normalizeArticles(rawArticles = []) {
            if (!Array.isArray(rawArticles)) return { articles: [], years: [], allKeywords: [] };

            const tax = this.taxonomyConfig;
            const getTopicObj = (id) => (tax && tax.getTopic ? tax.getTopic(id) : (this.topics[id] || null));
            const getCategoryObj = (id) => (tax && tax.getCategory ? tax.getCategory(id) : { text: this.categories[id]?.name || id || '-' });
            const getTagObj = (id) => (tax && tax.getTag ? tax.getTag(id) : { text: this.tags[id]?.name || id || '-' });

            const yearsSet = new Set();
            const keywordsMap = {};

            const normalized = rawArticles.map(item => {
                const year = item.published ? item.published.substring(0, 4) : '未知';
                if (year && year !== '未知') {
                    yearsSet.add(year);
                }

                const catObj = getCategoryObj(item.category);

                // Multi-tag support
                const tagsList = item.tags && Array.isArray(item.tags) ? item.tags : (item.tag ? [item.tag] : []);
                const tagNames = tagsList.map(t => getTagObj(t).text || t);
                const tagsDisplay = tagNames.join(', ');

                const kws = [];
                if (item.keywords) {
                    item.keywords.split(/[,\/、;；]/).forEach(w => {
                        const clean = w.trim();
                        if (clean && clean.length > 1) kws.push(clean);
                    });
                }
                if (item.mentions && Array.isArray(item.mentions)) {
                    item.mentions.forEach(m => {
                        if (m && m.name) {
                            const clean = m.name.replace(/\s*\(.*?\)\s*/g, '').trim();
                            if (clean && clean.length > 1) kws.push(clean);
                        }
                    });
                }
                const uniqueKws = Array.from(new Set(kws));
                uniqueKws.forEach(kw => {
                    keywordsMap[kw] = (keywordsMap[kw] || 0) + 1;
                });

                // Resolve topic: use explicit item.topicId if available, or deduce via TaxonomyConfig.resolveTopic()
                let topicObj = item.topicId ? getTopicObj(item.topicId) : null;
                let resolvedTopicId = item.topicId || '';

                if (!topicObj && tax && typeof tax.resolveTopic === 'function') {
                    const deduced = tax.resolveTopic(item);
                    if (deduced) {
                        topicObj = deduced;
                        resolvedTopicId = deduced.id || '';
                    }
                }

                const topicName = topicObj ? topicObj.name : (resolvedTopicId || '-');
                const topicHex = topicObj ? topicObj.hex : '#64748b';
                const searchIntent = deriveSearchIntent(item);

                return {
                    ...item,
                    year: year,
                    parsedKeywords: uniqueKws,
                    topicId: resolvedTopicId,
                    topicName: topicName,
                    topicHex: topicHex,
                    categoryName: catObj.text || item.category || '-',
                    categoryHex: catObj.hex || '#64748b',
                    tagName: tagsDisplay || '-',
                    tagsList: tagsList,
                    searchIntent: searchIntent
                };
            });

            const years = Array.from(yearsSet).sort().reverse();
            const allKeywords = Object.entries(keywordsMap)
                .sort((a, b) => b[1] - a[1])
                .map(e => ({ name: e[0], count: e[1] }));

            return {
                articles: normalized,
                years: years,
                allKeywords: allKeywords
            };
        }

        /**
         * Filter articles against multi-dimensional criteria
         * @param {Array<Object>} articles 
         * @param {Object} filterState 
         * @returns {Array<Object>}
         */
        filterArticles(articles = [], filterState = {}) {
            const {
                topic = 'all',
                category = 'all',
                tag = 'all',
                intent = 'all',
                year = 'all',
                keyword = 'all',
                query = ''
            } = filterState;

            const queryLower = (query || '').toLowerCase().trim();

            return articles.filter(item => {
                if (topic !== 'all' && item.topicId !== topic) return false;
                if (category !== 'all' && item.category !== category) return false;
                if (tag !== 'all' && !(item.tagsList && item.tagsList.includes(tag)) && item.tag !== tag) return false;
                if (intent !== 'all' && item.searchIntent !== intent) return false;
                if (year !== 'all' && item.year !== year) return false;
                if (keyword !== 'all' && (!item.parsedKeywords || !item.parsedKeywords.includes(keyword))) return false;

                if (queryLower) {
                    const title = (item.title || '').toLowerCase();
                    const desc = (item.desc || '').toLowerCase();
                    const keywordsStr = (item.keywords || '').toLowerCase();
                    const summary = (item.summary || '').toLowerCase();
                    const topicStr = (item.topicName || '').toLowerCase();
                    if (!title.includes(queryLower) &&
                        !desc.includes(queryLower) &&
                        !keywordsStr.includes(queryLower) &&
                        !summary.includes(queryLower) &&
                        !topicStr.includes(queryLower)) {
                        return false;
                    }
                }
                return true;
            });
        }

        /**
         * Sort articles by field and direction
         * @param {Array<Object>} articles 
         * @param {String} field 
         * @param {String} direction 'ASC' | 'DESC'
         * @returns {Array<Object>}
         */
        sortArticles(articles = [], field = 'published', direction = 'DESC') {
            const mult = direction === 'ASC' ? 1 : -1;
            const cloned = [...articles];

            cloned.sort((a, b) => {
                let valA = a[field] || '';
                let valB = b[field] || '';

                if (field === 'published') {
                    const timeA = valA ? new Date(valA).getTime() : 0;
                    const timeB = valB ? new Date(valB).getTime() : 0;
                    return (timeA - timeB) * mult;
                }

                return valA.toString().localeCompare(valB.toString(), 'zh-TC') * mult;
            });

            return cloned;
        }

        /**
         * Parse filter state from URL search params
         * @param {URLSearchParams|String} searchParams 
         * @param {Object} validDomains 
         * @returns {Object}
         */
        readURLState(searchParams, validDomains = {}) {
            const params = typeof searchParams === 'string'
                ? new URLSearchParams(searchParams)
                : (searchParams || (typeof window !== 'undefined' && window.location ? new URLSearchParams(window.location.search) : new URLSearchParams()));

            const state = {
                query: '',
                keyword: 'all',
                year: 'all',
                topic: 'all',
                category: 'all',
                tag: 'all',
                intent: 'all'
            };

            const q = params.get('q');
            const keyword = params.get('keyword');
            const year = params.get('year');
            const topic = params.get('topic');
            const track = params.get('track');
            const cat = params.get('cat');
            const tag = params.get('tag');
            const intent = params.get('intent');

            const years = validDomains.years || [];
            const topics = validDomains.topics || this.topics || {};
            const categories = validDomains.categories || this.categories || {};
            const tags = validDomains.tags || this.tags || {};

            if (q !== null) state.query = q;
            if (keyword !== null) state.keyword = keyword;
            if (year !== null && years.includes(year)) state.year = year;
            if (topic !== null && (topic in topics || topic === 'all')) {
                state.topic = topic;
            } else if (track !== null) {
                const legacyMap = (this.taxonomyConfig && typeof this.taxonomyConfig.getLegacyTrackMap === 'function')
                    ? this.taxonomyConfig.getLegacyTrackMap()
                    : {};
                const mapped = legacyMap[track] || track;
                if (mapped in topics || mapped === 'all') state.topic = mapped;
            }
            if (cat !== null && cat in categories) state.category = cat;
            if (tag !== null && tag in tags) state.tag = tag;
            if (intent !== null && VALID_SEARCH_INTENTS.includes(intent)) state.intent = intent;

            return state;
        }

        /**
         * Synchronize filter state into browser URL bar (replaceState)
         * @param {Object} filterState 
         */
        syncURLState(filterState = {}) {
            if (typeof window === 'undefined' || !window.history || !window.location) return;

            const params = new URLSearchParams();
            const f = filterState;

            if (f.query && f.query.trim()) params.set('q', f.query.trim());
            if (f.keyword && f.keyword !== 'all') params.set('keyword', f.keyword);
            if (f.year && f.year !== 'all') params.set('year', f.year);
            if (f.topic && f.topic !== 'all') params.set('topic', f.topic);
            if (f.category && f.category !== 'all') params.set('cat', f.category);
            if (f.tag && f.tag !== 'all') params.set('tag', f.tag);
            if (f.intent && f.intent !== 'all') params.set('intent', f.intent);

            const paramStr = params.toString();
            const newUrl = window.location.pathname + (paramStr ? '?' + paramStr : '');
            window.history.replaceState(null, '', newUrl);
        }
    }

    // Static facade helpers
    ArticlesFilterEngine.normalize = (rawArticles, options) => new ArticlesFilterEngine(options).normalizeArticles(rawArticles);
    ArticlesFilterEngine.filter = (articles, filterState) => new ArticlesFilterEngine().filterArticles(articles, filterState);
    ArticlesFilterEngine.sort = (articles, field, dir) => new ArticlesFilterEngine().sortArticles(articles, field, dir);

    global.ArticlesFilterEngine = ArticlesFilterEngine;

})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
