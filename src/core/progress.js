/**
 * Прогресс чтения книг фонда хранится в браузере: аккаунтов нет, а «Продолжить чтение»
 * должно работать между визитами.
 * Позиция: у текстовых книг — номер главы с 0, у PDF — номер страницы с 1 (как в адресе читалки).
 */
import { store } from './storage.js';

const KEY = 'eb-progress';

export const progress = {
  all() {
    const p = store.get(KEY, {});
    return p && typeof p === 'object' ? p : {};
  },
  get(id) {
    return this.all()[id] || null;
  },
  save(id, pos, total) {
    const all = this.all();
    const prev = all[id] || { max: -1, last: 0 };
    all[id] = { max: Math.max(prev.max, pos), last: pos, total, at: Date.now() };
    store.set(KEY, all);
  },
  percent(book) {
    const p = this.get(book.id);
    if (!p) return 0;
    const done =
      book.format === 'pdf'
        ? p.max / Math.max(1, book.pageCount)
        : (p.max + 1) / Math.max(1, book.chapters.length);
    return Math.min(100, Math.max(0, Math.round(done * 100)));
  },
};
