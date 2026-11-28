/**
 * Ошибки сети сводятся к коду (offline, timeout, rateLimited…), а текст подбирает интерфейс
 * по ключу err.<code>. Так сообщение переводится на узбекский и не зависит от формулировок fetch.
 */
const CODES = new Set([
  'offline',
  'timeout',
  'network',
  'rateLimited',
  'server',
  'notFound',
  'http',
  'parse',
  'badKey',
  'aborted',
  'unknown',
]);

export class ApiError extends Error {
  constructor(code, status = 0) {
    const known = CODES.has(code) ? code : 'unknown';
    super(`Open Library: ${known}${status ? ` (HTTP ${status})` : ''}`);
    this.name = 'ApiError';
    this.code = known;
    this.status = status;
  }
}

export const abortError = () => new ApiError('aborted');

/** Отмена — нормальный ход событий (пользователь ввёл новый запрос), её не показываем как ошибку. */
export const isAbortError = (err) => Boolean(err) && (err.code === 'aborted' || err.name === 'AbortError');

export function httpError(status) {
  if (status === 404) return new ApiError('notFound', status);
  if (status === 429) return new ApiError('rateLimited', status);
  if (status >= 500) return new ApiError('server', status);
  return new ApiError('http', status);
}
