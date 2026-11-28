/** Точка входа: загрузка фонда, индекс поиска, инициализация частей страницы и роутер. */
import { $, $$ } from './core/dom.js';
import { GENRES } from './config/catalog.js';
import { applyStatic, dictionaries, onLangChange } from './i18n/index.js';
import { initLocalLibrary, loadFulltext } from './services/local-library.js';
import { searchEngine } from './services/search/engine.js';
import { initBookModal } from './ui/book-modal.js';
import { watchBrokenCovers } from './ui/cover.js';
import { enhanceHScroll } from './ui/h-scroll.js';
import { observeReveal } from './ui/reveal.js';
import { initCatalog } from './views/catalog/index.js';
import { initContacts, scrollToContacts } from './views/contacts.js';
import { renderHome, initHeroSearch } from './views/home.js';
import { fillIcons, initLayout, renderNav, syncLangButtons } from './views/layout.js';
import { initReader } from './views/reader/index.js';
import { startRouter } from './app.js';

/**
 * Слова тем, раздела и типа на обоих языках — чтобы «страхование» и «sug'urta»
 * находили книгу с темой insurance, хотя в данных тема записана по-английски.
 */
function describeBook(b) {
  const { ru, uz } = dictionaries;
  const genre = GENRES.find((g) => g.id === b.genre);
  const subjects = b.subjects.flatMap((s) => [s, ru['subj.' + s] || '', uz['subj.' + s] || '']);
  const genreWords = genre ? [genre.ru, genre.uz, genre.subject] : [];
  const typeWords = [ru['type.' + b.type] || '', uz['type.' + b.type] || ''];
  return subjects.concat(genreWords, typeWords).join(' ');
}

/** Внешние фото могут не загрузиться — вместо битой картинки остаётся аккуратная заглушка. */
function watchPhotos() {
  $$('[data-photo]').forEach((img) => {
    const fail = () => img.closest('figure').classList.add('ph-failed');
    img.addEventListener('error', fail);
    if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) fail();
  });
  const hero = $('#heroImg');
  if (hero) hero.addEventListener('error', () => hero.remove());
  $$('.ph img').forEach((img) => img.addEventListener('error', () => img.remove()));
}

function init() {
  const books = initLocalLibrary();
  searchEngine.build(books, loadFulltext(), describeBook);

  fillIcons();
  applyStatic();
  syncLangButtons();
  renderNav();
  renderHome();
  initLayout({ onContacts: scrollToContacts });
  initBookModal();
  watchBrokenCovers();
  initReader();
  initCatalog();
  initHeroSearch();
  initContacts();
  enhanceHScroll($('#genreCarousel'));
  enhanceHScroll($('#arrivalsScroller'));
  watchPhotos();
  onLangChange(() => {
    syncLangButtons();
    renderNav();
    renderHome();
    fillIcons();
  });
  startRouter();
  observeReveal();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
