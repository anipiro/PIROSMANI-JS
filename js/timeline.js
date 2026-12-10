// Biography timeline: each year can be opened and closed (lecture 3: DOM).

export function setupTimeline() {
  const timeline = document.querySelector('.timeline');
  if (!timeline) return;

  const toggleAll = document.getElementById('toggleAll');

  // getElementsByClassName returns a LIVE collection: it always shows the
  // current elements with that class, even ones added later.
  const openItems = timeline.getElementsByClassName('open');

  // Classic for loop over the <li> children.
  for (let i = 0; i < timeline.children.length; i++) {
    const item = timeline.children[i];
    const heading = item.querySelector('h3');

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'timeline-toggle';
    button.textContent = heading.textContent;
    button.setAttribute('aria-expanded', 'false');

    heading.textContent = '';
    heading.append(button);

    // The text <p> is the element right after the heading.
    heading.nextElementSibling.hidden = true;
  }

  function setItem(item, isOpen) {
    item.classList.toggle('open', isOpen);
    item
      .querySelector('.timeline-toggle')
      .setAttribute('aria-expanded', String(isOpen));
    item.querySelector('p').hidden = !isOpen;
  }

  function updateToggleAll() {
    const allOpen = openItems.length === timeline.children.length;
    toggleAll.textContent = allOpen ? 'Close all' : 'Open all';
  }

  timeline.addEventListener('click', (event) => {
    const button = event.target.closest('.timeline-toggle');
    if (!button) return;

    // Walk up the tree: button -> h3 -> li.
    const item = button.parentElement.parentElement;
    setItem(item, !item.classList.contains('open'));
    updateToggleAll();
  });

  toggleAll.addEventListener('click', () => {
    const openThem = openItems.length < timeline.children.length;
    for (const item of timeline.children) setItem(item, openThem);
    updateToggleAll();
  });

  // Open the first year so the visitor sees how it works.
  setItem(timeline.firstElementChild, true);
  updateToggleAll();
}
