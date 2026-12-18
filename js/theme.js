import { getCookie, setCookie } from './cookies.js';

const settings = {
  get theme() {
    return getCookie('theme') || 'dark';
  },

  set theme(value) {
    setCookie('theme', value);
    document.documentElement.dataset.theme = value;
  },
};

// Colors the top bar of a phone browser like the page background.
function updateThemeColor() {
  const meta = document.querySelector('meta[name="theme-color"]');
  const color = getComputedStyle(document.body).backgroundColor;
  meta?.setAttribute('content', color);
}

export function setupTheme() {
  const button = document.querySelector('.theme-toggle');
  if (!button) return;

  function updateButton() {
    if (settings.theme === 'light') {
      button.textContent = '☾';
      button.setAttribute('aria-label', 'Switch to dark theme');
    } else {
      button.textContent = '☀';
      button.setAttribute('aria-label', 'Switch to light theme');
    }
  }

  button.addEventListener('click', () => {
    settings.theme = settings.theme === 'light' ? 'dark' : 'light';
    updateButton();
    updateThemeColor();
  });

  // The background changes slowly, so read the color again at the end.
  document.body.addEventListener('transitionend', updateThemeColor);

  updateButton();
  updateThemeColor();
}
