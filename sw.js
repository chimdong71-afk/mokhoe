/* AI목회지기 (2026-12-11): 휴대폰에 '앱 설치'(홈 화면 아이콘)가 되도록 하는 최소한의 서비스 워커.
   아무것도 저장(캐시)하지 않고 늘 인터넷에서 새로 받아 옵니다 → 업데이트가 늦게 반영되는 일이 없음.
   2026-12-16 대표: 앱을 열 때 휴대폰에 남은 예전 화면(오늘 일정)이 1초쯤 보였다가 첫 화면으로 바뀌던 문제 →
   화면(HTML)과 version.json은 휴대폰 임시 저장본을 쓰지 않고 '항상' 새로 받습니다. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const fresh = r.mode === 'navigate' || r.destination === 'document' || /version\.json/.test(r.url);
  e.respondWith(fresh ? fetch(r, { cache: 'no-store' }).catch(() => fetch(r)) : fetch(r));
});
