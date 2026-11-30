import { describe, it, expect } from 'vitest';
import { mergePage, hasMorePages, MAX_PAGE } from '../../src/core/paging.js';

const doc = (n) => ({ key: `/works/OL${n}W`, uid: `ol:/works/OL${n}W` });

describe('mergePage', () => {
  it('новый поиск заменяет список', () => {
    const r = mergePage({ docs: [doc(1)] }, { docs: [doc(2), doc(3)], numFound: 40 }, 1, false);
    expect(r.docs.map((d) => d.key)).toEqual(['/works/OL2W', '/works/OL3W']);
    expect(r).toMatchObject({ numFound: 40, page: 1, exhausted: false });
  });
  it('догрузка добавляет только новые книги', () => {
    const r = mergePage({ docs: [doc(1), doc(2)] }, { docs: [doc(2), doc(3)], numFound: 40 }, 2, true);
    expect(r.fresh.map((d) => d.key)).toEqual(['/works/OL3W']);
    expect(r.docs).toHaveLength(3);
  });
  // #7: раньше кнопка «Показать ещё» оставалась, если страница состояла из одних дублей.
  it('страница из одних дублей — конец списка', () => {
    const r = mergePage({ docs: [doc(1), doc(2)] }, { docs: [doc(1), doc(2)], numFound: 40 }, 2, true);
    expect(r.exhausted).toBe(true);
    expect(hasMorePages(r)).toBe(false);
  });
});

describe('hasMorePages', () => {
  const base = { docs: [doc(1)], numFound: 10, page: 1, exhausted: false };
  it('есть ещё, пока показано меньше найденного', () => {
    expect(hasMorePages(base)).toBe(true);
    expect(hasMorePages({ ...base, docs: Array.from({ length: 10 }, (_, i) => doc(i)) })).toBe(false);
  });
  it('останавливается на последней странице Open Library', () => {
    expect(hasMorePages({ ...base, numFound: 1e6, page: MAX_PAGE })).toBe(false);
  });
});
