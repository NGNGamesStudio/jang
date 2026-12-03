/* Service worker: آفلاین‌کردن کامل بازی. برای انتشار نسخه‌ی جدید، عدد VERSION را عوض کنید. */
const VERSION = 'v2';
const CACHE = 'jang-mantaghei-' + VERSION;
const SHELL = ['./', './index.html', './manifest.webmanifest',
  './icon-192.png', './icon-512.png', './icon-maskable-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // صفحه‌ی اصلی: اول کش (آفلاین سریع)، در پس‌زمینه به‌روزرسانی
  if (req.mode === 'navigate') {
    e.respondWith(
      caches.match('./index.html').then(hit => {
        const net = fetch(req).then(r => {
          if (r && r.ok) caches.open(CACHE).then(c => c.put('./index.html', r.clone()));
          return r;
        }).catch(() => hit);
        return hit || net;
      })
    );
    return;
  }

  // فونت‌های گوگل: یک‌بار که آنلاین لود شدند، برای همیشه آفلاین در دسترس‌اند
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(
      caches.match(req).then(hit => hit || fetch(req).then(r => {
        if (r && (r.ok || r.type === 'opaque')) caches.open(CACHE).then(c => c.put(req, r.clone()));
        return r;
      }).catch(() => hit))
    );
    return;
  }

  // بقیه‌ی فایل‌های هم‌دامنه: اول کش، بعد شبکه
  if (url.origin === location.origin) {
    e.respondWith(
      caches.match(req).then(hit => hit || fetch(req).then(r => {
        if (r && r.ok) caches.open(CACHE).then(c => c.put(req, r.clone()));
        return r;
      }))
    );
  }
});
