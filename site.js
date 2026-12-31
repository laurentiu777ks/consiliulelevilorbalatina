const menuButton = document.getElementById('menuBtn');
const navigation = document.getElementById('mainNav');
const header = document.getElementById('top-bar');
const mobileViewport = window.matchMedia('(max-width: 800px)');

function setMenuOpen(isOpen) {
  navigation.classList.toggle('open', isOpen);
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Închide meniul' : 'Deschide meniul');
}

menuButton.addEventListener('click', () => setMenuOpen(!navigation.classList.contains('open')));
navigation.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => setMenuOpen(false));
});
header.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    setMenuOpen(false);
    menuButton.focus();
  }
});
document.addEventListener('click', event => {
  if (navigation.classList.contains('open') && !header.contains(event.target)) {
    setMenuOpen(false);
  }
});
mobileViewport.addEventListener('change', () => setMenuOpen(false));

function updateHeaderShadow() {
  header.classList.toggle('scrolled', window.scrollY > 10);
}

updateHeaderShadow();
window.addEventListener('scroll', updateHeaderShadow, { passive: true });

document.getElementById('year').textContent = new Date().getFullYear();
