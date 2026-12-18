import Painting from './painting.js';
import { setupModal } from './modal.js';
import { Favorites, RecentList } from './lists.js';
import * as lib from './lib/index.js';
import { createElement, debounce } from './utils.js';

function updateHeart(button, isFavorite) {
  button.textContent = isFavorite ? '♥' : '♡';
  button.setAttribute('aria-pressed', isFavorite);
  button.setAttribute('aria-label', `Favorite: ${button.dataset.title}`);
}

function createCard(painting, index, isFavorite) {
  const card = createElement('article', 'card');
  card.tabIndex = 0; // the card can be reached with the Tab key
  card.dataset.index = index;
  card.dataset.id = painting.id;

  const image = document.createElement('img');
  image.alt = painting.alt;
  image.addEventListener('load', () => image.classList.add('loaded'));
  image.src = painting.image;

  const heart = createElement('button', 'fav');
  heart.dataset.title = painting.title;
  updateHeart(heart, isFavorite);

  const body = createElement('div', 'card-body');
  body.append(
    createElement('h3', '', painting.title),
    createElement('p', '', painting.details)
  );

  card.append(image, heart, body);
  return card;
}

export async function setupGallery() {
  const grid = document.querySelector('.gallery-grid');
  if (!grid) return;

  const filterButtons = document.querySelectorAll('.filter');
  const search = document.getElementById('search');
  const sort = document.getElementById('sort');
  const count = document.getElementById('count');
  const hint = document.getElementById('hint');
  const surprise = document.getElementById('surprise');
  const clearButton = document.getElementById('clearFavorites');
  const favoriteCount = document.getElementById('favCount');
  const recentBox = document.getElementById('recent');

  const favorites = new Favorites();
  const recent = new RecentList();
  const openModal = setupModal((painting) => recent.add(painting.title));

  let paintings = []; // all paintings
  let visible = []; // paintings on the screen now
  let choice = lib.Filter.All;
  let lastRandom = -1;

  try {
    paintings = await Painting.loadAll();
  } catch (error) {
    console.error(error);
    // fetch gives a TypeError when there is no internet
    if (error instanceof TypeError) {
      count.textContent = 'You seem to be offline.';
    } else {
      count.textContent = 'The paintings could not be loaded.';
    }
    return;
  }

  function render() {
    const found = lib.filterPaintings(
      paintings,
      choice,
      search.value,
      favorites.items
    );
    visible = lib.sortPaintings(found, sort.value);

    grid.innerHTML = '';
    visible.forEach((painting, index) => {
      grid.append(createCard(painting, index, favorites.has(painting.title)));
    });

    if (visible.length > 0) {
      count.textContent = `Showing ${visible.length} of ${paintings.length} paintings`;
    } else {
      count.textContent = 'No paintings here. Try another title or filter.';
    }
  }

  function renderFavorites() {
    favoriteCount.textContent = favorites.size;
    clearButton.hidden = favorites.size === 0;

    if (choice === lib.Filter.Favorites) {
      render();
    } else {
      grid.querySelectorAll('.fav').forEach((heart) => {
        updateHeart(heart, favorites.has(heart.dataset.title));
      });
    }
  }

  function renderRecent() {
    const list = recentBox.querySelector('ul');
    list.innerHTML = '';

    for (const title of recent.items) {
      const item = document.createElement('li');
      item.append(createElement('button', '', title));
      list.append(item);
    }
    recentBox.hidden = recent.size === 0;
  }

  // Favorites
  favorites.onChange(renderFavorites);
  clearButton.addEventListener('click', () => favorites.clear());

  // Another tab changed the favorites.
  window.addEventListener('storage', (event) => {
    if (event.key === favorites.key) favorites.reload();
  });

  // Recently viewed
  recent.onChange(renderRecent);
  recentBox.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;

    const index = paintings.findIndex((p) => p.title === button.textContent);
    openModal(paintings, index);
  });

  // Filter, search and sort
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      filterButtons.forEach((other) => {
        other.classList.toggle('active', other === button);
        other.setAttribute('aria-pressed', other === button);
      });
      choice = button.dataset.category;
      render();
    });
  });

  search.addEventListener('input', debounce(render, 200));
  sort.addEventListener('change', render);

  // The "/" key jumps to the search box.
  document.addEventListener('keydown', (event) => {
    const isTyping = event.target.matches('input, select');
    const isModalOpen = document.body.classList.contains('no-scroll');

    if (event.key === '/' && !isTyping && !isModalOpen) {
      event.preventDefault();
      search.focus();
    }
  });

  // Cards: one listener on the grid works for all of them.
  grid.addEventListener('click', (event) => {
    const heart = event.target.closest('.fav');
    if (heart) {
      favorites.toggle(heart.dataset.title);
      return;
    }

    const card = event.target.closest('.card');
    if (card) openModal(visible, Number(card.dataset.index));
  });

  grid.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && event.target.matches('.card')) {
      event.preventDefault(); // or the same Enter would press the X button
      openModal(visible, Number(event.target.dataset.index));
    }
  });

  grid.addEventListener('mouseover', (event) => {
    const card = event.target.closest('.card');
    if (card) hint.textContent = visible[card.dataset.index].about;
  });

  grid.addEventListener('mouseleave', () => {
    hint.textContent = '';
  });

  surprise.addEventListener('click', () => {
    lastRandom = lib.randomIndex(paintings, lastRandom);
    openModal(paintings, lastRandom);
  });

  render();
  renderFavorites();
  renderRecent();
}
