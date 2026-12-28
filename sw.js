/* Ova Corporation – keeps pages and files on the device, so clicks open at once on any connection.
   Built by build.js: every new site version gets a new cache and the old one is deleted. */
'use strict';
var V = '202612282205', CACHE = 'ova-' + V, FONTS = 'ova-fonts-1';
var FIRST = ['/', '/styles.css?v=' + V, '/assets/site.js?v=' + V, '/assets/langs.js?v=' + V, '/favicon.svg'];

function good(r) { return r && r.ok && !r.redirected && r.type === 'basic'; }
function keep(key, req, opt) { // download and remember
  return fetch(req, opt).then(function (r) {
    if (!good(r)) return r;
    var copy = r.clone();
    return caches.open(CACHE).then(function (c) { return c.put(key, copy); }).then(function () { return r; }, function () { return r; });
  });
}
self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(Promise.all(FIRST.map(function (u) { return keep(u, u, { cache: 'no-cache' }).catch(function () {}); })));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (k) {
    return Promise.all(k.filter(function (n) { return n.indexOf('ova-') === 0 && n !== CACHE && n !== FONTS; }).map(function (n) { return caches.delete(n); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var q = e.request; if (q.method !== 'GET') return;
  var u = new URL(q.url);
  if (u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open(FONTS).then(function (c) {
      return c.match(q.url).then(function (hit) { return hit || fetch(q).then(function (r) { if (r.ok) c.put(q.url, r.clone()); return r; }); });
    }));
    return;
  }
  if (u.origin !== location.origin) return;
  if (q.mode === 'navigate') {
    var key = u.pathname.replace(/index\.html$/, '');
    if (!/(\/|\.html)$/.test(key)) return;
    if (u.searchParams.has('v')) { // a new version was published: straight from the network
      e.respondWith(keep(key, key, { cache: 'no-cache' }).catch(function () { return caches.match(key).then(function (r) { return r || Response.error(); }); }));
      return;
    }
    e.respondWith(caches.open(CACHE).then(function (c) { return c.match(key); }).then(function (hit) {
      var fresh = keep(key, key, { cache: 'no-cache' });
      if (!hit) return fresh;
      e.waitUntil(fresh.catch(function () {})); // the copy is renewed for next time
      return hit;
    }));
    return;
  }
  if (/^(style|script|image|font|manifest)$/.test(q.destination) && !/\/sw\.js$/.test(u.pathname)) {
    var file = u.pathname + u.search;
    e.respondWith(caches.open(CACHE).then(function (c) { return c.match(file); }).then(function (hit) { return hit || keep(file, q); }));
  }
});
// Pages the visitor may open next: one at a time, so the open page keeps the connection
var line = [], busy = false;
function next() {
  if (busy || !line.length) return Promise.resolve();
  busy = true; var u = line.shift();
  return caches.open(CACHE).then(function (c) { return c.match(u); }).then(function (hit) { return hit || keep(u, u, { priority: 'low' }); })
    .then(function () { busy = false; return next(); }, function () { busy = false; line = []; });
}
self.addEventListener('message', function (e) {
  var w = e.data && e.data.warm; if (!w) return;
  w = w.filter(function (u) { return typeof u === 'string' && /^\/(?!\/)/.test(u); });
  line = w.concat(line.filter(function (u) { return w.indexOf(u) < 0; })).slice(0, 80);
  e.waitUntil(next());
});
