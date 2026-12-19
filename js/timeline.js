import { createElement } from './utils.js';

//biografiis wlebi, dacherisas ixsneba da ixureba
export function setupTimeline() {
  const timeline = document.querySelector('.timeline');
  if (!timeline) return;

  const toggleAll = document.getElementById('toggleAll');
  const items = timeline.children;
  const openItems = timeline.getElementsByClassName('open'); //live, tviton axldeba

  //tito sataurshi ghilaks vsvam da teqsts vmalav
  for (let i = 0; i < items.length; i++) {
    const heading = items[i].querySelector('h3');
    const button = createElement(
      'button',
      'timeline-toggle',
      heading.textContent
    );

    heading.textContent = '';
    heading.append(button);
    heading.nextElementSibling.hidden = true;
  }

  //ert wels xsnis an xuravs
  function setItem(item, isOpen) {
    item.classList.toggle('open', isOpen);
    item.querySelector('p').hidden = !isOpen;
    item.querySelector('button').setAttribute('aria-expanded', isOpen);

    const allOpen = openItems.length === items.length;
    toggleAll.textContent = allOpen ? 'Close all' : 'Open all';
  }

  //erti listener mtel siaze, delegation
  timeline.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;

    const item = button.parentElement.parentElement; //ghilakidan h3, mere li
    setItem(item, !item.classList.contains('open'));
  });

  //tu yvela ghia ar aris xsnis, tu aris xuravs
  toggleAll.addEventListener('click', () => {
    const shouldOpen = openItems.length < items.length;
    for (const item of items) {
      setItem(item, shouldOpen);
    }
  });

  //tavidan mxolod pirveli weli ghiaa
  for (const item of items) {
    setItem(item, item === timeline.firstElementChild);
  }
}
