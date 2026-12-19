import { getCookie, setCookie } from './cookies.js';

//get kitxulobs temas cookiedan, set inaxavs da gverdze cvlis
const settings = {
  get theme() {
    return getCookie('theme') || 'dark';
  },

  set theme(value) {
    setCookie('theme', value);
    document.documentElement.dataset.theme = value;
  },
};

export function setupTheme() {
  const button = document.querySelector('.theme-toggle');
  if (!button) return;

  //ghilakze is ikona chans, romel temazec gadava
  function updateButton() {
    const isLight = settings.theme === 'light';
    button.textContent = isLight ? '☾' : '☀';
    button.setAttribute(
      'aria-label',
      `Switch to ${isLight ? 'dark' : 'light'} theme`
    );
  }

  button.addEventListener('click', () => {
    settings.theme = settings.theme === 'light' ? 'dark' : 'light';
    updateButton();
  });

  updateButton();
}
