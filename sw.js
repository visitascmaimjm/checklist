const CACHE_NAME = 'cma-mobile-v1';

self.addEventListener('install', (e) => {
    console.log('[Service Worker] Instalado.');
});

self.addEventListener('fetch', (e) => {
    // Permite que as requisições para a internet (Google Sheets) funcionem normalmente
    e.respondWith(fetch(e.request));
});