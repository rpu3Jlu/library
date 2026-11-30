import { describe, it, expect } from 'vitest';
import { printFrames } from '../../src/ui/theme-print.js';

const vertexCount = (frame) => frame.clipPath.split(',').length;
const widths = (frame) => [...frame.clipPath.matchAll(/([\d.]+)px [\d.]+px/g)].map((m) => Number(m[1]));

describe('printFrames', () => {
  const frames = printFrames(1000, 340, 34, 20);

  it('у всех кадров одинаковое число вершин — иначе polygon() не интерполируется', () => {
    const counts = new Set(frames.map(vertexCount));
    expect(counts.size).toBe(1);
    expect([...counts][0]).toBe(10 * 4);
  });

  it('первый кадр пустой, последний закрывает всю ширину', () => {
    expect(Math.max(...widths(frames[0]))).toBe(0);
    expect(Math.min(...widths(frames[frames.length - 1]).filter((w) => w > 0))).toBeGreaterThanOrEqual(1000);
  });

  it('верхние строки печатаются раньше нижних', () => {
    const mid = frames[Math.floor(frames.length / 3)].clipPath.split(',');
    const firstLine = Number(mid[1].trim().split('px')[0]);
    const lastLine = Number(mid[mid.length - 3].trim().split('px')[0]);
    expect(firstLine).toBeGreaterThan(lastLine);
  });
});
