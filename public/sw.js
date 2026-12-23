// Học khi mất mạng: trang chủ lấy bản mới trên mạng trước, mất mạng mới dùng bản đã lưu.
// File trong assets/ có mã băm trong tên (đổi nội dung là đổi tên) nên dùng bản đã lưu trước.
const CACHE = 'study-gym-v1';

self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.add('./')).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const keep = async res => { if (res.ok) await (await caches.open(CACHE)).put(e.request, res.clone()); return res; };
  if (url.pathname.includes('/assets/')) e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(keep)));
  else e.respondWith(fetch(e.request).then(keep).catch(async () => (await caches.match(e.request)) || caches.match('./')));
});
