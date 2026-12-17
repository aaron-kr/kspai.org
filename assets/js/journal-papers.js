/* /journal/papers/ — 논문 게시판: search filter + open the paper named in the URL hash */
(function () {
  'use strict';
  var input = document.getElementById('jp-search');
  var count = document.getElementById('jp-count');
  var papers = Array.prototype.slice.call(document.querySelectorAll('.jp-paper'));

  function label(n) {
    var lang = document.documentElement.lang || 'ko';
    if (lang === 'ko') return '논문 ' + n + '편';
    if (lang === 'fr') return n + ' article' + (n === 1 ? '' : 's');
    return n + ' paper' + (n === 1 ? '' : 's');
  }

  function filter() {
    var q = (input && input.value || '').trim().toLowerCase();
    var shown = 0;
    papers.forEach(function (el) {
      var hit = !q || (el.getAttribute('data-search') || '').toLowerCase().indexOf(q) !== -1;
      el.hidden = !hit;
      if (hit) shown++;
    });
    document.querySelectorAll('.jp-board').forEach(function (board) {
      var any = board.querySelector('.jp-paper:not([hidden])');
      var empty = board.querySelector('.jp-empty-search');
      if (empty) empty.hidden = !!any;
    });
    if (count) count.textContent = papers.length ? label(shown) : '';
  }

  function openFromHash() {
    var id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    var el = document.getElementById(id);
    if (el && el.tagName === 'DETAILS') {
      el.open = true;
      el.scrollIntoView({ block: 'start' });
    }
  }

  // The PDF link sits inside <summary>: don't toggle the row when it is clicked.
  document.querySelectorAll('.jp-pdf-link').forEach(function (a) {
    a.addEventListener('click', function (e) { e.stopPropagation(); });
  });

  if (!papers.length && input) input.closest('.jp-toolbar').hidden = true;
  if (input) input.addEventListener('input', filter);
  // Re-label the count when the language changes (lang.js sets <html lang>).
  new MutationObserver(filter).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  window.addEventListener('hashchange', openFromHash);
  filter();
  openFromHash();
})();
