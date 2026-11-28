/**
 * Строка поиска с подсказками (ARIA combobox). Одна реализация для главной и каталога:
 * debounce, минимум символов, стрелки, Enter, Esc. Что искать, решает тот, кто создал строку.
 *
 *   handlers.onQuery(q)  — после паузы в наборе ('' — строка пуста или короче минимума);
 *   handlers.onSubmit(q) — Enter, кнопка «Найти» или «Все результаты».
 */
import { ICONS } from '../core/icons.js';
import { escapeHtml as esc, highlight } from '../core/html.js';
import { debounce } from '../core/timing.js';
import { formatNumber } from '../core/format.js';
import { getBook, register } from '../core/registry.js';
import { SETTINGS } from '../config/catalog.js';
import { t } from '../i18n/index.js';
import { searchEngine } from '../services/search/engine.js';
import { accessKind, bookAuthors, bookHref, bookTitle, hitLabel } from './book-view.js';
import { badgeHtml } from './book-actions.js';
import { coverHtml } from './cover.js';

const MIN = SETTINGS.minQueryLength;

/** Выбор подсказки ведёт на страницу книги — как клик по карточке. */
function openBook(uid) {
  const book = getBook(uid);
  if (book) location.hash = bookHref(book);
}

function optionHtml(b, i, popId, query, ctx) {
  const hit = ctx && ctx.context.get(b.uid);
  const meta = [bookAuthors(b), b.year, hit && hit.pages.length ? hitLabel(b, hit.pages[0]) : '']
    .filter(Boolean)
    .join(' · ');
  const title =
    b.source === 'local' && ctx
      ? searchEngine.markup(bookTitle(b), ctx.matched)
      : highlight(bookTitle(b), query);
  return `<div class="sug" role="option" id="${popId}-o${i}" data-uid="${esc(b.uid)}" aria-selected="false">
      <span class="sug-cover">${coverHtml(b, { size: 'S' })}</span>
      <span class="sug-txt"><b>${title}</b><small>${esc(meta)}</small></span>
      ${badgeHtml(accessKind(b))}
    </div>`;
}

export function createSearchBox(form, handlers) {
  const input = form.querySelector('.sbox-input');
  const pop = form.querySelector('.sbox-pop');
  let options = [];
  let active = -1;
  let lastFired = null;
  let shownFor = null; // запрос, для которого в списке лежат результаты

  const value = () => input.value.replace(/\s+/g, ' ').trim();
  const isFocused = () => document.activeElement === input;

  function open() {
    if (!pop.innerHTML) return;
    pop.hidden = false;
    input.setAttribute('aria-expanded', 'true');
  }
  function hide() {
    pop.hidden = true;
    input.setAttribute('aria-expanded', 'false');
    input.removeAttribute('aria-activedescendant');
    active = -1;
  }
  function setActive(index) {
    const items = pop.querySelectorAll('.sug');
    items.forEach((el, i) => el.setAttribute('aria-selected', String(i === index)));
    active = index;
    if (index >= 0 && items[index]) {
      input.setAttribute('aria-activedescendant', items[index].id);
      items[index].scrollIntoView({ block: 'nearest' });
    } else {
      input.removeAttribute('aria-activedescendant');
    }
  }

  function showHint(text, icon = 'info') {
    options = [];
    pop.innerHTML = `<div class="sug-hint" role="status">${ICONS[icon] || ICONS.info}<span>${esc(text)}</span></div>`;
    if (isFocused()) open();
  }

  /** ctx — результат localSearch: подсветка по основам и «стр. N» у книг фонда. */
  function showResults(books, total, query, ctx = null) {
    if (query !== value()) return; // ответ опоздал: пользователь уже ввёл другое
    shownFor = query;
    if (!books.length) {
      const suggestion = ctx && ctx.suggestion;
      showHint(
        suggestion ? `${t('search.none')} ${t('search.didYouMean')} «${suggestion}»` : t('search.none'),
        'search',
      );
      return;
    }
    options = books.map(register);
    pop.innerHTML =
      books.map((b, i) => optionHtml(b, i, pop.id, query, ctx)).join('') +
      `<button type="button" class="sug-all" data-sug="all"><span>${esc(t('search.all'))}: ${esc(formatNumber(total))}</span>${ICONS.arrow}</button>`;
    active = -1;
    if (isFocused()) open();
  }

  const fire = () => {
    const v = value();
    const q = v.length >= MIN ? v : '';
    if (q === lastFired) return;
    lastFired = q;
    handlers.onQuery(q);
  };
  const debounced = debounce(fire, SETTINGS.debounceMs);

  input.addEventListener('input', () => {
    const v = value();
    if (!v) {
      hide();
      options = [];
      shownFor = null;
    } else if (v.length < MIN) showHint(t('search.min', { n: MIN }), 'info');
    debounced();
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (!options.length) return;
      e.preventDefault();
      open();
      const dir = e.key === 'ArrowDown' ? 1 : -1;
      setActive((active + dir + options.length) % options.length);
    } else if (e.key === 'Escape' && !pop.hidden) {
      e.preventDefault();
      hide();
    } else if (e.key === 'Enter' && active >= 0 && !pop.hidden) {
      e.preventDefault();
      const uid = options[active];
      hide();
      openBook(uid);
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    debounced.cancel();
    const v = value();
    if (v && v.length < MIN) {
      showHint(t('search.min', { n: MIN }), 'info');
      input.focus();
      return;
    }
    hide();
    lastFired = v;
    handlers.onSubmit(v);
  });

  pop.addEventListener('mousedown', (e) => e.preventDefault()); // клик по подсказке не уводит фокус из поля
  pop.addEventListener('click', (e) => {
    const option = e.target.closest('.sug');
    if (option) {
      hide();
      openBook(option.dataset.uid);
    } else if (e.target.closest('[data-sug="all"]')) {
      hide();
      lastFired = value();
      handlers.onSubmit(value());
    }
  });
  // Ждём один тик: фокус мог перейти внутрь формы (на кнопку), тогда список закрывать не нужно.
  form.addEventListener('focusout', () => {
    setTimeout(() => {
      if (!form.contains(document.activeElement)) hide();
    }, 0);
  });
  input.addEventListener('focus', () => {
    if (shownFor && shownFor === value() && options.length) open();
  });

  return {
    input,
    showResults,
    showHint,
    showError: (text) => showHint(text, 'alert'),
    hide,
    setLoading: (on) => form.classList.toggle('loading', Boolean(on)),
    /** Не трогаем поле, пока в нём печатают: иначе курсор прыгнет в конец посреди слова. */
    setValue(v) {
      if (!isFocused()) input.value = v;
      lastFired = v.length >= MIN ? v : '';
    },
    isFocused,
  };
}
