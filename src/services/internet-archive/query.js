/**
 * Сборка запроса к advancedsearch.php Internet Archive из тех же параметров, что получает searchBooks.
 * Ввод чистится той же функцией, что и для Open Library: синтаксис у обоих — Lucene/Solr.
 */
import { sanitizeTerm } from '../open-library/query.js';

/**
 * Язык в Internet Archive записан как попало: то MARC-кодом, то английским названием.
 * Поэтому ищем оба варианта, а при разборе ответа название переводим обратно в код.
 */
export const LANGUAGE_NAMES = {
  rus: 'Russian',
  uzb: 'Uzbek',
  eng: 'English',
  ger: 'German',
};

// Без этих условий в выдачу попадают видео, аудио и книги «по записи», которые на сайте не прочитать.
const BASE_FILTER = 'mediatype:texts AND NOT collection:(inlibrary OR printdisabled OR lendinglibrary)';

const SORTS = {
  new: 'year desc',
  old: 'year asc',
  title: 'titleSorter asc',
};
const DEFAULT_SORT = 'downloads desc';

const quoted = (value) => '"' + sanitizeTerm(value) + '"';

function languageClause(code) {
  if (!/^[a-z]{3}$/.test(code || '')) return '';
  const name = LANGUAGE_NAMES[code];
  return name ? `language:(${code} OR ${name})` : `language:${code}`;
}

/** Условия пользователя; пустой список — искать нечего (как у Open Library без запроса). */
function userClauses(params) {
  const parts = [];
  const text = sanitizeTerm(params.q);
  // Без указания полей архив ищет и по распознанному тексту сканов: на «economics» наверх выходят книги,
  // где слово просто встречается внутри. Название, автор и темы дают выдачу по сути запроса.
  if (text) parts.push(`(title:(${text}) OR creator:(${text}) OR subject:(${text}))`);
  if (sanitizeTerm(params.title)) parts.push('title:' + quoted(params.title));
  if (sanitizeTerm(params.author)) parts.push('creator:' + quoted(params.author));
  []
    .concat(params.subject || [])
    .filter((s) => sanitizeTerm(s))
    .forEach((s) => parts.push('subject:' + quoted(s)));
  const lang = languageClause(params.language);
  if (lang) parts.push(lang);
  const from = Number.isInteger(params.yearFrom) ? params.yearFrom : null;
  const to = Number.isInteger(params.yearTo) ? params.yearTo : null;
  if (from !== null || to !== null) parts.push(`year:[${from ?? '*'} TO ${to ?? '*'}]`);
  return parts;
}

export function buildArchiveQuery(params = {}) {
  const parts = userClauses(params);
  return parts.length ? parts.concat(BASE_FILTER).join(' AND ') : '';
}

/** Без выбранной сортировки — по скачиваниям: релевантность архива выносит наверх госотчёты и сводки. */
export const archiveSort = (sort) => SORTS[sort] || DEFAULT_SORT;
