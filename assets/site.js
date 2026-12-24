/* Inner pages: theme toggle, mobile menu, reveal on scroll, footer year. */
(function () {
  'use strict';

  var THEME_KEY = 'gg-theme';

  // ---------------------------------------------------------------------------------------------------------------
  //  t h e m e
  // ---------------------------------------------------------------------------------------------------------------

  function _applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#f6f8fc' : '#0d1220');
    try { localStorage.setItem(THEME_KEY, theme); } catch (ignored) { /* storage may be unavailable */ }
  }

  function _initTheme() {
    var btn = document.getElementById('themeToggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      _applyTheme(current === 'light' ? 'dark' : 'light');
    });
  }

  // ---------------------------------------------------------------------------------------------------------------
  //  m e n u
  // ---------------------------------------------------------------------------------------------------------------

  function _initMenu() {
    var toggle = document.getElementById('menuToggle');
    var links = document.getElementById('navLinks');
    if (!toggle || !links) return;
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        links.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ---------------------------------------------------------------------------------------------------------------
  //  r e v e a l
  // ---------------------------------------------------------------------------------------------------------------

  function _initReveal() {
    var items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('visible'); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
      // threshold must stay 0. A ratio threshold is a share of the *target*, so an element taller
      // than the viewport can never reach it: a 6.000px article body in an 800px window tops out
      // around 12%, and a longer one in a shorter window never crosses 8% at all — the block would
      // stay invisible for good. The negative bottom margin is what delays the reveal instead, and
      // it works the same whatever the element's height.
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0 });
    items.forEach(function (el) { observer.observe(el); });
  }

  // ---------------------------------------------------------------------------------------------------------------
  //  i n i t
  // ---------------------------------------------------------------------------------------------------------------

  // ---------------------------------------------------------------------------------------------------------------
  //  i n s i g h t s   f i l t e r
  // ---------------------------------------------------------------------------------------------------------------

  function _initFilters() {
    var bar = document.querySelector('[data-filters]');
    if (!bar) return;
    var buttons = [].slice.call(bar.querySelectorAll('[data-tag]'));
    // Every filterable entry carries data-tags, whatever block it sits in: on /insights the cover,
    // the cards and the archive rows; on /app/ the cards. On /prodotti/ the entries are <div>s,
    // because a product card holds buttons and a link cannot contain links: hence no `a` here.
    var cards = [].slice.call(document.querySelectorAll('[data-tags]'));
    // Blocks that hold entries: the cover, the recent cards, the archive and each of its months.
    // One left empty by the filter is hidden whole, heading included.
    var groups = [].slice.call(document.querySelectorAll('[data-filter-group]'));
    var empty = document.querySelector('[data-filter-empty]');

    // The bar ships hidden and is revealed here: without JavaScript it would be a row of buttons
    // that do nothing, and every article is visible anyway.
    bar.hidden = false;

    function _apply(tag) {
      var shown = 0;
      cards.forEach(function (card) {
        var match = !tag || card.getAttribute('data-tags').split(' ').indexOf(tag) !== -1;
        card.hidden = !match;
        if (match) shown++;
      });
      buttons.forEach(function (button) {
        button.setAttribute('aria-pressed', button.getAttribute('data-tag') === tag ? 'true' : 'false');
      });
      groups.forEach(function (group) {
        var visible = [].slice.call(group.querySelectorAll('[data-tags]'))
          .filter(function (card) { return !card.hidden; }).length;
        group.hidden = visible === 0;
        var count = group.querySelector(':scope > * > [data-filter-count]');
        if (count) {
          count.textContent = visible + ' ' + count.getAttribute(visible === 1 ? 'data-one' : 'data-many');
        }
      });
      if (empty) empty.hidden = shown > 0;
      // Keep the address bar in step, so a filtered view can be sent to somebody.
      var url = location.pathname + (tag ? '?tag=' + encodeURIComponent(tag) : '');
      history.replaceState(null, '', url);
    }

    buttons.forEach(function (button) {
      button.addEventListener('click', function () { _apply(button.getAttribute('data-tag')); });
    });

    var wanted = new URLSearchParams(location.search).get('tag');
    if (wanted && buttons.some(function (b) { return b.getAttribute('data-tag') === wanted; })) {
      _apply(wanted);
    }
  }

  // ---------------------------------------------------------------------------------------------------------------
  //  s h a r e
  // ---------------------------------------------------------------------------------------------------------------

  function _copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    // Older browsers and pages served over plain http: fall back to a throwaway field.
    return new Promise(function (resolve, reject) {
      var field = document.createElement('textarea');
      field.value = text;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
      document.body.removeChild(field);
      ok ? resolve() : reject();
    });
  }

  function _initShare() {
    var button = document.querySelector('[data-share-copy]');
    if (!button) return;
    var label = button.querySelector('span');
    var original = label.textContent;
    button.addEventListener('click', function () {
      _copyText(button.getAttribute('data-share-copy')).then(function () {
        label.textContent = button.getAttribute('data-share-done');
        button.setAttribute('data-copied', '');
        setTimeout(function () {
          label.textContent = original;
          button.removeAttribute('data-copied');
        }, 2200);
      }).catch(function () { /* nothing to say: the address bar still has the URL */ });
    });
  }

  function _init() {
    _initTheme();
    _initMenu();
    _initReveal();
    _initFilters();
    _initShare();
    var year = document.getElementById('year');
    if (year) year.textContent = String(new Date().getFullYear());
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', _init);
  else _init();
})();
