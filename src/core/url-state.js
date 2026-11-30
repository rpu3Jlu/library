/**
 * Состояние каталога (раздел, запрос, фильтры) живёт в адресе: ссылкой на поиск можно поделиться,
 * а «Назад» в браузере возвращает к предыдущему поиску. Здесь только чистые функции,
 * поэтому всё покрыто unit-тестами.
 */
import { GENRES, LANGUAGES, BOOK_TYPES, SETTINGS } from '../config/catalog.js';

const FIELDS = ['all', 'title', 'author', 'subject'];
const SORTS = ['', 'new', 'old', 'title'];
export const SOURCES = ['', 'local', 'ol', 'ia', 'oa', 'ws'];
/** Онлайн-источники: у их книг нет типа издания фонда. */
export const isRemoteSource = (src) => SOURCES.includes(src) && src !== '' && src !== 'local';

export const DEFAULT_STATE = Object.freeze({
  genre: '',
  sub: '',
  q: '',
  field: 'all',
  lang: '',
  from: null,
  to: null,
  full: SETTINGS.defaultFullOnly,
  sort: '',
  src: '',
  type: '',
});

export function parseYear(value, now = new Date().getFullYear()) {
  const n = Number.parseInt(value, 10);
  return Number.isInteger(n) && n >= SETTINGS.minYear && n <= now + 1 ? n : null;
}

const parseBool = (value, fallback) => {
  if (value === undefined || value === null) return fallback;
  return !(value === false || value === '0' || value === 'false');
};

/** Приводит что угодно (адрес, форма, ссылка из чата) к допустимому состоянию: мусор отбрасывается. */
export function normalizeState(raw = {}) {
  const genre = GENRES.find((g) => g.id === raw.genre);
  const s = {
    genre: genre ? genre.id : '',
    sub: genre && genre.subs.includes(raw.sub) ? raw.sub : '',
    q: String(raw.q || '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 120),
    field: FIELDS.includes(raw.field) ? raw.field : 'all',
    lang: LANGUAGES.some((l) => l.code === raw.lang) ? raw.lang : '',
    from: parseYear(raw.from),
    to: parseYear(raw.to),
    full: parseBool(raw.full, DEFAULT_STATE.full),
    sort: SORTS.includes(raw.sort) ? raw.sort : '',
    src: SOURCES.includes(raw.src) ? raw.src : '',
    type: BOOK_TYPES.includes(raw.type) ? raw.type : '',
  };
  if (s.from && s.to && s.from > s.to) [s.from, s.to] = [s.to, s.from];
  if (isRemoteSource(s.src)) s.type = ''; // тип издания есть только у книг фонда
  return s;
}

export const stateKey = (s) => JSON.stringify(s);

/** Короткий запрос не отправляем: «пр» находит полкаталога и тратит лимит Open Library. */
export const activeQuery = (s) => (s.q.length >= SETTINGS.minQueryLength ? s.q : '');

/** Онлайн-источники не знают типов изданий фонда, поэтому при фильтре по типу в них не ходим. */
export const useRemote = (s) => s.src !== 'local' && !s.type;
/** Open Library отдельно: только к ней относятся «только полные книги» и предупреждение про узбекский. */
export const useOl = (s) => useRemote(s) && (s.src === '' || s.src === 'ol');
export const useLocal = (s) => s.src === '' || s.src === 'local';

/** Значения по умолчанию в адрес не пишем: ссылки остаются короткими и читаемыми. */
export function buildHash(partial = {}) {
  const s = normalizeState({ ...DEFAULT_STATE, ...partial });
  const params = new URLSearchParams();
  if (s.q) params.set('q', s.q);
  if (s.field !== 'all') params.set('field', s.field);
  if (s.sub) params.set('sub', s.sub);
  if (s.src) params.set('src', s.src);
  if (s.type) params.set('type', s.type);
  if (s.lang) params.set('lang', s.lang);
  if (s.from) params.set('from', String(s.from));
  if (s.to) params.set('to', String(s.to));
  if (s.full !== DEFAULT_STATE.full) params.set('full', s.full ? '1' : '0');
  if (s.sort) params.set('sort', s.sort);
  const qs = params.toString();
  return (s.genre ? `#/genre/${s.genre}` : '#/books') + (qs ? '?' + qs : '');
}

export function stateFromRoute(parts, params) {
  return normalizeState({
    genre: parts[0] === 'genre' ? parts[1] : '',
    q: params.get('q'),
    field: params.get('field'),
    sub: params.get('sub'),
    lang: params.get('lang'),
    from: params.get('from'),
    to: params.get('to'),
    sort: params.get('sort'),
    src: params.get('src'),
    type: params.get('type'),
    full: params.has('full') ? params.get('full') : undefined,
  });
}

/** Состояние каталога → параметры api.searchBooks. Поле поиска решает, куда уходит текст запроса. */
export function toApiParams(s, page = 1, limit = SETTINGS.pageSize) {
  const genre = GENRES.find((g) => g.id === s.genre);
  const subjects = genre ? [s.sub || genre.subject] : [];
  const params = {
    page,
    limit,
    language: s.lang,
    fullOnly: s.full,
    yearFrom: s.from,
    yearTo: s.to,
    sort: s.sort,
    subject: subjects,
  };
  const q = activeQuery(s);
  if (q) {
    if (s.field === 'title') params.title = q;
    else if (s.field === 'author') params.author = q;
    else if (s.field === 'subject') params.subject = subjects.concat(q);
    else params.q = q;
  }
  return params;
}
