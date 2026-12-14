// 캐시 이름 : 앱을 고치면 숫자를 올린다 (v1 → v2)
const CACHE_NAME = 'memo-v1';

// 휴대폰에 저장해 둘 파일 목록
const FILES = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

// [설치] 처음 접속할 때 파일을 캐시에 저장
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(FILES))
  );
  self.skipWaiting();
});

// [활성화] 예전 버전 캐시는 지우기
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// [요청] 캐시에 있으면 캐시에서, 없으면 인터넷에서
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((saved) => saved || fetch(event.request))
  );
});
