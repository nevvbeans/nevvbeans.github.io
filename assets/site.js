const root = document.documentElement;
const themeButton = document.querySelector('.switch');
const updateButton = () => {
  const dark = root.dataset.theme === 'dark';
  const label = dark ? '切换浅色模式' : '切换深色模式';
  themeButton.title = label;
  themeButton.setAttribute('aria-label', label);
  document.querySelector('meta[name="theme-color"]').content = dark ? '#0b1525' : '#faf9f5';
};
themeButton.hidden = false;
updateButton();
themeButton.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  updateButton();
  try { localStorage.setItem('journal-theme', root.dataset.theme); } catch {}
});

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
