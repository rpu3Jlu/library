/**
 * Сетевой слой: таймаут, перевод ошибок fetch в ApiError и объединение одинаковых запросов.
 * Объединение нужно потому, что подсказки и каталог часто просят одно и то же почти одновременно.
 * У каждого сервиса своя очередь (createRequester): лимит Open Library не должен тормозить Internet Archive.
 */
import { ApiError, abortError, httpError } from './errors.js';
import { createQueue } from './queue.js';

const TIMEOUT_MS = 10000;

async function performRequest(queue, url, signal) {
  await queue.acquire(signal);
  if (navigator.onLine === false) throw new ApiError('offline');

  const controller = new AbortController();
  let timedOut = false;
  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, TIMEOUT_MS);
  const onAbort = () => controller.abort();
  signal.addEventListener('abort', onAbort, { once: true });

  // fetch при отмене и при таймауте бросает одну и ту же AbortError — различаем по флагам.
  const classify = () => {
    if (timedOut) return new ApiError('timeout');
    if (signal.aborted) return abortError();
    return null;
  };

  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
      credentials: 'omit',
      mode: 'cors',
    });
    if (!response.ok) throw httpError(response.status);
    try {
      return await response.json();
    } catch {
      throw classify() || new ApiError('parse');
    }
  } catch (err) {
    if (err instanceof ApiError) throw err;
    throw classify() || new ApiError(navigator.onLine === false ? 'offline' : 'network');
  } finally {
    clearTimeout(timer);
    signal.removeEventListener('abort', onAbort);
  }
}

function startShared(queue, inflight, url) {
  const controller = new AbortController();
  const entry = { controller, users: 0, promise: null };
  entry.promise = performRequest(queue, url, controller.signal).finally(() => {
    if (inflight.get(url) === entry) inflight.delete(url);
  });
  // Ошибку получат подписчики; здесь только гасим unhandledrejection у общего промиса.
  entry.promise.catch(() => {});
  inflight.set(url, entry);
  return entry;
}

/**
 * Один сетевой запрос на несколько подписчиков. Запрос отменяется по-настоящему,
 * только когда от него отказались все, кто ждал ответ.
 */
function sharedRequest(queue, inflight, url, signal) {
  const shared = inflight.get(url) || startShared(queue, inflight, url);
  shared.users += 1;

  return new Promise((resolve, reject) => {
    let settled = false;
    const finish = (fn, value) => {
      if (settled) return;
      settled = true;
      if (signal) signal.removeEventListener('abort', onAbort);
      fn(value);
    };
    function onAbort() {
      if (settled) return;
      shared.users -= 1;
      if (shared.users <= 0) {
        if (inflight.get(url) === shared) inflight.delete(url);
        shared.controller.abort();
      }
      finish(reject, abortError());
    }
    if (signal) {
      if (signal.aborted) {
        onAbort();
        return;
      }
      signal.addEventListener('abort', onAbort, { once: true });
    }
    shared.promise.then(
      (v) => finish(resolve, v),
      (e) => finish(reject, e),
    );
  });
}

/** @param minIntervalMs не чаще одного запроса за этот интервал — лимит конкретного сервиса */
export function createRequester(minIntervalMs) {
  const queue = createQueue(minIntervalMs);
  const inflight = new Map(); // url → { promise, controller, users }
  return (url, signal) => sharedRequest(queue, inflight, url, signal);
}

/** Open Library просит не чаще 1 запроса в секунду. */
export const request = createRequester(1000);
