// Le menu reste accessible sans JavaScript. Le bouton le replie sur mobile.
const header = document.querySelector('.site-header');
const menu = document.querySelector('.menu-toggle');
const retour = document.querySelector('.back-top');
const progression = document.querySelector('.reading-progress');

function afficherMenu(ouvert) {
  header.classList.toggle('menu-open', ouvert);
  menu.setAttribute('aria-expanded', String(ouvert));
}

menu.hidden = false;
menu.addEventListener('click', () => afficherMenu(!header.classList.contains('menu-open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) afficherMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && header.classList.contains('menu-open')) {
    afficherMenu(false);
    menu.focus();
  }
});
header.addEventListener('focusout', event => {
  if (!header.contains(event.relatedTarget)) afficherMenu(false);
});
window.matchMedia('(max-width: 1020px)').addEventListener('change', () => afficherMenu(false));

// La barre représente la part de la page déjà parcourue.
function suivreLecture() {
  const hauteur = document.documentElement.scrollHeight - window.innerHeight;
  const part = hauteur > 0 ? window.scrollY / hauteur : 0;
  progression.style.transform = 'scaleX(' + part + ')';
  retour.hidden = window.scrollY < 380;
}

retour.addEventListener('click', () => {
  window.scrollTo(0, 0);
  header.querySelector('.brand').focus({ preventScroll: true });
});

window.addEventListener('scroll', suivreLecture);
window.addEventListener('resize', suivreLecture);
// Le filtre et les flux RSS peuvent aussi changer la hauteur du contenu.
new ResizeObserver(suivreLecture).observe(document.querySelector('main'));
suivreLecture();
