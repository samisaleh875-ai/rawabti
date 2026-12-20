/* sami-dock.js — one floating button instead of many floating bars */
(function () {
  'use strict';
  var CSS = ''
    + '.sd-fab{position:fixed;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:2147483000;'
    + 'width:48px;height:48px;border-radius:50%;border:1px solid rgba(255,255,255,.22);background:rgba(18,14,26,.94);'
    + 'color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 18px rgba(0,0,0,.28);cursor:pointer}'
    + '.sd-fab svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}'
    + '.sd-fab[aria-expanded="true"]{background:#1d2a24}'
    + '.sd-panel{position:fixed;right:12px;bottom:calc(68px + env(safe-area-inset-bottom,0px));z-index:2147483000;'
    + 'width:224px;padding:8px;border-radius:16px;background:rgba(18,14,26,.97);border:1px solid rgba(255,255,255,.16);'
    + 'box-shadow:0 10px 30px rgba(0,0,0,.35);display:none;grid-template-columns:repeat(4,1fr);gap:8px;'
    + 'opacity:0;visibility:hidden;transform:translateY(6px);transition:opacity .16s,transform .16s,visibility .16s}'
    + '.sd-panel.open{display:grid;opacity:1;visibility:visible;transform:none}'
    + '.sd-panel>*{min-width:44px;min-height:44px;border-radius:12px;border:1px solid rgba(255,255,255,.14);'
    + 'background:rgba(255,255,255,.06);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}'
    + '.sd-panel>*:hover{background:rgba(255,255,255,.14)}'
    + '.sd-panel svg{width:20px;height:20px}'
    + '.sd-panel .sd-lbl{grid-column:1/-1;min-height:0;border:0;background:none;color:rgba(255,255,255,.62);'
    + 'font-size:12px;justify-content:flex-start;cursor:default;padding:2px 4px}'
    + '@media (min-width:900px){.sd-fab{right:24px;bottom:24px}.sd-panel{right:24px;bottom:84px}}';

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function () {
    var st = document.createElement('style');
    st.textContent = CSS;
    document.head.appendChild(st);

    var fab = document.createElement('button');
    fab.type = 'button';
    fab.className = 'sd-fab';
    fab.setAttribute('aria-label', 'أدوات الصفحة');
    fab.setAttribute('aria-expanded', 'false');
    fab.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';

    var panel = document.createElement('div');
    panel.className = 'sd-panel';
    panel.setAttribute('role', 'group');
    panel.setAttribute('aria-label', 'أدوات الصفحة');

    document.body.appendChild(panel);
    document.body.appendChild(fab);

    function close() { panel.classList.remove('open'); fab.setAttribute('aria-expanded', 'false'); }
    function open() { panel.classList.add('open'); fab.setAttribute('aria-expanded', 'true'); }

    fab.addEventListener('click', function (e) {
      e.stopPropagation();
      if (panel.classList.contains('open')) close(); else open();
    });
    panel.addEventListener('click', function (e) { e.stopPropagation(); });
    document.addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

    var absorbed = [];
    function absorb(sel, label) {
      var host = document.querySelector(sel);
      if (!host) return;
      var btns = host.querySelectorAll('button,a');
      if (!btns.length) return;
      var lbl = document.createElement('div');
      lbl.className = 'sd-lbl';
      lbl.textContent = label;
      panel.appendChild(lbl);
      for (var i = 0; i < btns.length; i++) {
        var b = btns[i];
        if (b.classList.contains('sd-lbl')) continue;
        b.addEventListener('click', function () { setTimeout(close, 250); });
        panel.appendChild(b);
        absorbed.push(b);
      }
      host.style.setProperty('display', 'none', 'important');
      host.setAttribute('aria-hidden', 'true');
    }

    // a permanent way home, present even on pages with no other bars
    function addHome() {
      if (panel.querySelector('.sd-home')) return;
      var a = document.createElement('a');
      a.className = 'sd-home';
      a.href = '/';
      a.setAttribute('aria-label', 'روابطي — الصفحة الرئيسية');
      a.title = 'روابطي';
      a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11l8-7 8 7"/><path d="M6 10v9h12v-9"/></svg>';
      panel.appendChild(a);
    }

    // two passes: scripts build their bars at different times
    function sweep() {
      addHome();
      absorb('.sami-ui', 'أدوات الموقع');
      absorb('.sami-nav', 'التنقل');
    }
    sweep();
    var tries = 0;
    var t = setInterval(function () { sweep(); if (++tries > 20) clearInterval(t); }, 250);
    window.addEventListener('load', sweep);

    // keep the page clear of the single button at the bottom
    try {
      if (window.matchMedia('(max-width:600px)').matches) {
        var pb = parseFloat(getComputedStyle(document.body).paddingBottom) || 0;
        if (pb < 76) document.body.style.paddingBottom = '76px';
      }
    } catch (e) {}
  });
})();
