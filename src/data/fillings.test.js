import { describe, it, expect } from 'vitest';
import { FILLINGS } from './fillings.js';
import { validateFillings } from '../lib/validate.js';
import { SHAPE_IDS, renderOnigiri } from '../art/onigiri.js';
import { CATEGORIES } from './vocab.js';

describe('FILLINGS', () => {
  it('バリデーションを通る', () => {
    expect(validateFillings(FILLINGS, SHAPE_IDS)).toEqual([]);
  });

  it('100件以上ある', () => {
    expect(FILLINGS.length).toBeGreaterThanOrEqual(100);
  });

  it('全件のイラストが描画できる', () => {
    for (const f of FILLINGS) {
      expect(() => renderOnigiri(f.art)).not.toThrow();
    }
  });

  it('全8カテゴリすべてに最低1件ある', () => {
    const used = new Set(FILLINGS.map((f) => f.category));
    const allCategoryIds = CATEGORIES.map((c) => c.id).sort();
    expect([...used].sort()).toEqual(allCategoryIds);
  });

  it('全てのシーンに最低1件ある', () => {
    const used = new Set(FILLINGS.flatMap((f) => f.tags.scene));
    expect([...used].sort()).toEqual(['bento', 'breakfast', 'drink', 'midnight', 'outing']);
  });

  it('全ての手軽さに最低1件ある', () => {
    const used = new Set(FILLINGS.map((f) => f.tags.effort));
    expect([...used].sort()).toEqual(['cook', 'easy', 'instant']);
  });
});
