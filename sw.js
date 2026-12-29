const CACHE_NAME = 'tkpro-v117';
const ASSETS = ['./', './index.html', './tour.js?v=17', './entry.html', './install.html', './pickup-survey.html', './hometrain.html', './assets/chaoreum-mark.webp', './vendor/qrcode.min.js', './manifest-pro.json', './manifest-entry.json', './hometrain-manifest.json', './icons/hometrain-192.png?v=1', './icons/hometrain-512.png?v=1', './icons/hometrain-180.png?v=1', './icon-pro.svg', './icon-pro-192.png?v=64', './icon-pro-512.png?v=64', './manual/contacts-1.webp', './manual/contacts-2.webp', './manual/contacts-3.webp', './manual/contacts-4.webp', './manual/prepay-1.webp', './manual/prepay-2.webp', './manual/prepay-3.webp', './manual/grades-1.webp', './manual/grades-2.webp', './manual/grades-3.webp', './manual/hometrain-1.webp?v=75', './manual/hometrain-2.webp?v=75', './manual/trial-1.webp?v=75'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* v86 / Patch 1.0.86 — 수련 노트(hometrain) HTML 전용 네트워크 우선 처리 */
const BASE_URL = new URL('./', self.location.href).href;   /* sw.js 가 있는 폴더 (예: https://.../ ) */
const HT_BASE_PATH = new URL(BASE_URL).pathname;           /* 예: / */
const HT_KEYS = [BASE_URL + 'hometrain.html', BASE_URL + 'hometrain'];

function isHometrainDoc(req, url) {
  if (url.origin !== self.location.origin) return false;
  const path = url.pathname;
  if (path !== HT_BASE_PATH + 'hometrain' && path !== HT_BASE_PATH + 'hometrain.html') return false;
  if (req.mode === 'navigate') return true;
  const dest = req.destination || '';
  if (dest === 'document' || dest === 'iframe' || dest === 'frame') return true;
  const accept = (req.headers && req.headers.get('accept')) || '';
  return accept.indexOf('text/html') !== -1;
}

/* 리디렉션을 따라가며 받은 응답(/hometrain.html → /hometrain 308)을 그대로 돌려주면
   일부 브라우저가 내비게이션을 거부할 수 있어(a redirected response was used for ...)
   본문만 새 Response 로 감싸 리디렉션 표시를 지웁니다. */
function plainResponse(res) {
  if (!res || !res.redirected) return res;
  try {
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers: res.headers });
  } catch (err) { return res; }
}

function cachePutSafe(key, res) {
  try {
    return caches.open(CACHE_NAME).then((c) => c.put(key, res)).catch(() => {});
  } catch (err) { return Promise.resolve(); }
}

async function hometrainNetworkFirst(req) {
  let fresh = null;
  try {
    /* cache: 'no-store' — 브라우저 HTTP 캐시도 건너뛰고 항상 서버에서 최신 hometrain HTML 을 받습니다.
       redirect: 'follow' — /hometrain.html → /hometrain 308 리디렉션도 서비스워커 안에서 따라가
       최종 200 HTML 을 받습니다 (내비게이션 요청을 그대로 fetch 하면 리디렉션 응답(opaqueredirect)이 되어
       최신본을 못 받고 캐시로 떨어지므로, 일반 GET 요청으로 새로 만들어 보냅니다). */
    fresh = await fetch(new Request(req.url, {
      method: 'GET',
      cache: 'no-store',
      redirect: 'follow',
      credentials: 'same-origin',
      headers: { 'Accept': 'text/html,application/xhtml+xml' }
    }));
  } catch (err) { fresh = null; }

  if (fresh && fresh.ok) {
    let copy = plainResponse(fresh.clone());
    await Promise.all(HT_KEYS.map((k) => cachePutSafe(k, copy.clone())));
    return plainResponse(fresh);
  }

  /* 오프라인(또는 서버 오류)일 때만 미리 받아 둔 캐시로 대체합니다. ?k=... 값이 달라도 찾습니다. */
  for (let i = 0; i < HT_KEYS.length; i++) {
    const hit = plainResponse(await caches.match(HT_KEYS[i], { ignoreSearch: true }));
    if (hit) return hit;
  }
  const byReq = await caches.match(req, { ignoreSearch: true });
  if (byReq) return plainResponse(byReq);
  if (fresh) return fresh;
  return new Response('오프라인 상태예요. 인터넷에 연결한 뒤 다시 열어 주세요.', {
    status: 503,
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
}

self.addEventListener('fetch', (e) => {
  /* 이 앱 폴더(GitHub Pages) 안의 GET 요청만 다룹니다.
     gstatic.com(Firebase SDK)·firebasedatabase.app(실시간 DB) 같은 외부 서버 요청은
     가로채지 않고 브라우저가 그대로 보내도록 넘깁니다. */
  if (e.request.method !== 'GET') return;
  let reqUrl = null;
  try { reqUrl = new URL(e.request.url); } catch (err) { return; }
  if (reqUrl.origin !== self.location.origin) return;

  /* v86: 수련 노트(hometrain) HTML 은 카톡 링크로 열거나 다시 열 때마다
     항상 네트워크에서 최신본을 먼저 받습니다 (오프라인일 때만 캐시 대체). */
  if (isHometrainDoc(e.request, reqUrl)) {
    e.respondWith(hometrainNetworkFirst(e.request));
    return;
  }

  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const clone = res.clone();
        caches.open(CACHE_NAME).then((c) => c.put(e.request, clone)).catch(() => {});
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
