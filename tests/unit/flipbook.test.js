import { describe, it, expect } from 'vitest';
import {
  isSpreadLayout,
  clampPage,
  spreadOf,
  lastSpread,
  pagesOf,
  shownPages,
  firstPage,
  pagesLabel,
  reachesEnd,
  pageRatio,
  edgeWidth,
  readShare,
  turnSides,
} from '../../src/views/reader/flip-layout.js';
import { cut, constrain } from '../../src/views/reader/flip-curl.js';

describe('isSpreadLayout', () => {
  it('разворот только на широком экране и только если страниц больше одной', () => {
    expect(isSpreadLayout(true, 11)).toBe(true);
    expect(isSpreadLayout(false, 11)).toBe(false);
    expect(isSpreadLayout(true, 1)).toBe(false);
  });
});

describe('clampPage', () => {
  it('держит номер в пределах книги', () => {
    expect(clampPage(0, 11)).toBe(1);
    expect(clampPage(99, 11)).toBe(11);
    expect(clampPage(5, 11)).toBe(5);
  });
  it('мусор из адреса превращается в первую страницу', () => {
    expect(clampPage('abc', 11)).toBe(1);
    expect(clampPage(undefined, 11)).toBe(1);
    expect(clampPage('4', 11)).toBe(4);
  });
  it('книга без страниц не ломает расчёт', () => {
    expect(clampPage(3, 0)).toBe(1);
  });
});

describe('развороты на широком экране', () => {
  it('первая страница — одна справа, дальше пары 2–3, 4–5', () => {
    expect(pagesOf(0, 11, true)).toEqual({ left: null, right: 1 });
    expect(pagesOf(1, 11, true)).toEqual({ left: 2, right: 3 });
    expect(pagesOf(5, 11, true)).toEqual({ left: 10, right: 11 });
  });
  it('страница попадает в свой разворот', () => {
    expect(spreadOf(1, true)).toBe(0);
    expect(spreadOf(2, true)).toBe(1);
    expect(spreadOf(3, true)).toBe(1);
    expect(spreadOf(11, true)).toBe(5);
  });
  it('у чётного числа страниц последняя остаётся слева одна', () => {
    expect(lastSpread(2, true)).toBe(1);
    expect(pagesOf(1, 2, true)).toEqual({ left: 2, right: null });
    expect(lastSpread(11, true)).toBe(5);
  });
});

describe('одна страница на узком экране', () => {
  it('разворот — это страница', () => {
    expect(pagesOf(0, 11, false)).toEqual({ left: null, right: 1 });
    expect(pagesOf(10, 11, false)).toEqual({ left: null, right: 11 });
    expect(spreadOf(7, false)).toBe(6);
    expect(lastSpread(11, false)).toBe(10);
  });
  it('переход между раскладками сохраняет страницу', () => {
    // Был разворот 4–5 → на телефоне открывается 4-я, обратно — тот же разворот.
    const page = firstPage(pagesOf(2, 11, true));
    expect(page).toBe(4);
    expect(spreadOf(page, false)).toBe(3);
    expect(spreadOf(firstPage(pagesOf(3, 11, false)), true)).toBe(2);
  });
});

describe('подписи и конец фрагмента', () => {
  it('подпись разворота и одной страницы', () => {
    expect(pagesLabel({ left: 2, right: 3 })).toBe('2–3');
    expect(pagesLabel({ left: null, right: 1 })).toBe('1');
    expect(shownPages({ left: 2, right: null })).toEqual([2]);
  });
  it('текущая страница — левая, если она есть', () => {
    expect(firstPage({ left: 6, right: 7 })).toBe(6);
    expect(firstPage({ left: null, right: 1 })).toBe(1);
  });
  it('конец — когда последняя страница на виду', () => {
    expect(reachesEnd({ left: 10, right: 11 }, 11)).toBe(true);
    expect(reachesEnd({ left: 8, right: 9 }, 11)).toBe(false);
    expect(reachesEnd({ left: 2, right: null }, 2)).toBe(true);
    expect(reachesEnd({ left: null, right: 1 }, 1)).toBe(true);
  });
});

describe('pageRatio', () => {
  it('медиана не даёт одной вклейке исказить книгу', () => {
    expect(pageRatio([1.41, 1.41, 1.41, 0.7])).toBeCloseTo(1.41);
    expect(pageRatio([1.2, 1.4, 1.6])).toBe(1.4);
  });
  it('без данных — пропорция A4', () => {
    expect(pageRatio([])).toBeCloseTo(Math.SQRT2);
    expect(pageRatio(undefined)).toBeCloseTo(Math.SQRT2);
    expect(pageRatio([0, NaN])).toBeCloseTo(Math.SQRT2);
  });
});

describe('обрез', () => {
  it('толщина растёт с числом страниц, но в разумных пределах', () => {
    expect(edgeWidth(1)).toBe(4);
    expect(edgeWidth(11)).toBeGreaterThan(edgeWidth(2));
    expect(edgeWidth(5000)).toBe(14);
  });
  it('доля прочитанного', () => {
    expect(readShare(0, 11, true)).toBe(0);
    expect(readShare(5, 11, true)).toBe(1);
    expect(readShare(0, 1, false)).toBe(0);
  });
});

describe('turnSides', () => {
  it('вперёд на развороте: правый лист ложится налево', () => {
    const s = turnSides({ left: 2, right: 3 }, { left: 4, right: 5 }, true, true);
    expect(s).toMatchObject({ dir: 1, front: 3, back: 4, under: 5, reversed: false, frontSlot: 'right' });
  });
  it('назад на развороте: левый лист, берут слева', () => {
    const s = turnSides({ left: 2, right: 3 }, { left: null, right: 1 }, true, false);
    expect(s).toMatchObject({
      dir: -1,
      front: 2,
      back: 1,
      under: null,
      frontSlot: 'left',
      backSlot: 'right',
    });
  });
  it('назад на узком экране: новая страница прилетает слева поверх текущей', () => {
    const s = turnSides({ left: null, right: 5 }, { left: null, right: 4 }, false, false);
    expect(s).toMatchObject({ dir: 1, reversed: true, front: 4, under: 5 });
    expect(s.back).toBeUndefined();
  });
});

describe('геометрия листа', () => {
  const square = [
    { x: 0, y: 0 },
    { x: 10, y: 0 },
    { x: 10, y: 10 },
    { x: 0, y: 10 },
  ];
  it('прямая делит лист на две части', () => {
    const left = cut(square, { x: 5, y: 0 }, { x: 1, y: 0 }, -1);
    const right = cut(square, { x: 5, y: 0 }, { x: 1, y: 0 }, 1);
    expect(left.map((p) => p.x).sort((a, b) => a - b)).toEqual([0, 0, 5, 5]);
    expect(right.map((p) => p.x).sort((a, b) => a - b)).toEqual([5, 5, 10, 10]);
  });
  it('угол листа не отходит от корешка дальше ширины страницы', () => {
    const p = constrain({ x: -100, y: 0 }, { x: 10, y: 0 }, 10, 14);
    expect(Math.hypot(p.x, p.y)).toBeCloseTo(10);
  });
  it('точка в пределах листа не сдвигается', () => {
    expect(constrain({ x: 4, y: 3 }, { x: 10, y: 0 }, 10, 14)).toEqual({ x: 4, y: 3 });
  });
});
