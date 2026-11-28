import { describe, it, expect, beforeEach, vi } from 'vitest';
import { shelf } from '../../src/core/shelf.js';
import { bookHref } from '../../src/ui/book-view.js';

const local = { source: 'local', uid: 'local:law-civil', id: 'law-civil' };
const ol = {
  source: 'ol',
  uid: 'ol:/works/OL1W',
  key: '/works/OL1W',
  title: 'Book',
  authors: ['A'],
  extra: 'x',
};

describe('shelf', () => {
  beforeEach(() => localStorage.clear());

  it('добавляет, переключает и считает книги', () => {
    expect(shelf.toggle(local)).toBe(true);
    expect(shelf.has(local.uid)).toBe(true);
    expect(shelf.toggle(local)).toBe(false);
    expect(shelf.count()).toBe(0);
  });
  it('свежая книга сверху, повторное добавление не дублирует', () => {
    shelf.add(local);
    shelf.add(ol);
    shelf.add(local);
    expect(shelf.items().map((i) => i.uid)).toEqual([ol.uid, local.uid]);
  });
  it('у книг Open Library хранит только нужные поля, у фонда — только uid', () => {
    shelf.add(ol);
    shelf.add(local);
    const [olItem, localItem] = [
      shelf.items().find((i) => i.uid === ol.uid),
      shelf.items().find((i) => i.uid === local.uid),
    ];
    expect(olItem.book).toMatchObject({ key: '/works/OL1W', title: 'Book' });
    expect(olItem.book).not.toHaveProperty('extra');
    expect(localItem.book).toBeNull();
  });
  it('сообщает подписчикам о новом количестве', () => {
    const fn = vi.fn();
    shelf.onChange(fn);
    shelf.add(local);
    expect(fn).toHaveBeenLastCalledWith(1);
  });
  it('битые данные в хранилище не ломают полку', () => {
    localStorage.setItem('eb-shelf', JSON.stringify([null, { nope: 1 }, { uid: 'local:x' }]));
    expect(shelf.count()).toBe(1);
  });
});

describe('bookHref', () => {
  it('строит адреса страниц книги', () => {
    expect(bookHref(local)).toBe('#/book/local/law-civil');
    expect(bookHref(ol)).toBe('#/book/ol/OL1W');
  });
});
