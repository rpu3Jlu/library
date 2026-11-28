import { describe, it, expect } from 'vitest';
import { bookDepth, shortTitle, labelSize } from '../../src/ui/cover.js';

describe('bookDepth', () => {
  it('толщина растёт с числом страниц, но не линейно', () => {
    const thin = bookDepth(40);
    const mid = bookDepth(400);
    const thick = bookDepth(1600);
    expect(thin).toBeLessThan(mid);
    expect(mid).toBeLessThan(thick);
    expect(thick / thin).toBeLessThan(40); // при линейном росте было бы 40
  });
  it('неизвестный объём — средняя книга, огромный — потолок', () => {
    expect(bookDepth(null)).toBe(bookDepth(300));
    expect(bookDepth(10000)).toBe(bookDepth(1800));
  });
});

describe('shortTitle', () => {
  it('подзаголовок после двоеточия уходит с обложки', () => {
    expect(shortTitle('Страхование: экономика, организация, управление')).toBe('Страхование');
  });
  it('длинное название обрезается до семи слов', () => {
    expect(shortTitle('один два три четыре пять шесть семь восемь')).toBe(
      'один два три четыре пять шесть семь…',
    );
  });
});

describe('labelSize', () => {
  it('длинное слово уменьшает кегль, чтобы не рваться', () => {
    expect(Number(labelSize('Сиёсатшунослик'))).toBeLessThan(Number(labelSize('Право')));
    expect(Number(labelSize('Право'))).toBeLessThanOrEqual(10.4);
  });
});
