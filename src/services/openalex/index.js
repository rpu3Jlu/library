/**
 * Публичный API OpenAlex: научные книги в открытом доступе, ключ не нужен.
 * Без ключа у всех пользователей одной сети общий бесплатный дневной бюджет, поэтому запросов
 * минимум: описание приходит сразу в выдаче, отдельный запрос — только для книги по прямой ссылке.
 * Сеть, кэш и ошибки — общие с Open Library.
 */
import { clampInt } from '../../core/format.js';
import { ApiError } from '../open-library/errors.js';
import { cached } from '../open-library/cache.js';
import { createRequester } from '../open-library/http.js';
import { buildOpenAlexQuery } from './query.js';
import { isValidOpenAlexId, normalizeOpenAlexWork } from './normalize.js';

export { isValidOpenAlexId } from './normalize.js';

const BASE_URL = 'https://api.openalex.org';
const request = createRequester(200);
// prettier-ignore
const FIELDS = ['id', 'title', 'authorships', 'publication_year', 'open_access', 'best_oa_location', 'language', 'primary_topic', 'abstract_inverted_index'].join(',');
// Глубже 10 000 записей OpenAlex постранично не отдаёт.
const MAX_RESULTS = 10000;

const cachedRequest = (url, signal, transform) =>
  cached(url, async () => transform(await request(url, signal || new AbortController().signal)));

/**
 * @param {object} params те же, что у searchBooks (fullOnly не нужен: здесь только открытый доступ)
 * @returns {Promise<{numFound:number, page:number, limit:number, docs:object[]}>}
 */
export async function searchOpenAlex(params = {}, { signal } = {}) {
  const limit = clampInt(params.limit, 1, 100, 20);
  const page = clampInt(params.page, 1, Math.floor(MAX_RESULTS / limit), 1);
  const query = buildOpenAlexQuery(params);
  if (!query) return { numFound: 0, page, limit, docs: [] };

  const url = new URL('/works', BASE_URL);
  url.searchParams.set('search', query.search);
  url.searchParams.set('filter', query.filter);
  if (query.sort) url.searchParams.set('sort', query.sort);
  url.searchParams.set('per-page', String(limit));
  url.searchParams.set('page', String(page));
  url.searchParams.set('select', FIELDS);

  return cachedRequest(url.toString(), signal, (raw) => {
    if (!raw || !Array.isArray(raw.results)) throw new ApiError('parse');
    const count = Number(raw.meta && raw.meta.count);
    return {
      numFound: Number.isFinite(count) ? Math.min(count, MAX_RESULTS) : 0,
      page,
      limit,
      docs: raw.results.map(normalizeOpenAlexWork).filter(Boolean),
    };
  });
}

/** Работа по идентификатору «W123» — для страницы книги, открытой прямой ссылкой или с полки. */
export async function getOpenAlexWork(id, { signal } = {}) {
  if (!isValidOpenAlexId(id)) throw new ApiError('badKey');
  const url = `${BASE_URL}/works/${id}?select=${FIELDS}`;
  return cachedRequest(url, signal, (raw) => normalizeOpenAlexWork(raw));
}

export const getOpenAlexUrl = (id) => (isValidOpenAlexId(id) ? 'https://openalex.org/' + id : null);
