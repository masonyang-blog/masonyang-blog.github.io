/**
 * Articles Repository - Business Logic Layer
 * Depends on: core-articles-data.js (must be loaded first)
 * Provides: window.ArticleRepository
 *
 * DO NOT modify article data here. Data is auto-generated in core-articles-data.js
 * by tools/sync_articles_db.py
 */
(function (global) {
    'use strict';

    const _currentScript = (typeof document !== 'undefined')
        ? (document.currentScript || document.querySelector('script[src*="core-articles-repository.js"]'))
        : null;
    const _scriptSrcAttr = _currentScript ? (_currentScript.getAttribute('src') || '') : '';

    var _articles = global._ARTICLES_RAW;
    if (!_articles) {
        console.error('ArticleRepository: window._ARTICLES_RAW not found. Make sure core-articles-data.js is loaded first.');
        _articles = [];
    }

    class ArticleRepository {
        constructor() {
            this._debug = false;
            this._detailsLoaded = false;
            this._detailsPromise = null;
        }

        get all() {
            return _articles;
        }

        async loadAllDetails() {
            if (this._detailsLoaded) return _articles;
            if (this._detailsPromise) return this._detailsPromise;

            let pathPrefix = './';
            const scriptMarker = 'assets/js/data/core-articles-repository.js';
            const markerIdx = _scriptSrcAttr.indexOf(scriptMarker);
            if (markerIdx !== -1 && !/^https?:\/\//i.test(_scriptSrcAttr)) {
                pathPrefix = _scriptSrcAttr.slice(0, markerIdx) || './';
            } else if (typeof window !== 'undefined' && window.location) {
                const path = window.location.pathname || '/';
                const segments = path.split('/').filter(p => p.length > 0);
                if (segments.length > 0 && segments[segments.length - 1].includes('.')) {
                    segments.pop();
                }
                pathPrefix = segments.length === 0 ? './' : '../'.repeat(segments.length);
            }

            this._detailsPromise = fetch(`${pathPrefix}assets/data/core-articles-details.json`)
                .then(response => {
                    if (!response.ok) throw new Error('Failed to fetch articles details');
                    return response.json();
                })
                .then(details => {
                    _articles.forEach(article => {
                        const detail = details[article.id];
                        if (detail) {
                            article.desc = detail.desc || '';
                            article.keywords = detail.keywords || '';
                            article.summary = detail.summary || '';
                            article.mentions = detail.mentions || [];
                        }
                    });
                    this._detailsLoaded = true;
                    return _articles;
                })
                .catch(err => {
                    console.error('ArticleRepository: error loading details:', err);
                    return _articles;
                });

            return this._detailsPromise;
        }

        getRelatedArticles(currentId, limit = 4) {
            const current = _articles.find(a => a.id === currentId);
            if (!current) return _articles.filter(a => a.format !== 'wiki').slice(0, limit);

            const currentTags = new Set(current.tags && Array.isArray(current.tags) ? current.tags : (current.tag ? [current.tag] : []));

            const scored = _articles
                .filter(a => a.id !== currentId && a.format !== 'wiki')
                .map(a => {
                    let score = 0;
                    // 同核心主題優先度最高 (+40)
                    if (current.topicId && a.topicId && current.topicId === a.topicId) {
                        score += 40;
                    }
                    if (a.category && current.category && a.category === current.category) {
                        score += 3;
                    }
                    const aTags = a.tags && Array.isArray(a.tags) ? a.tags : (a.tag ? [a.tag] : []);
                    aTags.forEach(t => {
                        if (currentTags.has(t)) score += 2;
                    });
                    if (a.published && current.published) {
                        const daysDiff = Math.abs((new Date(current.published) - new Date(a.published)) / (1000 * 60 * 60 * 24));
                        if (daysDiff <= 45) score += 1;
                    }
                    return { article: a, score };
                });

            scored.sort((a, b) => {
                if (b.score !== a.score) return b.score - a.score;
                return new Date(b.article.published) - new Date(a.article.published);
            });

            return scored.slice(0, limit).map(item => item.article);
        }

        getRecentlyUpdated(limit = 4) {
            const pureBackfillPattern = /補錄|補建實證時間軸|純補錄|僅補錄|時間軸補錄/;
            const substantiveUpdatePattern = /整併|新增核心章節|財報重算|估值模型翻新|全面重構|全面翻新|去日期化長青重構/;

            return _articles
                .filter(a => {
                    if (!a.updateNote || a.format === 'wiki') return false;
                    const note = String(a.updateNote).trim();
                    if (!note) return false;
                    return !pureBackfillPattern.test(note) || substantiveUpdatePattern.test(note);
                })
                .sort((a, b) => {
                    const dateB = new Date(b.modified || b.published || 0);
                    const dateA = new Date(a.modified || a.published || 0);
                    return dateB - dateA;
                })
                .slice(0, limit);
        }
    }

    global.ArticleRepository = new ArticleRepository();
})(typeof window !== 'undefined' ? window : this);
