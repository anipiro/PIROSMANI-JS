//mobiluris menu da aqtiuri linki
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

  //menius garet dacherisas ixureba, true nishnavs capturing fazas
  document.addEventListener(
    'click',
    (event) => {
      if (!event.target.closest('nav, .nav-toggle')) setOpen(false);
    },
    true
  );

  //vpoulob romel gverdze var da mag links vnishnav
  const file = location.pathname.split('/').pop();
  const page = file.replace('.html', '') || 'index';

  list.querySelectorAll('a').forEach((link) => {
    if (link.getAttribute('href') === page + '.html') {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });
}

//zemot asvlis ghilaki, 400px-is mere chndeba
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
