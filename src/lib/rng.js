/**
 * seed から決定的な乱数列を作る（mulberry32）。
 * Math.random() は使わない — 同じデータからは常に同じ絵が出る必要があるため。
 */
export function createRng(seed) {
  let state = (seed >>> 0) || 1;

  function next() {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  return {
    next,
    int(maxExclusive) {
      return Math.floor(next() * maxExclusive);
    },
    pick(array) {
      if (array.length === 0) return null;
      return array[Math.floor(next() * array.length)];
    },
  };
}
