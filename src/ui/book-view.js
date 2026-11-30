/**
 * Книги фонда и онлайн-источников (Open Library, Internet Archive, OpenAlex, Викитека) устроены по-разному. Эти функции дают единый взгляд на книгу,
 * чтобы карточки, окно и читалка не ветвились по источнику в каждом шаблоне.
 */
import { GENRES } from '../config/catalog.js';
import { t, L, getLang } from '../i18n/index.js';
import { progress } from '../core/progress.js';

export const isPdfBook = (b) => b.source === 'local' && b.format === 'pdf';
/** У страницы Викитеки к названию книги добавляется часть («Глава 9»): иначе главы одной книги не различить. */
export function bookTitle(b) {
  if (b.source === 'local') return L(b.title);
  return b.source === 'ws' && b.part ? `${b.title}. ${b.part}` : b.title;
}
export const bookAuthors = (b) =>
  (b.source === 'local' ? L(b.author) : b.authors.join(', ')) || t('meta.noAuthor');
export const firstIa = (b) => (b.ia && b.ia[0]) || null;

/**
 * Что можно сделать с книгой: local — читать на сайте, full — читать в Internet Archive,
 * ws — читать текст Викитеки на сайте, oa — открыть у издателя (OpenAlex) и т. д.
 */
export function accessKind(b) {
  if (b.source === 'local' || b.source === 'ws' || b.source === 'oa') return b.source;
  if (b.access === 'public' && firstIa(b)) return 'full';
  if (b.access === 'borrowable' || b.access === 'printdisabled') return 'fragment';
  return 'none';
}

/** Номер раздела для цвета заглушки обложки: по полю genre, по разделу страницы или по темам книги. */
export function genreIndex(b, hintGenreId) {
  const byId = (id) => GENRES.findIndex((g) => g.id === id);
  if (b.source === 'local') return byId(b.genre);
  if (hintGenreId) {
    const i = byId(hintGenreId);
    if (i !== -1) return i;
  }
  const subjects = (b.subjects || []).map((s) => s.toLowerCase());
  return GENRES.findIndex((g) => [g.subject].concat(g.subs).some((s) => subjects.includes(s)));
}

/** У текстовых книг PDF свой на каждом языке интерфейса, у сканов — один файл. */
export function localPdf(b) {
  if (!b.pdf) return null;
  return typeof b.pdf === 'string' ? b.pdf : b.pdf[getLang()] || b.pdf.ru;
}

/** Ссылка в читалку; без явной позиции открываем там, где читатель остановился. */
export function readLocalHref(b, at) {
  const saved = progress.get(b.id);
  const start = b.format === 'pdf' ? 1 : 0;
  const pos = at !== undefined ? at : saved ? saved.last : start;
  return `#/read/local/${encodeURIComponent(b.id)}/${pos}`;
}

export const pageImage = (b, n) =>
  b.pageImages ? b.pageImages[n - 1] : b.pagesDir ? `${b.pagesDir}/${n}.jpg` : null;
export const hasPageImages = (b) => Boolean(b.pageImages || b.pagesDir);
export const hitLabel = (b, n) => t(b.format === 'pdf' ? 'hit.page' : 'hit.chapter', { n });
/** Поиск нумерует главы с 1, а адрес читалки — с 0. */
export const hitPos = (b, n) => (b.format === 'pdf' ? n : n - 1);

/**
 * Адрес страницы книги. Ключ Open Library «/works/OL123W» укорачивается до «OL123W»:
 * так ссылка читается и не содержит лишних слэшей.
 */
const ID_ROUTES = ['local', 'ia', 'oa', 'ws'];

export function bookHref(b) {
  if (b.source === 'ol') return `#/book/ol/${encodeURIComponent(b.key.replace('/works/', ''))}`;
  return `#/book/${ID_ROUTES.includes(b.source) ? b.source : 'local'}/${encodeURIComponent(b.id)}`;
}
