import Painting from './painting.js';
import { getCookie, setCookie } from './cookies.js';
import { Favorites } from './lists.js';
import { StorageBox } from './storage.js';

//saatis mixedvit misalmeba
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

export function countVisit() {
  const box = document.getElementById('visits');
  if (!box) return;

  //cookie teqstia xoda numberit vaqcev da vamowmeb sworia tu ara
  let visits = Number(getCookie('visits')) || 0;

  // vizits ertxel itvlis ert tabshi
  const counted = new StorageBox('sessionStorage', 'visit-counted'); //session storage tabis daxurvis mere ishleba
  if (!counted.read(false)) {
    visits++;
    setCookie('visits', visits); //axal ricxvs cookieshi vinaxav
    counted.write(true);
  }

  if (visits <= 1) {
    box.textContent = 'Welcome! This is your first visit.';
  } else {
    box.textContent = `Welcome back. This is visit number ${visits}.`;
  }

  //vamowmeb carielia tu ara
  const favorites = new Favorites();
  if (favorites.size > 0) {
    box.textContent += ' ' + favorites.describe();
  }
}

//dghis naxati
export async function showDailyPainting() {
  const box = document.getElementById('daily');
  if (!box) return;

  try {
    //dghis naxats archevs da 8dan tavidan iwyebs atvlas
    const paintings = await Painting.loadAll();
    const day = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
    const painting = paintings[day % paintings.length];

    const image = box.querySelector('img'); //blokis shignit povna files
    image.src = painting.image; //vutiteb romeli file achvenos
    image.alt = painting.alt;

    //infos vavseb gamosatanad
    box.querySelector('h3').textContent = painting.title;
    box.querySelector('.daily-details').textContent = painting.details;
    box.querySelector('.daily-about').textContent = painting.about;
    box.hidden = false;
  } catch (error) {
    console.error(error);
  }
}
