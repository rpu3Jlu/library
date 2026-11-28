/**
 * Кэш картинок страниц для книги. Холсту нужна уже загруженная картинка: если начать переворот
 * до загрузки, на листе мелькнёт пустая бумага. Поэтому страницы подгружаются заранее,
 * а перетаскивание начинается, только когда всё нужное уже лежит в кэше.
 */
export function createPageImages(url) {
  const images = new Map();

  function load(page) {
    if (!page) return Promise.resolve(null);
    if (!images.has(page)) {
      const entry = new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = () => {
          entry.ready = image;
          resolve(image);
        };
        image.onerror = () => {
          images.delete(page); // следующая попытка загрузит заново, а не получит старую ошибку
          reject(new Error('page'));
        };
        image.src = url(page);
      });
      images.set(page, entry);
    }
    return images.get(page);
  }

  const sides = (spreads) => spreads.flatMap((pages) => [pages.left, pages.right]).filter(Boolean);

  return {
    /** Готовая к рисованию картинка или undefined, если она ещё грузится. */
    ready: (page) => images.get(page)?.ready,
    /** Загрузить все страницы разворотов; промис отклоняется, если хоть одна не пришла. */
    load: (...spreads) => Promise.all(sides(spreads).map(load)),
    has: (...spreads) => sides(spreads).every((page) => images.get(page)?.ready),
  };
}
