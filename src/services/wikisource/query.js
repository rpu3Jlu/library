/**
 * Текст запроса к поиску русской Викитеки (CirrusSearch) из тех же параметров, что получает searchBooks.
 * Темы разделов сайта — английские строки Open Library («economics», «maritime law»): русская
 * Викитека на них отвечает случайными страницами, поэтому ищем только по тексту, который ввёл человек.
 */
import { sanitizeTerm } from '../open-library/query.js';

/** Викитека здесь только русская: при другом языке или годах издания честнее ничего не показать. */
function filtersFit(params) {
  if (params.language && params.language !== 'rus') return false;
  return !Number.isInteger(params.yearFrom) && !Number.isInteger(params.yearTo);
}

/** Есть ли в запросе текст пользователя — только тогда Викитека участвует в поиске «по всем источникам». */
export const hasUserText = (params = {}) =>
  [params.q, params.title, params.author].some((v) => sanitizeTerm(v));

/**
 * @returns {string} текст для srsearch; пустая строка — искать нечего.
 * Название ищется через intitle: — так поле «Название» в каталоге работает и здесь.
 */
export function buildWikisourceQuery(params = {}) {
  if (!filtersFit(params)) return '';
  const parts = [];
  const text = sanitizeTerm(params.q);
  if (text) parts.push(text);
  const title = sanitizeTerm(params.title);
  if (title) parts.push(`intitle:"${title}"`);
  const author = sanitizeTerm(params.author);
  if (author) parts.push(author);
  return parts.join(' ');
}
