/**
 * «Моя полка» — отложенные книги, хранятся в браузере (аккаунтов на сайте нет).
 * У онлайн-книг (Open Library, Internet Archive, OpenAlex, Викитека) сохраняется снимок данных: полка должна открываться без сети и без повторных
 * запросов к API. Книги фонда хранятся по uid — их данные всегда есть в бандле.
 */
import { store } from './storage.js';

const KEY = 'eb-shelf';
const LIMIT = 200; // защита от разрастания localStorage
const listeners = new Set();

/** Поля онлайн-книги, которых хватает, чтобы нарисовать карточку и страницу книги. */
// prettier-ignore
const SNAPSHOT_FIELDS = {
  ol: ['source', 'uid', 'key', 'title', 'authors', 'year', 'coverId', 'subjects', 'languages', 'editionCount', 'pages', 'access', 'ia'],
  ia: ['source', 'uid', 'id', 'title', 'authors', 'year', 'subjects', 'languages', 'pages', 'access', 'ia'],
  oa: ['source', 'uid', 'id', 'title', 'authors', 'year', 'languages', 'topic', 'subjects', 'pdfUrl', 'landingUrl', 'license', 'access'],
  ws: ['source', 'uid', 'id', 'title', 'part', 'authors', 'year', 'subjects', 'languages', 'snippet', 'access'],
};

function snapshot(book) {
  const fields = SNAPSHOT_FIELDS[book.source];
  return fields ? Object.fromEntries(fields.map((f) => [f, book[f]])) : null;
}

function read() {
  const list = store.get(KEY, []);
  return Array.isArray(list) ? list.filter((item) => item && typeof item.uid === 'string') : [];
}

function write(list) {
  store.set(KEY, list.slice(0, LIMIT));
  listeners.forEach((fn) => fn(list.length));
}

export const shelf = {
  /** Свежие сверху: так полка работает как «последнее, что я отложил». */
  items: () => read(),
  has: (uid) => read().some((item) => item.uid === uid),
  count: () => read().length,
  add(book) {
    if (this.has(book.uid)) return;
    write([{ uid: book.uid, book: snapshot(book), at: Date.now() }, ...read()]);
  },
  remove(uid) {
    write(read().filter((item) => item.uid !== uid));
  },
  /** @returns {boolean} лежит ли книга на полке после переключения */
  toggle(book) {
    if (this.has(book.uid)) {
      this.remove(book.uid);
      return false;
    }
    this.add(book);
    return true;
  },
  onChange: (fn) => listeners.add(fn),
};
