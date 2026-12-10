// A classic script (not a module) loaded in <head>, so the saved theme is
// applied before the page is painted and there is no dark/light flash.
// IIFE: the function runs at once and its variables stay out of the global scope.
(function () {
  var match = document.cookie.match(/(?:^|; )theme=(light|dark)/);
  if (match) {
    document.documentElement.dataset.theme = match[1];
  }
})();
