/* theme.js — light/dark toggle. Load in <head> so the saved choice applies before paint.
   With no saved choice the page follows the system setting. */
(function () {
  var root = document.documentElement, KEY = 'ab-theme';
  try { var saved = localStorage.getItem(KEY); if (saved === 'light' || saved === 'dark') root.dataset.theme = saved; } catch (e) {}

  function current() {
    return root.dataset.theme || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  }
  function sync(buttons) {
    var dark = current() === 'dark';
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', String(dark));
      b.setAttribute('title', dark ? 'Switch to light mode' : 'Switch to dark mode');
    });
  }
  document.addEventListener('DOMContentLoaded', function () {
    var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-theme-toggle]'));
    sync(buttons);
    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        var next = current() === 'dark' ? 'light' : 'dark';
        root.dataset.theme = next;
        try { localStorage.setItem(KEY, next); } catch (e) {}
        sync(buttons);
      });
    });
    if (window.matchMedia) {
      var mq = matchMedia('(prefers-color-scheme: dark)');
      var onChange = function () { sync(buttons); };
      if (mq.addEventListener) mq.addEventListener('change', onChange); else if (mq.addListener) mq.addListener(onChange);
    }
  });
})();
