/**
 * Раскладка книги с перелистыванием: какие страницы видны и куда можно листать.
 * Чистые функции без DOM — их проверяют юнит-тесты, а flipbook.js только рисует результат.
 *
 * Разворот (spread) — то, что видно за раз. На широком экране первый разворот открывается
 * одной правой страницей, как настоящая книга, дальше страницы идут парами: 2–3, 4–5…
 * На узком экране разворот — это одна страница.
 */

/** Две страницы помещаются рядом: широкий экран или телефон, повёрнутый боком. */
export const WIDE_QUERY = '(min-width: 861px), (min-width: 560px) and (orientation: landscape)';

/** Разворот из одной страницы бессмыслен: книга из одного листа всегда показывается по одному. */
export const isSpreadLayout = (screenIsWide, total) => Boolean(screenIsWide) && total > 1;

export function clampPage(page, total) {
  const last = Math.max(1, total | 0);
  const n = Math.round(Number(page));
  return Number.isFinite(n) ? Math.min(Math.max(1, n), last) : 1;
}

export const spreadOf = (page, wide) => (wide ? Math.floor(page / 2) : page - 1);
export const lastSpread = (total, wide) => spreadOf(Math.max(1, total), wide);

/** null на месте страницы — пустая сторона: слева от первой страницы и справа от последней чётной. */
export function pagesOf(index, total, wide) {
  if (!wide) return { left: null, right: index + 1 };
  const left = index === 0 ? null : index * 2;
  const right = index * 2 + 1 <= total ? index * 2 + 1 : null;
  return { left, right };
}

export const shownPages = (pages) => [pages.left, pages.right].filter(Boolean);

/** Текущей страницей считается левая: её номер уходит в адрес и в прогресс чтения. */
export const firstPage = (pages) => pages.left || pages.right;

/** «2–3» для разворота, «1» для одной страницы. */
export const pagesLabel = (pages) => shownPages(pages).join('–');

export const reachesEnd = (pages, total) => shownPages(pages).includes(total);

/**
 * Пропорция листа для всей книги. Сканы обычно одного формата, но вклейка или обложка
 * может выбиваться — медиана не даёт одной такой странице исказить все остальные.
 */
export function pageRatio(ratios, fallback = Math.SQRT2) {
  const valid = (ratios || []).filter((r) => Number.isFinite(r) && r > 0).sort((a, b) => a - b);
  if (!valid.length) return fallback;
  const mid = Math.floor(valid.length / 2);
  return valid.length % 2 ? valid[mid] : (valid[mid - 1] + valid[mid]) / 2;
}

/** Толщина обреза в пикселях: у фрагмента в десяток страниц он едва заметен, у толстого скана заметнее. */
export const edgeWidth = (total) =>
  Math.round(Math.min(14, Math.max(4, Math.sqrt(Math.max(1, total)) * 1.6)));

/**
 * Что изображает переворачиваемый лист: front — его лицевая сторона (уходит), back — оборот
 * (ложится на другую сторону разворота), under — страница, которая открывается под ним.
 * dir = -1 — лист берут слева. На узком экране лист назад прилетает слева (reversed):
 * это прямой переворот, проигранный наоборот, а оборот у одиночной страницы — чистая бумага (back = undefined).
 */
export function turnSides(current, next, wide, forward) {
  const dir = wide && !forward ? -1 : 1;
  const slots = { dir, frontSlot: dir > 0 ? 'right' : 'left', backSlot: dir > 0 ? 'left' : 'right' };
  if (!wide) {
    const front = forward ? current.right : next.right;
    const under = forward ? next.right : current.right;
    return { ...slots, reversed: !forward, front, back: undefined, under };
  }
  if (forward) return { ...slots, reversed: false, front: current.right, back: next.left, under: next.right };
  return { ...slots, reversed: false, front: current.left, back: next.right, under: next.left };
}

/** Доля прочитанного для обрезов слева и справа: 0 — книга только открыта, 1 — дочитана. */
export function readShare(index, total, wide) {
  const last = lastSpread(total, wide);
  return last ? index / last : 0;
}
