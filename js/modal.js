import { loadImage } from './utils.js';

// setupModal returns the `open` function. `open`, `show` and `close` are
// closures: they keep using `items` and `current` from this scope.
export function setupModal(onShow = () => {}) {
  const modal = document.getElementById('modal');
  const frame = modal.querySelector('.modal-frame');
  const image = modal.querySelector('img');
  const caption = modal.querySelector('.modal-caption');
  const closeButton = modal.querySelector('.modal-close');
  const prevButton = modal.querySelector('.modal-prev');
  const nextButton = modal.querySelector('.modal-next');

  let items = [];
  let current = 0;
  let opener = null;

  function show(index) {
    current = (index + items.length) % items.length;
    const painting = items[current];

    image.src = painting.image;
    image.alt = painting.alt;
    caption.textContent = painting.caption;
    onShow(painting);

    // Load the next picture in the background so "next" feels instant.
    const next = items[(current + 1) % items.length];
    loadImage(next.image)
      .then(() => console.debug(`Preloaded ${next.title}`))
      .catch((error) => console.warn(error.message));
  }

  function open(list, index) {
    if (list.length === 0 || index < 0) return;

    opener = document.activeElement;
    items = list;
    show(index);
    modal.classList.add('open');
    document.body.classList.add('no-scroll');
    closeButton.focus();
  }

  function close() {
    modal.classList.remove('open');
    document.body.classList.remove('no-scroll');
    opener?.focus(); // give focus back to the card that opened it
  }

  closeButton.addEventListener('click', close);
  prevButton.addEventListener('click', () => show(current - 1));
  nextButton.addEventListener('click', () => show(current + 1));

  // A click on the dark background closes the viewer...
  modal.addEventListener('click', close);

  // ...but a click on the picture must not. stopPropagation stops the click
  // here, so it never bubbles up to the modal's listener above.
  frame.addEventListener('click', (event) => event.stopPropagation());
  [prevButton, nextButton, closeButton].forEach((button) =>
    button.addEventListener('click', (event) => event.stopPropagation())
  );

  // When someone copies the caption, add where it came from.
  caption.addEventListener('copy', (event) => {
    const selected = document.getSelection().toString();
    event.clipboardData.setData(
      'text/plain',
      `${selected}\n— Niko Pirosmani (public domain)`
    );
    event.preventDefault();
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
