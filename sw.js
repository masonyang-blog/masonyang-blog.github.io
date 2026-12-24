const CACHE_NAME = 'mason-blog-v20261224193404';
const ASSETS_TO_CACHE = [
    '/',
    '/index.html',
    '/assets/css/custom.css',
    '/assets/css/custom-tokens.css',
    '/assets/css/custom-typography.css',
    '/assets/css/custom-layout.css',
    '/assets/css/custom-components.css',
    '/assets/css/custom-article.css',
    '/assets/js/core/core-theme.js',
    '/assets/js/core/core-header.js',
    '/assets/js/core/core-footer.js',
    '/assets/js/core/core-taxonomy.js',
    '/assets/js/data/core-articles-data.js',
    '/assets/js/data/app-knowledge-data.js',
    '/assets/js/ui/ui-toc-responsive.js',
    '/assets/js/ui/ui-toc-desktop.js',
    '/assets/js/vendor/instantpage.js'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                // Use addAll safely - if some files are missing, it won't crash the whole worker
                return Promise.allSettled(
                    ASSETS_TO_CACHE.map(url => cache.add(url).catch(err => console.warn('SW Cache error for', url, err)))
                );
            })
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((name) => {
                    if (name !== CACHE_NAME) {
                        return caches.delete(name);
                    }
                })
            );
        }).then(() => self.clients.claim())
    );
});

const DYNAMIC_DATA_PATHS = new Set([
    '/assets/js/data/pulse-data.js',
    '/assets/js/data/core-articles-data.js',
    '/assets/js/data/core-articles-repository.js',
    '/assets/data/core-articles-details.json'
]);

self.addEventListener('fetch', (event) => {
    // Network-First for dynamic data feeds & HTML; Cache-First for static assets
    if (event.request.method !== 'GET') return;
    
    const url = new URL(event.request.url);
    const isDynamicData = DYNAMIC_DATA_PATHS.has(url.pathname) || url.pathname.startsWith('/assets/data/pulse/');

    if (isDynamicData) {
        event.respondWith(
            fetch(event.request).then((fetchRes) => {
                if (fetchRes && fetchRes.ok) {
                    const clone = fetchRes.clone();
                    caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
                }
                return fetchRes;
            }).catch(() => caches.match(event.request))
        );
    } else if (url.pathname.startsWith('/assets/') || url.pathname.startsWith('/vendor/')) {
        event.respondWith(
            caches.match(event.request).then((response) => {
                return response || fetch(event.request).then((fetchRes) => {
                    if (fetchRes && fetchRes.ok) {
                        const clone = fetchRes.clone();
                        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
                    }
                    return fetchRes;
                });
            })
        );
    } else {
        // Network first for HTML
        event.respondWith(
            fetch(event.request).catch(() => caches.match(event.request))
        );
    }
});
