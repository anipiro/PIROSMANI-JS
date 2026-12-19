//IIFE, eshveba gverdis daxatvamde, rom ghia tema ar acimcimdes
(function () {
  var isLight = document.cookie.includes('theme=light');
  if (isLight) {
    document.documentElement.dataset.theme = 'light';
  }
})();
