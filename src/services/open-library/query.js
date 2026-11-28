/**
 * Сборка параметра q для search.json.
 * Фильтры (язык, годы, доступ) кладутся внутрь q, а не отдельными параметрами адреса:
 * по документации Open Library параметр language только влияет на ранжирование и ничего не отсеивает.
 */
const MAX_TERM_LENGTH = 150;

/** Спецсимволы синтаксиса Solr из ввода пользователя ломают запрос — заменяем их пробелами. */
export function sanitizeTerm(value) {
  return String(value || '')
    .replace(/[+\-&|!(){}[\]^"~*?:\\/]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_TERM_LENGTH);
}

const quoted = (value) => '"' + sanitizeTerm(value) + '"';

export function buildQuery(params) {
  const parts = [];
  const text = sanitizeTerm(params.q);
  if (text) parts.push(text);
  if (sanitizeTerm(params.title)) parts.push('title:' + quoted(params.title));
  if (sanitizeTerm(params.author)) parts.push('author:' + quoted(params.author));
  []
    .concat(params.subject || [])
    .filter((s) => sanitizeTerm(s))
    .forEach((s) => parts.push('subject:' + quoted(s)));
  if (/^[a-z]{3}$/.test(params.language || '')) parts.push('language:' + params.language);
  if (params.fullOnly) parts.push('ebook_access:public');
  const from = Number.isInteger(params.yearFrom) ? params.yearFrom : null;
  const to = Number.isInteger(params.yearTo) ? params.yearTo : null;
  if (from !== null || to !== null) parts.push(`first_publish_year:[${from ?? '*'} TO ${to ?? '*'}]`);
  return parts.join(' ');
}
