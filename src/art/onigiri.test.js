import { describe, it, expect } from 'vitest';
import { renderOnigiri, SHAPE_IDS } from './onigiri.js';

describe('SHAPE_IDS', () => {
  it('汎用パーツと専用パーツの両方を含む', () => {
    expect(SHAPE_IDS).toContain('flake');
    expect(SHAPE_IDS).toContain('special:umeboshi');
  });

  it('10種類以上ある', () => {
    expect(SHAPE_IDS.length).toBeGreaterThanOrEqual(10);
  });
});

describe('renderOnigiri', () => {
  it('svg 要素を返す', () => {
    const svg = renderOnigiri({ shape: 'flake', colors: ['#e8825a'], seed: 1 });
    expect(svg.startsWith('<svg')).toBe(true);
    expect(svg.trimEnd().endsWith('</svg>')).toBe(true);
    expect(svg).toContain('viewBox="0 0 100 100"');
  });

  it('全ての shape が非空のSVGを返す', () => {
    for (const shape of SHAPE_IDS) {
      const svg = renderOnigiri({ shape, colors: ['#aa3333', '#dd8866'], seed: 3 });
      expect(svg.length).toBeGreaterThan(100);
      expect(svg).toContain('</svg>');
    }
  });

  it('<svg>と</svg>がそれぞれちょうど1個で、undefined/NaNを含まない（壊れたSVGを出さない）', () => {
    for (const shape of SHAPE_IDS) {
      const svg = renderOnigiri({ shape, colors: ['#aa3333'], seed: 5 });
      expect((svg.match(/<svg/g) || []).length).toBe(1);
      expect((svg.match(/<\/svg>/g) || []).length).toBe(1);
      expect(svg).not.toContain('undefined');
      expect(svg).not.toContain('NaN');
    }
  });

  it('同じ引数なら同じ出力（決定的）', () => {
    const a = renderOnigiri({ shape: 'grain', colors: ['#333'], seed: 11 });
    const b = renderOnigiri({ shape: 'grain', colors: ['#333'], seed: 11 });
    expect(a).toBe(b);
  });

  it('seed が違えば出力も違う', () => {
    const a = renderOnigiri({ shape: 'grain', colors: ['#333'], seed: 1 });
    const b = renderOnigiri({ shape: 'grain', colors: ['#333'], seed: 2 });
    expect(a).not.toBe(b);
  });

  it('指定した色が出力に現れる', () => {
    const svg = renderOnigiri({ shape: 'round', colors: ['#123456'], seed: 4 });
    expect(svg).toContain('#123456');
  });

  it('未知の shape ではエラーを投げる', () => {
    expect(() => renderOnigiri({ shape: 'sparkle', colors: ['#fff'], seed: 1 })).toThrow();
  });
});
