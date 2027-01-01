(() => {
  const lab = document.getElementById('orders');
  if (!lab) return;
  const en = document.documentElement.lang === 'en';
  const strings = (zh, english) => en ? english : zh;
  const $ = selector => lab.querySelector(selector);
  const rows = [...lab.querySelectorAll('.order-row')];
  const tabs = [...lab.querySelectorAll('[data-km]')];
  const slider = $('#order-time');
  const reveal = $('.order-reveal');
  const score = $('#order-score');
  const past = {1: [7, 9, 11], 3: [12, 14, 22], 5: [18, 24, 27]};
  const limit = 15;
  const category = late => late ? strings('超时', 'Late') : strings('准时', 'On time');
  const minutes = n => Number(n.toFixed(2)) + strings(' 分钟', ' min');
  let km = 3;

  // Each group has three observations, so the vote can never be tied.
  function fit(times) {
    const votes = times.filter(t => t > limit).length;
    const mean = times.reduce((sum, t) => sum + t, 0) / times.length;
    return { late: votes >= 2, votes: Math.max(votes, 3 - votes), mean };
  }

  function evaluate(prediction) {
    // These three held-out observations never enter fit().
    const actual = {1: 8, 3: 17, 5: 25}[km];
    const correct = prediction.late === (actual > limit);
    const error = minutes(Math.abs(prediction.mean - actual));
    score.textContent = en
      ? `Actual time: ${minutes(actual)}. Classification was ${correct ? 'correct' : 'wrong'}. Absolute error: ${error}.`
      : `实际用了 ${minutes(actual)}，${category(actual > limit)}。分类猜${correct ? '对' : '错'}了，回归的绝对误差是 ${error}。`;
  }

  function render() {
    const times = [...past[km]];
    times[1] = Number(slider.value);
    slider.setAttribute('aria-valuetext', minutes(times[1]));
    rows.forEach((row, i) => {
      const late = times[i] > limit;
      row.toggleAttribute('data-late', late);
      row.querySelector('i').style.width = times[i] * 100 / 30 + '%';
      row.querySelector('[data-time]').textContent = times[i];
      row.querySelector('[data-status]').textContent = category(late);
    });
    const prediction = fit(times);
    const label = category(prediction.late);
    $('[data-category]').textContent = label;
    $('[data-votes]').textContent = en
      ? `${prediction.votes} of 3 ${label.toLowerCase()}`
      : `3 单里有 ${prediction.votes} 单${label}`;
    $('[data-estimate]').textContent = minutes(prediction.mean);
    $('[data-sum]').textContent = '(' + times.join(' + ') + ') ÷ 3';
    if (!score.hidden) evaluate(prediction);
  }

  function select(distance) {
    km = distance;
    slider.value = past[km][1];
    for (const tab of tabs) tab.setAttribute('aria-pressed', String(Number(tab.dataset.km) === km));
    score.hidden = true;
    reveal.setAttribute('aria-expanded', 'false');
    reveal.textContent = strings('揭晓新订单的实际用时', 'Check the new order');
    render();
  }

  for (const tab of tabs) {
    tab.addEventListener('click', () => {
      if (Number(tab.dataset.km) !== km) select(Number(tab.dataset.km));
    });
  }
  $('[data-reset]').addEventListener('click', () => select(3));
  slider.addEventListener('input', render);
  reveal.addEventListener('click', () => {
    score.hidden = !score.hidden;
    reveal.setAttribute('aria-expanded', String(!score.hidden));
    reveal.textContent = score.hidden ? strings('揭晓新订单的实际用时', 'Check the new order') : strings('隐藏实际用时', 'Hide actual time');
    render();
  });
  select(3);
  $('[data-static-distance]').hidden = true;
  for (const control of [$('.order-tabs'), $('.order-edit'), reveal, $('#order-tip')]) control.hidden = false;
})();
