import { loadImage } from './utils.js';

// Returns the open() function. onShow is called for every painting shown.
export function setupModal(onShow) {
  const modal = document.getElementById('modal');
  const frame = modal.querySelector('.modal-frame');
  const image = modal.querySelector('img');
  const caption = modal.querySelector('.modal-caption');
  const closeButton = modal.querySelector('.modal-close');
  const prevButton = modal.querySelector('.modal-prev');
  const nextButton = modal.querySelector('.modal-next');

  let paintings = [];
  let current = 0;
  let lastFocus = null;

  function show(index) {
    // After the last painting comes the first one again.
    current = (index + paintings.length) % paintings.length;
    const painting = paintings[current];

    image.src = painting.image;
    image.alt = painting.alt;
    caption.textContent = painting.caption;
    onShow(painting);

    // Load the next picture early.
    const next = paintings[(current + 1) % paintings.length];
    loadImage(next.image).catch((error) => console.warn(error.message));
  }

  function open(list, index) {
    lastFocus = document.activeElement;
    paintings = list;
    show(index);
    modal.classList.add('open');
    document.body.classList.add('no-scroll');
    closeButton.focus();
  }

  function close() {
    modal.classList.remove('open');
    document.body.classList.remove('no-scroll');
    lastFocus?.focus();
  }

  // A click on the dark background or on the X closes the viewer.
  modal.addEventListener('click', close);

  // These clicks must not reach the modal, or it would close.
  frame.addEventListener('click', (event) => event.stopPropagation());

  prevButton.addEventListener('click', (event) => {
    event.stopPropagation();
    show(current - 1);
  });

  nextButton.addEventListener('click', (event) => {
    event.stopPropagation();
    show(current + 1);
  });

  document.addEventListener('keydown', (event) => {
    if (!modal.classList.contains('open')) return;

    switch (event.key) {
      case 'Escape':
        close();
        break;
      case 'ArrowLeft':
        show(current - 1);
        break;
      case 'ArrowRight':
        show(current + 1);
        break;
    }
  });

  return open;
}
