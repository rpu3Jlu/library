/**
 * Поиск по онлайн-источникам: Open Library, Internet Archive или оба сразу.
 * Каталог, полки, поиск на главной и «похожие» ходят через эту функцию, поэтому правило
 * объединения выдачи одно на весь сайт.
 */
import { searchBooks, isAbortError } from './open-library/index.js';
import { searchArchive } from './internet-archive/index.js';

/**
 * Две выдачи в одну: книги чередуются, чтобы ни один источник не вытеснял другой с первого экрана.
 * Книга Internet Archive, которую Open Library уже показала со ссылкой на тот же скан, выбрасывается.
 */
export function mergeRemote(ol, ia) {
  const covered = new Set(ol.docs.flatMap((d) => d.ia || []));
  const archive = ia.docs.filter((d) => !covered.has(d.id));
  const docs = [];
  for (let i = 0; i < Math.max(ol.docs.length, archive.length); i++) {
    if (i < ol.docs.length) docs.push(ol.docs[i]);
    if (i < archive.length) docs.push(archive[i]);
  }
  return { numFound: ol.numFound + ia.numFound, page: ol.page, limit: ol.limit, docs };
}

const empty = (params) => ({ numFound: 0, page: params.page || 1, limit: params.limit || 20, docs: [] });

/**
 * Оба источника получают одну и ту же страницу: «Показать ещё» листает их синхронно.
 * Если ответил только один — показываем его: половина выдачи полезнее экрана с ошибкой.
 * @param {object} params параметры toApiParams
 * @param {string} src '' — оба источника, 'ol', 'ia'; 'local' — онлайн-поиска нет
 */
export async function searchRemote(params, src, { signal } = {}) {
  if (src === 'ol') return searchBooks(params, { signal });
  if (src === 'ia') return searchArchive(params, { signal });
  if (src) return empty(params);
  const [ol, ia] = await Promise.allSettled([
    searchBooks(params, { signal }),
    searchArchive(params, { signal }),
  ]);
  const failed = [ol, ia].filter((r) => r.status === 'rejected').map((r) => r.reason);
  const aborted = failed.find(isAbortError);
  if (aborted) throw aborted;
  if (failed.length === 2) throw failed[0];
  if (failed.length) return ol.status === 'fulfilled' ? ol.value : ia.value;
  return mergeRemote(ol.value, ia.value);
}
