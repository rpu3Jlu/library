/** Точка входа: загрузка фонда, индекс поиска, инициализация частей страницы и роутер. */
import { $ } from './core/dom.js';
import { GENRES } from './config/catalog.js';
import { applyStatic, dictionaries, onLangChange } from './i18n/index.js';
import { initLocalLibrary, loadFulltext } from './services/local-library.js';
import { searchEngine } from './services/search/engine.js';
import { watchBrokenCovers } from './ui/cover.js';
import { watchCardCovers } from './ui/motion.js';
import { enhanceHScroll } from './ui/h-scroll.js';
import { initCatalog } from './views/catalog/index.js';
import { initContacts, scrollToContacts } from './views/contacts.js';
import { renderHome, initHeroSearch } from './views/home.js';
import { fillIcons, initLayout, renderNav, syncLangButtons, syncShelfCount } from './views/layout.js';
import { initBookPage } from './views/book/index.js';
import { initShelf } from './views/shelf.js';
import { shelf } from './core/shelf.js';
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

function init() {
  const books = initLocalLibrary();
  searchEngine.build(books, loadFulltext(), describeBook);

  fillIcons();
  applyStatic();
  syncLangButtons();
  renderNav();
  renderHome();
  // Контакты живут на главной: с других экранов сначала переходим туда, а прокрутку сделает роутер.
  initLayout({
    onContacts: () => {
      if (document.getElementById('contacts').hidden) location.hash = '#/contacts';
      else scrollToContacts();
    },
  });
  initBookPage();
  initShelf();
  shelf.onChange(syncShelfCount);
  watchBrokenCovers();
  watchCardCovers();
  initReader();
  initCatalog();
  initHeroSearch();
  initContacts();
  enhanceHScroll($('#arrivalsScroller'));
  onLangChange(() => {
    syncLangButtons();
    renderNav();
    renderHome();
    fillIcons();
  });
  startRouter();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
