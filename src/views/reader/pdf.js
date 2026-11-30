/**
 * Режим PDF-книг фонда.
 *   «Страницы» — заранее отрисованные картинки: работают везде, включая телефоны, где встроенного
 *                просмотрщика PDF нет; миниатюры, масштаб, «по ширине», клавиши ← → + −.
 *   «Книга»    — те же картинки разворотами с перелистыванием (flip-view.js).
 *   «PDF»      — оригинальный файл во встроенном просмотрщике браузера (на компьютере).
 */
import { escapeHtml as esc } from '../../core/html.js';
import { store } from '../../core/storage.js';
import { progress } from '../../core/progress.js';
import { t, L } from '../../i18n/index.js';
import { hasPageImages, hitLabel, localPdf, pageImage } from '../../ui/book-view.js';
import { el, reader, ZOOMS, DEFAULT_ZOOM } from './state.js';
import { mountFlip, unmountFlip, flipActive, flipGo, flipStep, flipUi } from './flip-view.js';
import { BOOK_FIRST_QUERY, pickView } from './view-mode.js';

const PAGE_WIDTH_PX = 820; // ширина страницы при масштабе 100 %
const PAGE_TOP_GAP = 16; // совпадает с отступом ленты сверху (--s-4 в reader.css): страница встаёт ровно в окно

function figureHtml(b, p, n) {
  const lazy = p > 2 ? 'loading="lazy"' : ''; // первые страницы видны сразу — их не откладываем
  // --r — пропорция листа: по ней CSS вписывает страницу в высоту окна, не дожидаясь загрузки картинки.
  return `<figure class="pg" id="pg-${p}" data-page="${p}" style="--r:${b.ratios[p - 1]}">
        <div class="pg-sheet"><img src="${esc(pageImage(b, p))}" alt="${esc(L(b.title))} — ${esc(hitLabel(b, p))}" ${lazy} decoding="async"></div>
        <figcaption>${p} / ${n}</figcaption></figure>`;
}

function thumbHtml(b, p) {
  return `<button type="button" class="thumb" data-thumb="${p}" aria-label="${esc(hitLabel(b, p))}">
        <span style="aspect-ratio:1/${b.ratios[p - 1]}"><img src="${esc(pageImage(b, p))}" alt="" loading="lazy" decoding="async"></span><small>${p}</small></button>`;
}

/** Текущая страница — та, что занимает больше всего места на экране, а не первая видимая. */
function observePages() {
  const visible = new Map();
  reader.pageObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => visible.set(Number(entry.target.dataset.page), entry.intersectionRatio));
      let best = reader.page;
      let bestRatio = -1;
      visible.forEach((ratio, page) => {
        if (ratio > bestRatio) {
          bestRatio = ratio;
          best = page;
        }
      });
      // Во время программной прокрутки страницы пролетают мимо — их не считаем «прочитанными».
      if (bestRatio > 0 && best !== reader.page && !reader.scrollingTo) setCurrentPage(best);
    },
    { root: el.rdPages, threshold: [0, 0.25, 0.5, 0.75, 1] },
  );
  el.rdPagesInner.querySelectorAll('.pg').forEach((fig) => reader.pageObserver.observe(fig));
}

function buildPages(b) {
  if (reader.pageObserver) reader.pageObserver.disconnect();
  const pages = Array.from({ length: b.pageCount }, (_, i) => i + 1);
  el.rdPagesInner.innerHTML = pages.map((p) => figureHtml(b, p, b.pageCount)).join('');
  el.rdThumbs.innerHTML =
    `<h2 class="rd-side-h">${esc(t('rd.thumbs'))}</h2>` + pages.map((p) => thumbHtml(b, p)).join('');
  observePages();
}

/** Номер страницы попадает в адрес без записи в историю: «Назад» выходит из читалки, а не листает. */
function setCurrentPage(page) {
  reader.page = page;
  updatePageUi();
  progress.save(reader.book.id, page, reader.book.pageCount);
  history.replaceState(null, '', `#/read/local/${encodeURIComponent(reader.book.id)}/${page}`);
}

