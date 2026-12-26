/* يطبّق السمة على <html data-theme> فورًا (قبل الرسم) */
(function () {
  var KEY = 'sami:theme', OLD = 'sami.theme', JQT = 'sami_colors', DEF = 'sky';
  function read() { try { return localStorage.getItem(KEY) || localStorage.getItem(OLD) || DEF; } catch (e) { return DEF; } }
  function apply(t) { document.documentElement.setAttribute('data-theme', t || DEF); }
  /* متفرضش سمة من عندها: لو فيه سمة jqt مختارة، data-theme يتبعها */
  var _j = null; try { _j = localStorage.getItem(JQT); } catch (e) {}
  apply(_j || read());
  document.addEventListener('sami:theme', function (e) {
    var t = e && e.detail && e.detail.theme; apply(t);
    try { if (t) { localStorage.setItem(KEY, t); localStorage.removeItem(OLD); } } catch (err) {}
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { apply(read()); });
})();
