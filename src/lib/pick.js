import { createRng } from './rng.js';
import { applyFilter } from './filter.js';

/** 現在の絞り込み結果から1件抽選する。候補が無ければ null */
export function pickOne(fillings, criteria, seed) {
  const candidates = applyFilter(fillings, criteria);
  return createRng(seed).pick(candidates);
}
