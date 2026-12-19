import Painting from './painting.js';
import { setupModal } from './modal.js';
import { Favorites, RecentList } from './lists.js';
import * as lib from './lib/index.js';
import { createElement, debounce } from './utils.js';

function updateHeart(button, isFavorite) {
  button.textContent = isFavorite ? '♥' : '♡'; //ternary rcheulia u ara
  button.setAttribute('aria-pressed', isFavorite); //aria-pressed chartulia tu ara amowmebs
}

//tito naxatze axali barati
function createCard(painting, index, isFavorite) {
  const card = createElement('article', 'card');
  card.tabIndex = 0; //klaviaturidan wvdoma
  card.dataset.index = index;
  card.dataset.id = painting.id;

  //jer itvirteba mere gamochndeba
  const image = document.createElement('img');
  image.alt = painting.alt;
  image.addEventListener('load', () => image.classList.add('loaded'));
  image.src = painting.image;

  const heart = createElement('button', 'fav');
  heart.dataset.title = painting.title;
  updateHeart(heart, isFavorite);

  const body = createElement('div', 'card-body');
  //sataurs da detalebs vamateb
  body.append(
    createElement('h3', '', painting.title),
    createElement('p', '', painting.details)
  );
  //appendit vsvam
  card.append(image, heart, body);
  return card;
}

export async function setupGallery() {
  const grid = document.querySelector('.gallery-grid');
  if (!grid) return;
  //elementebis povna
  const filterButtons = document.querySelectorAll('.filter');
  const search = document.getElementById('search');
  const sort = document.getElementById('sort');
  const count = document.getElementById('count');
  const hint = document.getElementById('hint');
  const surprise = document.getElementById('surprise');
  const clearButton = document.getElementById('clearFavorites');
  const favoriteCount = document.getElementById('favCount');
  const recentBox = document.getElementById('recent');
  //klasebisgan ori obieqtis sheqmna
  const favorites = new Favorites();
  const recent = new RecentList();
  const openModal = setupModal((painting) => recent.add(painting.title));

  let paintings = [];
  let visible = [];
  let choice = lib.Filter.All;
  let lastRandom = -1;

  try {
    paintings = await Painting.loadAll();
  } catch (error) {
    console.error(error);
    if (error instanceof TypeError) {
      count.textContent = 'You seem to be offline.';
    } else {
      count.textContent = 'The paintings could not be loaded.';
    }
    return;
  }

  //arhcvenis mixedvit gamoaqvs naxati anu filtravs, alagebs
  function render() {
    const found = lib.filterPaintings(
      paintings,
      choice,
      search.value,
      favorites.items
    );
    visible = lib.sortPaintings(found, sort.value);

    grid.innerHTML = ''; //dzvel baratebs shlis axali ro daixatos
    visible.forEach((painting, index) => {
      grid.append(createCard(painting, index, favorites.has(painting.title)));
    });

    count.textContent = `Showing ${visible.length} of ${paintings.length} paintings`;
  }

  function renderFavorites() {
    favoriteCount.textContent = favorites.size; //anaxlebs ricxvs
    clearButton.hidden = favorites.size === 0;

    if (choice === lib.Filter.Favorites) {
      render(); //ra daixatos tavidan
    } else {
      //rcheulis siidan gaqroba
      grid.querySelectorAll('.fav').forEach((heart) => {
        updateHeart(heart, favorites.has(heart.dataset.title));
      });
    }
  }

  function renderRecent() {
    //bolos nanaxi naxatebis naxva
    const list = recentBox.querySelector('ul');
    list.innerHTML = '';

    for (const title of recent.items) {
      const item = document.createElement('li');
      item.append(createElement('button', '', title));
      list.append(item);
    }
    recentBox.hidden = recent.size === 0;
  }

  //rcheulis shecvlisas render daiwyos
  favorites.onChange(renderFavorites);
  clearButton.addEventListener('click', () => favorites.clear());
  //sxva tabshi cvlilebas magebinebs
  window.addEventListener('storage', (event) => {
    if (event.key === favorites.key) favorites.reload();
  });

  recent.onChange(renderRecent);
  recentBox.addEventListener('click', (event) => {
    const button = event.target.closest('button'); //vigeb ra gilaks daachira
    if (!button) return;
    //naxatis nomers vigeb da vpoulon
    const index = paintings.findIndex((p) => p.title === button.textContent);
    openModal(paintings, index);
  });

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      filterButtons.forEach((other) => {
        other.classList.toggle('active', other === button); //monishnos
        other.setAttribute('aria-pressed', other === button);
      });
      choice = button.dataset.category; //vigeb kategorias datasetidan
      render();
    });
  });

  //0.2 wami elodeba rom ar daxatos
  search.addEventListener('input', debounce(render, 200));
  sort.addEventListener('change', render); //changezea dalageba

  //closestit isev vigeb daachires tu ara guls tu barats
  grid.addEventListener('click', (event) => {
    const heart = event.target.closest('.fav');
    if (heart) {
      favorites.toggle(heart.dataset.title);
      return;
    }
    //gulze rcheuli icvleba, baratze didi xedi irtveba
    const card = event.target.closest('.card');
    if (card) openModal(visible, Number(card.dataset.index));
  });

  //klaviaturit wvdoma
  grid.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && event.target.matches('.card')) {
      //enterit fokusi baratzea da vxsni
      event.preventDefault(); //gaxsnis nacvlad panjara rom ar daxuros
      openModal(visible, Number(event.target.dataset.index));
    }
  });
  //vpoulob barats, vigeb barats daachires? mag nomrit vigeb da vachveneb
  grid.addEventListener('mouseover', (event) => {
    const card = event.target.closest('.card');
    if (card) hint.textContent = visible[card.dataset.index].about;
  });

  grid.addEventListener('mouseleave', () => {
    hint.textContent = ''; //agwera ishleba
  });

  //shemtxvevits achvenebs ogond winas itvaliswinebs
  surprise.addEventListener('click', () => {
    lastRandom = lib.randomIndex(paintings, lastRandom);
    openModal(paintings, lastRandom);
  });

  //am sams imitoro shevsebuli iyos gverdi tavidanve
  render();
  renderFavorites();
  renderRecent();
}
