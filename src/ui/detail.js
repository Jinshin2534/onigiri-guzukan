import { renderOnigiri } from '../art/onigiri.js';
import { labelOf, categoryColor, CATEGORIES, SCENES, TASTES, EFFORTS } from '../data/vocab.js';
import { escapeHtml } from './grid.js';

export function renderDetail(container, filling, { onBack }) {
  container.innerHTML = '';

  const back = document.createElement('button');
  back.type = 'button';
  back.className = 'back';
  back.textContent = '← 図鑑にもどる';
  back.addEventListener('click', onBack);
  container.appendChild(back);

  if (!filling) {
    const miss = document.createElement('p');
    miss.className = 'empty';
    miss.textContent = 'その具は見つかりませんでした。';
    container.appendChild(miss);
    return;
  }

  const article = document.createElement('article');
  article.className = 'detail';
  article.style.setProperty('--cat', categoryColor(filling.category));

  const tags = [
    ...filling.tags.scene.map((id) => labelOf(SCENES, id)),
    ...filling.tags.taste.map((id) => labelOf(TASTES, id)),
    labelOf(EFFORTS, filling.tags.effort),
  ];

  article.innerHTML = `
    <div class="detail__art">${renderOnigiri(filling.art)}</div>
    <h2 class="detail__name">${escapeHtml(filling.name)}<small>${escapeHtml(filling.kana)}</small></h2>
    <p class="detail__cat">${escapeHtml(labelOf(CATEGORIES, filling.category))}</p>
    <p class="detail__summary">${escapeHtml(filling.summary)}</p>
    <ul class="detail__tags">${tags.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}</ul>
    <h3>作り方</h3>
    <ol class="detail__recipe">${filling.recipe.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ol>
    <dl class="detail__meta">
      <dt>日持ち</dt><dd>${escapeHtml(filling.keep)}</dd>
      <dt>合うご飯</dt><dd>${filling.rice.map(escapeHtml).join('、')}</dd>
      <dt>相性のいい薬味</dt><dd>${filling.pairing.length ? filling.pairing.map(escapeHtml).join('、') : 'とくになし'}</dd>
    </dl>
  `;
  container.appendChild(article);
}
