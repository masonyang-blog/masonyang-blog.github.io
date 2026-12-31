/**
 * Theme Core Script
 * Handles initial theme detection and provides global toggle functionality.
 * Should be loaded in <head> to prevent FOUC.
 */
(function () {
    "use strict";

    const _currentScript = (typeof document !== 'undefined')
        ? (document.currentScript || document.querySelector('script[src*="core-theme.js"]'))
        : null;
    const _scriptSrcAttr = _currentScript ? (_currentScript.getAttribute('src') || '') : '';

    // Enforce Pure Dark Mode across the entire site
    document.documentElement.classList.add('dark');

    // Compatibility shim in case any legacy component calls toggleTheme
    window.toggleTheme = function () {
        document.documentElement.classList.add('dark');
        return true;
    };
    // Register Service Worker for PWA
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', function() {
            const marker = 'assets/js/core/core-theme.js';
            const idx = _scriptSrcAttr.indexOf(marker);
            let prefix = '';
            if (idx !== -1 && !/^https?:\/\//i.test(_scriptSrcAttr)) {
                prefix = _scriptSrcAttr.slice(0, idx) || './';
            } else {
                const path = window.location.pathname || '/';
                const segments = path.split('/').filter(p => p.length > 0);
                if (segments.length > 0 && segments[segments.length - 1].includes('.')) {
                    segments.pop();
                }
                prefix = segments.length === 0 ? './' : '../'.repeat(segments.length);
            }
            const swPath = `${prefix}sw.js`;
            navigator.serviceWorker.register(swPath).catch(err => {
                console.warn('Service Worker registration failed:', err);
            });
        });
    }

})();