/** Режим, который реально показан: без картинок страниц остаётся только PDF, без файла — только картинки. */
export function activeView(b = reader.book) {
  return pickView({
    saved: reader.view,
    hasImages: hasPageImages(b),
    hasPdf: Boolean(localPdf(b)),
    wide: matchMedia(BOOK_FIRST_QUERY).matches,
  });
}

/** В «Книге» листают разворотами, поэтому шаг берёт сама книга, а не номер страницы ± 1. */
export function stepPage(dir) {
  if (flipActive()) flipStep(dir);
  else goPage(reader.page + dir);
}

/** null — лист ещё летит: меняем только подпись в панели, адрес и прогресс дождутся, пока он ляжет. */
const onFlipPage = (page) => (page === null ? updatePageUi() : setCurrentPage(page));

export function updatePageUi() {
  const b = reader.book;
  if (!b || reader.mode !== 'pdf') return;
  const flip = flipActive() ? flipUi(b) : null;
  el.pgInfo.textContent = flip ? flip.info : t('rd.page', { i: reader.page, n: b.pageCount });
  el.pgPrev.disabled = flip ? flip.atStart : reader.page <= 1;
  el.pgNext.disabled = flip ? flip.atEnd : reader.page >= b.pageCount;
  el.rdProg.style.width = (reader.page / b.pageCount) * 100 + '%';
  el.rdThumbs.querySelectorAll('.thumb').forEach((th) => {
    const on = Number(th.dataset.thumb) === reader.page;
    th.classList.toggle('active', on);
    if (on) th.setAttribute('aria-current', 'page');
    else th.removeAttribute('aria-current');
  });
  const active = el.rdThumbs.querySelector('.thumb.active');
  if (active && !el.rdThumbs.hidden) {
    const top = active.offsetTop - el.rdThumbs.clientHeight / 2 + active.offsetHeight / 2;
    el.rdThumbs.scrollTo({ top, behavior: 'smooth' });
  }
}

export function scrollToPage(page, smooth = true) {
  const fig = document.getElementById('pg-' + page);
  if (!fig) return;
  reader.scrollingTo = true;
  el.rdPages.scrollTo({ top: fig.offsetTop - PAGE_TOP_GAP, behavior: smooth ? 'smooth' : 'auto' });
  clearTimeout(reader.scrollTimer);
  reader.scrollTimer = setTimeout(
    () => {
      reader.scrollingTo = false;
    },
    smooth ? 700 : 60,
  );
}

export function goPage(page) {
  const b = reader.book;
  if (!b || reader.mode !== 'pdf') return;
  const p = Math.min(Math.max(1, page), b.pageCount);
  const view = activeView(b);
  if (view === 'book') {
    flipGo(p); // адрес обновит сама книга, когда встанет на разворот с этой страницей
    return;
  }
  setCurrentPage(p);
  if (view === 'pdf') showNative(true);
  else scrollToPage(p);
}

/** «Целиком» вписывает каждую страницу в окно (CSS считает по высоте), масштаб задаёт ширину в пикселях. */
function applyZoom(keepPage = true) {
  el.rdPagesInner.classList.toggle('fit', reader.fit);
  el.rdPagesInner.style.setProperty('--pg-max', Math.round(ZOOMS[reader.zoom] * PAGE_WIDTH_PX) + 'px');
  el.zoomFit.setAttribute('aria-pressed', String(reader.fit));
  el.zoomOut.disabled = !reader.fit && reader.zoom <= 0;
  el.zoomIn.disabled = !reader.fit && reader.zoom >= ZOOMS.length - 1;
  if (keepPage) requestAnimationFrame(() => scrollToPage(reader.page, false));
}

export function setZoom(index) {
  reader.fit = false;
  reader.zoom = Math.min(ZOOMS.length - 1, Math.max(0, index));
  store.set('eb-pdf-zoom', reader.zoom);
  store.set('eb-pdf-fit', false);
  applyZoom();
}

