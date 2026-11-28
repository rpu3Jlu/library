/*
 * Всё, что пришло извне (Open Library, данные фонда, ввод пользователя), попадает в HTML
 * только через эти функции: так шаблонные строки не становятся дырой для XSS.
 */
const HTML_ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;', '`': '&#96;' };

export function escapeHtml(value) {
  if (value === null || value === undefined) return '';
  return String(value).replace(/[&<>"'`]/g, (ch) => HTML_ESCAPES[ch]);
}

const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * Подсвечивает слова запроса в тексте Open Library.
 * Текст режется по совпадениям до экранирования, поэтому <mark> не может разорвать сущность вроде &amp;.
 */
export function highlight(text, query) {
  const raw = String(text ?? '');
  const words = String(query || '')
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => w.length > 1)
    .map(escapeRegExp);
  if (!words.length) return escapeHtml(raw);
  const re = new RegExp('(' + words.join('|') + ')', 'gi');
  return raw
    .split(re)
    .map((part, i) => (i % 2 ? '<mark>' + escapeHtml(part) + '</mark>' : escapeHtml(part)))
    .join('');
}
