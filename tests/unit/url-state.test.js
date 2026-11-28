import { describe, it, expect } from 'vitest';
import {
  DEFAULT_STATE,
  normalizeState,
  buildHash,
  stateFromRoute,
  toApiParams,
  activeQuery,
  useOl,
  useLocal,
  parseYear,
} from '../../src/core/url-state.js';
import { parseHash } from '../../src/core/router.js';

const roundTrip = (partial) => {
  const { parts, params } = parseHash(buildHash(partial));
  return stateFromRoute(parts, params);
};

describe('normalizeState', () => {
  it('пустой ввод даёт состояние по умолчанию', () => {
    expect(normalizeState()).toEqual({ ...DEFAULT_STATE });
  });
  it('отбрасывает неизвестные значения', () => {
    const s = normalizeState({
      genre: 'magic',
      sub: 'x',
      field: 'isbn',
      lang: 'xx',
      sort: 'random',
      src: 'web',
    });
    expect(s).toMatchObject({ genre: '', sub: '', field: 'all', lang: '', sort: '', src: '' });
  });
  it('подкатегория допустима только внутри своего раздела', () => {
    expect(normalizeState({ genre: 'law', sub: 'civil law' }).sub).toBe('civil law');
    expect(normalizeState({ genre: 'economics', sub: 'civil law' }).sub).toBe('');
  });
  it('меняет годы местами, если «с» больше «по»', () => {
    expect(normalizeState({ from: '2020', to: '1990' })).toMatchObject({ from: 1990, to: 2020 });
  });
  it('сжимает пробелы и обрезает длинный запрос', () => {
    expect(normalizeState({ q: '  право   и  экономика ' }).q).toBe('право и экономика');
    expect(normalizeState({ q: 'a'.repeat(300) }).q).toHaveLength(120);
  });
  it('тип издания сбрасывается для источника Open Library', () => {
    expect(normalizeState({ src: 'ol', type: 'journal' }).type).toBe('');
    expect(normalizeState({ src: 'local', type: 'journal' }).type).toBe('journal');
  });
});

describe('parseYear', () => {
  it('принимает годы от книгопечатания до следующего года', () => {
    expect(parseYear('1450', 2026)).toBe(1450);
    expect(parseYear('2027', 2026)).toBe(2027);
    expect(parseYear('2028', 2026)).toBeNull();
    expect(parseYear('1200', 2026)).toBeNull();
    expect(parseYear('', 2026)).toBeNull();
  });
});

describe('buildHash / stateFromRoute', () => {
  it('значения по умолчанию не попадают в адрес', () => {
    expect(buildHash({})).toBe('#/books');
    expect(buildHash({ genre: 'law' })).toBe('#/genre/law');
  });
  it('адрес и состояние переводятся друг в друга без потерь', () => {
    const state = {
      genre: 'law',
      sub: 'maritime law',
      q: 'морское право',
      field: 'title',
      lang: 'rus',
      from: 1990,
      to: 2024,
      full: false,
      sort: 'new',
      src: 'local',
      type: 'journal',
    };
    expect(roundTrip(state)).toEqual(state);
  });
  it('«только полные» выключается явным full=0', () => {
    expect(buildHash({ full: false })).toBe('#/books?full=0');
    expect(roundTrip({ full: false }).full).toBe(false);
  });
});

describe('activeQuery / useOl / useLocal', () => {
  it('короткий запрос не считается', () => {
    expect(activeQuery(normalizeState({ q: 'пр' }))).toBe('');
    expect(activeQuery(normalizeState({ q: 'пра' }))).toBe('пра');
  });
  it('Open Library не нужна для фонда и для фильтра по типу', () => {
    expect(useOl(normalizeState({ src: 'local' }))).toBe(false);
    expect(useOl(normalizeState({ type: 'journal' }))).toBe(false);
    expect(useOl(normalizeState({}))).toBe(true);
    expect(useLocal(normalizeState({ src: 'ol' }))).toBe(false);
  });
});

describe('toApiParams', () => {
  it('раздел превращается в тему Open Library, подкатегория её уточняет', () => {
    expect(toApiParams(normalizeState({ genre: 'programming' })).subject).toEqual(['computer programming']);
    expect(toApiParams(normalizeState({ genre: 'law', sub: 'civil law' })).subject).toEqual(['civil law']);
  });
  it('поле поиска решает, куда уходит текст', () => {
    expect(toApiParams(normalizeState({ q: 'Smith', field: 'author' }))).toMatchObject({ author: 'Smith' });
    expect(toApiParams(normalizeState({ q: 'Python', field: 'title' }))).toMatchObject({ title: 'Python' });
    expect(toApiParams(normalizeState({ q: 'tax', field: 'subject', genre: 'law' })).subject).toEqual([
      'law',
      'tax',
    ]);
    expect(toApiParams(normalizeState({ q: 'Python' })).q).toBe('Python');
  });
});
