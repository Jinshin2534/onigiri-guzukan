import { describe, it, expect } from 'vitest';
import { matchesQuery } from './search.js';

const sake = { name: '塩鮭', kana: 'しおざけ' };

describe('matchesQuery', () => {
  it('空文字は常にマッチ', () => {
    expect(matchesQuery(sake, '')).toBe(true);
    expect(matchesQuery(sake, '   ')).toBe(true);
  });

  it('漢字の部分一致', () => {
    expect(matchesQuery(sake, '鮭')).toBe(true);
  });

  it('かなの部分一致', () => {
    expect(matchesQuery(sake, 'しお')).toBe(true);
  });

  it('カタカナで入力してもかなにマッチする', () => {
    expect(matchesQuery(sake, 'シオ')).toBe(true);
  });

  it('前後の空白は無視する', () => {
    expect(matchesQuery(sake, '  鮭  ')).toBe(true);
  });

  it('マッチしないものは false', () => {
    expect(matchesQuery(sake, 'ツナ')).toBe(false);
  });
});
