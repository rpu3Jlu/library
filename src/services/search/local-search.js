/**
 * Поиск по фонду института с фильтрами каталога. Отдельно от движка: движок знает про слова,
 * а здесь — про раздел, язык, годы и сортировку.
 */
import { activeQuery, useLocal } from '../../core/url-state.js';

const EMPTY = Object.freeze({ books: [], context: new Map(), matched: new Set(), suggestion: null });

function passesFilters(b, s) {
  if (s.genre && b.genre !== s.genre) return false;
  if (s.sub && !b.subjects.includes(s.sub)) return false;
  if (s.type && b.type !== s.type) return false;
  if (s.lang && !b.languages.includes(s.lang)) return false;
  if (s.from && (!b.year || b.year < s.from)) return false;
  if (s.to && (!b.year || b.year > s.to)) return false;
  return true;
}

function sortBooks(list, s, found, titleOf, locale) {
  const score = (b) => found.results.get(b.id).score;
  if (s.sort === 'title') list.sort((a, b) => titleOf(a).localeCompare(titleOf(b), locale));
  else if (s.sort === 'new') list.sort((a, b) => (b.year || 0) - (a.year || 0));
  else if (s.sort === 'old') list.sort((a, b) => (a.year || 9999) - (b.year || 9999));
  else if (found) list.sort((a, b) => score(b) - score(a));
  // Без запроса и сортировки первыми идут PDF: это новые поступления, ради них чаще и заходят.
  else list.sort((a, b) => (b.format === 'pdf') - (a.format === 'pdf'));
}

/**
 * @param s        состояние каталога (core/url-state)
 * @param books    книги фонда
 * @param engine   поисковый движок с построенным индексом
 * @param options  titleOf(book) — название на текущем языке, locale — для сортировки по алфавиту
 * @returns {{ books, context: Map<uid,{pages}>, matched: Set, suggestion: string|null }}
 */
export function localSearch(s, books, engine, { titleOf = (b) => b.title.ru, locale = 'ru' } = {}) {
  if (!useLocal(s)) return EMPTY;
  const q = activeQuery(s);
  const found = q ? engine.search(q, { field: s.field }) : null;
  const list = books.filter((b) => passesFilters(b, s) && (!found || found.results.has(b.id)));
  sortBooks(list, s, found, titleOf, locale);

  const context = new Map();
  if (found) list.forEach((b) => context.set(b.uid, { pages: found.results.get(b.id).pages }));
  return {
    books: list,
    context,
    matched: found ? found.matched : new Set(),
    suggestion: q && !list.length ? engine.suggest(q) : null,
  };
}
