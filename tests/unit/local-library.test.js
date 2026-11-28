import { describe, it, expect } from 'vitest';
import { normalizeLocal, loadLocalBooks } from '../../src/services/local-library.js';
import ru from '../../src/i18n/ru.json';
import uz from '../../src/i18n/uz.json';
import { BOOK_TYPES, GENRES } from '../../src/config/catalog.js';

describe('normalizeLocal', () => {
  it('отбрасывает книгу с плохим id', () => {
    expect(normalizeLocal({ id: '../etc' })).toBeNull();
    expect(normalizeLocal(null)).toBeNull();
  });
  it('небезопасные пути к файлам не попадают в данные', () => {
    const b = normalizeLocal({
      id: 'x',
      format: 'pdf',
      pdf: 'https://evil.example/a.pdf',
      cover: 'javascript:alert(1)',
      pagesDir: '../secret',
      pageCount: 2,
    });
    expect(b).toMatchObject({ pdf: null, cover: null, pagesDir: null, pageCount: 2 });
  });
  it('подставляет пропорции A4, если замера страницы нет', () => {
    const b = normalizeLocal({ id: 'x', format: 'pdf', pageCount: 2, ratios: [1.3, 'bad'] });
    expect(b.ratios).toEqual([1.3, 1.414]);
  });
  it('узбекский текст по умолчанию берётся из русского', () => {
    const b = normalizeLocal({ id: 'x', title: { ru: 'Право' } });
    expect(b.title).toEqual({ ru: 'Право', uz: 'Право' });
  });
});

describe('данные фонда', () => {
  const books = loadLocalBooks();

  it('все книги проходят нормализацию', () => {
    expect(books.length).toBeGreaterThan(0);
  });
  it('у каждой книги известный раздел и тип', () => {
    const genres = GENRES.map((g) => g.id);
    books.forEach((b) => {
      expect(genres, b.id).toContain(b.genre);
      expect(BOOK_TYPES, b.id).toContain(b.type);
    });
  });
  it('у PDF есть файл и страницы, у текстовых — главы', () => {
    books.forEach((b) => {
      if (b.format === 'pdf') {
        expect(b.pdf, b.id).toBeTruthy();
        expect(b.pageCount, b.id).toBeGreaterThan(0);
      } else {
        expect(b.chapters.length, b.id).toBeGreaterThan(0);
      }
    });
  });
});

describe('словари', () => {
  it('в RU и UZ одинаковый набор ключей', () => {
    expect(Object.keys(uz).sort()).toEqual(Object.keys(ru).sort());
  });
  it('у каждого типа издания есть подпись', () => {
    BOOK_TYPES.forEach((type) => expect(ru, type).toHaveProperty('type.' + type));
  });
  it('подстановки {n} совпадают в обоих языках', () => {
    const vars = (s) => (s.match(/\{\w+\}/g) || []).sort().join();
    Object.keys(ru).forEach((k) => expect(vars(uz[k]), k).toBe(vars(ru[k])));
  });
});
