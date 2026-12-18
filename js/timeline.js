import { createElement } from './utils.js';

export function setupTimeline() {
  const timeline = document.querySelector('.timeline');
  if (!timeline) return;

  const toggleAll = document.getElementById('toggleAll');
  const items = timeline.children;
  const openItems = timeline.getElementsByClassName('open'); // live collection

  // Put a button inside every heading and hide the text under it.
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

  function setItem(item, isOpen) {
    item.classList.toggle('open', isOpen);
    item.querySelector('p').hidden = !isOpen;
    item.querySelector('button').setAttribute('aria-expanded', isOpen);

    const allOpen = openItems.length === items.length;
    toggleAll.textContent = allOpen ? 'Close all' : 'Open all';
  }

  timeline.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;

    const item = button.parentElement.parentElement; // button -> h3 -> li
    setItem(item, !item.classList.contains('open'));
  });

  toggleAll.addEventListener('click', () => {
    const shouldOpen = openItems.length < items.length;
    for (const item of items) {
      setItem(item, shouldOpen);
    }
  });

  for (const item of items) {
    setItem(item, item === timeline.firstElementChild);
  }
}
