import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');
const { common, pages } = JSON.parse(read('locales/zh-Hans.json'));
const runtime = read('scripts/i18n.js').trim().replace(/^./gm, '      $&');
const check = process.argv.includes('--check');
const start = '    <!-- locale:start -->';
const end = '    <!-- locale:end -->';
const placeholders = (text) => (text.match(/\{\w+\}/g) || []).sort().join();

// Use ASCII JSON for the inert translation block. Source text lives in the locale catalog.
function encode(data) {
  return JSON.stringify(data).replace(/[<>&\u0080-\uFFFF]/g, (ch) =>
    '\\u' + ch.charCodeAt(0).toString(16).padStart(4, '0'),
  );
}

let count = 0;
for (const entry of readdirSync(new URL('examples/', root), { recursive: true })) {
  const name = entry.replaceAll('\\', '/');
  if (!/\.(html|m?js|css|json|svg)$/.test(name)) continue;
  const file = 'examples/' + name;
  const source = read(file);
  if (/\p{Script=Han}/u.test(source)) throw new Error('Move Chinese text to the catalog in ' + file);
  if (!name.endsWith('.html')) continue;
  const from = source.indexOf(start);
  const to = source.indexOf(end);
  if (from < 0 || to < from || !pages[name]) throw new Error('Missing locale block or catalog for ' + file);
  const messages = { ...common, ...pages[name] };
  for (const [key, text] of Object.entries(messages)) {
    if (!key || !text || placeholders(key) !== placeholders(text)) {
      throw new Error('Invalid translation for ' + name + ' / ' + key);
    }
  }
  const block = [
    start,
    '    <!-- Generated from locales/zh-Hans.json and scripts/i18n.js. -->',
    '    <script type="application/json" id="messages-zh-Hans">',
    '      ' + encode(messages),
    '    </script>',
    '    <script>',
    runtime,
    '    </script>',
    '',
  ].join('\n');
  const updated = source.slice(0, from) + block + source.slice(to);
  if (source !== updated) {
    if (check) throw new Error('Run node scripts/sync-locales.mjs to update ' + file);
    writeFileSync(new URL(file, root), updated);
  }
  count++;
}
if (count !== Object.keys(pages).length) throw new Error('Unexpected locale catalog entries');
console.log((check ? 'Checked ' : 'Synced ') + count + ' bilingual pages.');
