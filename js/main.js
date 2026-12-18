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

// The quiz file is loaded only on the page that has a quiz.
async function loadQuiz() {
  const box = document.getElementById('quiz');
  if (!box) return;

  try {
    const quiz = await import('./quiz.js');
    quiz.default(box);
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

document.addEventListener('DOMContentLoaded', start);

window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});
