/**
 * Каталог (#/books) и страницы разделов (#/genre/<id>).
 * Без запроса — полки по разделам, с запросом или внутри раздела — сетка результатов.
 */
import { $ } from '../../core/dom.js';
import { debounce } from '../../core/timing.js';
import {
  DEFAULT_STATE,
  activeQuery,
  buildHash,
  normalizeState,
  parseYear,
  stateKey,
} from '../../core/url-state.js';
import { onLangChange } from '../../i18n/index.js';
import { enhanceHScroll } from '../../ui/h-scroll.js';
import { createSearchBox } from '../../ui/search-box.js';
import { scrollLock } from '../../ui/scroll-lock.js';
import { el, catalog } from './state.js';
import { syncControls, renderChrome } from './controls.js';
import { runSearch, renderGrid } from './grid.js';
import { renderShelves, loadShelf } from './shelves.js';

const ELEMENT_IDS = [
  'catTitle', 'catDesc', 'catCrumb', 'subsRow', 'subsStrip', 'subsScroller', 'filters', 'filtersToggle',
  'filtersCount', 'filtersClose', 'filtersDone', 'filtersBackdrop', 'moreFilters', 'fGenre', 'fLang',
  'fField', 'fFrom', 'fTo', 'fSort', 'fFull', 'fReset', 'fSrc', 'fType', 'catBody',
]; // prettier-ignore
const MOBILE_QUERY = '(max-width: 999px)'; // совпадает с границей колонки фильтров в catalog.css
const YEARS_DEBOUNCE_MS = 700; // год вводится по цифре: не ищем «2», «20», «202» по пути к «2024»

const isShelvesMode = () => !catalog.state.genre && !activeQuery(catalog.state);

function refresh({ fromTyping = false } = {}) {
  if (isShelvesMode()) {
    if (fromTyping) catalog.box.hide();
    renderShelves();
  } else {
    runSearch({ fromTyping });
  }
}

/** Фильтры меняют адрес через replaceState: история не забивается каждым щелчком по фильтру. */
export function updateCatalog(patch, { fromTyping = false } = {}) {
  const next = normalizeState({ ...catalog.state, ...patch });
  if (stateKey(next) === stateKey(catalog.state)) return;
  catalog.state = next;
  history.replaceState(null, '', buildHash(next));
  syncControls();
  renderChrome();
  refresh({ fromTyping });
}

const resetFilters = () =>
  updateCatalog({
    field: 'all',
    lang: '',
    from: null,
    to: null,
    full: DEFAULT_STATE.full,
    sort: '',
    sub: '',
    src: '',
    type: '',
  });

function onBodyClick(e) {
  const btn = e.target.closest('[data-cat]');
  if (!btn) return;
  const action = btn.dataset.cat;
  if (action === 'retry') runSearch();
  else if (action === 'more') runSearch({ append: true });
  else if (action === 'full-off') updateCatalog({ full: false });
  else if (action === 'reset') resetFilters();
  else if (action === 'suggest') updateCatalog({ q: btn.dataset.q || '' });
  else if (action === 'retry-shelf') {
    const section = btn.closest('[data-shelf]');
    if (section) {
      delete catalog.shelfData[section.dataset.shelf];
      loadShelf(section);
    }
  }
}

function bindYears() {
  const onYears = () => {
    const valid = [el.fFrom, el.fTo].every((input) => {
      const ok = input.value === '' || parseYear(input.value) !== null;
      input.setAttribute('aria-invalid', String(!ok));
      return ok;
    });
    if (valid) updateCatalog({ from: el.fFrom.value, to: el.fTo.value });
  };
  const debounced = debounce(onYears, YEARS_DEBOUNCE_MS);
  [el.fFrom, el.fTo].forEach((input) => {
    input.addEventListener('input', debounced);
    input.addEventListener('change', () => {
      debounced.cancel();
      onYears();
    });
  });
}

/** На телефоне фильтры — панель поверх страницы: прокрутка под ней блокируется, Esc и фон закрывают. */
function setSheet(open) {
  el.filters.classList.toggle('open', open);
  el.filtersBackdrop.hidden = !open;
  el.filtersToggle.setAttribute('aria-expanded', String(open));
  if (open) {
    scrollLock.lock('filters');
    el.filtersClose.focus();
  } else {
    scrollLock.unlock('filters');
  }
}

function closeSheet() {
  if (!el.filters.classList.contains('open')) return;
  setSheet(false);
  el.filtersToggle.focus();
}

/** Раздел — часть пути (#/genre/<id>), поэтому его смена — обычный переход с записью в историю. */
function onGenrePick(value) {
  location.hash = buildHash({ ...catalog.state, genre: value, sub: '' });
}

function bindFilters() {
  const radios = { src: 'src', type: 'type', lang: 'lang' };
  el.filters.addEventListener('change', (e) => {
    const input = e.target;
    if (input.name === 'genre') onGenrePick(input.value);
    else if (radios[input.name]) updateCatalog({ [radios[input.name]]: input.value });
  });
  el.fField.addEventListener('change', () => updateCatalog({ field: el.fField.value }));
  el.fSort.addEventListener('change', () => updateCatalog({ sort: el.fSort.value }));
  el.fFull.addEventListener('change', () => updateCatalog({ full: el.fFull.checked }));
  el.fReset.addEventListener('click', resetFilters);
  bindYears();
  el.filtersToggle.addEventListener('click', () => setSheet(true));
  [el.filtersClose, el.filtersDone, el.filtersBackdrop].forEach((node) =>
    node.addEventListener('click', closeSheet),
  );
  el.filters.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeSheet();
  });
  // Панель открыта, а окно растянули до компьютерной ширины — снимаем блокировку прокрутки.
  window.matchMedia(MOBILE_QUERY).addEventListener('change', (e) => {
    if (!e.matches) setSheet(false);
  });
  el.subsStrip.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-sub]');
    if (chip) updateCatalog({ sub: chip.dataset.sub });
  });
}

export function initCatalog() {
  ELEMENT_IDS.forEach((id) => {
    el[id] = $('#' + id);
  });
  catalog.box = createSearchBox($('#catSearch'), {
    onQuery: (q) => updateCatalog({ q }, { fromTyping: true }),
    onSubmit: (q) => {
      updateCatalog({ q });
      if (window.matchMedia(MOBILE_QUERY).matches) {
        catalog.box.input.blur(); // прячем экранную клавиатуру, чтобы были видны результаты
        el.catBody.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
  });
  bindFilters();
  el.catBody.addEventListener('click', onBodyClick);
  enhanceHScroll(el.subsScroller);
  onLangChange(() => {
    if (!catalog.visible) return;
    syncControls();
    renderChrome();
    if (catalog.mode === 'grid') renderGrid();
    else if (catalog.mode === 'shelves') renderShelves({ fromMemory: true });
  });
}

/** Вызывается роутером при переходе на каталог или раздел. */
export function showCatalog(next) {
  const wasVisible = catalog.visible;
  const prevKey = stateKey(catalog.state);
  catalog.visible = true;
  catalog.state = next;
  syncControls();
  renderChrome();
  const changed = stateKey(next) !== prevKey;
  if (!wasVisible || changed || !catalog.mode) refresh();
  // Новый раздел или запрос — наверх; возврат из читалки с тем же состоянием — остаёмся на месте.
  if (!wasVisible || changed) window.scrollTo(0, 0);
}

export function hideCatalog() {
  catalog.visible = false;
  if (el.filters) setSheet(false);
  if (catalog.controller) catalog.controller.abort();
  if (catalog.shelvesController) catalog.shelvesController.abort();
  if (catalog.box) catalog.box.hide();
}
