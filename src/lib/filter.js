import { matchesQuery } from './search.js';

export const EMPTY_CRITERIA = { scene: [], taste: [], effort: [], category: [], q: '' };

const AXES = [
  { key: 'scene', label: 'シーン', get: (f) => f.tags.scene },
  { key: 'taste', label: '味', get: (f) => f.tags.taste },
  { key: 'effort', label: '手軽さ', get: (f) => [f.tags.effort] },
  { key: 'category', label: 'カテゴリ', get: (f) => [f.category] },
];

/** 軸をまたぐ条件は AND、同じ軸の複数選択は OR */
export function applyFilter(fillings, criteria) {
  return fillings.filter((f) => {
    for (const axis of AXES) {
      const selected = criteria[axis.key] ?? [];
      if (selected.length === 0) continue;
      const values = axis.get(f);
      if (!selected.some((s) => values.includes(s))) return false;
    }
    return matchesQuery(f, criteria.q ?? '');
  });
}

/** 0件のときに「どの条件を外せば何件になるか」を件数の多い順で返す */
export function relaxSuggestions(fillings, criteria) {
  const setAxes = AXES.filter((axis) => (criteria[axis.key] ?? []).length > 0);
  if (setAxes.length <= 1) return [];

  const suggestions = [];
  for (const axis of setAxes) {
    const relaxed = { ...criteria, [axis.key]: [] };
    const count = applyFilter(fillings, relaxed).length;
    if (count > 0) suggestions.push({ axis: axis.key, label: axis.label, count });
  }
  return suggestions.sort((a, b) => b.count - a.count);
}
