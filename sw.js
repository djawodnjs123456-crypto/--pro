const CACHE_NAME = 'tkpro-v76';
const ASSETS = ['./', './index.html', './entry.html', './install.html', './pickup-survey.html', './hometrain.html', './assets/chaoreum-mark.webp', './manifest-pro.json', './manifest-entry.json', './icon-pro.svg', './icon-pro-192.png?v=64', './icon-pro-512.png?v=64', './manual/contacts-1.webp', './manual/contacts-2.webp', './manual/contacts-3.webp', './manual/contacts-4.webp', './manual/prepay-1.webp', './manual/prepay-2.webp', './manual/prepay-3.webp', './manual/grades-1.webp', './manual/grades-2.webp', './manual/grades-3.webp', './manual/hometrain-1.webp?v=75', './manual/hometrain-2.webp?v=75', './manual/trial-1.webp?v=75'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((ks) =>
      Promise.all(ks.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  /* 이 앱 폴더(GitHub Pages) 안의 GET 요청만 다룹니다.
     gstatic.com(Firebase SDK)·firebasedatabase.app(실시간 DB) 같은 외부 서버 요청은
     가로채지 않고 브라우저가 그대로 보내도록 넘깁니다. */
  if (e.request.method !== 'GET') return;
  let reqUrl = null;
  try { reqUrl = new URL(e.request.url); } catch (err) { return; }
  if (reqUrl.origin !== self.location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const clone = res.clone();
        caches.open(CACHE_NAME).then((c) => c.put(e.request, clone));
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});

/* 알림을 누르면 앱 창으로 돌아옵니다. (이미 열린 창이 있으면 그 창을 앞으로) */
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      for (let i = 0; i < list.length; i++) {
        const c = list[i];
        if (c && 'focus' in c) return c.focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow('./');
    })
  );
});
