import Painting from './painting.js';
import { setupModal } from './modal.js';
import { Favorites, RecentList } from './lists.js';
import * as lib from './lib/index.js';
import { debounce } from './utils.js';

function createCard(painting, index, isFavorite) {
  const card = document.createElement('article');
  card.className = 'card';
  card.tabIndex = 0;
  card.dataset.index = index;
  card.dataset.id = painting.id;

  const image = document.createElement('img');
  image.alt = painting.alt;
  image.loading = 'lazy';
  // The `load` event fires when the picture has arrived; then it fades in.
  image.addEventListener('load', () => image.classList.add('loaded'));
  image.src = painting.image;

  const favorite = document.createElement('button');
  favorite.type = 'button';
  favorite.className = 'fav';
  favorite.dataset.title = painting.title;
  setFavoriteButton(favorite, isFavorite);

  const body = document.createElement('div');
  body.className = 'card-body';

  const title = document.createElement('h3');
  title.textContent = painting.title;

  const details = document.createElement('p');
  details.textContent = painting.details;

  body.append(title, details);
  card.append(image, favorite, body);
  return card;
}

function setFavoriteButton(button, isFavorite) {
  button.textContent = isFavorite ? '♥' : '♡';
  button.setAttribute('aria-pressed', String(isFavorite));
  button.setAttribute(
    'aria-label',
    `${isFavorite ? 'Remove' : 'Add'} ${button.dataset.title} ${isFavorite ? 'from' : 'to'} favorites`
  );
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
  const clearFavorites = document.getElementById('clearFavorites');
  const favoriteCount = document.getElementById('favCount');
  const recentBox = document.getElementById('recent');

  const favorites = new Favorites();
  const recent = new RecentList();
  const openModal = setupModal((painting) => recent.add(painting.title));

  let paintings = [];
  let visible = [];
  let choice = lib.Filter.All;

  try {
    paintings = await Painting.loadAll();
  } catch (error) {
    console.error(error);
    // fetch rejects with a TypeError when there is no network at all.
    count.textContent =
      error instanceof TypeError
        ? 'You seem to be offline. Connect and refresh the page.'
        : 'The paintings could not be loaded. Refresh the page to try again.';
    return;
  }

  function render() {
    const text = search.value.trim();
    const filtered = lib.filterPaintings(
      paintings,
      choice,
      text,
      favorites.items
    );
    visible = lib.sortPaintings(filtered, sort.value);

    grid.innerHTML = '';
    visible.forEach((painting, index) => {
      grid.append(createCard(painting, index, favorites.has(painting.title)));
    });

    if (visible.length > 0) {
      count.textContent = `Showing ${visible.length} of ${paintings.length} paintings`;
    } else if (choice === lib.Filter.Favorites && favorites.size === 0) {
      count.textContent = 'No favorites yet. Tap ♡ on a painting to save it.';
    } else {
      count.textContent = `Nothing matches "${text}". Try another title or choose All.`;
    }
  }

  function renderFavoriteCount() {
    favoriteCount.textContent = favorites.size;
    clearFavorites.hidden = favorites.size === 0;
  }

  function renderRecent(titles) {
    const list = recentBox.querySelector('ul');
    list.innerHTML = '';

    for (const title of titles) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = title;
      button.dataset.title = title;

      const item = document.createElement('li');
      item.append(button);
      list.append(item);
    }
    recentBox.hidden = titles.length === 0;
  }

  // ---- favorites ----
  favorites.onChange(() => {
    renderFavoriteCount();
    if (choice === lib.Filter.Favorites) {
      render();
    } else {
      // Only update the hearts, no need to rebuild every card.
      grid.querySelectorAll('.fav').forEach((button) => {
        setFavoriteButton(button, favorites.has(button.dataset.title));
      });
    }
  });

  clearFavorites.addEventListener('click', () => favorites.clear());

  // The `storage` event fires in OTHER tabs of the same site when
  // localStorage changes, so favorites stay in sync across tabs.
  window.addEventListener('storage', (event) => {
    if (event.key === favorites.key) favorites.reload();
  });

  // ---- recently viewed (sessionStorage) ----
  recent.onChange(renderRecent);
  renderRecent(recent.items);

  recentBox.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;

    const list = paintings.filter((p) => recent.has(p.title));
    const index = list.findIndex((p) => p.title === button.dataset.title);
    openModal(list, index);
  });

  // ---- filters, search, sort ----
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      filterButtons.forEach((other) => {
        other.classList.remove('active');
        other.setAttribute('aria-pressed', 'false');
      });

      button.classList.add('active');
      button.setAttribute('aria-pressed', 'true');
      choice = button.dataset.category;
      render();
    });
  });

  // debounce: wait until the user stops typing for 200 ms before filtering.
  search.addEventListener('input', debounce(render, 200));
  sort.addEventListener('change', render);

  // Press "/" anywhere to jump to the search box.
  document.addEventListener('keydown', (event) => {
    const typing = ['INPUT', 'TEXTAREA', 'SELECT'].includes(
      event.target.tagName
    );
    const modalIsOpen = document.body.classList.contains('no-scroll');
    if (event.key === '/' && !typing && !modalIsOpen) {
      event.preventDefault();
      search.focus();
    }
  });

  // ---- cards: event delegation ----
  // One listener on the grid handles clicks on every card, because the
  // click event bubbles up from the card to the grid.
  grid.addEventListener('click', (event) => {
    const favorite = event.target.closest('.fav');
    if (favorite) {
      favorites.toggle(favorite.dataset.title);
      return;
    }

    const card = event.target.closest('.card');
    if (card) openModal(visible, Number(card.dataset.index));
  });

  grid.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' || !event.target.classList.contains('card'))
      return;
    // Without this the same Enter press also "clicks" the close button,
    // because openModal() moves the focus there, and the viewer closes at once.
    event.preventDefault();
    openModal(visible, Number(event.target.dataset.index));
  });

  // mouseover/mouseout bubble too, so they also work with delegation.
  grid.addEventListener('mouseover', (event) => {
    const card = event.target.closest('.card');
    if (!card) return;
    hint.textContent = visible[card.dataset.index]?.about ?? '';
  });

  grid.addEventListener('mouseout', (event) => {
    if (!grid.contains(event.relatedTarget)) hint.textContent = '';
  });

  // ---- surprise me ----
  let lastSurprise = -1;
  surprise.addEventListener('click', () => {
    lastSurprise = lib.randomIndex(paintings, lastSurprise);
    openModal(paintings, lastSurprise);
  });

  renderFavoriteCount();
  render();
}
