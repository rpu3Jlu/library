/**
 * Постраничная догрузка онлайн-результатов (Open Library и Internet Archive).
 * Open Library отдаёт объединённые записи повторно на соседних страницах, поэтому дубли отсеиваются
 * (по uid: у книг Internet Archive нет ключа Open Library), а «страница без новых книг» считается концом списка: иначе кнопка «Показать ещё» крутилась бы
 * вхолостую до 500-й страницы, тратя лимит 1 запрос/с.
 */
export const MAX_PAGE = 500; // дальше Open Library страницы не отдаёт

/**
 * @param results  текущее состояние { docs, numFound, page }
 * @param response ответ searchRemote { docs, numFound }
 * @param append   true — догрузка следующей страницы, false — новый поиск
 * @returns {{ docs, fresh, numFound, page, exhausted }}
 */
export function mergePage(results, response, page, append) {
  const known = new Set(append ? results.docs.map((d) => d.uid) : []);
  const fresh = response.docs.filter((d) => !known.has(d.uid));
  return {
    docs: append ? results.docs.concat(fresh) : fresh,
    fresh,
    numFound: response.numFound,
    page,
    exhausted: !fresh.length,
  };
}

export const hasMorePages = (r) => !r.exhausted && r.docs.length < r.numFound && r.page < MAX_PAGE;
