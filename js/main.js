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

//qvizis faili iq gamochndeba sadac qvizi gvaqvs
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

//yvela nawils rtavs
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

//HTML roca mzadaa rtavs mtel saits
document.addEventListener('DOMContentLoaded', start);

//load ufro gvian xdeba, roca suratebic chaitvirta
window.addEventListener('load', () => {
  console.log('Page is fully loaded');
});
