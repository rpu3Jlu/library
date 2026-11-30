/**
 * «Моя полка» (#/shelf): отложенные книги из фонда, Open Library и Internet Archive.
 * Книги фонда берутся из бандла по uid, онлайн-книги — из сохранённого снимка (работает без сети).
 */
import { $ } from '../core/dom.js';
import { escapeHtml as esc } from '../core/html.js';
import { shelf } from '../core/shelf.js';
import { t, onLangChange } from '../i18n/index.js';
import { localBooks } from '../services/local-library.js';
import { bookCard } from '../ui/book-card.js';

let root = null;

function shelfBooks() {
  const local = new Map(localBooks().map((b) => [b.uid, b]));
  return shelf
    .items()
    .map((item) => local.get(item.uid) || item.book)
    .filter(Boolean);
}

function emptyHtml() {
  return `<div class="state">
      <p>${esc(t('shelf.emptyText'))}</p>
      <div class="state-actions"><a class="btn btn-red" href="#/books">${esc(t('shelf.toCatalog'))}</a></div>
    </div>`;
}

function render() {
  const books = shelfBooks();
  root.innerHTML = `<div class="container shelf-page">
      <h1 tabindex="-1" id="shelfTitle">${esc(t('shelf.title'))}</h1>
      ${books.length ? `<p class="shelf-lead">${esc(t('shelf.lead'))}</p>` : ''}
      ${books.length ? `<div class="books">${books.map((b) => bookCard(b)).join('')}</div>` : emptyHtml()}
    </div>`;
}

export function showShelf() {
  render();
  $('#shelfTitle', root).focus({ preventScroll: true });
}

export function initShelf() {
  root = $('#view-shelf');
  onLangChange(() => {
    if (!root.hidden) render();
  });
}
