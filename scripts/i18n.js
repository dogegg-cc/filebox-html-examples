// Embedded by scripts/sync-locales.mjs so even standalone pages can switch languages offline.
const { t, setMessage } = (() => {
  const language = document.getElementById('language');
  const preference = 'filebox.examples.language';
  const translations = JSON.parse(document.getElementById('messages-zh-Hans').textContent);
  const labels = new Map();
  const attributes = [];

  function t(english, values) {
    const text = document.documentElement.lang === 'zh-CN' && Object.hasOwn(translations, english)
      ? translations[english] : english;
    if (!values) return text;
    return text.replace(/\{(\w+)\}/g, (match, key) => Object.hasOwn(values, key) ? values[key] : match);
  }

  // Retain the message and its arguments, never repeat the action to translate its result.
  function setMessage(node, english, values) {
    labels.set(node, { english, values });
    node.textContent = t(english, values);
  }

  for (const node of document.querySelectorAll('[data-i18n]')) {
    labels.set(node, { english: node.textContent.trim().replace(/\s+/g, ' ') });
  }
  for (const [name, attr] of [['alt', 'alt'], ['label', 'aria-label']]) {
    for (const node of document.querySelectorAll('[data-i18n-' + name + ']')) {
      attributes.push({ node, attr, english: node.getAttribute(attr) });
    }
  }

  function applyLanguage() {
    const locale = language.value === 'auto'
      ? window.FileBox?.env?.language || navigator.language
      : language.value;
    document.documentElement.lang = /^zh/i.test(locale) ? 'zh-CN' : 'en';
    for (const [node, { english, values }] of labels) node.textContent = t(english, values);
    for (const { node, attr, english } of attributes) node.setAttribute(attr, t(english));
    window.dispatchEvent(new Event('demo:language'));
  }

  try {
    const saved = localStorage.getItem(preference);
    if (saved === 'en' || saved === 'zh') language.value = saved;
  } catch {
    // Keep following the environment when storage is unavailable.
  }
  language.onchange = () => {
    try {
      localStorage.setItem(preference, language.value);
    } catch {
      // Apply the selection for this visit.
    }
    applyLanguage();
  };
  window.addEventListener('filebox:envchange', applyLanguage);
  applyLanguage();
  return { t, setMessage };
})();
