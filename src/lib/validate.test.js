import { describe, it, expect } from 'vitest';
import { validateFillings } from './validate.js';

const SHAPES = ['flake', 'special:umeboshi'];

function valid(overrides = {}) {
  return {
    id: 'sake-shiozake',
    name: '塩鮭',
    kana: 'しおざけ',
    category: 'fish',
    tags: { scene: ['breakfast'], taste: ['salty'], effort: 'easy' },
    keep: '冷蔵2日',
    rice: ['白米'],
    summary: 'おにぎりの王様。',
    recipe: ['焼く', 'ほぐす', '握る'],
    pairing: ['大葉'],
    art: { shape: 'flake', colors: ['#e8825a', '#f6b48f'], seed: 7 },
    ...overrides,
  };
}

describe('validateFillings', () => {
  it('正しいデータではエラーなし', () => {
    expect(validateFillings([valid()], SHAPES)).toEqual([]);
  });

  it('id の重複を検出する', () => {
    const errors = validateFillings([valid(), valid()], SHAPES);
    expect(errors.join()).toMatch(/id が重複/);
  });

  it('必須項目の欠落を検出する', () => {
    const errors = validateFillings([valid({ name: '' })], SHAPES);
    expect(errors.join()).toMatch(/name/);
  });

  it('未知のカテゴリを検出する', () => {
    const errors = validateFillings([valid({ category: 'dessert' })], SHAPES);
    expect(errors.join()).toMatch(/category/);
  });

  it('未知のシーンタグを検出する', () => {
    const errors = validateFillings(
      [valid({ tags: { scene: ['brunch'], taste: ['salty'], effort: 'easy' } })],
      SHAPES,
    );
    expect(errors.join()).toMatch(/scene/);
  });

  it('scene が空配列ならエラー', () => {
    const errors = validateFillings(
      [valid({ tags: { scene: [], taste: ['salty'], effort: 'easy' } })],
      SHAPES,
    );
    expect(errors.join()).toMatch(/scene/);
  });

  it('未知の effort を検出する', () => {
    const errors = validateFillings(
      [valid({ tags: { scene: ['bento'], taste: ['salty'], effort: 'instantly' } })],
      SHAPES,
    );
    expect(errors.join()).toMatch(/effort/);
  });

  it('存在しない art.shape を検出する', () => {
    const errors = validateFillings(
      [valid({ art: { shape: 'sparkle', colors: ['#fff'], seed: 1 } })],
      SHAPES,
    );
    expect(errors.join()).toMatch(/shape/);
  });

  it('recipe が3ステップ未満ならエラー', () => {
    const errors = validateFillings([valid({ recipe: ['焼く'] })], SHAPES);
    expect(errors.join()).toMatch(/recipe/);
  });

  it('art.colors が空ならエラー', () => {
    const errors = validateFillings(
      [valid({ art: { shape: 'flake', colors: [], seed: 1 } })],
      SHAPES,
    );
    expect(errors.join()).toMatch(/colors/);
  });

  it('エラーメッセージには id が含まれる', () => {
    const errors = validateFillings([valid({ category: 'dessert' })], SHAPES);
    expect(errors[0]).toContain('sake-shiozake');
  });
});
