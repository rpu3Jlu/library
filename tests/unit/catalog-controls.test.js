import { describe, it, expect } from 'vitest';
import { activeFilterCount } from '../../src/views/catalog/controls.js';
import { normalizeState } from '../../src/core/url-state.js';

describe('activeFilterCount', () => {
  it('состояние по умолчанию — ноль фильтров', () => {
    expect(activeFilterCount(normalizeState({}))).toBe(0);
  });
  it('считает каждый изменённый фильтр, а раздел и запрос — нет', () => {
    const s = normalizeState({
      genre: 'law',
      q: 'право',
      lang: 'rus',
      src: 'local',
      from: '1990',
      full: false,
    });
    expect(activeFilterCount(s)).toBe(4);
  });
});
