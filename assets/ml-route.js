(() => {
  const page = document.querySelector('.ml-index');
  const controls = page?.querySelector('.ml-scale');
  if (!controls) return;
  const key = 'ml-outline-size';
  function showLastTry() {
    const tag = page.querySelector('[data-last-try]');
    if (!tag) return;
    tag.hidden = true;
    try {
      const result = JSON.parse(localStorage.getItem('ml-reader-01-v1'));
      if (!Number.isInteger(result?.score) || result.score < 0 || result.score > 100) return;
      const en = document.documentElement.lang === 'en';
      tag.textContent = (en ? 'Last run ' : '上次试跑 ') + result.score + '/100';
      tag.hidden = false;
    } catch {}
  }
  showLastTry();
  window.addEventListener('pageshow', showLastTry);
  window.addEventListener('storage', showLastTry);
  const levels = [90, 100, 110, 120, 130];
  let index = 1;
  try {
    const saved = Number(localStorage.getItem(key));
    if (levels.includes(saved)) index = levels.indexOf(saved);
  } catch {}
  function update() {
    page.style.setProperty('--ml-scale', levels[index] / 100);
    controls.querySelector('span').textContent = levels[index] + '%';
    controls.querySelector('[data-step="-1"]').disabled = index === 0;
    controls.querySelector('[data-step="1"]').disabled = index === levels.length - 1;
  }
  for (const button of controls.querySelectorAll('button')) {
    button.addEventListener('click', () => {
      const step = Number(button.dataset.step);
      index = step ? Math.max(0, Math.min(index + step, levels.length - 1)) : 1;
      update();
      try { localStorage.setItem(key, levels[index]); } catch {}
    });
  }
  update();
  controls.hidden = false;
})();
