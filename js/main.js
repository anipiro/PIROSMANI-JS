// Entry point for every page. It is loaded with <script type="module">,
// so it runs after the HTML is parsed and has its own scope (lecture 7).
import { setupNav, setupToTop } from './nav.js';
import { setupTheme } from './theme.js';
import {
  showGreeting,
  countVisit,
  showDailyPainting as showPaintingOfTheDay,
} from './home.js';
import { setupGallery } from './gallery.js';
import { setupForm } from './form.js';
import { setupTimeline } from './timeline.js';

// Dynamic import: quiz.js is downloaded only on the page that has a quiz.
async function loadQuiz() {
  const box = document.getElementById('quiz');
  if (!box) return;

  try {
    const { default: setupQuiz } = await import('./quiz.js');
    setupQuiz(box);
  } catch (error) {
    box.textContent = 'The quiz could not be loaded.';
    console.error(error);
  }
}

function start() {
  setupNav();
  setupToTop();
  setupTheme();
  showGreeting();
  countVisit();
  showPaintingOfTheDay();
  setupGallery();
  setupForm();
  setupTimeline();
  loadQuiz();
}

// Module scripts are deferred, so the DOM is usually ready already.
// The check keeps start() safe either way.
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start);
} else {
  start();
}

// `load` waits for images and styles too, not only the HTML.
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});
