import { getCookie, setCookie } from './cookies.js';

// Object literal with a getter and a setter (lecture 5).
// Reading settings.theme reads the cookie; assigning to it saves the cookie
// and updates the page.
export const settings = {
  get theme() {
    return getCookie('theme') === 'light' ? 'light' : 'dark';
  },

  set theme(value) {
    setCookie('theme', value);
    document.documentElement.dataset.theme = value;
  },
};

function updateButton(button) {
  const isLight = settings.theme === 'light';
  button.textContent = isLight ? '☾' : '☀';
  button.setAttribute(
    'aria-label',
    isLight ? 'Switch to dark theme' : 'Switch to light theme'
  );

  // getComputedStyle gives the color the browser actually uses after CSS
  // is applied, so the phone's address bar can match the page.
  const meta = document.querySelector('meta[name="theme-color"]');
  meta?.setAttribute(
    'content',
    getComputedStyle(document.body).backgroundColor
  );
}

export function setupTheme() {
  const button = document.querySelector('.theme-toggle');
  if (!button) return;

  updateButton(button);

  button.addEventListener('click', () => {
    settings.theme = settings.theme === 'light' ? 'dark' : 'light';
    updateButton(button);
  });
}
