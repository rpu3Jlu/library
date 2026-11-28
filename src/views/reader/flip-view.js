/**
 * Режим «Книга» в читалке PDF: связывает книгу с перелистыванием с адресом, прогрессом и панелью.
 * Книга живёт, пока открыт этот режим: при уходе в «Страницы» или «PDF» холст и обработчики снимаются.
 */
import { t, L } from '../../i18n/index.js';
import { pageImage } from '../../ui/book-view.js';
import { createFlipbook } from './flipbook.js';
import { firstPage, pageRatio, pagesLabel, reachesEnd } from './flip-layout.js';
import { el } from './state.js';

let flip = null;
let mounted = null; // { bookId, abort }
let shown = null; // страницы, которые видит читатель прямо сейчас (во время переворота — будущие)

function showEnd(b, pages) {
  // Сканы в фонде — фрагменты: дойдя до конца, читатель должен понять, что книга не оборвалась.
  const end = b.fragment && reachesEnd(pages, b.pageCount);
  // Видимость, а не hidden: место под записку занято всегда, и книга не сдвигается, когда она появляется.
  el.rdFlipEnd.classList.toggle('on', end);
  el.rdFlipEnd.textContent = end ? t('rd.flipEnd') : '';
}

/** onPage(page) вызывается, когда книга встала на новый разворот: так страница попадает в адрес. */
export function mountFlip(b, page, onPage) {
  if (mounted && mounted.bookId === b.id) return;
  unmountFlip();
  const abort = new AbortController();
  mounted = { bookId: b.id, abort };
  el.rdFlipBook.style.setProperty('--ratio', String(pageRatio(b.ratios)));
  el.rdFlipBook.setAttribute('aria-label', L(b.title));
  flip = createFlipbook({
    root: el.rdFlipBook,
    layer: el.rdPdfView,
    total: b.pageCount,
    start: page,
    url: (n) => pageImage(b, n),
    label: (n) => `${L(b.title)} — ${t('rd.page', { i: n, n: b.pageCount })}`,
    signal: abort.signal,
    // Номер в панели меняется, как только лист пошёл, а адрес — когда он лёг.
    onPreview(pages) {
      shown = pages;
      onPage(null);
    },
    onChange(first, pages) {
      shown = pages;
      onPage(first);
    },
  });
  shown = flip.pages();
}

export function unmountFlip() {
  if (!mounted) return;
  mounted.abort.abort();
  mounted = null;
  flip = null;
  shown = null;
  el.rdFlipEnd.classList.remove('on');
}

export const flipActive = () => Boolean(flip);

/** Переход на страницу извне (ссылка, восстановленный адрес): книга встаёт на разворот с ней. */
export function flipGo(page) {
  if (flip) flip.go(page);
}

export function flipStep(dir) {
  if (!flip) return;
  if (dir > 0) flip.next();
  else flip.previous();
}

/** Подпись и доступность кнопок панели для текущего разворота; заодно показывает или прячет записку о конце. */
export function flipUi(b) {
  const pages = shown || flip.pages();
  showEnd(b, pages);
  return {
    info: t('rd.page', { i: pagesLabel(pages), n: b.pageCount }),
    atStart: firstPage(pages) === 1,
    atEnd: reachesEnd(pages, b.pageCount),
  };
}
