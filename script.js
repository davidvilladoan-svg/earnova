const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const cards = [...document.querySelectorAll('.job-card')];
const noResults = document.getElementById('noResults');

function filterCards() {
  const term = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  let visible = 0;
  cards.forEach(card => {
    const matchesText = (card.dataset.search + ' ' + card.textContent).toLowerCase().includes(term);
    const matchesCategory = category === 'all' || card.dataset.category === category;
    const show = matchesText && matchesCategory;
    card.hidden = !show;
    if (show) visible++;
  });
  noResults.hidden = visible !== 0;
}
searchInput.addEventListener('input', filterCards);
categoryFilter.addEventListener('change', filterCards);

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();