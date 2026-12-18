export function setupNav() {
  const toggle = document.querySelector('.nav-toggle');
  const list = document.querySelector('.nav-list');
  if (!toggle || !list) return;

  function setOpen(isOpen) {
    list.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  }

  toggle.addEventListener('click', () => {
    setOpen(!list.classList.contains('open'));
  });

  // Capturing phase (third argument `true`): this runs on the way DOWN,
  // before any inner handler can call stopPropagation(), so a click
  // anywhere outside the menu always closes it.
  document.addEventListener(
    'click',
    (event) => {
      const insideMenu = event.target.closest('nav, .nav-toggle');
      if (!insideMenu) setOpen(false);
    },
    true
  );

  // Some servers (for example `npx serve`) open gallery.html as /gallery,
  // so the ".html" ending is removed before comparing.
  const withoutEnding = (path) => path.replace('.html', '');
  const page = withoutEnding(location.pathname.split('/').pop()) || 'index';

  list.querySelectorAll('a').forEach((link) => {
    if (withoutEnding(link.getAttribute('href')) === page) {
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
