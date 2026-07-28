import { describe, it, expect } from 'vitest';
import { applyFilter, relaxSuggestions, EMPTY_CRITERIA } from './filter.js';

function make(id, category, scene, taste, effort, name = id, kana = id) {
  return { id, name, kana, category, tags: { scene, taste, effort } };
}

const DATA = [
  make('sake', 'fish', ['breakfast', 'bento'], ['salty', 'umami'], 'easy', '塩鮭', 'しおざけ'),
  make('ume', 'pickle', ['bento'], ['sour'], 'instant', '梅干し', 'うめぼし'),
  make('tuna', 'fish', ['midnight'], ['rich'], 'instant', 'ツナマヨ', 'つなまよ'),
  make('kombu', 'seaweed', ['bento', 'outing'], ['sweet-salty'], 'instant', '昆布', 'こんぶ'),
];

describe('applyFilter', () => {
  it('条件なしなら全件', () => {
    expect(applyFilter(DATA, EMPTY_CRITERIA)).toHaveLength(4);
  });

  it('同じ軸の複数選択は OR', () => {
    const result = applyFilter(DATA, { ...EMPTY_CRITERIA, scene: ['midnight', 'outing'] });
    expect(result.map((f) => f.id).sort()).toEqual(['kombu', 'tuna']);
  });

  it('違う軸どうしは AND', () => {
    const result = applyFilter(DATA, {
      ...EMPTY_CRITERIA,
      scene: ['bento'],
      category: ['fish'],
    });
    expect(result.map((f) => f.id)).toEqual(['sake']);
  });

  it('effort も配列で OR になる', () => {
    const result = applyFilter(DATA, { ...EMPTY_CRITERIA, effort: ['easy'] });
    expect(result.map((f) => f.id)).toEqual(['sake']);
  });

  it('検索語と条件は AND', () => {
    const result = applyFilter(DATA, { ...EMPTY_CRITERIA, category: ['fish'], q: 'つな' });
    expect(result.map((f) => f.id)).toEqual(['tuna']);
  });

  it('該当なしなら空配列', () => {
    const result = applyFilter(DATA, { ...EMPTY_CRITERIA, scene: ['drink'] });
    expect(result).toEqual([]);
  });

  it('元の配列を破壊しない', () => {
    applyFilter(DATA, { ...EMPTY_CRITERIA, scene: ['bento'] });
    expect(DATA).toHaveLength(4);
  });
});

describe('relaxSuggestions', () => {
  it('0件のとき、その軸を外せば何件になるか返す', () => {
    const criteria = { ...EMPTY_CRITERIA, scene: ['drink'], category: ['fish'] };
    const suggestions = relaxSuggestions(DATA, criteria);
    const scene = suggestions.find((s) => s.axis === 'scene');
    expect(scene.count).toBe(2); // scene を外すと fish が2件
  });

  it('件数の多い順に並ぶ', () => {
    const criteria = { ...EMPTY_CRITERIA, scene: ['drink'], category: ['fish'] };
    const suggestions = relaxSuggestions(DATA, criteria);
    const counts = suggestions.map((s) => s.count);
    expect([...counts].sort((a, b) => b - a)).toEqual(counts);
  });

  it('外しても0件のままの軸は含めない', () => {
    const criteria = { ...EMPTY_CRITERIA, scene: ['drink'], q: 'そんな具はない' };
    const suggestions = relaxSuggestions(DATA, criteria);
    expect(suggestions).toEqual([]);
  });

  it('未設定の軸は含めない', () => {
    const criteria = { ...EMPTY_CRITERIA, scene: ['drink'], category: ['fish'] };
    const suggestions = relaxSuggestions(DATA, criteria);
    expect(suggestions.some((s) => s.axis === 'taste')).toBe(false);
  });
});
