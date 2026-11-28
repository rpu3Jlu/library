/**
 * Окно «Подробнее о книге»: открытие по клику на любую карточку сайта, удержание фокуса внутри,
 * Esc и клик по фону закрывают, фокус возвращается туда, откуда окно открыли.
 */
import { $ } from '../core/dom.js';
import { getBook } from '../core/registry.js';
import { t, onLangChange } from '../i18n/index.js';
import { getBookDetails, isAbortError } from '../services/open-library/index.js';
import { modalHtml } from './modal-content.js';
import { scrollLock } from './scroll-lock.js';

const COLLAPSE_AFTER_PX = 230; // длиннее — описание сворачивается, чтобы кнопки действий оставались на виду

const modal = {
  el: null,
  content: null,
  book: null,
  hint: '',
  lastFocus: null,
  controller: null,
  details: null,
};

function render() {
  const b = modal.book;
  if (!b) return;
  modal.content.innerHTML = modalHtml(b, { hint: modal.hint, details: modal.details });
  const desc = $('#mdDesc', modal.content);
  const toggle = $('[data-md="toggle"]', modal.content);
  if (desc && toggle && desc.scrollHeight > COLLAPSE_AFTER_PX) {
    desc.classList.add('clamped');
    toggle.hidden = false;
    toggle.textContent = t('md.more');
  }
}

/** Описание книги Open Library догружается отдельным запросом; книги фонда всё знают сразу. */
async function loadDetails() {
  const b = modal.book;
  if (!b || b.source !== 'ol') return;
  if (modal.controller) modal.controller.abort();
  const controller = new AbortController();
  modal.controller = controller;
  modal.details = 'loading';
  render();
  try {
    const details = await getBookDetails(b.key, { signal: controller.signal });
    if (modal.book !== b) return;
    modal.details = details;
  } catch (err) {
    if (isAbortError(err) || modal.book !== b) return;
    modal.details = { error: err };
  }
  render();
}

/** Tab и Shift+Tab ходят по кругу внутри окна: так требует паттерн модального диалога. */
function trapFocus(e) {
  if (e.key === 'Escape') {
    e.preventDefault();
    closeDetails();
    return;
  }
  if (e.key !== 'Tab') return;
  const focusables = Array.from(
    modal.el.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'),
  ).filter((el) => el.offsetParent !== null);
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

export function openDetails(uid, { hint = '' } = {}) {
  const b = getBook(uid);
  if (!b) return;
  modal.book = b;
  modal.hint = hint;
  modal.details = null;
  modal.lastFocus = document.activeElement;
  modal.el.hidden = false;
  scrollLock.lock('modal');
  render();
  $('.modal-card', modal.el).scrollTop = 0;
  $('#mdClose').focus();
  if (b.source === 'ol') loadDetails();
}

export function closeDetails({ restoreFocus = true } = {}) {
  if (!modal.el || modal.el.hidden) return;
  if (modal.controller) modal.controller.abort();
  modal.el.hidden = true;
  modal.book = null;
  scrollLock.unlock('modal');
  if (restoreFocus && modal.lastFocus && document.contains(modal.lastFocus)) modal.lastFocus.focus();
}

export const isModalOpen = () => Boolean(modal.el) && !modal.el.hidden;

function onModalClick(e) {
  if (e.target === modal.el) {
    closeDetails();
    return;
  }
  const action = e.target.closest('[data-md]');
  if (!action) return;
  if (action.dataset.md === 'retry') loadDetails();
  if (action.dataset.md === 'toggle') {
    const collapsed = $('#mdDesc').classList.toggle('clamped');
    action.textContent = t(collapsed ? 'md.more' : 'md.less');
  }
}

/** Делегирование: карточки перерисовываются постоянно, вешать обработчик на каждую незачем. */
function onDocumentClick(e) {
  const trigger = e.target.closest('[data-action="details"]');
  const card = trigger && trigger.closest('[data-uid]');
  if (!card) return;
  e.preventDefault();
  const hintEl = card.closest('[data-hint]');
  openDetails(card.dataset.uid, { hint: hintEl ? hintEl.dataset.hint : '' });
}

export function initBookModal() {
  modal.el = $('#bookModal');
  modal.content = $('#mdContent');
  $('#mdClose').addEventListener('click', () => closeDetails());
  modal.el.addEventListener('click', onModalClick);
  modal.el.addEventListener('keydown', trapFocus);
  document.addEventListener('click', onDocumentClick);
  onLangChange(() => {
    if (isModalOpen()) render();
  });
}
