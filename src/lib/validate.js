import { CATEGORIES, SCENES, TASTES, EFFORTS } from '../data/vocab.js';

const ids = (list) => list.map((x) => x.id);

/**
 * 具材データが語彙・必須項目・id一意性を満たすか検査する。
 * データ追加時の防波堤。エラーメッセージの配列を返す（空なら問題なし）。
 */
export function validateFillings(fillings, knownShapes) {
  const errors = [];
  const seen = new Set();

  for (const f of fillings) {
    const at = `[${f?.id ?? '(id不明)'}]`;

    if (!f?.id) {
      errors.push(`${at} id が空です`);
      continue;
    }
    if (seen.has(f.id)) errors.push(`${at} id が重複しています`);
    seen.add(f.id);

    for (const key of ['name', 'kana', 'keep', 'summary']) {
      if (typeof f[key] !== 'string' || f[key].trim() === '') {
        errors.push(`${at} ${key} が空です`);
      }
    }

    if (!ids(CATEGORIES).includes(f.category)) {
      errors.push(`${at} category が不正です: ${f.category}`);
    }

    const tags = f.tags ?? {};
    checkTagList(errors, at, 'scene', tags.scene, ids(SCENES));
    checkTagList(errors, at, 'taste', tags.taste, ids(TASTES));
    if (!ids(EFFORTS).includes(tags.effort)) {
      errors.push(`${at} effort が不正です: ${tags.effort}`);
    }

    if (!Array.isArray(f.rice) || f.rice.length === 0) {
      errors.push(`${at} rice が空です`);
    }
    if (!Array.isArray(f.recipe) || f.recipe.length < 3 || f.recipe.length > 6) {
      errors.push(`${at} recipe は3〜6ステップにしてください`);
    }
    if (!Array.isArray(f.pairing)) {
      errors.push(`${at} pairing は配列にしてください`);
    }

    const art = f.art ?? {};
    if (!knownShapes.includes(art.shape)) {
      errors.push(`${at} art.shape が存在しません: ${art.shape}`);
    }
    if (!Array.isArray(art.colors) || art.colors.length === 0) {
      errors.push(`${at} art.colors が空です`);
    }
    if (!Number.isInteger(art.seed)) {
      errors.push(`${at} art.seed は整数にしてください`);
    }
  }

  return errors;
}

function checkTagList(errors, at, key, value, allowed) {
  if (!Array.isArray(value) || value.length === 0) {
    errors.push(`${at} ${key} が空です`);
    return;
  }
  for (const v of value) {
    if (!allowed.includes(v)) errors.push(`${at} ${key} が不正です: ${v}`);
  }
}
