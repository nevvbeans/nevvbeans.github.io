(() => {
  const demo = document.getElementById('ink-demo');
  if (!demo) return;
  const pairs = [...demo.querySelectorAll('.ink-pair')];
  if (pairs.length < 2) return;
  let current = 0;
  demo.querySelector('figcaption').hidden = false;
  demo.querySelector('[data-sample-next]').addEventListener('click', () => {
    pairs[current].hidden = true;
    current = (current + 1) % pairs.length;
    pairs[current].hidden = false;
    demo.querySelector('[data-pair]').textContent = current + 1;
  });
})();