/** Из режима «по ширине» шаг масштаба считается от 100 %: так кнопки ведут себя предсказуемо. */
export const zoomStep = (dir) => setZoom(reader.fit ? DEFAULT_ZOOM + dir : reader.zoom + dir);

export function setFit(on) {
  reader.fit = on;
  store.set('eb-pdf-fit', on);
  applyZoom();
}

export function setView(view) {
  reader.view = view;
  store.set('eb-pdf-view', view);
  renderPdf();
  if (view === 'pages') requestAnimationFrame(() => scrollToPage(reader.page, false));
}

/** #page= открывает нужную страницу во встроенном просмотрщике (Chrome, Firefox, Edge). */
function showNative(force = false) {
  const pdf = localPdf(reader.book);
  if (!pdf) return;
  let frame = el.rdNative.querySelector('iframe');
  if (frame && !force && frame.dataset.book === reader.book.id) return;
  if (frame) frame.remove();
  frame = document.createElement('iframe');
  frame.dataset.book = reader.book.id;
  frame.title = L(reader.book.title);
  frame.src = `${pdf}#page=${reader.page}&view=FitH`;
  el.rdNative.appendChild(frame);
}

export function removeNative() {
  const frame = el.rdNative.querySelector('iframe');
  if (frame) frame.remove();
}

function renderLinks(pdf) {
  el.rdPdf.hidden = !pdf;
  el.rdExternal.hidden = !pdf;
  if (!pdf) return;
  el.rdPdf.href = pdf;
  el.rdPdf.setAttribute('download', '');
  el.rdPdf.removeAttribute('target');
  el.rdExternal.href = pdf;
  el.rdExternal.setAttribute('aria-label', t('act.openPdf'));
  el.rdExternal.title = t('act.openPdf');
}

export function renderPdf() {
  const b = reader.book;
  const pdf = localPdf(b);
  renderLinks(pdf);
  // Без картинок страниц выбирать не из чего: остаётся только PDF.
  el.viewSwitch.hidden = !hasPageImages(b);
  el.viewPdf.hidden = !pdf;
  const view = activeView(b);
  const buttons = { pages: el.viewPages, book: el.viewBook, pdf: el.viewPdf };
  const labels = { pages: 'rd.viewPages', book: 'rd.viewBook', pdf: 'rd.viewPdf' };
  Object.entries(buttons).forEach(([name, button]) => {
    button.setAttribute('aria-pressed', String(view === name));
    button.lastElementChild.textContent = t(labels[name]);
  });

  if (reader.renderedPdf !== b.id) {
    reader.renderedPdf = b.id;
    buildPages(b);
  }
  el.rdPages.hidden = view !== 'pages';
  el.rdThumbs.hidden = view !== 'pages';
  el.rdFloat.hidden = view === 'pdf';
  // Масштаб в «Книге» не нужен: разворот всегда вписан в экран целиком.
  [el.zoomOut, el.zoomIn, el.zoomFit, el.zoomSep].forEach((node) => {
    node.hidden = view !== 'pages';
  });
  el.rdFlip.hidden = view !== 'book';
  if (view === 'book') mountFlip(b, reader.page, onFlipPage);
  else unmountFlip();
  el.rdNative.hidden = view !== 'pdf';
  if (view === 'pdf') showNative();
  else removeNative();

  const note = b.fragment ? t('rd.fragmentNote', { n: b.pageCount }) : '';
  el.rdFootText.textContent = view === 'pdf' ? t('rd.pdfHint') : note;
  el.rdFoot.hidden = !el.rdFootText.textContent;
  applyZoom(false);
  updatePageUi();
}

export function resetPdfView() {
  if (reader.pageObserver) reader.pageObserver.disconnect();
  unmountFlip();
  removeNative();
  reader.renderedPdf = null;
  el.rdPagesInner.innerHTML = '';
  el.rdThumbs.innerHTML = '';
}
