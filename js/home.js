import Painting from './painting.js';
import { getCookie, setCookie } from './cookies.js';
import { Favorites } from './lists.js';
import { StorageBox } from './storage.js';

export function showGreeting() {
  const greeting = document.getElementById('greeting');
  if (!greeting) return;

  const hour = new Date().getHours();

  if (hour < 12) {
    greeting.textContent = 'Good morning';
  } else if (hour < 18) {
    greeting.textContent = 'Good afternoon';
  } else {
    greeting.textContent = 'Good evening';
  }
}

// Counts visits in a cookie. sessionStorage remembers that this tab was
// already counted, so moving between pages does not add more visits.
export function countVisit() {
  const box = document.getElementById('visits');
  if (!box) return;

  // Cookies are always strings, so convert to a number. Number(null) is 0.
  let visits = Number(getCookie('visits')) || 0;

  const counted = new StorageBox('sessionStorage', 'visit-counted');

  if (!counted.read(false)) {
    visits++;
    setCookie('visits', String(visits));
    counted.write(true);
  }

  box.textContent =
    visits <= 1
      ? 'Welcome! This is your first visit.'
      : `Welcome back. This is visit number ${visits}.`;

  const favorites = new Favorites();
  if (favorites.size > 0) {
    box.textContent += ` ${favorites.describe()}`;
  }
}

export async function showDailyPainting() {
  const box = document.getElementById('daily');
  if (!box) return;

  try {
    const paintings = await Painting.loadAll();
    const day = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
    const painting = paintings[day % paintings.length];

    const image = box.querySelector('img');
    image.src = painting.image;
    image.alt = painting.alt;

    box.querySelector('h3').textContent = painting.title;
    box.querySelector('.daily-details').textContent = painting.details;
    box.querySelector('.daily-about').textContent = painting.about;
    box.hidden = false;
  } catch (error) {
    console.error(error);
  }
}
