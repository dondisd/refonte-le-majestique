// Barre d'action mobile : apparaît quand le hero sort de l'écran
const hero = document.querySelector('.hero');
const bar = document.querySelector('.action-bar');
if (hero && bar && 'IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    bar.classList.toggle('visible', !entry.isIntersecting);
  }, { threshold: 0.15 }).observe(hero);
}

// Reveals au scroll (une seule fois par élément)
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add(e.target.hasAttribute('data-reveal-group') ? 'revealed-group' : 'revealed');
        io.unobserve(e.target);
      }
    }
  }, { threshold: 0.18, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('[data-reveal], [data-reveal-group]').forEach(el => io.observe(el));
} else {
  document.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('revealed'));
  document.querySelectorAll('[data-reveal-group]').forEach(el => el.classList.add('revealed-group'));
}
