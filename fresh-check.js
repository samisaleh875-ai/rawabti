/* فحص نسخة الموقع عند التحميل — ٢٥ ديسمبر ٢٠٢٦
   GitHub Pages بيبعت cache-control: max-age=600 على HTML نفسه، فالمتصفح بيعرض نسخة قديمة ١٠ دقايق.
   السكربت بيقارن بصمة الصفحة بملف build.json (no-store) ويعمل reload مرة واحدة لو فيه أحدث. */
(function () {
  'use strict';
  var m = document.querySelector('meta[name="build"]');
  var cur = m && m.getAttribute('content');
  if (!cur) return;
  var base = (function () {
    var p = location.pathname.split('/').filter(Boolean);
    var root = p.length && /^(rawabti|rawafed|withaq|shuyukh)$/.test(p[0]) ? '/' + p[0] : '';
    return root;
  })();
  fetch(base + '/build.json?t=' + Date.now(), { cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (j) {
      if (!j || !j.build || j.build === cur) return;
      var k = 'fresh.reloaded.' + j.build;
      try { if (sessionStorage.getItem(k)) return; sessionStorage.setItem(k, '1'); } catch (e) {}
      location.reload();
    })
    .catch(function () {});
})();
