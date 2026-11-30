(() => {
  'use strict';
  const storageKey = 'koalastore-site-theme';
  let theme = 'dark';
  try {
    if (localStorage.getItem(storageKey) === 'light') theme = 'light';
  } catch {
    // The page also works when browser storage is unavailable.
  }
  const root = document.documentElement;
  root.dataset.theme = theme;

  function updateButton() {
    const light = root.dataset.theme === 'light';
    document.getElementById('theme-label').textContent = light ? 'Escuro' : 'Claro';
    document.getElementById('theme-toggle').setAttribute('aria-label', light ? 'Ativar tema escuro' : 'Ativar tema claro');
    document.querySelector('meta[name="theme-color"]').content = light ? '#f2f4f3' : '#141816';
  }

  document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('theme-toggle');
    updateButton();
    button.addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(storageKey, root.dataset.theme);
      } catch {
        // Theme selection still applies to the current page.
      }
      updateButton();
    });
  });
})();
