/**
 * Приведение ответов MediaWiki API русской Викитеки к формату книги сайта.
 * У страницы Викитеки нет автора, года и обложки в поиске — только название, номер страницы
 * и фрагмент текста в HTML. Название вида «Книга/Глава» делится на книгу и часть.
 */
import { stripHtml } from '../internet-archive/normalize.js';
import { WIKI_ORIGIN } from './sanitize.js';

const MAX_TITLE = 300;
const MAX_SNIPPET = 600;

export const isValidWikisourceId = (id) => typeof id === 'string' && /^[1-9]\d{0,9}$/.test(id);

/** «Уголовный кодекс РФ/Глава 9» → { title: 'Уголовный кодекс РФ', part: 'Глава 9' }. */
export function splitTitle(full) {
  const clean = String(full || '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_TITLE);
  const [title, ...rest] = clean.split('/').map((s) => s.trim());
  return { title: title || '—', part: rest.filter(Boolean).join(' / ') };
}

/** Адрес страницы на самой Викитеке — для кнопки «Открыть в Викитеке». */
export function wikisourcePageUrl(id) {
  return isValidWikisourceId(id) ? `${WIKI_ORIGIN}/w/index.php?curid=${id}` : null;
}

/**
 * Фрагмент поиска приходит HTML-ом с подсветкой совпадений; показываем как обычный текст.
 * Многоточие честно отмечает, что текст обрезан с обеих сторон.
 */
export function snippetText(html) {
  const text = stripHtml(html).replace(/\s+/g, ' ').trim().slice(0, MAX_SNIPPET);
  return text ? `…${text}…` : '';
}

/** Общая часть для строки поиска и сведений о странице. */
export function wikisourceBook(pageid, fullTitle, snippet = '') {
  const id = String(pageid ?? '');
  if (!isValidWikisourceId(id) || typeof fullTitle !== 'string') return null;
  return {
    source: 'ws',
    uid: 'ws:' + id,
    id,
    ...splitTitle(fullTitle),
    authors: [],
    year: null,
    subjects: [],
    languages: ['rus'],
    snippet: snippetText(snippet),
    access: 'public',
  };
}

/** Строка list=search: { pageid, title, snippet }. */
export const normalizeSearchHit = (hit) =>
  hit && typeof hit === 'object' ? wikisourceBook(hit.pageid, hit.title, hit.snippet) : null;

/**
 * Ответ action=query&pageids=… (formatversion=2). Только основное пространство статей:
 * обсуждения, служебные страницы и несуществующие номера книгой не считаются.
 */
export function normalizePageInfo(raw, id) {
  const pages = raw && raw.query && raw.query.pages;
  const p = Array.isArray(pages) ? pages[0] : null;
  if (!p || p.missing || p.invalid || p.ns !== 0 || String(p.pageid) !== id) return null;
  return wikisourceBook(p.pageid, p.title);
}
