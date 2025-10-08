window.addEventListener('load', () => {
    if (window.location.hash === '#services') {
      window.history.replaceState(null, null, window.location.pathname);
      window.scrollTo(0, 0);
    }
  });
  document.querySelector('a[href="#services"]').addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector('#services').scrollIntoView({ behavior: 'smooth' });
  });
window.addEventListener('load', () => {
  if (window.location.hash) {
    window.history.replaceState(null, null, window.location.pathname);
    window.scrollTo(0, 0);
  }
});
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

  