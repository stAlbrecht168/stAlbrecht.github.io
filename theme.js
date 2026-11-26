/* theme.js — shared light/dark toggle, linked from all portfolio pages.
   The pre-paint inline script in each <head> sets the initial theme
   (light by default) before first render so there is no flash.
   This file only wires the toggle button. */
(function () {
  'use strict';
  var html = document.documentElement;
  var fab = document.getElementById('themeFab');
  function sync() {
    if (fab) fab.setAttribute('aria-pressed', html.getAttribute('data-theme') === 'light' ? 'true' : 'false');
  }
  sync();
  if (fab) {
    fab.addEventListener('click', function () {
      var next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      if (next === 'dark') html.removeAttribute('data-theme');
      else html.setAttribute('data-theme', 'light');
      try { localStorage.setItem('theme', next); } catch (e) {}
      sync();
    });
  }
}());
