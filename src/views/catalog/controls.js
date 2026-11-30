/**
 * Шапка и фильтры каталога: заголовок, крошки, разделы, темы раздела и боковая колонка фильтров.
 * Всё рисуется из состояния, поэтому после перехода по ссылке или «Назад» элементы совпадают с адресом.
 */
import { GENRES, LANGUAGES, BOOK_TYPES } from '../../config/catalog.js';
import { escapeHtml as esc } from '../../core/html.js';
import { DEFAULT_STATE, SOURCES, isRemoteSource, useOl } from '../../core/url-state.js';
import { t, has, getLang, genreName, subjectLabel } from '../../i18n/index.js';
import { localBooks } from '../../services/local-library.js';
import { el, catalog } from './state.js';

let optionsLang = null; // списки зависят только от языка — пересобираем их только при его смене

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

const countIn = (genreId) => localBooks().filter((b) => !genreId || b.genre === genreId).length;

/** Радиосписок вместо <select>: все варианты видны сразу, выбор — одним нажатием. */
function pickList(fieldset, name, items) {
  fieldset.querySelector('.pick-list').innerHTML = items
    .map(
      ({ value, label, count }) => `<label class="pick-item">
        <input type="radio" name="${name}" value="${esc(value)}">
        <span>${esc(label)}</span>${count !== undefined ? `<span class="pick-n">${count}</span>` : ''}
      </label>`,
    )
    .join('');
}

function fillOptions() {
  const lang = getLang();
  if (optionsLang === lang) return;
  optionsLang = lang;
  pickList(el.fGenre, 'genre', [
    { value: '', label: t('genres.all'), count: countIn('') },
    ...GENRES.map((g) => ({ value: g.id, label: genreName(g), count: countIn(g.id) })),
  ]);
  pickList(
    el.fSrc,
    'src',
    SOURCES.map((v) => ({ value: v, label: t('src.' + (v || 'all')) })),
  );
  // В списке типов только те, что реально есть в фонде: пустой вариант раздражает.
  const types = BOOK_TYPES.filter((ty) => localBooks().some((b) => b.type === ty));
  pickList(el.fType, 'type', [
    { value: '', label: t('type.all') },
    ...types.map((ty) => ({ value: ty, label: t('type.' + ty) })),
  ]);
  pickList(el.fLang, 'lang', [
    { value: '', label: t('f.langAll') },
    ...LANGUAGES.map((l) => ({ value: l.code, label: l[lang] || l.ru })),
  ]);
}

const check = (fieldset, value) =>
  fieldset.querySelectorAll('input[type="radio"]').forEach((input) => {
    input.checked = input.value === value;
  });

export function syncControls() {
  const s = catalog.state;
  fillOptions();
  check(el.fGenre, s.genre);
  check(el.fSrc, s.src);
  check(el.fType, s.type);
  check(el.fLang, s.lang);
  el.fType.disabled = isRemoteSource(s.src); // тип издания есть только у книг фонда
  el.fField.value = s.field;
  el.fSort.value = s.sort;
  el.fFull.checked = s.full;
  el.fFull.disabled = !useOl(s); // «только полные» касается только Open Library: в остальных источниках всё открыто
  el.fFull.closest('.switch').classList.toggle('is-disabled', !useOl(s));
  // Поле, в котором сейчас печатают, не перезаписываем — иначе ввод года сбивается на середине.
  if (document.activeElement !== el.fFrom) el.fFrom.value = s.from || '';
  if (document.activeElement !== el.fTo) el.fTo.value = s.to || '';
  [el.fFrom, el.fTo].forEach((i) => i.setAttribute('aria-invalid', 'false'));
  el.fFrom.max = el.fTo.max = String(new Date().getFullYear() + 1);
  // Скрытые фильтры раскрыты, если в них что-то выбрано: иначе непонятно, почему книг мало.
  if (s.field !== 'all' || s.from || s.to) el.moreFilters.open = true;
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
  el.catTitle.textContent = genreName(genre);
  el.catDesc.textContent = has(`genre.${genre.id}.desc`)
    ? t(`genre.${genre.id}.desc`)
    : genre.subs.map(subjectLabel).join(', ');
  el.catCrumb.innerHTML = `<a href="#/books">${esc(t('cat.crumb'))}</a><span aria-hidden="true">/</span><span>${name}</span>`;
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
  renderSubs(s, genre);
}
