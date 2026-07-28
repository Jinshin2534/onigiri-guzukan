import { CATEGORIES, SCENES, TASTES, EFFORTS } from '../data/vocab.js';

const AXES = [
  { key: 'scene', label: 'シーン', vocab: SCENES },
  { key: 'taste', label: '味', vocab: TASTES },
  { key: 'effort', label: '手軽さ', vocab: EFFORTS },
  { key: 'category', label: 'カテゴリ', vocab: CATEGORIES },
];

export function renderFilterBar(container, criteria, { onChange, onShuffle }) {
  // 最新の criteria / onChange を検索欄のイベントリスナーから参照できるよう、
  // container 自体に持たせておく（renderFilterBar は毎回呼ばれ直すため）。
  container.__criteria = criteria;
  container.__onChange = onChange;

  let search = container.querySelector('.search');
  if (!search) {
    search = document.createElement('input');
    search.type = 'search';
    search.className = 'search';
    search.placeholder = '具の名前で探す';
    search.setAttribute('aria-label', '具の名前で検索');
    search.addEventListener('input', () => {
      container.__onChange({ ...container.__criteria, q: search.value });
    });
    container.insertBefore(search, container.firstChild);
  }
  // タイプ中に同じ値を書き戻すとフォーカスやIME変換が飛ぶため、違うときだけ同期する
  if (search.value !== criteria.q) {
    search.value = criteria.q;
  }

  let rest = container.querySelector('.filter-rest');
  if (!rest) {
    rest = document.createElement('div');
    rest.className = 'filter-rest';
    container.appendChild(rest);
  }
  rest.innerHTML = '';

  for (const axis of AXES) {
    const group = document.createElement('div');
    group.className = 'axis';
    group.innerHTML = `<span class="axis__label">${axis.label}</span>`;

    for (const item of axis.vocab) {
      const selected = criteria[axis.key].includes(item.id);
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = `chip${selected ? ' chip--on' : ''}`;
      chip.dataset.axis = axis.key;
      chip.dataset.value = item.id;
      chip.setAttribute('aria-pressed', selected ? 'true' : 'false');
      chip.textContent = item.label;
      chip.addEventListener('click', () => {
        const current = criteria[axis.key];
        const next = selected
          ? current.filter((v) => v !== item.id)
          : [...current, item.id];
        onChange({ ...criteria, [axis.key]: next });
      });
      group.appendChild(chip);
    }
    rest.appendChild(group);
  }

  const hasAny =
    criteria.q !== '' || AXES.some((a) => criteria[a.key].length > 0);
  if (hasAny) {
    const clear = document.createElement('button');
    clear.type = 'button';
    clear.className = 'clear';
    clear.textContent = '条件をクリア';
    clear.addEventListener('click', () =>
      onChange({ scene: [], taste: [], effort: [], category: [], q: '' }),
    );
    rest.appendChild(clear);
  }

  const shuffle = document.createElement('button');
  shuffle.type = 'button';
  shuffle.className = 'shuffle';
  shuffle.textContent = '🍙 今日のおにぎり';
  shuffle.addEventListener('click', onShuffle);
  rest.appendChild(shuffle);
}
