/**
 * MediaWiki API русской Викитеки: поиск, сведения о странице и её текст для читалки.
 * Ключ не нужен; origin=* включает CORS без cookie. Сеть, кэш и ошибки — общие с Open Library.
 */
import { clampInt } from '../../core/format.js';
import { ApiError } from '../open-library/errors.js';
import { cached } from '../open-library/cache.js';
import { createRequester } from '../open-library/http.js';
import { buildWikisourceQuery } from './query.js';
import { isValidWikisourceId, normalizePageInfo, normalizeSearchHit, splitTitle } from './normalize.js';
import { sanitizeWikiHtml, WIKI_ORIGIN } from './sanitize.js';

export { isValidWikisourceId, wikisourcePageUrl } from './normalize.js';
export { hasUserText } from './query.js';

const API_URL = WIKI_ORIGIN + '/w/api.php';
const request = createRequester(200);
// Дальше 10 000 результатов CirrusSearch не листает.
const MAX_OFFSET = 10000;

const cachedRequest = (url, signal, transform) =>
  cached(url, async () => transform(await request(url, signal || new AbortController().signal)));

function apiUrl(params) {
  const url = new URL(API_URL);
  Object.entries({ ...params, format: 'json', formatversion: '2', origin: '*' }).forEach(([k, v]) =>
    url.searchParams.set(k, String(v)),
  );
  return url.toString();
}

/** MediaWiki сообщает об ошибке в теле ответа с кодом 200. */
function checked(raw) {
  if (!raw || typeof raw !== 'object') throw new ApiError('parse');
  if (raw.error) throw new ApiError(raw.error.code === 'nosuchpageid' ? 'notFound' : 'http');
  return raw;
}

/**
 * @param {object} params те же, что у searchBooks
 * @returns {Promise<{numFound:number, page:number, limit:number, docs:object[]}>}
 */
export async function searchWikisource(params = {}, { signal } = {}) {
  const limit = clampInt(params.limit, 1, 100, 20);
  const page = clampInt(params.page, 1, Math.floor(MAX_OFFSET / limit), 1);
  const text = buildWikisourceQuery(params);
  if (!text) return { numFound: 0, page, limit, docs: [] };

  const url = apiUrl({
    action: 'query',
    list: 'search',
    srsearch: text,
    srnamespace: 0,
    srlimit: limit,
    sroffset: (page - 1) * limit,
    srprop: 'snippet',
  });
  return cachedRequest(url, signal, (raw) => {
    const query = checked(raw).query;
    if (!query || !Array.isArray(query.search)) throw new ApiError('parse');
    const total = Number(query.searchinfo && query.searchinfo.totalhits);
    return {
      numFound: Number.isFinite(total) ? Math.min(total, MAX_OFFSET) : 0,
      page,
      limit,
      docs: query.search.map(normalizeSearchHit).filter(Boolean),
    };
  });
}

/** Сведения о странице по номеру — для страницы книги, открытой прямой ссылкой. */
export async function getWikisourceBook(id, { signal } = {}) {
  if (!isValidWikisourceId(id)) throw new ApiError('badKey');
  const url = apiUrl({ action: 'query', pageids: id });
  return cachedRequest(url, signal, (raw) => normalizePageInfo(checked(raw), id));
}

/**
 * Текст страницы для читалки. В кэш кладётся уже очищенная разметка: чистка не повторяется,
 * а сырой HTML Викитеки (он в разы больше) не занимает sessionStorage.
 * @returns {Promise<{id:string, title:string, part:string, html:string}>}
 */
export async function getWikisourceText(id, { signal } = {}) {
  if (!isValidWikisourceId(id)) throw new ApiError('badKey');
  const url = apiUrl({ action: 'parse', pageid: id, prop: 'text', disableeditsection: 1 });
  return cachedRequest(url, signal, (raw) => {
    const parse = checked(raw).parse;
    if (!parse || typeof parse.text !== 'string' || typeof parse.title !== 'string') {
      throw new ApiError('parse');
    }
    return { id, ...splitTitle(parse.title), html: sanitizeWikiHtml(parse.text) };
  });
}
