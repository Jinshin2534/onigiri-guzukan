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
  } else {
    window.location.hash = hash;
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
  navigate({ view: 'detail', id: picked.id, criteria: state.criteria });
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
