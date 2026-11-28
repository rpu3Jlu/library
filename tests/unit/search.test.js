import { describe, it, expect, beforeAll } from 'vitest';
import { toKey, stem, termOf, distance, tokenize } from '../../src/services/search/text.js';
import { createSearchEngine } from '../../src/services/search/engine.js';
import { localSearch } from '../../src/services/search/local-search.js';
import { normalizeState } from '../../src/core/url-state.js';
import { loadLocalBooks, loadFulltext } from '../../src/services/local-library.js';

describe('text', () => {
  it('кириллица и латиница сводятся к одному ключу', () => {
    expect(toKey('Сиёсатшунослик')).toBe(toKey('siyosatshunoslik'));
    expect(toKey('Звеков')).toBe(toKey('zvekov'));
    expect(toKey("O'zbek")).toBe(toKey('Ўзбек'));
    expect(toKey('Қонун')).toBe(toKey('qonun'));
  });
  it('разные окончания дают одну основу', () => {
    expect(termOf('страхование')).toBe(termOf('страхования'));
    expect(termOf('экономических')).toBe(termOf('экономический'));
  });
  it('короткие слова и числа не обрезаются', () => {
    expect(stem('pravo')).toBe('prav');
    expect(stem('prav')).toBe('prav'); // 4 буквы — уже минимальная основа
    expect(stem('2022')).toBe('2022');
  });
  it('расстояние Левенштейна с ранним выходом', () => {
    expect(distance('kitten', 'sitting', 3)).toBe(3);
    expect(distance('abc', 'abc', 1)).toBe(0);
    expect(distance('abcdef', 'xyz', 1)).toBe(2); // разница длин больше предела — сразу max+1
  });
  it('разбивает на слова с апострофами', () => {
    expect(tokenize("O'zbekiston, 2022-yil")).toEqual(["O'zbekiston", '2022', 'yil']);
  });
});

const book = (id, title, extra = {}) => ({
  id,
  uid: 'local:' + id,
  format: 'text',
  genre: 'law',
  type: 'guide',
  subjects: [],
  languages: ['rus'],
  year: 2020,
  title: { ru: title, uz: title },
  author: { ru: 'Автор', uz: 'Автор' },
  description: { ru: '', uz: '' },
  publisher: '',
  chapters: [],
  ...extra,
});

describe('createSearchEngine', () => {
  const engine = createSearchEngine();
  const books = [
    book('marine', 'Морское право'),
    book('civil', 'Гражданское право', { author: { ru: 'Иванов', uz: 'Ivanov' } }),
    book('insurance', 'Страхование', {
      format: 'pdf',
      chapters: [],
    }),
  ];
  beforeAll(() =>
    engine.build(books, { insurance: ['титул', 'Глава 1. Страховой рынок и страхование жизни'] }, (b) =>
      b.id === 'civil' ? 'civil law' : '',
    ),
  );

  it('логическое И: нужны все слова запроса', () => {
    expect([...engine.search('морское право').results.keys()]).toEqual(['marine']);
    expect(engine.search('право').results.size).toBe(2);
  });
  it('название весит больше текста страниц, фраза целиком даёт бонус', () => {
    const { results } = engine.search('морское право');
    expect(results.get('marine').score).toBeGreaterThan(10);
  });
  it('находит по тексту страниц и запоминает страницу', () => {
    const { results } = engine.search('рынок');
    expect(results.get('insurance').pages).toEqual([2]);
  });
  it('ищет латиницей и с опечаткой', () => {
    expect(engine.search('ivanov').results.has('civil')).toBe(true);
    expect(engine.search('страхавание').results.has('insurance')).toBe(true);
  });
  it('ограничивает поиск полем', () => {
    expect(engine.search('Иванов', { field: 'title' }).results.size).toBe(0);
    expect(engine.search('Иванов', { field: 'author' }).results.has('civil')).toBe(true);
    expect(engine.search('civil', { field: 'subject' }).results.has('civil')).toBe(true);
  });
  it('markup подсвечивает совпавшие основы и экранирует остальное', () => {
    const { matched } = engine.search('право');
    expect(engine.markup('Морское <право>', matched)).toBe('Морское &lt;<mark>право</mark>&gt;');
  });
  it('snippet вырезает фрагмент вокруг найденного слова', () => {
    const { matched } = engine.search('рынок');
    expect(engine.snippet('insurance', 2, matched, 40)).toContain('<mark>рынок</mark>');
    expect(engine.snippet('insurance', 9, matched)).toBe('');
  });
  it('suggest предлагает исправление только для незнакомых слов', () => {
    expect(engine.suggest('марское')).toBe('морское');
    expect(engine.suggest('право')).toBeNull();
  });
});

describe('localSearch на реальных данных фонда', () => {
  const engine = createSearchEngine();
  const books = loadLocalBooks();
  beforeAll(() => engine.build(books, loadFulltext()));

  it('находит книгу по фамилии латиницей', () => {
    const res = localSearch(normalizeState({ q: 'zvekov' }), books, engine);
    expect(res.books.map((b) => b.id)).toEqual(['private-international-law']);
  });
  it('сортирует по релевантности: точное название выше', () => {
    const res = localSearch(normalizeState({ q: 'морское право' }), books, engine);
    expect(res.books[0].id).toBe('morskoe-pravo-2022-4');
    expect(res.context.get('local:morskoe-pravo-2022-4')).toBeDefined();
  });
  it('применяет фильтры раздела, типа и годов', () => {
    const journals = localSearch(normalizeState({ genre: 'law', type: 'journal' }), books, engine).books;
    expect(journals.length).toBeGreaterThan(0);
    expect(journals.every((b) => b.genre === 'law' && b.type === 'journal')).toBe(true);
    const old = localSearch(normalizeState({ to: '2000' }), books, engine).books;
    expect(old.every((b) => b.year <= 2000)).toBe(true);
  });
  it('без запроса первыми идут PDF (новые поступления)', () => {
    const res = localSearch(normalizeState({}), books, engine);
    expect(res.books[0].format).toBe('pdf');
  });
  it('при пустом результате предлагает исправление', () => {
    const res = localSearch(normalizeState({ q: 'страхавание жызни' }), books, engine);
    if (!res.books.length) expect(res.suggestion).toBeTruthy();
  });
  it('источник Open Library исключает фонд', () => {
    expect(localSearch(normalizeState({ src: 'ol', q: 'право' }), books, engine).books).toEqual([]);
  });
});
