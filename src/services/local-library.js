/**
 * Фонд института: книги, которые открываются во встроенной читалке.
 * Данные лежат в src/data/*.json и попадают в бандл при сборке, поэтому сайт работает и с диска,
 * где браузер не даёт читать файлы через fetch.
 */
import rawBooks from '../data/local-books.json';
import rawFulltext from '../data/search-index.json';
import { BOOK_TYPES } from '../config/catalog.js';
import { strList } from './open-library/normalize.js';

const MAX_PAGES = 2000;
const DEFAULT_PAGE_RATIO = 1.414; // A4: высота/ширина, если у страницы нет замера

const pick = (obj) => ({ ru: String((obj && obj.ru) || ''), uz: String((obj && (obj.uz || obj.ru)) || '') });

// Пути проверяются до подстановки в href/src: данные редактируют руками, ошибка не должна стать ссылкой наружу.
const isSafePdfPath = (p) => typeof p === 'string' && /^books\/(?:pdf\/)?[A-Za-z0-9._-]+\.pdf$/.test(p);
const isSafeImage = (p) =>
  typeof p === 'string' &&
  (/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(p) ||
    /^books\/(?:covers|pages)\/[a-z0-9-]+(?:\/\d+)?\.(?:jpg|png|webp)$/.test(p));
const isSafeDir = (p) => typeof p === 'string' && /^books\/pages\/[a-z0-9-]+$/.test(p);

function commonFields(book) {
  return {
    source: 'local',
    uid: 'local:' + book.id,
    id: book.id,
    genre: String(book.genre || ''),
    type: BOOK_TYPES.includes(book.type) ? book.type : 'guide',
    subjects: strList(book.subjects, 20),
    level: book.level === 'mid' ? 'mid' : 'beg',
    year: Number.isInteger(book.year) ? book.year : null,
    languages: strList(book.languages, 5),
    title: pick(book.title),
    author: pick(book.author),
    description: pick(book.description),
    publisher: typeof book.publisher === 'string' ? book.publisher : '',
    added: typeof book.added === 'string' ? book.added : '',
  };
}

function pdfFields(book) {
  const pageCount =
    Number.isInteger(book.pageCount) && book.pageCount > 0 ? Math.min(book.pageCount, MAX_PAGES) : 0;
  const pageImages =
    Array.isArray(book.pageImages) &&
    book.pageImages.length === pageCount &&
    book.pageImages.every(isSafeImage)
      ? book.pageImages
      : null;
  return {
    format: 'pdf',
    pdf: isSafePdfPath(book.pdf) ? book.pdf : null,
    cover: isSafeImage(book.cover) ? book.cover : null,
    pagesDir: isSafeDir(book.pagesDir) ? book.pagesDir : null,
    pageImages,
    pageCount,
    // Пропорции страниц резервируют место заранее: при подгрузке картинок страница не прыгает.
    ratios: Array.from({ length: pageCount }, (_, i) => {
      const r = Array.isArray(book.ratios) ? Number(book.ratios[i]) : NaN;
      return Number.isFinite(r) && r > 0.2 && r < 5 ? r : DEFAULT_PAGE_RATIO;
    }),
    fragment: Boolean(book.fragment),
    chapters: [],
  };
}

function textFields(book) {
  const chapters = Array.isArray(book.chapters) ? book.chapters : [];
  return {
    format: 'text',
    pdf: {
      ru: isSafePdfPath(book.pdf && book.pdf.ru) ? book.pdf.ru : null,
      uz: isSafePdfPath(book.pdf && book.pdf.uz) ? book.pdf.uz : null,
    },
    cover: null,
    chapters: chapters.map((ch) => ({
      title: pick(ch.title),
      content: {
        ru: Array.isArray(ch.content && ch.content.ru) ? ch.content.ru : [],
        uz: Array.isArray(ch.content && ch.content.uz) ? ch.content.uz : [],
      },
    })),
  };
}

/**
 * Книгу, которую нечем открыть, не показываем вовсе: иначе читалка и «Продолжить чтение»
 * получают пустой список глав или страниц, а одна кривая запись ломает весь каталог.
 */
function isReadable(book) {
  if (book.format === 'pdf')
    return Boolean(book.pdf) || (book.pageCount > 0 && Boolean(book.pagesDir || book.pageImages));
  return book.chapters.length > 0;
}

export function normalizeLocal(book) {
  if (!book || typeof book.id !== 'string' || !/^[a-z0-9-]+$/.test(book.id)) return null;
  const specific = book.format === 'pdf' ? pdfFields(book) : textFields(book);
  const normalized = { ...commonFields(book), ...specific };
  return isReadable(normalized) ? normalized : null;
}

export const loadLocalBooks = (list = rawBooks) =>
  (Array.isArray(list) ? list : []).map(normalizeLocal).filter(Boolean);

let books = [];

/** Загружается один раз при старте; дальше каталог, главная и роутер читают общий список. */
export function initLocalLibrary(list = rawBooks) {
  books = loadLocalBooks(list);
  return books;
}

export const localBooks = () => books;
export const findLocalBook = (id) => books.find((b) => b.id === id) || null;

/** Текст страниц PDF (распознан OCR) — только для полнотекстового поиска. */
export const loadFulltext = (data = rawFulltext) => (data && typeof data === 'object' ? data : {});
