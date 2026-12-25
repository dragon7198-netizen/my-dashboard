/* My Dashboard service worker
   규칙
   - index.html(화면 자체)은 "네트워크 우선": 인터넷이 되면 항상 최신을 받고, 실패할 때만 저장본을 보여 준다.
   - 아이콘·manifest 같은 안 바뀌는 파일만 "저장본 우선".
   - 다른 주소(날씨, 투두이스트, 구글 캘린더, 폰트 등)와 GET 이 아닌 요청은 건드리지 않고 그대로 통과시킨다.
   - localStorage(기록)는 읽지도 쓰지도 않는다.
   - 파일(index.html 제외)을 바꿔 올릴 때는 manifest·아이콘 포함, 아래 VERSION 의 숫자를 올린다. (옛 저장본은 activate 때 지워진다)

   비상 복구(킬 스위치): 옛 화면이 고착되면 이 파일 내용을 아래 2줄로만 바꿔 올린다.
     self.addEventListener("install", function () { self.skipWaiting(); });
     self.addEventListener("activate", function (e) { e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.map(function (n) { return caches.delete(n); })); }).then(function () { return self.registration.unregister(); })); });
*/
var VERSION = "dash-v6";
var CACHE = VERSION;
var SCOPE = self.registration.scope;               // 예: https://사용자.github.io/my-dashboard/
var PAGE_KEY = new URL("index.html", SCOPE).href;  // 화면 저장본의 이름표 (주소 뒤 ?wall 등은 무시)
var STATIC_FILES = [
  "manifest.webmanifest",
  "icons/icon-d-192.png",
  "icons/icon-d-512.png",
  "icons/icon-d-1024.png",
  "icons/icon-d-maskable-512.png",
  "icons/icon-d-maskable-1024.png",
  "icons/apple-touch-icon.png"
].map(function (p) { return new URL(p, SCOPE).href; });

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      var page = fetch(new Request(PAGE_KEY, { cache: "reload" })).then(function (res) {
        if (res.ok) return cache.put(PAGE_KEY, res);
      }).catch(function () {});
      var files = Promise.all(STATIC_FILES.map(function (u) {
        return fetch(new Request(u, { cache: "reload" })).then(function (res) {
          if (res.ok) return cache.put(u, res);
        }).catch(function () {});   // 파일 하나가 실패해도 설치 전체는 멈추지 않는다
      }));
      return Promise.all([page, files]);
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(names.filter(function (n) { return n !== CACHE; }).map(function (n) { return caches.delete(n); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;      // 외부 요청은 그대로 통과
  if (url.href.indexOf(SCOPE) !== 0) return;            // 이 앱 폴더 밖은 통과

  // 1) 화면(index.html): 네트워크 우선
  var rootPath = new URL(SCOPE).pathname;   // 예: /my-dashboard/
  var isPage = url.pathname === rootPath || url.pathname === rootPath + "index.html";
  if (isPage) {
    event.respondWith(
      fetch(new Request(req.url, { cache: "no-cache" })).then(function (res) {
        if (res.ok && res.type === "basic" && !res.redirected) {
          var copy = res.clone();
          event.waitUntil(caches.open(CACHE).then(function (c) { return c.put(PAGE_KEY, copy); }));
        }
        return res;
      }).catch(function () {
        return caches.match(PAGE_KEY).then(function (hit) { return hit || Response.error(); });
      })
    );
    return;
  }

  // 2) 아이콘·manifest: 저장본 우선
  if (STATIC_FILES.indexOf(url.href) !== -1) {
    event.respondWith(
      caches.match(url.href).then(function (hit) {
        if (hit) return hit;
        return fetch(req).then(function (res) {
          if (res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { return c.put(url.href, copy); }); }
          return res;
        });
      })
    );
  }
  // 3) 그 밖의 같은 출처 주소(docs 등)는 건드리지 않고 그대로 통과시킨다
});
