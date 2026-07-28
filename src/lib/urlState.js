import { EMPTY_CRITERIA } from './filter.js';

const LIST_KEYS = ['scene', 'taste', 'effort', 'category'];

/** `#/f/<id>?scene=a,b&q=...` を状態に変換する。壊れた入力は grid に落とす */
export function parseHash(hash) {
  const raw = (hash ?? '').replace(/^#/, '');
  const [path, query] = raw.split('?');
  const criteria = parseQuery(query);

  const segments = path.split('/').filter((s) => s !== '');
  if (segments.length === 2 && segments[0] === 'f') {
    return { view: 'detail', id: decodeURIComponent(segments[1]), criteria };
  }
  return { view: 'grid', id: null, criteria };
}

function parseQuery(query) {
  const criteria = { ...EMPTY_CRITERIA };
  if (!query) return criteria;
  const params = new URLSearchParams(query);
  for (const key of LIST_KEYS) {
    const value = params.get(key);
    criteria[key] = value ? value.split(',').filter((v) => v !== '') : [];
  }
  criteria.q = params.get('q') ?? '';
  return criteria;
}

export function buildHash({ view, id, criteria }) {
  const path = view === 'detail' && id ? `/f/${encodeURIComponent(id)}` : '/';
  const parts = [];
  for (const key of LIST_KEYS) {
    const value = criteria[key] ?? [];
    if (value.length > 0) parts.push(`${key}=${value.join(',')}`);
  }
  if ((criteria.q ?? '') !== '') parts.push(`q=${encodeURIComponent(criteria.q)}`);
  return `#${path}${parts.length > 0 ? `?${parts.join('&')}` : ''}`;
}
