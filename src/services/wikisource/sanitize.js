/**
 * Очистка HTML страницы Викитеки перед показом в читалке.
 * Чужой HTML никогда не вставляется как есть: страница разбирается DOMParser'ом (он не выполняет
 * скрипты и не грузит картинки), а результат собирается заново из короткого списка тегов
 * без единого атрибута. Всё, чего нет в списке, либо разворачивается (остаётся только текст),
 * либо выбрасывается целиком вместе с содержимым.
 */

export const WIKI_ORIGIN = 'https://ru.wikisource.org';

/** Теги, которые переносятся как есть (без атрибутов). */
const ALLOWED = new Set([
  'p', 'h2', 'h3', 'h4', 'ul', 'ol', 'li', 'blockquote', 'b', 'strong', 'i', 'em', 'br',
  'table', 'thead', 'tbody', 'tr', 'td', 'th', 'sup', 'sub',
]); // prettier-ignore

/** Заголовки, которых нет в списке, приводим к ближайшему разрешённому: h1 занят названием главы. */
const RENAME = { h1: 'h2', h5: 'h4', h6: 'h4', dd: 'blockquote' };

/** Выбрасываются вместе с содержимым: код, стили, медиа, формы и служебные блоки. */
const DROP_TAGS = new Set([
  'script', 'style', 'noscript', 'template', 'iframe', 'object', 'embed', 'img', 'svg', 'math',
  'video', 'audio', 'source', 'picture', 'canvas', 'form', 'input', 'button', 'select', 'textarea',
  'link', 'meta', 'base', 'head', 'title',
]); // prettier-ignore

/**
 * Навигация шаблонов («← Глава 8 | Глава 10 →»), оглавление вики (его ссылки ведут на якоря,
 * которых в читалке нет), скрытые служебные блоки и кнопки правки.
 * Это не текст книги: в читалке они превратились бы в обрывки строк.
 */
const NOISE = [
  '.ws-noexport', '.noprint', '.mw-editsection', '#headertemplate', '.headertemplate', '.metadata',
  '.navbox', '.mw-empty-elt', '#toc', '.toc', '.mw-toc', '[style*="display:none"]', '[style*="display: none"]',
].join(','); // prettier-ignore

const MAX_NODES = 50000; // защита от огромной страницы: дальше текст обрезается

/**
 * Внутренняя ссылка вики «/wiki/…» → абсолютный адрес Викитеки; всё прочее (внешние сайты,
 * javascript:, якоря сносок, «//чужой.домен») — null, и ссылка становится обычным текстом.
 */
export function wikiLink(href) {
  if (typeof href !== 'string' || !href.startsWith('/wiki/')) return null;
  try {
    const url = new URL(href, WIKI_ORIGIN);
    return url.origin === WIKI_ORIGIN && url.pathname.startsWith('/wiki/') ? url.href : null;
  } catch {
    return null;
  }
}

function copyLink(source, out, doc, budget) {
  const href = wikiLink(source.getAttribute('href'));
  if (!href) return copyChildren(source, out, doc, budget);
  const a = doc.createElement('a');
  a.setAttribute('href', href);
  a.setAttribute('target', '_blank');
  a.setAttribute('rel', 'noopener noreferrer');
  out.appendChild(a);
  copyChildren(source, a, doc, budget);
}

function copyNode(node, out, doc, budget) {
  if (budget.left-- <= 0) return;
  if (node.nodeType === 3) {
    out.appendChild(doc.createTextNode(node.nodeValue));
    return;
  }
  if (node.nodeType !== 1) return; // комментарии и прочее
  const tag = node.localName;
  if (DROP_TAGS.has(tag) || node.matches(NOISE)) return;
  if (tag === 'a') {
    copyLink(node, out, doc, budget);
    return;
  }
  const name = RENAME[tag] || tag;
  if (!ALLOWED.has(name)) {
    copyChildren(node, out, doc, budget); // div, span, font, section… — остаётся содержимое
    return;
  }
  const el = doc.createElement(name);
  out.appendChild(el);
  copyChildren(node, el, doc, budget);
}

function copyChildren(source, out, doc, budget) {
  for (const child of source.childNodes) copyNode(child, out, doc, budget);
}

/** Пустые абзацы и обёртки после чистки — визуальные дыры в тексте. */
function dropEmpty(root) {
  root.querySelectorAll('p, li, h2, h3, h4, blockquote, b, strong, i, em, sup, sub').forEach((el) => {
    if (!el.textContent.trim() && !el.querySelector('br, table')) el.remove();
  });
}

/**
 * @param {string} html HTML страницы из action=parse
 * @returns {string} безопасная разметка: только теги из списка, у ссылок — href на Викитеку
 */
export function sanitizeWikiHtml(html) {
  const source = new DOMParser().parseFromString(String(html || ''), 'text/html');
  const doc = document.implementation.createHTMLDocument('');
  const root = doc.createElement('div');
  copyChildren(source.body, root, doc, { left: MAX_NODES });
  dropEmpty(root);
  return root.innerHTML.trim();
}
