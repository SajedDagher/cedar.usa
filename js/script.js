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
  window.addEventListener("scroll", function () {
    const nav = document.querySelector(".hero-nav");
    if (window.scrollY > window.innerHeight - 100) {
      nav.classList.add("scrolled-nav");
    } else {
      nav.classList.remove("scrolled-nav");
    }
  });
  const logos = document.querySelectorAll('.company-logos-grid .company-box');
  let currentIndex = 0;

  function showNextLogo() {
    logos.forEach((logo) => logo.classList.remove('active'));
    logos[currentIndex].classList.add('active');
    currentIndex = (currentIndex + 1) % logos.length;
  }
  showNextLogo();
  setInterval(showNextLogo, 3000);


  