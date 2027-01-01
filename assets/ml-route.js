(() => {
  const page = document.querySelector('.ml-index');
  const controls = page?.querySelector('.ml-scale');
  if (!controls) return;
  const key = 'ml-outline-size';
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
