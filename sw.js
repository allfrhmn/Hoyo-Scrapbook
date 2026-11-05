// =====================================
// Service Worker - PWA
// =====================================

// =====================================
// CACHE NAME - VERSION CHANGE
// =====================================

const CACHE_NAME = 'hoyo-scrapbook-v3';

// =====================================
// ASSETS TO CACHE
// =====================================

const ASSETS = [
    '/',
    '/index.html',
    '/collection.html',
    '/detail.html',
    '/genshin.html',
    '/zzz.html',
    '/css/base/reset.css',
    '/css/base/variables.css',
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
    '/css/components/pdf-table-preview.css',
    '/css/pages/home/hero.css',
    '/css/pages/home/about.css',
    '/css/pages/home/features.css',
    '/css/pages/home/game-universe.css',
    '/css/pages/home/collection-preview.css',
    '/css/pages/home/dashboard.css',
    '/js/config/config.js',
    '/js/storage/theme.js',
    '/js/utils/formatter.js',
    '/js/utils/helper.js',
    '/js/utils/animations.js',
    '/js/services/genshin.js',
    '/js/services/zzz.js',
    '/js/storage/collection.js',
    '/js/components/navbar.js',
    '/js/components/footer.js',
    '/js/components/toast.js',
    '/js/components/scroll-top.js',
    '/js/components/ripple.js',
    '/js/components/shortcuts.js',
    '/js/components/modal.js',
    '/js/pages/home.js',
    '/js/pages/collection.js',
    '/js/pdf/utils/table-helper.js',
    '/js/pdf/sections/table-cards.js',
    '/manifest.json'
];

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
                return self.skipWaiting();  // ← Direct active without waiting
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
            return self.clients.claim();  // ← Direct takeover in some page
        })
    );
});

// =====================================
// Fetch
// =====================================

self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                if (response) return response;

                return fetch(event.request)
                    .then(response => {
                        // Cache image & data
                        if (event.request.url.match(/\.(webp|svg|png|jpg|json)$/)) {
                            const clone = response.clone();
                            caches.open(CACHE_NAME).then(cache => {
                                cache.put(event.request, clone);
                            });
                        }
                        return response;
                    })
                    .catch(() => {
                        // Offline fallback
                        if (event.request.url.match(/\.html$/)) {
                            return caches.match('/index.html');
                        }
                        return new Response('Offline', { status: 503 });
                    });
            })
    );
});