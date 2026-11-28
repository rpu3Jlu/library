/**
 * Постраничная догрузка результатов Open Library.
 * Open Library отдаёт объединённые записи повторно на соседних страницах, поэтому дубли отсеиваются,
 * а «страница без новых книг» считается концом списка: иначе кнопка «Показать ещё» крутилась бы
 * вхолостую до 500-й страницы, тратя лимит 1 запрос/с.
 */
export const MAX_PAGE = 500; // дальше Open Library страницы не отдаёт

/**
 * @param results  текущее состояние { docs, numFound, page }
 * @param response ответ searchBooks { docs, numFound }
 * @param append   true — догрузка следующей страницы, false — новый поиск
 * @returns {{ docs, fresh, numFound, page, exhausted }}
 */
export function mergePage(results, response, page, append) {
  const known = new Set(append ? results.docs.map((d) => d.key) : []);
  const fresh = response.docs.filter((d) => !known.has(d.key));
  return {
    docs: append ? results.docs.concat(fresh) : fresh,
    fresh,
    numFound: response.numFound,
    page,
    exhausted: !fresh.length,
  };
}

export const hasMorePages = (r) => !r.exhausted && r.docs.length < r.numFound && r.page < MAX_PAGE;
