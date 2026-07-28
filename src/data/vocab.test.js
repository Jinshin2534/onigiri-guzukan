import { describe, it, expect } from 'vitest';
import { labelOf, categoryColor, CATEGORIES } from './vocab.js';

describe('labelOf', () => {
  it('未知の id はその id 自身を返す', () => {
    expect(labelOf(CATEGORIES, 'no-such-id')).toBe('no-such-id');
  });

  it('既知の id では日本語ラベルを返す', () => {
    expect(labelOf(CATEGORIES, 'fish')).toBe('魚');
  });
});

describe('categoryColor', () => {
  it('未知の id では #cccccc を返す', () => {
    expect(categoryColor('no-such-id')).toBe('#cccccc');
  });

  it('既知の id では定義された色を返す', () => {
    expect(categoryColor('fish')).toBe('#5b9bd5');
  });
});
