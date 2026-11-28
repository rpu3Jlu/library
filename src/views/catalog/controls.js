/**
 * Шапка каталога: заголовок, крошки, лента разделов, подкатегории и фильтры.
 * Всё рисуется из состояния, поэтому после перехода по ссылке или «Назад» элементы совпадают с адресом.
 */
import { GENRES, LANGUAGES, BOOK_TYPES } from '../../config/catalog.js';
import { ICONS } from '../../core/icons.js';
import { escapeHtml as esc } from '../../core/html.js';
import { DEFAULT_STATE, SOURCES, buildHash, useOl } from '../../core/url-state.js';
import { t, has, getLang, genreName, subjectLabel } from '../../i18n/index.js';
import { localBooks } from '../../services/local-library.js';
import { el, catalog } from './state.js';

const PALETTE_SIZE = 6;
let optionsLang = null; // опции <select> зависят только от языка — пересобираем их только при его смене

/** Сколько фильтров отличается от значений по умолчанию: для счётчика и кнопки «Сбросить». */
export function activeFilterCount(s) {
  return [
    s.lang,
    s.field !== 'all',
    s.from,
    s.to,
    s.full !== DEFAULT_STATE.full,
    s.sort,
    s.sub,
    s.src,
    s.type,
  ].filter(Boolean).length;
}

function fillOptions() {
  const lang = getLang();
  if (optionsLang === lang) return;
  optionsLang = lang;
  el.fLang.innerHTML =
    `<option value="">${esc(t('f.langAll'))}</option>` +
    LANGUAGES.map((l) => `<option value="${esc(l.code)}">${esc(l[lang] || l.ru)}</option>`).join('');
  el.fSrc.innerHTML = SOURCES.map(
    (v) => `<option value="${v}">${esc(t('src.' + (v || 'all')))}</option>`,
  ).join('');
  // В списке типов только те, что реально есть в фонде: пустой фильтр раздражает.
  const types = BOOK_TYPES.filter((ty) => localBooks().some((b) => b.type === ty));
  el.fType.innerHTML =
    `<option value="">${esc(t('type.all'))}</option>` +
    types.map((ty) => `<option value="${ty}">${esc(t('type.' + ty))}</option>`).join('');
}

export function syncControls() {
  const s = catalog.state;
  fillOptions();
  el.fLang.value = s.lang;
  el.fField.value = s.field;
  el.fSort.value = s.sort;
  el.fSrc.value = s.src;
  el.fType.value = s.type;
  el.fType.disabled = s.src === 'ol';
  el.fFull.checked = s.full;
  el.fFull.disabled = !useOl(s); // «только полные» касается только Open Library
  el.fFull.closest('.switch').classList.toggle('is-disabled', !useOl(s));
  // Поле, в котором сейчас печатают, не перезаписываем — иначе ввод года сбивается на середине.
  if (document.activeElement !== el.fFrom) el.fFrom.value = s.from || '';
  if (document.activeElement !== el.fTo) el.fTo.value = s.to || '';
  [el.fFrom, el.fTo].forEach((i) => i.setAttribute('aria-invalid', 'false'));
  el.fFrom.max = el.fTo.max = String(new Date().getFullYear() + 1);
  const active = activeFilterCount(s);
  el.fReset.hidden = active === 0;
  el.filtersCount.hidden = active === 0;
  el.filtersCount.textContent = String(active);
  catalog.box.setValue(s.q);
}

function renderHeading(genre) {
  if (!genre) {
    el.catTitle.textContent = t('cat.title');
    el.catDesc.textContent = t('cat.desc');
    el.catCrumb.textContent = t('cat.crumb');
    return;
  }
  const name = esc(genreName(genre));
  el.catTitle.innerHTML = `<span class="gico">${ICONS[genre.icon] || ICONS.book}</span><span>${name}</span>`;
  el.catDesc.textContent = has(`genre.${genre.id}.desc`)
    ? t(`genre.${genre.id}.desc`)
    : genre.subs.map(subjectLabel).join(', ');
  el.catCrumb.innerHTML = `<a href="#/books">${esc(t('cat.crumb'))}</a><span aria-hidden="true">/</span><span>${name}</span>`;
}

/** Ссылки разделов сохраняют запрос и фильтры: переключение раздела не сбрасывает поиск. */
function renderGenreStrip(s) {
  const pill = (g, i) => {
    const current = g ? s.genre === g.id : !s.genre;
    const href = buildHash({ ...s, genre: g ? g.id : '', sub: '' });
    const icon = g ? ICONS[g.icon] || ICONS.book : ICONS.grid;
    const n = localBooks().filter((b) => !g || b.genre === g.id).length;
    return `<a class="gpill${g ? '' : ' gpill-all'}" href="${esc(href)}"${current ? ' aria-current="page"' : ''}>
          <span class="gpill-ico ${g ? 'g' + (i % PALETTE_SIZE) : ''}">${icon}</span><span>${esc(g ? genreName(g) : t('genres.all'))}</span><span class="gpill-n">${n}</span></a>`;
  };
  el.genreStrip.innerHTML = pill(null, -1) + GENRES.map(pill).join('');
  const currentPill = el.genreStrip.querySelector('[aria-current="page"]');
  if (currentPill) {
    const track = el.genreStrip;
    track.scrollLeft = Math.max(
      0,
      currentPill.offsetLeft - (track.clientWidth - currentPill.offsetWidth) / 2,
    );
  }
}

function renderSubs(s, genre) {
  el.subsRow.hidden = !genre;
  if (!genre) return;
  const chip = (value, label) => {
    const n = value
      ? localBooks().filter((b) => b.genre === genre.id && b.subjects.includes(value)).length
      : 0;
    return `<button type="button" class="chip" data-sub="${esc(value)}" aria-pressed="${s.sub === value}">${esc(label)}${n ? `<span class="chip-n">${n}</span>` : ''}</button>`;
  };
  el.subsStrip.innerHTML =
    chip('', t('sub.all')) + genre.subs.map((sub) => chip(sub, subjectLabel(sub))).join('');
}

export function renderChrome() {
  const s = catalog.state;
  const genre = GENRES.find((g) => g.id === s.genre);
  renderHeading(genre);
  renderGenreStrip(s);
  renderSubs(s, genre);
}
