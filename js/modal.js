import { loadImage } from './utils.js';

//didi naxatis panjara, abrunebs open funqcias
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
    //bolo naxatidan isev pirveli brundeba
    current = (index + paintings.length) % paintings.length;
    const painting = paintings[current];

    image.src = painting.image;
    image.alt = painting.alt;
    caption.textContent = painting.caption;
    onShow(painting);

    //shemdegi potos chatvirtva adre
    const next = paintings[(current + 1) % paintings.length];
    loadImage(next.image).catch((error) => console.warn(error.message));
  }

  //xsnis panjaras, list aris naxatebi da index romeli achvenos
  function open(list, index) {
    //vimaxsovreb ra iyo archeuli, rom daxurvisas iq davbrunde
    lastFocus = document.activeElement;
    paintings = list;
    show(index);
    modal.classList.add('open');
    document.body.classList.add('no-scroll'); //ukana gverdi aghar moisqrolos
    closeButton.focus();
  }

  function close() {
    modal.classList.remove('open');
    document.body.classList.remove('no-scroll');
    lastFocus?.focus(); //dzvel adgilas vbrundebi
  }

  //muq fonze an X-ze dacherisas ixureba
  modal.addEventListener('click', close);

  //naxatze dachera modalamde ar unda avides, torem daixureba
  frame.addEventListener('click', (event) => event.stopPropagation());

  prevButton.addEventListener('click', (event) => {
    event.stopPropagation();
    show(current - 1);
  });

  nextButton.addEventListener('click', (event) => {
    event.stopPropagation();
    show(current + 1);
  });

  //klaviatura: Escape xuravs, isrebi naxats cvlis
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
