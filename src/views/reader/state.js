/**
 * Общее состояние читалки для четырёх режимов (текст, PDF, Internet Archive, Викитека).
 * Настройки просмотра PDF и размер шрифта переживают перезагрузку: читатель настраивает их один раз.
 */
import { store } from '../../core/storage.js';

export const ZOOMS = [0.5, 0.65, 0.8, 1, 1.25, 1.5, 2];
export const DEFAULT_ZOOM = 3; // индекс 100 % в ZOOMS
export const FONT = { min: 15, max: 26, fallback: 19 };

export const el = {};

export const reader = {
  mode: null, // 'text' | 'pdf' | 'ia' | 'ws'
  book: null,
  chapter: 0,
  page: 1,
  iaId: null,
  wsId: null,
  returnHash: '#/books',
  fromApp: false,
  lastFocus: null,
  renderedPdf: null,
  pageObserver: null,
  scrollingTo: false,
  scrollTimer: null,
  view: store.get('eb-pdf-view', null), // null — читатель ещё не выбирал, режим подберётся по экрану
  zoom: store.get('eb-pdf-zoom', DEFAULT_ZOOM),
  fit: store.get('eb-pdf-fit', true),
  fontSize: store.get('eb-fs', FONT.fallback),
};

// В хранилище могло остаться что угодно (старая версия сайта, ручная правка) — проверяем.
if (!Number.isInteger(reader.zoom) || reader.zoom < 0 || reader.zoom >= ZOOMS.length)
  reader.zoom = DEFAULT_ZOOM;
if (typeof reader.fit !== 'boolean') reader.fit = true;
if (!Number.isInteger(reader.fontSize) || reader.fontSize < FONT.min || reader.fontSize > FONT.max) {
  reader.fontSize = FONT.fallback;
}

export const chapterHref = (book, i) => `#/read/local/${encodeURIComponent(book.id)}/${i}`;
