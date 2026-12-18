// Runs before the page is drawn, so the light theme does not blink.
(function () {
  var isLight = document.cookie.includes('theme=light');
  if (isLight) {
    document.documentElement.dataset.theme = 'light';
  }
})();
