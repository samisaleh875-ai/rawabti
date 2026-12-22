/* عدّاد ثابت — بيقرا /counts.json من نفس الموقع. مفيش Workers.
   بيرسم جوّه عنصر العدّاد المخصّص بس — ممنوع يلمس body أو head. */
(function () {
  var me = document.currentScript;
  var site = '';
  try { site = new URL(me.src, location.href).searchParams.get('site') || ''; } catch (e) {}

  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }

  function target() {
    var el = null;
    try { el = document.getElementById('sami-counter'); } catch (e) {}
    if (!el) { try { el = document.querySelector('.sami-cnt'); } catch (e) {} }
    if (!el) { try { el = document.querySelector('[data-sami-counter]'); } catch (e) {} }
    if (el) return el;
    var host = document.body || document.documentElement;
    if (!host) return null;
    var d = document.createElement('div');
    d.className = 'sami-cnt';
    d.setAttribute('dir', 'rtl');
    host.appendChild(d);
    return d;
  }

  function paint(d) {
    var host = target();
    if (!host || !d) return;
    var v = (typeof d.total === 'number' && d.total > 0) ? d.total : null;
    if (v === null) { host.style.display = 'none'; return; }
    host.textContent = 'زوار الموقع: ' + ar(v) + (typeof d.today === 'number' && d.today > 0 ? ' · اليوم: ' + ar(d.today) : '');
    host.setAttribute('dir', 'rtl');
  }

  function run() {
    try {
      fetch('/counts.json?site=' + encodeURIComponent(site) + '&t=' + Date.now(), { cache: 'no-store' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(paint)
        .catch(function () {});
    } catch (e) {}
  }

  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', run); }
  else { run(); }
})();
