importScripts('./version.js')
const asset = new URL('./version.js', self.location.href).href
const cacheName = 'probe-worker-' + self.probeVersion

self.addEventListener('install', event => {
    event.waitUntil((async () => {
        const cache = await caches.open(cacheName)
        // Store only a synthetic marker, never a server response or request headers.
        await cache.put(asset, new Response('self.probeVersion = "' + self.probeVersion + '";', {
            headers: { 'X-Probe-Source': 'worker cache', 'Content-Type': 'text/javascript' }
        }))
        await self.skipWaiting()
    })())
})

self.addEventListener('activate', event => event.waitUntil(self.clients.claim()))

self.addEventListener('fetch', event => {
    // The query-bearing network check and all navigation bypass this handler.
    if (event.request.method !== 'GET' || event.request.url !== asset) return
    event.respondWith(caches.open(cacheName).then(async cache =>
        await cache.match(asset) || fetch(event.request)
    ))
})
