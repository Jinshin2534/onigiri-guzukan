import { renderOnigiri } from '../art/onigiri.js';
import { categoryColor, labelOf, CATEGORIES } from '../data/vocab.js';

export function renderGrid(container, fillings, { onSelect }) {
  container.innerHTML = '';

  const count = document.createElement('p');
  count.className = 'count';
  count.textContent = `${fillings.length}件`;
  container.appendChild(count);

  const grid = document.createElement('div');
  grid.className = 'grid';
  for (const f of fillings) {
    grid.appendChild(card(f, onSelect));
  }
  container.appendChild(grid);
}

function card(f, onSelect) {
  const button = document.createElement('button');
  button.className = 'card';
  button.type = 'button';
  button.dataset.id = f.id;
  button.style.setProperty('--cat', categoryColor(f.category));
  button.innerHTML = `
    <span class="card__art">${renderOnigiri(f.art)}</span>
    <span class="card__name">${escapeHtml(f.name)}</span>
    <span class="card__cat">${escapeHtml(labelOf(CATEGORIES, f.category))}</span>
  `;
  button.addEventListener('click', () => onSelect(f.id));
  return button;
}

export function renderEmptyState(container, suggestions, { onRelax }) {
  container.innerHTML = '';
  const box = document.createElement('div');
  box.className = 'empty';
  box.innerHTML = '<p>条件に合う具がありません。</p>';
  for (const s of suggestions) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'empty__relax';
    b.textContent = `${s.label}の条件を外すと${s.count}件`;
    b.addEventListener('click', () => onRelax(s.axis));
    box.appendChild(b);
  }
  container.appendChild(box);
}

export function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
}
