export function setupNav() {
  const toggle = document.querySelector('.nav-toggle');
  const list = document.querySelector('.nav-list');
  if (!toggle || !list) return;

  function setOpen(isOpen) {
    list.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', isOpen);
  }

  toggle.addEventListener('click', () => {
    setOpen(!list.classList.contains('open'));
  });

  // Close the menu on a click outside it. `true` means the capturing phase.
  document.addEventListener(
    'click',
    (event) => {
      if (!event.target.closest('nav, .nav-toggle')) setOpen(false);
    },
    true
  );

  // Mark the link of the current page.
  const file = location.pathname.split('/').pop();
  const page = file.replace('.html', '') || 'index';

  list.querySelectorAll('a').forEach((link) => {
    if (link.getAttribute('href') === page + '.html') {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });
}

export function setupToTop() {
  const button = document.getElementById('toTop');
  if (!button) return;

  window.addEventListener('scroll', () => {
    button.classList.toggle('show', window.scrollY > 400);
  });

  button.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
