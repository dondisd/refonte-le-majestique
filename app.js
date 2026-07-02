// Barre d'action mobile : apparaît quand le hero sort de l'écran
const hero = document.querySelector('.hero');
const bar = document.querySelector('.action-bar');
if (hero && bar && 'IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    bar.classList.toggle('visible', !entry.isIntersecting);
  }, { threshold: 0.15 }).observe(hero);
}
