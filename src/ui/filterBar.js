import { CATEGORIES, SCENES, TASTES, EFFORTS } from '../data/vocab.js';

const AXES = [
  { key: 'scene', label: 'シーン', vocab: SCENES },
  { key: 'taste', label: '味', vocab: TASTES },
  { key: 'effort', label: '手軽さ', vocab: EFFORTS },
  { key: 'category', label: 'カテゴリ', vocab: CATEGORIES },
];

export function renderFilterBar(container, criteria, { onChange, onShuffle }) {
  container.innerHTML = '';

  const search = document.createElement('input');
  search.type = 'search';
  search.className = 'search';
  search.placeholder = '具の名前で探す';
  search.value = criteria.q;
  search.addEventListener('input', () => onChange({ ...criteria, q: search.value }));
  container.appendChild(search);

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
    container.appendChild(group);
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
    container.appendChild(clear);
  }

  const shuffle = document.createElement('button');
  shuffle.type = 'button';
  shuffle.className = 'shuffle';
  shuffle.textContent = '🍙 今日のおにぎり';
  shuffle.addEventListener('click', onShuffle);
  container.appendChild(shuffle);
}
