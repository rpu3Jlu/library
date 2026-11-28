/**
 * Очередь запросов: Open Library ограничивает клиентов одним запросом в секунду.
 * Отменённый запрос уходит из очереди сразу и не занимает слот — иначе быстрый ввод
 * накапливал бы хвост из ненужных запросов.
 */
import { abortError } from './errors.js';

export function createQueue(minIntervalMs) {
  const waiting = [];
  let lastStartedAt = 0;
  let timer = null;

  function pump() {
    if (timer || !waiting.length) return;
    const wait = Math.max(0, lastStartedAt + minIntervalMs - Date.now());
    timer = setTimeout(() => {
      timer = null;
      const item = waiting.shift();
      if (item) {
        lastStartedAt = Date.now();
        item.release();
      }
      pump();
    }, wait);
  }

  /** Резолвится, когда подошла очередь; реджектится, если сигнал отменили раньше. */
  function acquire(signal) {
    return new Promise((resolve, reject) => {
      if (signal.aborted) {
        reject(abortError());
        return;
      }
      const item = {};
      const onAbort = () => {
        const index = waiting.indexOf(item);
        if (index !== -1) waiting.splice(index, 1);
        reject(abortError());
      };
      item.release = () => {
        signal.removeEventListener('abort', onAbort);
        resolve();
      };
      signal.addEventListener('abort', onAbort, { once: true });
      waiting.push(item);
      pump();
    });
  }

  return { acquire, size: () => waiting.length };
}
