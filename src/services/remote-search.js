/**
 * Поиск по онлайн-источникам: Open Library, Internet Archive, OpenAlex, Викитека — по одному или все сразу.
 * Каталог, полки, поиск на главной и «похожие» ходят через эту функцию, поэтому правило
 * объединения выдачи одно на весь сайт. Новый источник — одна строка в SEARCHERS.
 */
import { searchBooks, isAbortError } from './open-library/index.js';
import { searchArchive } from './internet-archive/index.js';
import { searchOpenAlex } from './openalex/index.js';
import { searchWikisource, hasUserText } from './wikisource/index.js';

const SEARCHERS = {
  ol: searchBooks,
  ia: searchArchive,
  oa: searchOpenAlex,
  ws: searchWikisource,
};

/**
 * Источники для «Все источники». Викитека — только когда человек ввёл текст: полки разделов
 * ищут по английским темам Open Library, а русская Викитека отвечает на них случайными страницами.
 */
export function sourcesFor(params) {
  const list = ['ol', 'ia', 'oa'];
  return hasUserText(params) ? list.concat('ws') : list;
}

/**
 * Несколько выдач в одну: книги чередуются, чтобы ни один источник не вытеснял другие с первого экрана.
 * Книга Internet Archive, которую Open Library уже показала со ссылкой на тот же скан, выбрасывается;
 * повтор по uid тоже.
 * @param {object[]} pages ответы источников в порядке приоритета
 */
export function mergeRemote(pages) {
  const covered = new Set(
    pages.flatMap((p) => p.docs.filter((d) => d.source === 'ol').flatMap((d) => d.ia || [])),
  );
  const seen = new Set();
  const lists = pages.map((p) =>
    p.docs.filter((d) => {
      if (d.source === 'ia' && covered.has(d.id)) return false;
      if (seen.has(d.uid)) return false;
      seen.add(d.uid);
      return true;
    }),
  );
  const docs = [];
  const longest = Math.max(0, ...lists.map((l) => l.length));
  for (let i = 0; i < longest; i++) lists.forEach((l) => i < l.length && docs.push(l[i]));
  const numFound = pages.reduce((sum, p) => sum + p.numFound, 0);
  return { numFound, page: pages[0].page, limit: pages[0].limit, docs };
}

const empty = (params) => ({ numFound: 0, page: params.page || 1, limit: params.limit || 20, docs: [] });

/**
 * Все источники получают одну и ту же страницу: «Показать ещё» листает их синхронно.
 * Если часть источников не ответила — показываем остальные: неполная выдача полезнее экрана с ошибкой.
 * @param {object} params параметры toApiParams
 * @param {string} src '' — все источники, 'ol' | 'ia' | 'oa' | 'ws'; 'local' — онлайн-поиска нет
 */
export async function searchRemote(params, src, { signal } = {}) {
  if (Object.hasOwn(SEARCHERS, src)) return SEARCHERS[src](params, { signal });
  if (src) return empty(params);
  const results = await Promise.allSettled(
    sourcesFor(params).map((name) => SEARCHERS[name](params, { signal })),
  );
  const failed = results.filter((r) => r.status === 'rejected').map((r) => r.reason);
  const aborted = failed.find(isAbortError);
  if (aborted) throw aborted;
  if (failed.length === results.length) throw failed[0];
  return mergeRemote(results.filter((r) => r.status === 'fulfilled').map((r) => r.value));
}
