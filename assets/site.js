const root = document.documentElement;
if (root.dataset.view === 'v2') {
  for (const link of document.querySelectorAll('a[data-plain-href]')) {
    link.href = link.dataset.plainHref;
  }
}
const themeButton = document.querySelector('.switch');
const updateButton = () => {
  const dark = root.dataset.theme === 'dark';
  const label = dark ? themeButton.dataset.light : themeButton.dataset.dark;
  themeButton.title = label;
  themeButton.setAttribute('aria-label', label);
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue('--paper').trim();
};
themeButton.hidden = false;
updateButton();
themeButton.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  updateButton();
  try { localStorage.setItem(journalThemeKey, root.dataset.theme); } catch {}
});

const sprite = document.querySelector('.sprite');
if (sprite) {
  const orange = sprite.querySelector('.orange');
  const pink = sprite.querySelector('.pink');
  sprite.disabled = false;
  sprite.addEventListener('click', () => {
    orange.hidden = !orange.hidden;
    pink.hidden = !orange.hidden;
    sprite.setAttribute('aria-label', orange.hidden ? sprite.dataset.orange : sprite.dataset.peach);
  });
}

const search = document.querySelector('.search');
if (search) {
  const input = search.querySelector('input');
  const rows = [...document.querySelectorAll('.entry')];
  const noMatch = document.querySelector('.no-match');
  const filter = () => {
    const term = input.value.trim().toLowerCase();
    for (const row of rows) {
      row.hidden = !row.querySelector('span').textContent.toLowerCase().includes(term);
    }
    noMatch.hidden = rows.some(row => !row.hidden);
  };
  search.hidden = false;
  input.addEventListener('input', filter);
  window.addEventListener('pageshow', filter);
}
