import { FILLINGS } from './data/fillings.js';
import { applyFilter, relaxSuggestions, EMPTY_CRITERIA } from './lib/filter.js';
import { pickOne } from './lib/pick.js';
import { parseHash, buildHash } from './lib/urlState.js';
import { renderFilterBar } from './ui/filterBar.js';
import { renderGrid, renderEmptyState } from './ui/grid.js';
import { renderDetail } from './ui/detail.js';

const filtersEl = document.querySelector('#filters');
const mainEl = document.querySelector('#main');

let shuffleSeed = 1;
let state = { view: 'grid', id: null, criteria: EMPTY_CRITERIA };

function navigate(next) {
  const hash = buildHash(next);
  if (window.location.hash === hash) {
    state = next;
    render();
    return;
  }
  // ビュー（grid⇄detail）が変わる遷移は履歴に積む。
  // グリッド表示のまま criteria だけが変わる遷移（検索・チップ操作）は
  // 履歴を汚さないよう replaceState にする。hashchange は発火しないので
  // ここで明示的に render() する。
  if (next.view !== state.view) {
    window.location.hash = hash;
  } else {
    history.replaceState(null, '', hash);
    state = next;
    render();
  }
}

function onHashChange() {
  state = parseHash(window.location.hash);
  render();
}

function render() {
  if (state.view === 'detail') {
    filtersEl.hidden = true;
    const filling = FILLINGS.find((f) => f.id === state.id) ?? null;
    renderDetail(mainEl, filling, {
      onBack: () => navigate({ view: 'grid', id: null, criteria: state.criteria }),
    });
    window.scrollTo(0, 0);
    return;
  }

  filtersEl.hidden = false;
  renderFilterBar(filtersEl, state.criteria, {
    onChange: (criteria) => navigate({ ...state, criteria }),
    onShuffle: shuffle,
  });

  const visible = applyFilter(FILLINGS, state.criteria);
  if (visible.length === 0) {
    renderEmptyState(mainEl, relaxSuggestions(FILLINGS, state.criteria), {
      onRelax: (axis) =>
        navigate({ ...state, criteria: { ...state.criteria, [axis]: [] } }),
    });
    return;
  }
  renderGrid(mainEl, visible, {
    onSelect: (id) => navigate({ view: 'detail', id, criteria: state.criteria }),
  });
}

function shuffle() {
  shuffleSeed += 1;
  const picked = pickOne(FILLINGS, state.criteria, shuffleSeed);
  if (!picked) {
    render();
    return;
  }
  playShuffleAnimation(() => {
    navigate({ view: 'detail', id: picked.id, criteria: state.criteria });
  });
}

/** カードが数枚めくれて止まる程度の短い演出。0.6秒以内に必ず done() を呼ぶ */
function playShuffleAnimation(done) {
  const reduceMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cards = mainEl.querySelectorAll('.card');
  if (reduceMotion || cards.length === 0) {
    done();
    return;
  }
  const targets = Array.from(cards).slice(0, 5);
  targets.forEach((card, i) => {
    card.style.animationDelay = `${i * 30}ms`;
    card.classList.add('card--flip');
  });
  setTimeout(done, 500);
}

window.addEventListener('hashchange', onHashChange);
onHashChange();

// ヘッドレス検証用
window.__app = {
  getState: () => state,
  setCriteria: (criteria) => navigate({ ...state, criteria }),
  shuffle,
  open: (id) => navigate({ view: 'detail', id, criteria: state.criteria }),
  back: () => navigate({ view: 'grid', id: null, criteria: state.criteria }),
  visibleIds: () => applyFilter(FILLINGS, state.criteria).map((f) => f.id),
  data: FILLINGS,
};
