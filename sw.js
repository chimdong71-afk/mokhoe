/* AI목회지기 (2026-12-11): 휴대폰에 '앱 설치'(홈 화면 아이콘)가 되도록 하는 최소한의 서비스 워커.
   아무것도 저장(캐시)하지 않고 늘 인터넷에서 새로 받아 옵니다 → 업데이트가 늦게 반영되는 일이 없음. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request));
});
