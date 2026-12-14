/* ============================================================
   AIGP 備考系統 · App 化外殼互動（2026-11-30）
   - 固定置底導航：激活態同步、點擊切 tab
   - 進度條：已掌握 / 73
   - 翻轉動畫：rotateY 90° → 換面 → 轉回，文字延遲淡入
   - 主按鈕 primary-cta 標記
   無外部依賴，繁簡共用。
   ============================================================ */
(function () {
  'use strict';

  var TABS = ['flash', 'quiz', 'court', 'mock', 'gloss', 'plan', 'wrong'];

  function q(sel, root) { return (root || document).querySelector(sel); }
  function qa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ---- P0-1：置底導航（全域；主站用 tab 切換，子頁用連結回主站） ---- */
  function isEn() { return /(^|\/)en\//.test(location.pathname); }
  function isCn() { return !isEn() && (/cn(-|\.|$)/.test(location.pathname) || /(^|[?&])lang=cn/.test(location.search)); }
  function homeHref(tab) {
    var base = isEn() ? 'index.html' : (/cn(-|\.|$)/.test(location.pathname) || /(^|[?&])lang=cn/.test(location.search) ? 'cn.html' : 'index.html');
    return base + '?sharecode=GKWM77F4DJ' + (tab ? '&tab=' + tab : '');
  }
  function activeTab() {
    var on = q('nav button.on[data-t]');
    if (on) return on.getAttribute('data-t');
    var t = new URLSearchParams(location.search).get('tab');
    return t || 'flash';
  }
  function syncDock() {
    var tab = activeTab();
    qa('#appDock .dk').forEach(function (d) {
      var t = d.getAttribute('data-dock');
      d.classList.toggle('on', t === tab || (t === 'home' && (tab === 'flash' || !tab)));
    });
  }
  function buildDock() {
    if (q('#appDock')) { syncDock(); return; }
    var onSite = !!q('nav button[data-t]');
    var items = [
      { t: 'home', ic: '🏠', lb: 'Home', href: onSite ? null : homeHref('') },
      { t: 'flash', ic: '🃏', lb: 'Flashcards', go: 'flash', href: onSite ? null : homeHref('flash') },
      { t: 'court', ic: '⚖️', lb: 'Court', go: 'court', href: onSite ? null : 'mock-court.html?sharecode=GKWM77F4DJ' },
      { t: 'wrong', ic: '📝', lb: 'Notebook', go: 'wrong', href: onSite ? null : homeHref('wrong') },
      { t: 'mock', ic: '🏆', lb: 'Mock', go: 'mock', href: onSite ? null : homeHref('mock') },
      { t: 'lang', ic: '🌐', lb: '中文', href: '../index.html?sharecode=GKWM77F4DJ' }
    ];
    var nav = document.createElement('nav');
    nav.id = 'appDock';
    nav.setAttribute('aria-label', 'Quick navigation');
    items.forEach(function (it) {
      var a = document.createElement(it.href ? 'a' : 'button');
      if (it.href) { a.href = it.href; a.setAttribute('data-dock', it.t); }
      else {
        a.type = 'button';
        if (it.go) a.setAttribute('data-dock-go', it.go);
        a.setAttribute('data-dock', it.t);
      }
      a.className = 'dk';
      a.setAttribute('aria-label', it.lb);
      a.innerHTML = '<span class="ic">' + it.ic + '</span><span>' + it.lb + '</span>';
      nav.appendChild(a);
    });
    document.body.appendChild(nav);
    document.body.classList.add('dock-on');

    nav.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.dk') : null;
      if (!b || b.tagName === 'A') return; // 連結型交給瀏覽器
      var go = b.getAttribute('data-dock-go');
      if (go) {
        var tabBtn = q('nav button[data-t="' + go + '"]');
        if (tabBtn) tabBtn.click();
      }
      try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e2) { window.scrollTo(0, 0); }
      syncDock();
    });

    if (onSite) {
      qa('nav button[data-t]').forEach(function (btn) {
        btn.addEventListener('click', function () { setTimeout(syncDock, 0); });
      });
    }
    syncDock();
  }

  /* ---- P0-2：主 CTA 標記 ---- */
  function markCta() {
    qa('.cy-cta .cy-btn.gold').forEach(function (b) { b.classList.add('primary-cta'); });
  }

  /* ---- P2-8：進度條（已掌握 / 73） ---- */
  function masteredCount() {
    try {
      var raw = localStorage.getItem('aigp-prep-v1') || '{}';
      var d = JSON.parse(raw) || {};
      var seen = (d.fc && d.fc.seen) || {};
      var n = 0;
      for (var k in seen) { if ((seen[k] || 0) >= 3) n++; }
      return n;
    } catch (e) { return 0; }
  }
  function buildBar() {
    if (q('#masteryBar')) return;
    var seg = q('#fcSeg');
    if (!seg) return;
    var bar = document.createElement('div');
    bar.id = 'masteryBar';
    bar.innerHTML = '<span class="mb-fire">🔥</span><span>Mastered</span>'
      + '<span class="mb-track"><span class="mb-fill" id="mbFill"></span></span>'
      + '<span class="mb-num"><span id="mbNum">0</span> / 73</span>';
    seg.parentNode.insertBefore(bar, seg.nextSibling);
    refreshBar();
  }
  function refreshBar() {
    var n = masteredCount();
    var num = q('#mbNum'), fill = q('#mbFill');
    if (num) num.textContent = n;
    if (fill) fill.style.width = Math.min(100, n / 73 * 100) + '%';
  }

  /* ---- P2-10：翻轉動畫（rotateY 後延遲淡入） ---- */
  function bindFlip() {
    var card = q('#fcCard');
    if (!card || card.dataset.flipBound) return;
    card.dataset.flipBound = '1';
    // 攔截既有 onclick：在切換 flip class 前插入 90° 過場
    var prev = card.onclick;
    card.onclick = function (e) {
      if (e && e.target && e.target.closest &&
          e.target.closest('details,summary,button,a,input,select,textarea,.bktoggle,.np-deep-body,.np-ipo-body,.mem-box,.mcard,.ccard,.bokref')) return;
      // 先將卡面轉到 90° 側面（.32s），此刻才換內容，再轉回；文字 delay .18s 浮現
      card.classList.add('is-flipping');
      setTimeout(function () {
        if (prev) prev.call(card, e);
        // 下個 frame 轉回，確保內容已替換
        requestAnimationFrame(function () { card.classList.remove('is-flipping'); });
      }, 300);
    };
    // 熟練度評分後更新進度條
    var rate = q('#fcRate');
    if (rate) rate.addEventListener('click', function () { setTimeout(refreshBar, 60); });
  }

  function init() {
    buildDock();
    markCta();
    buildBar();
    bindFlip();
    window.addEventListener('storage', function (e) {
      if (e.key === 'aigp-prep-v1') refreshBar();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
