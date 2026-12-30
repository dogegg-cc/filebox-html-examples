import { media } from './media.mjs';
const $ = (id) => document.getElementById(id);
const report = { local: {}, playback: {}, network: {} };
const results = report.local;

function summary() {
  const rows = Object.values(results);
  const ok = rows.filter((o) => o.state === 'pass').length;
  const done = rows.every((o) => o.state !== 'running');
  $('counter').textContent = done
    ? ok + ' / ' + rows.length + t(' passed')
    : t('Checking…');
  $('counter').dataset.state = !done ? '' : ok === rows.length ? 'pass' : 'fail';
}
async function check(name, test) {
  const li = document.createElement('li'),
    key = document.createElement('b'),
    out = document.createElement('span');
  function draw() {
    key.textContent = t(name);
    out.textContent = results[name].message;
    summary();
  }
  window.addEventListener('demo:language', draw);
  li.append(key, out);
  $('items').append(li);
  function show(state, message) {
    results[name] = {
      state,
      get message() {
        return t(message);
      },
    };
    out.dataset.state = state;
    draw();
  }
  show('running', 'Checking');
  try {
    show('pass', await test());
  } catch (error) {
    show('fail', error.message || t('Check failed'));
  }
}
$('gate').hidden = true;
$('lab').hidden = false;
check('Stylesheet', () => {
  if (getComputedStyle(document.documentElement).getPropertyValue('--css-ok').trim() !== '1')
    throw Error(t('CSS not applied'));
  return 'lab.css';
});
check('Classic script', () => {
  if (!window.fileBoxClassic?.loaded) throw Error(t('Script did not run'));
  return window.fileBoxClassic.path;
});
check('ES modules', () => 'main.js + media.mjs');
for (const [id, key] of [
  ['mark', 'SVG icon'],
  ['lake', 'PNG image'],
]) {
  check(key, async () => {
    const img = $(id);
    try {
      await img.decode();
    } catch {
      throw Error(t('Image decoding failed'));
    }
    if (!img.naturalWidth || !img.naturalHeight) throw Error(t('Invalid dimensions'));
    return id === 'lake' ? img.naturalWidth + ' × ' + img.naturalHeight : 'peak.svg';
  });
}
media(report.playback, check);
check('Dynamic import', async () => {
  const network = await import('./network.js');
  network.wireNetwork(report.network);
  return 'network.js';
});
// Preload linked pages to include them in the local access report.
check('Preload pages', async () => {
  const r = await fetch('./next.html');
  if (!r.ok || !(await r.text()).includes('id="second-page"'))
    throw Error(t('Page two unavailable'));
  for (const path of ['./tools.html', './upload.html']) {
    const page = await fetch(path);
    if (!page.ok) throw Error(t('Cannot read ') + path);
  }
  return 'next · tools · upload';
});
$('export').onclick = () => {
  const data = { createdAt: new Date().toISOString(), ...report };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  const url = URL.createObjectURL(blob);
  a.href = url;
  a.download = 'FileBox-report.json';
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 120000);
};
