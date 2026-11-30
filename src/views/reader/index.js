/**
 * Читалка: полноэкранный слой поверх каталога. Позиция хранится в адресе
 * (#/read/local/<id>/<n>, #/read/ia/<id>, #/read/ws/<pageid>), поэтому ссылку на главу или страницу можно отправить.
 */
import { $ } from '../../core/dom.js';
import { progress } from '../../core/progress.js';
import { findByIa } from '../../core/registry.js';
import { GENRES } from '../../config/catalog.js';
import { t, L, genreName, onLangChange } from '../../i18n/index.js';
import { getArchiveLinks } from '../../services/open-library/index.js';
import { scrollLock } from '../../ui/scroll-lock.js';
import { el, reader, chapterHref } from './state.js';
import { renderText, setFont } from './text.js';
import { renderPdf, goPage, scrollToPage, setFit, setView, zoomStep, resetPdfView } from './pdf.js';
import { activeView, stepPage } from './pdf.js';
import { renderArchive, removeArchiveFrame } from './archive.js';
import { renderWikisource, startWikisource, retryWikisource, stopWikisource } from './wikisource.js';

const ELEMENT_IDS = [
  'reader', 'rdClose', 'rdSec', 'rdBook', 'fsMinus', 'fsPlus', 'rdPdf', 'rdExternal', 'tocBtn',
  'rdProgressBar', 'rdProg', 'rdBody', 'rdToc', 'rdKicker', 'rdChTitle', 'rdContent', 'rdNav', 'rdFrame',
  'rdFoot', 'rdFootText', 'rdPdfView', 'rdThumbs', 'rdPages', 'rdPagesInner', 'rdNative', 'rdFloat',
  'pgPrev', 'pgNext', 'pgInfo', 'zoomOut', 'zoomIn', 'zoomFit', 'zoomSep', 'viewSwitch', 'viewPages',
  'viewBook', 'viewPdf', 'rdFlip', 'rdFlipBook', 'rdFlipEnd',
]; // prettier-ignore

function localHeader(book) {
  const genre = GENRES.find((g) => g.id === book.genre);
  el.rdSec.textContent = (genre ? genreName(genre) : t('badge.local')) + ' · ' + t('badge.local');
  el.rdBook.textContent = L(book.title);
}

function render() {
  const mode = reader.mode;
  const textLayout = mode === 'text' || mode === 'ws'; // Викитека читается в раскладке текстовых книг
  el.rdBody.hidden = !textLayout;
  // У страницы Викитеки одна «глава»: без оглавления и полосы прогресса, текст — по центру.
  el.rdBody.classList.toggle('is-single', mode === 'ws');
  el.rdToc.hidden = mode === 'ws';
  el.rdProgressBar.hidden = mode === 'ia' || mode === 'ws';
  el.fsMinus.hidden = !textLayout;
  el.fsPlus.hidden = !textLayout;
  el.tocBtn.hidden = mode !== 'text';
  el.rdFrame.hidden = mode !== 'ia';
  el.rdPdfView.hidden = mode !== 'pdf';
  el.viewSwitch.hidden = mode !== 'pdf';
  el.rdExternal.hidden = mode === 'text';
  el.rdFoot.hidden = textLayout;
  if (mode !== 'ia') removeArchiveFrame();
  if (mode === 'ia') {
    renderArchive();
    return;
  }
  if (mode === 'ws') {
    renderWikisource();
    return;
  }
  localHeader(reader.book);
  if (mode === 'text') renderText();
  else renderPdf();
}

function show({ returnHash, fromApp } = {}) {
  if (!el.reader.hidden) return;
  reader.lastFocus = document.activeElement;
  reader.returnHash = returnHash || '#/books';
  reader.fromApp = Boolean(fromApp);
  el.reader.hidden = false;
  scrollLock.lock('reader');
  // Фокус в диалог нужен клавиатуре и скринридеру, но кольцо на «назад» после клика мышью выглядит как сбой.
  el.rdClose.focus({ focusVisible: false });
}

function openText(book, pos, opts) {
  const ch = Math.min(Math.max(0, pos | 0), book.chapters.length - 1);
  const changedBook = reader.book !== book || reader.mode !== 'text';
  Object.assign(reader, { mode: 'text', book, chapter: ch, iaId: null });
  progress.save(book.id, ch, book.chapters.length);
  show(opts);
  render();
  el.rdBody.scrollTop = 0;
  el.rdToc.classList.remove('open');
  if (changedBook) setFont(reader.fontSize);
}

function openPdf(book, pos, opts) {
  const page = Math.min(Math.max(1, pos | 0 || 1), Math.max(1, book.pageCount));
  const sameBook = reader.mode === 'pdf' && reader.book === book;
  Object.assign(reader, { mode: 'pdf', book, iaId: null });
  show(opts);
  if (sameBook) {
    goPage(page);
  } else {
    reader.page = page;
    render();
    requestAnimationFrame(() => scrollToPage(page, false)); // ждём раскладку, потом встаём на страницу
  }
  progress.save(book.id, page, book.pageCount);
}

