import { describe, it, expect } from 'vitest';
import { pickOne } from './pick.js';
import { EMPTY_CRITERIA } from './filter.js';

const DATA = [
  { id: 'a', name: 'あ', kana: 'あ', category: 'fish', tags: { scene: ['bento'], taste: ['salty'], effort: 'easy' } },
  { id: 'b', name: 'い', kana: 'い', category: 'meat', tags: { scene: ['bento'], taste: ['rich'], effort: 'cook' } },
  { id: 'c', name: 'う', kana: 'う', category: 'veg', tags: { scene: ['drink'], taste: ['light'], effort: 'easy' } },
];

describe('pickOne', () => {
  it('候補から1件返す', () => {
    const picked = pickOne(DATA, EMPTY_CRITERIA, 1);
    expect(DATA).toContain(picked);
  });

  it('同じ seed なら同じ結果', () => {
    expect(pickOne(DATA, EMPTY_CRITERIA, 42)).toBe(pickOne(DATA, EMPTY_CRITERIA, 42));
  });

  it('絞り込み条件の中からのみ選ぶ', () => {
    for (let seed = 0; seed < 20; seed++) {
      const picked = pickOne(DATA, { ...EMPTY_CRITERIA, scene: ['drink'] }, seed);
      expect(picked.id).toBe('c');
    }
  });

  it('候補が0件なら null', () => {
    expect(pickOne(DATA, { ...EMPTY_CRITERIA, scene: ['midnight'] }, 1)).toBe(null);
  });

  it('seed を変えると別のものも選ばれる', () => {
    const results = new Set();
    for (let seed = 0; seed < 30; seed++) {
      results.add(pickOne(DATA, EMPTY_CRITERIA, seed).id);
    }
    expect(results.size).toBeGreaterThan(1);
  });
});
