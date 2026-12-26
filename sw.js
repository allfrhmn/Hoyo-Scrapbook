// =====================================
// Service Worker - PWA
// =====================================

// =====================================
// CACHE NAME - VERSION CHANGE
// =====================================

const CACHE_NAME = 'hoyo-scrapbook-v6';

// =====================================
// STRATEGY
// =====================================

const NETWORK_FIRST = [
    '/',
    '/index.html',
    '/collection.html',
    '/detail.html',
    '/genshin.html',
    '/hsr.html',
    '/zzz.html',
    '/data/genshin.json',
    '/data/hsr.json',
    '/data/zzz.json',
    '/js/config/config.js',
    '/js/storage/theme.js',
    '/js/utils/helper.js',
    '/js/utils/formatter.js',
    '/js/utils/validator.js',
    '/js/utils/animations.js',
    '/js/utils/csv-export.js',
    '/js/utils/confetti.js',
    '/js/utils/chart.js',
    '/js/services/genshin.js',
    '/js/services/hsr.js',
    '/js/services/zzz.js',
    '/js/services/collection-data.js',
    '/js/storage/collection.js',
    '/js/storage/owner.js',
    '/js/storage/progress.js',
    '/js/storage/statistics.js',
    '/js/storage/search-history.js',
    '/js/storage/auto-backup.js',
    '/js/storage/filter-presets.js',
    '/js/filters/search.js',
    '/js/filters/filter.js',
    '/js/filters/sort.js',
    '/js/filters/pipeline.js',
    '/js/components/navbar.js',
    '/js/components/footer.js',
    '/js/components/pagination.js',
    '/js/components/birthday-calendar.js',
    '/js/components/toast.js',
    '/js/components/skeleton.js',
    '/js/components/scroll-top.js',
    '/js/components/ripple.js',
    '/js/components/shortcuts.js',
    '/js/components/modal.js',
    '/js/pdf/config/theme.js',
    '/js/pdf/config/document.js',
    '/js/pdf/utils/layout.js',
    '/js/pdf/utils/helper.js',
    '/js/pdf/sections/cover.js',
    '/js/pdf/sections/summary.js',
    '/js/pdf/sections/table-cards.js',
    '/js/pdf/sections/footer.js',
    '/js/pdf/export.js',
    '/js/pages/home.js',
    '/js/pages/collection.js',
    '/js/pages/detail.js',
    '/js/pages/genshin.js',
    '/js/pages/hsr.js',
    '/js/pages/zzz.js',
    '/css/base/reset.css',
    '/css/base/variables.css',
    '/css/base/variables-genshin.css',
    '/css/base/variables-hsr.css',
    '/css/base/variables-zzz.css',
    '/css/base/typography.css',
    '/css/base/global.css',
    '/css/components/navbar.css',
    '/css/components/button.css',
    '/css/components/footer.css',
    '/css/components/toast.css',
    '/css/components/skeleton.css',
    '/css/components/scroll-top.css',
    '/css/components/ripple.css',
    '/css/components/modal.css',
    '/css/components/search-history.css',
    '/css/components/filter-presets.css',
    '/css/components/pagination.css',
    '/css/components/birthday-calendar.css',
    '/css/pages/home/hero.css',
    '/css/pages/home/about.css',
    '/css/pages/home/features.css',
    '/css/pages/home/game-universe.css',
    '/css/pages/home/collection-preview.css',
    '/css/pages/home/dashboard.css',
    '/css/pages/collection/hero.css',
    '/css/pages/collection/dashboard.css',
    '/css/pages/collection/card.css',
    '/css/pages/collection/grid.css',
    '/css/pages/collection/toolbar.css',
    '/css/pages/collection/collection.css',
    '/css/pages/detail/hero.css',
    '/css/pages/detail/gallery.css',
    '/css/pages/detail/information.css',
    '/css/pages/detail/statistics.css',
    '/css/pages/detail/detail.css',
    '/css/pages/genshin/hero.css',
    '/css/pages/genshin/summary.css',
    '/css/pages/genshin/card.css',
    '/css/pages/genshin/grid.css',
    '/css/pages/genshin/toolbar.css',
    '/css/pages/hsr/hero.css',
    '/css/pages/hsr/summary.css',
    '/css/pages/hsr/card.css',
    '/css/pages/hsr/grid.css',
    '/css/pages/hsr/toolbar.css',
    '/css/pages/zzz/hero.css',
    '/css/pages/zzz/summary.css',
    '/css/pages/zzz/card.css',
    '/css/pages/zzz/grid.css',
    '/css/pages/zzz/toolbar.css'
];

const CACHE_FIRST = [
    '/manifest.json'
];

const ASSETS = [...NETWORK_FIRST, ...CACHE_FIRST];

// =====================================
// Install
// =====================================

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('📦 Cache opened:', CACHE_NAME);
                return cache.addAll(ASSETS);
            })
            .then(() => {
                console.log('✅ Service Worker installed, skipping waiting...');
                return self.skipWaiting();
            })
            .catch(err => {
                console.error('❌ Precache failed:', err);
            })
    );
});

// =====================================
// Activate
// =====================================

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then(keys => {
            return Promise.all(
                keys.filter(key => key !== CACHE_NAME)
                    .map(key => {
                        console.log('🗑️ Deleting old cache:', key);
                        return caches.delete(key);
                    })
            );
        }).then(() => {
            console.log('✅ Service Worker activated, claiming clients...');
            return self.clients.claim();
        })
    );
});

// =====================================
// Fetch
// =====================================

self.addEventListener('fetch', (event) => {
    const url = new URL(event.request.url);

    if (event.request.method !== 'GET') return;
    if (url.origin !== location.origin) return;

    const path = url.pathname;

    if (NETWORK_FIRST.some(p => path === p || path.endsWith(p))) {
        event.respondWith(
            fetch(event.request)
                .then(response => {
                    const clone = response.clone();
                    caches.open(CACHE_NAME).then(cache => {
                        cache.put(event.request, clone);
                    });
                    return response;
                })
                .catch(() => {
                    return caches.match(event.request)
                        .then(cached => {
                            if (cached) return cached;
                            if (path.endsWith('.html')) {
                                return caches.match('/index.html');
                            }
                            return new Response('Offline', { status: 503 });
                        });
                })
        );
        return;
    }

    event.respondWith(
        caches.match(event.request)
            .then(cached => {
                if (cached) return cached;

                return fetch(event.request)
                    .then(response => {
                        if (url.pathname.match(/\.(webp|svg|png|jpg|jpeg|gif|woff2?|ttf|json)$/)) {
                            const clone = response.clone();
                            caches.open(CACHE_NAME).then(cache => {
                                cache.put(event.request, clone);
                            });
                        }
                        return response;
                    })
                    .catch(() => {
                        if (path.endsWith('.html')) {
                            return caches.match('/index.html');
                        }
                        return new Response('Offline', { status: 503 });
                    });
            })
    );
});