export function openLocal(book, pos, opts) {
  if (book.format === 'pdf') openPdf(book, pos, opts);
  else openText(book, pos, opts);
}

export function openArchive(iaId, opts) {
  if (!getArchiveLinks(iaId)) return false;
  Object.assign(reader, { mode: 'ia', iaId, book: findByIa(iaId) });
  show(opts);
  render();
  return true;
}

export function openWikisource(pageid, opts) {
  const changed = reader.mode !== 'ws' || reader.wsId !== pageid;
  Object.assign(reader, { mode: 'ws', book: null, iaId: null, wsId: pageid });
  show(opts);
  render();
  startWikisource(pageid);
  if (changed) {
    el.rdBody.scrollTop = 0;
    setFont(reader.fontSize);
  }
}

/**
 * Пришли из сайта — возвращаемся по истории (сохраняются прокрутка и фильтры каталога);
 * открыли ссылку напрямую — уходим в каталог без лишней записи в истории.
 */
function close() {
  if (el.reader.hidden) return;
  if (reader.fromApp && history.length > 1) history.back();
  else location.replace(reader.returnHash);
}

/** Вызывается роутером при уходе со страницы читалки. */
export function hideReader() {
  if (el.reader.hidden) return;
  el.reader.hidden = true;
  el.rdToc.classList.remove('open');
  removeArchiveFrame();
  resetPdfView();
  stopWikisource();
  reader.mode = null;
  scrollLock.unlock('reader');
  if (reader.lastFocus && document.contains(reader.lastFocus)) reader.lastFocus.focus();
}

function onKeydown(e) {
  if (el.reader.hidden) return;
  if (e.key === 'Escape') {
    e.preventDefault();
    close();
    return;
  }
  if (e.target.closest('input, textarea, select')) return;
  if (reader.mode === 'text') {
    const last = reader.book.chapters.length - 1;
    if (e.key === 'ArrowRight' && reader.chapter < last)
      location.replace(chapterHref(reader.book, reader.chapter + 1));
    if (e.key === 'ArrowLeft' && reader.chapter > 0)
      location.replace(chapterHref(reader.book, reader.chapter - 1));
  } else if (reader.mode === 'pdf' && activeView() !== 'pdf') {
    const keys = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 };
    if (keys[e.key]) {
      e.preventDefault();
      stepPage(keys[e.key]);
    }
    if (activeView() !== 'pages') return;
    if (e.key === '+' || e.key === '=') zoomStep(1);
    if (e.key === '-') zoomStep(-1);
  }
}

function bindControls() {
  el.rdClose.addEventListener('click', close);
  el.fsMinus.addEventListener('click', () => setFont(reader.fontSize - 1));
  el.fsPlus.addEventListener('click', () => setFont(reader.fontSize + 1));
  el.tocBtn.addEventListener('click', () => {
    const open = el.rdToc.classList.toggle('open');
    el.tocBtn.setAttribute('aria-expanded', String(open));
  });
  el.rdToc.addEventListener('click', (e) => {
    if (e.target.closest('a')) el.rdToc.classList.remove('open');
  });
  el.rdNav.addEventListener('click', (e) => {
    if (e.target.closest('[data-rd="back"]')) close();
  });
  el.rdContent.addEventListener('click', (e) => {
    if (e.target.closest('[data-rd="ws-retry"]')) retryWikisource();
  });
  el.pgPrev.addEventListener('click', () => stepPage(-1));
  el.pgNext.addEventListener('click', () => stepPage(1));
  el.zoomOut.addEventListener('click', () => zoomStep(-1));
  el.zoomIn.addEventListener('click', () => zoomStep(1));
  el.zoomFit.addEventListener('click', () => setFit(!reader.fit));
  el.viewPages.addEventListener('click', () => setView('pages'));
  el.viewBook.addEventListener('click', () => setView('book'));
  el.viewPdf.addEventListener('click', () => setView('pdf'));
  el.rdThumbs.addEventListener('click', (e) => {
    const thumb = e.target.closest('[data-thumb]');
    if (thumb) goPage(Number(thumb.dataset.thumb));
  });
}

export function initReader() {
  ELEMENT_IDS.forEach((id) => {
    el[id] = $('#' + id);
  });
  bindControls();
  // Переходы между главами меняют адрес без записи в историю: «Назад» выводит из читалки, а не листает главы.
  el.reader.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#/read/local/"]');
    if (!link || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    location.replace(link.getAttribute('href'));
  });
  document.addEventListener('keydown', onKeydown);
  onLangChange(() => {
    if (!el.reader.hidden) render();
  });
}
