/**
 * Публичный API Internet Archive (тексты в свободном доступе, ключ не нужен).
 * Сеть, кэш и ошибки — общие с Open Library: те же коды ошибок, та же отмена и тот же кэш по адресу.
 */
import { clampInt } from '../../core/format.js';
import { ApiError } from '../open-library/errors.js';
import { cached } from '../open-library/cache.js';
import { createRequester } from '../open-library/http.js';
import { isValidIaId } from '../open-library/normalize.js';
import { buildArchiveQuery, archiveSort } from './query.js';
import { normalizeArchiveDoc, normalizeArchiveItem } from './normalize.js';

const BASE_URL = 'https://archive.org';
// У Internet Archive нет жёсткого лимита, как у Open Library, но частить не стоит: каталог с полками
// запрашивает несколько страниц подряд.
const request = createRequester(250);
const FIELDS = ['identifier', 'title', 'creator', 'year', 'language', 'subject', 'imagecount'];

const cachedRequest = (url, signal, transform) =>
  cached(url, async () => transform(await request(url, signal || new AbortController().signal)));

/**
 * @param {object} params те же, что у searchBooks (fullOnly не нужен: здесь всё читается целиком)
 * @returns {Promise<{numFound:number, page:number, limit:number, docs:object[]}>}
 */
export async function searchArchive(params = {}, { signal } = {}) {
  const query = buildArchiveQuery(params);
  const page = clampInt(params.page, 1, 500, 1);
  const limit = clampInt(params.limit, 1, 100, 20);
  if (!query) return { numFound: 0, page, limit, docs: [] };

  const url = new URL('/advancedsearch.php', BASE_URL);
  url.searchParams.set('q', query);
  FIELDS.forEach((f) => url.searchParams.append('fl[]', f));
  url.searchParams.set('sort[]', archiveSort(params.sort));
  url.searchParams.set('rows', String(limit));
  url.searchParams.set('page', String(page));
  url.searchParams.set('output', 'json');

  return cachedRequest(url.toString(), signal, (raw) => {
    const res = raw && raw.response;
    if (!res || !Array.isArray(res.docs)) throw new ApiError('parse');
    const found = Number(res.numFound);
    return {
      numFound: Number.isFinite(found) ? found : 0,
      page,
      limit,
      docs: res.docs.map(normalizeArchiveDoc).filter(Boolean),
    };
  });
}

/** Книга по идентификатору — для страницы книги, открытой прямой ссылкой, и для её описания. */
export async function getArchiveItem(id, { signal } = {}) {
  if (!isValidIaId(id)) throw new ApiError('badKey');
  const url = `${BASE_URL}/metadata/${encodeURIComponent(id)}`;
  return cachedRequest(url, signal, (raw) => normalizeArchiveItem(raw, id));
}

export const getArchiveCoverUrl = (id) =>
  isValidIaId(id) ? `${BASE_URL}/services/img/${encodeURIComponent(id)}` : null;
