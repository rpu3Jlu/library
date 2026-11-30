/**
 * Параметры запроса к /works OpenAlex из тех же параметров, что получает searchBooks.
 * Фильтра по теме, похожего на subject Open Library, у OpenAlex нет: темы и поля поиска
 * уходят в общий текст search — так раздел «Экономика» находит книги по экономике.
 */
import { sanitizeTerm } from '../open-library/query.js';

/** MARC-код фильтра сайта → двухбуквенный код OpenAlex (ISO 639-1). */
export const LANGUAGE_CODES = {
  rus: 'ru',
  uzb: 'uz',
  eng: 'en',
  ger: 'de',
  fre: 'fr',
  spa: 'es',
  ita: 'it',
  chi: 'zh',
  jpn: 'ja',
  por: 'pt',
};

const SORTS = {
  new: 'publication_year:desc',
  old: 'publication_year:asc',
  title: 'display_name:asc',
};

// Только книги в открытом доступе: остальное на сайте не прочитать и не скачать.
const BASE_FILTER = ['type:book', 'is_oa:true'];

/** Запятая разделяет фильтры OpenAlex, поэтому из текста её тоже убираем. */
const clean = (value) => sanitizeTerm(value).replace(/,/g, ' ').replace(/\s+/g, ' ').trim();

function searchText(params) {
  const parts = [params.q, params.title, params.author].concat(params.subject || []);
  return parts.map(clean).filter(Boolean).join(' ');
}

function yearFilters(params) {
  const filters = [];
  if (Number.isInteger(params.yearFrom)) filters.push(`from_publication_date:${params.yearFrom}-01-01`);
  if (Number.isInteger(params.yearTo)) filters.push(`to_publication_date:${params.yearTo}-12-31`);
  return filters;
}

/**
 * @returns {{search:string, filter:string, sort:string}|null} null — искать нечего
 * (без текста OpenAlex вернул бы все открытые книги подряд и потратил общий дневной лимит).
 */
export function buildOpenAlexQuery(params = {}) {
  const search = searchText(params);
  if (!search) return null;
  const filters = BASE_FILTER.slice();
  const lang = LANGUAGE_CODES[params.language];
  // Язык, которого нет в таблице, молча не пропускаем: выдача на всех языках выглядела бы как ошибка фильтра.
  if (params.language && !lang) return null;
  if (lang) filters.push('language:' + lang);
  filters.push(...yearFilters(params));
  return { search, filter: filters.join(','), sort: SORTS[params.sort] || '' };
}
