// Reuse the initial requests and allow manual retries.
export function wireNetwork(report) {
  const { first, run } = window.labNetwork;
  const buttons = [...document.querySelectorAll('[data-case]')];
  const all = document.querySelector('#run');
  let clock;

  async function show(button, initial = false) {
    if (button.disabled) return;
    const key = button.dataset.case;
    const output = document.getElementById(key + 'Out');
    if (key === 'js') clearInterval(clock);
    all.disabled = button.disabled = true;
    output.dataset.state = 'running';
    output.textContent = t('请求中…', 'Requesting…');
    report[key] = { state: 'running' };
    try {
      const result = await (initial ? first[key] : run(key));
      report[key] = result;
      output.dataset.state = result.state;
      if (key === 'js' && result.state === 'pass' && !result.policyBlocked) {
        const tick = () => {
          output.textContent =
            t('执行成功 · ', 'Running · ') + window.dayjs().format('HH:mm:ss') + ' · ' + result.elapsed;
        };
        tick();
        clock = setInterval(tick, 1000);
      } else {
        output.textContent = result.message + ' · ' + result.elapsed;
      }
    } finally {
      button.textContent = output.dataset.state === 'pass' ? t('重测', 'Retest') : t('重试', 'Retry');
      button.disabled = false;
      all.disabled = buttons.some((b) => b.disabled);
    }
  }

  window.addEventListener('demo:language', () => {
    for (const button of buttons) {
      const key = button.dataset.case;
      const result = report[key];
      if (!result) continue;
      const output = document.getElementById(key + 'Out');
      if (result.state === 'running') {
        output.textContent = t('请求中…', 'Requesting…');
        continue;
      }
      if (key !== 'js' || result.state !== 'pass' || result.policyBlocked)
        output.textContent = result.message + ' · ' + result.elapsed;
      button.textContent = result.state === 'pass' ? t('重测', 'Retest') : t('重试', 'Retry');
    }
  });
  for (const button of buttons) {
    button.onclick = () => show(button);
    show(button, true);
  }
  all.onclick = () => buttons.forEach((button) => show(button));
}
