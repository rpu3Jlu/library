import { describe, it, expect, vi } from 'vitest';
import { escapeHtml, highlight } from '../../src/core/html.js';
import { clampInt, capitalize, formatNumber } from '../../src/core/format.js';
import { debounce } from '../../src/core/timing.js';
import { parseHash } from '../../src/core/router.js';
import { store } from '../../src/core/storage.js';
import { progress } from '../../src/core/progress.js';
import { register, getBook, findByIa } from '../../src/core/registry.js';

describe('escapeHtml', () => {
  it('экранирует все опасные символы', () => {
    expect(escapeHtml(`<a href="x" onclick='y'>\`&`)).toBe(
      '&lt;a href=&quot;x&quot; onclick=&#39;y&#39;&gt;&#96;&amp;',
    );
  });
  it('null и undefined превращает в пустую строку, числа — в текст', () => {
    expect(escapeHtml(null)).toBe('');
    expect(escapeHtml(undefined)).toBe('');
    expect(escapeHtml(2024)).toBe('2024');
  });
});

describe('highlight', () => {
  it('оборачивает совпадения в <mark> без учёта регистра', () => {
    expect(highlight('Python для всех', 'python')).toBe('<mark>Python</mark> для всех');
  });
  it('не даёт внедрить разметку ни через текст, ни через запрос', () => {
    expect(highlight('<b>bold</b>', 'bold')).toBe('&lt;b&gt;<mark>bold</mark>&lt;/b&gt;');
    expect(highlight('a.b', '.')).toBe('a.b'); // слово из одного символа не подсвечивается
    expect(highlight('cost (usd)', '(usd)')).toBe('cost <mark>(usd)</mark>');
  });
  it('без запроса только экранирует', () => {
    expect(highlight('a & b', '')).toBe('a &amp; b');
  });
});

describe('format', () => {
  it('clampInt зажимает значение и подставляет запасное для мусора', () => {
    expect(clampInt('7', 1, 5, 1)).toBe(5);
    expect(clampInt('-3', 1, 5, 1)).toBe(1);
    expect(clampInt('abc', 1, 5, 2)).toBe(2);
  });
  it('capitalize работает с кириллицей', () => {
    expect(capitalize('право')).toBe('Право');
    expect(capitalize('')).toBe('');
  });
  it('formatNumber разделяет разряды', () => {
    expect(formatNumber(23167).replace(/\s/g, ' ')).toBe('23 167');
    expect(formatNumber(undefined)).toBe('0');
  });
});

describe('debounce', () => {
  it('вызывает функцию один раз с последними аргументами', () => {
    vi.useFakeTimers();
    const fn = vi.fn();
    const d = debounce(fn, 100);
    d(1);
    d(2);
    vi.advanceTimersByTime(99);
    expect(fn).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(fn).toHaveBeenCalledExactlyOnceWith(2);
    vi.useRealTimers();
  });
  it('cancel отменяет отложенный вызов', () => {
    vi.useFakeTimers();
    const fn = vi.fn();
    const d = debounce(fn, 100);
    d();
    d.cancel();
    vi.advanceTimersByTime(200);
    expect(fn).not.toHaveBeenCalled();
    vi.useRealTimers();
  });
});

describe('parseHash', () => {
  it('разбирает путь и параметры', () => {
    const { parts, params } = parseHash('#/genre/law?q=%D0%BF%D1%80%D0%B0%D0%B2%D0%BE&lang=rus');
    expect(parts).toEqual(['genre', 'law']);
    expect(params.get('q')).toBe('право');
    expect(params.get('lang')).toBe('rus');
  });
  it('пустой адрес — главная', () => {
    expect(parseHash('').parts).toEqual([]);
    expect(parseHash('#/').parts).toEqual([]);
  });
  it('битый %-код не роняет роутер', () => {
    expect(parseHash('#/read/local/%E0%A4%A').parts).toEqual(['read', 'local', '%E0%A4%A']);
  });
});

describe('store', () => {
  it('сохраняет и читает JSON', () => {
    store.set('t-key', { a: 1 });
    expect(store.get('t-key')).toEqual({ a: 1 });
  });
  it('возвращает запасное значение при битых данных и недоступном хранилище', () => {
    localStorage.setItem('t-bad', '{oops');
    expect(store.get('t-bad', 'fallback')).toBe('fallback');
    const spy = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('denied');
    });
    expect(store.get('t-key', 'fb')).toBe('fb');
    spy.mockRestore();
  });
});

describe('progress', () => {
  const pdf = { id: 'p1', format: 'pdf', pageCount: 4 };
  const text = { id: 't1', format: 'text', chapters: [{}, {}, {}, {}] };

  it('считает процент по максимальной позиции, а не по последней', () => {
    progress.save('p1', 3, 4);
    progress.save('p1', 1, 4);
    expect(progress.get('p1')).toMatchObject({ max: 3, last: 1 });
    expect(progress.percent(pdf)).toBe(75);
  });
  it('у текстовых книг главы считаются с нуля', () => {
    progress.save('t1', 1, 4);
    expect(progress.percent(text)).toBe(50);
  });
  it('без прогресса — 0', () => {
    expect(progress.percent({ id: 'none', format: 'pdf', pageCount: 3 })).toBe(0);
  });
});

describe('registry', () => {
  it('хранит книги по uid и ищет по идентификатору Internet Archive', () => {
    const book = { uid: 'ol:/works/OL1W', ia: ['abc'] };
    expect(register(book)).toBe('ol:/works/OL1W');
    expect(getBook('ol:/works/OL1W')).toBe(book);
    expect(findByIa('abc')).toBe(book);
    expect(findByIa('zzz')).toBeNull();
  });
});
