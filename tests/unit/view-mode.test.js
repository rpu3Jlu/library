import { describe, it, expect } from 'vitest';
import { pickView } from '../../src/views/reader/view-mode.js';

const base = { saved: null, hasImages: true, hasPdf: true, wide: true };

describe('pickView', () => {
  it('на широком экране по умолчанию открывает «Книгу», на узком — «Страницы»', () => {
    expect(pickView(base)).toBe('book');
    expect(pickView({ ...base, wide: false })).toBe('pages');
  });

  it('выбор читателя важнее умолчания', () => {
    expect(pickView({ ...base, saved: 'pages' })).toBe('pages');
    expect(pickView({ ...base, saved: 'book', wide: false })).toBe('book');
  });

  it('без картинок страниц остаётся только PDF', () => {
    expect(pickView({ ...base, hasImages: false, saved: 'book' })).toBe('pdf');
  });

  it('без файла PDF вместо него показывает страницы', () => {
    expect(pickView({ ...base, saved: 'pdf', hasPdf: false })).toBe('pages');
  });

  it('мусор из хранилища считается отсутствием выбора', () => {
    expect(pickView({ ...base, saved: 'scroll' })).toBe('book');
  });
});
