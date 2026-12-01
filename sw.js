// sw.js - giúp app chạy khi mất mạng.
// KHI CẬP NHẬT APP: đổi số trong dòng dưới (ví dụ v1 -> v2) để máy người dùng bỏ bản cũ.
const VERSION = "annong-v8";
const CORE = ["./", "./index.html", "./app.js", "./engine.js", "./data.js", "./kich-ban.js", "./manifest.json", "./icon-192.png", "./icon-512.png"];
const IMG = VERSION + "-img";

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION && k !== IMG).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || !req.url.startsWith(self.location.origin)) return;   // bỏ qua font, link ngoài
  const isImage = /\/anh\//.test(req.url);
  if (isImage) {            // ảnh: lấy bản đã lưu trước, chưa có thì tải rồi lưu (chỉ lưu khi tải thành công)
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(IMG).then(c => c.put(req, copy)); }
      return res;
    })));
    return;
  }
  // file của app: có mạng thì lấy bản MỚI NHẤT (và lưu lại), mất mạng thì dùng bản đã lưu
  e.respondWith(fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req).then(hit => hit || caches.match("./index.html"))));
});
