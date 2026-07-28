import { describe, it, expect } from 'vitest';
import { parseHash, buildHash } from './urlState.js';
import { EMPTY_CRITERIA } from './filter.js';

describe('parseHash', () => {
  it('空なら grid と空条件', () => {
    expect(parseHash('')).toEqual({ view: 'grid', id: null, criteria: EMPTY_CRITERIA });
  });

  it('詳細ルートを読む', () => {
    const state = parseHash('#/f/sake-shiozake');
    expect(state.view).toBe('detail');
    expect(state.id).toBe('sake-shiozake');
  });

  it('クエリから条件を読む', () => {
    const state = parseHash('#/?scene=bento,midnight&taste=salty&q=%E9%AE%AD');
    expect(state.criteria.scene).toEqual(['bento', 'midnight']);
    expect(state.criteria.taste).toEqual(['salty']);
    expect(state.criteria.q).toBe('鮭');
  });

  it('詳細ルートでも条件を保持する', () => {
    const state = parseHash('#/f/ume?scene=bento');
    expect(state.view).toBe('detail');
    expect(state.id).toBe('ume');
    expect(state.criteria.scene).toEqual(['bento']);
  });

  it('未知の形式は grid 扱い', () => {
    expect(parseHash('#/nonsense/deep').view).toBe('grid');
  });

  it('空のクエリ値は無視する', () => {
    expect(parseHash('#/?scene=&q=').criteria).toEqual(EMPTY_CRITERIA);
  });
});

describe('buildHash', () => {
  it('条件なしの grid は #/', () => {
    expect(buildHash({ view: 'grid', id: null, criteria: EMPTY_CRITERIA })).toBe('#/');
  });

  it('条件をクエリにする', () => {
    const hash = buildHash({
      view: 'grid',
      id: null,
      criteria: { ...EMPTY_CRITERIA, scene: ['bento', 'midnight'], q: '鮭' },
    });
    expect(hash).toContain('scene=bento,midnight');
    expect(hash).toContain(`q=${encodeURIComponent('鮭')}`);
  });

  it('詳細ルートを作る', () => {
    const hash = buildHash({ view: 'detail', id: 'ume', criteria: EMPTY_CRITERIA });
    expect(hash).toBe('#/f/ume');
  });

  it('parseHash と往復する', () => {
    const state = {
      view: 'detail',
      id: 'ume',
      criteria: { ...EMPTY_CRITERIA, scene: ['bento'], effort: ['instant'], q: 'うめ' },
    };
    expect(parseHash(buildHash(state))).toEqual(state);
  });
});
