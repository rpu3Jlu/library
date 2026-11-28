/**
 * Публичный API работы с Open Library (ключ не нужен). Страницы импортируют только этот файл,
 * поэтому кэш, очередь и сеть можно менять, не трогая интерфейс.
 */
import { clampInt } from '../../core/format.js';
import { ApiError } from './errors.js';
import { readCache, writeCache } from './cache.js';
import { request } from './http.js';
import { buildQuery } from './query.js';
import { normalizeDoc, normalizeWork, isValidWorkKey, isValidIaId } from './normalize.js';

export { ApiError, isAbortError } from './errors.js';
export { clearCache } from './cache.js';
export { isValidWorkKey, isValidIaId } from './normalize.js';

const BASE_URL = 'https://openlibrary.org';
const COVERS_URL = 'https://covers.openlibrary.org/b/id/';
const ARCHIVE_URL = 'https://archive.org';
const SORTS = new Set(['new', 'old', 'title']);
// Только нужные поля: ответ в разы меньше, а страница быстрее получает результаты.
const SEARCH_FIELDS = [
  'key',
  'title',
  'author_name',
  'first_publish_year',
  'cover_i',
  'subject',
  'language',
  'edition_count',
  'ebook_access',
  'ia',
  'number_of_pages_median',
].join(',');

/** Кэшируется уже нормализованный ответ: повторно разбирать сырой JSON незачем. */
async function cachedRequest(url, signal, transform) {
  const cached = readCache(url);
  if (cached !== undefined) return cached;
  const value = transform(await request(url, signal));
  writeCache(url, value);
  return value;
}

/**
 * @param {object} params q, title, author, subject (строка или массив), language (MARC), fullOnly,
 *   yearFrom, yearTo, sort ('new'|'old'|'title'|''), page (с 1), limit, uiLang ('ru'|'uz')
 * @returns {Promise<{numFound:number, page:number, limit:number, docs:object[]}>}
 */
export async function searchBooks(params = {}, { signal } = {}) {
  const query = buildQuery(params);
  const page = clampInt(params.page, 1, 500, 1);
  const limit = clampInt(params.limit, 1, 100, 20);
  if (!query) return { numFound: 0, page, limit, docs: [] };

  const url = new URL('/search.json', BASE_URL);
  url.searchParams.set('q', query);
  url.searchParams.set('fields', SEARCH_FIELDS);
  url.searchParams.set('limit', String(limit));
  url.searchParams.set('page', String(page));
  if (SORTS.has(params.sort)) url.searchParams.set('sort', params.sort);
  if (/^[a-z]{2}$/.test(params.uiLang || '')) url.searchParams.set('lang', params.uiLang);

  return cachedRequest(url.toString(), signal || new AbortController().signal, (raw) => {
    if (!raw || !Array.isArray(raw.docs)) throw new ApiError('parse');
    const found = Number(raw.numFound ?? raw.num_found ?? 0);
    return {
      numFound: Number.isFinite(found) ? found : 0,
      page,
      limit,
      docs: raw.docs.map(normalizeDoc).filter(Boolean),
    };
  });
}

/** Подробности произведения; по «перенаправлению» объединённой записи проходим один раз. */
export async function getBookDetails(key, { signal } = {}) {
  if (!isValidWorkKey(key)) throw new ApiError('badKey');
  const sig = signal || new AbortController().signal;
  const details = await cachedRequest(`${BASE_URL}${key}.json`, sig, (raw) => normalizeWork(raw, key));
  if (details.redirect && details.redirect !== key) {
    const target = await cachedRequest(`${BASE_URL}${details.redirect}.json`, sig, (raw) =>
      normalizeWork(raw, details.redirect),
    );
    return { ...target, key };
  }
  return details;
}

export function getCoverUrl(coverId, size = 'M') {
  const s = ['S', 'M', 'L'].includes(size) ? size : 'M';
  return Number.isInteger(coverId) && coverId > 0 ? `${COVERS_URL}${coverId}-${s}.jpg` : null;
}

export function getArchiveLinks(iaId) {
  if (!isValidIaId(iaId)) return null;
  const id = encodeURIComponent(iaId);
  return {
    embed: `${ARCHIVE_URL}/embed/${id}`,
    pdf: `${ARCHIVE_URL}/download/${id}/${id}.pdf`,
    details: `${ARCHIVE_URL}/details/${id}`,
  };
}

export const getOpenLibraryUrl = (key) => (isValidWorkKey(key) ? BASE_URL + key : BASE_URL);

/**
 * Карточка произведения по ключу — для страницы книги, открытой прямой ссылкой.
 * Поиск, а не /works/…json: только поиск отдаёт авторов, год, доступность и обложку одним запросом.
 * Ключ проверен регуляркой, поэтому его можно подставить в q без экранирования.
 * @returns {Promise<object|null>} нормализованная книга или null, если не нашлась
 */
export async function findWork(key, { signal } = {}) {
  if (!isValidWorkKey(key)) throw new ApiError('badKey');
  const url = new URL('/search.json', BASE_URL);
  url.searchParams.set('q', `key:"${key}"`);
  url.searchParams.set('fields', SEARCH_FIELDS);
  url.searchParams.set('limit', '1');
  return cachedRequest(url.toString(), signal || new AbortController().signal, (raw) => {
    const doc = raw && Array.isArray(raw.docs) ? raw.docs.map(normalizeDoc).find(Boolean) : null;
    return doc && doc.key === key ? doc : null;
  });
}
