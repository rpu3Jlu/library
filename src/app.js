/**
 * Роутер. Маршруты в hash, чтобы сайт работал без сервера:
 *   #/                     главная
 *   #/books?…              каталог (все разделы)
 *   #/genre/<id>?…         раздел
 *   #/read/local/<id>/<n>  читалка: книга фонда, глава (с 0) или страница (с 1)
 *   #/read/ia/<id>         читалка: полная книга Internet Archive
 *   #/contacts             главная + прокрутка к контактам
 */
import { $ } from './core/dom.js';
import { parseHash } from './core/router.js';
import { DEFAULT_STATE, normalizeState, stateFromRoute } from './core/url-state.js';
import { findLocalBook } from './services/local-library.js';
import { isValidIaId } from './services/open-library/index.js';
import { closeDetails } from './ui/book-modal.js';
import { showCatalog, hideCatalog } from './views/catalog/index.js';
import { openLocal, openArchive, hideReader } from './views/reader/index.js';
import { scrollToContacts } from './views/contacts.js';
import { setActiveNav, closeMenu } from './views/layout.js';

let currentView = null;
let hashChangedInApp = false; // был ли хоть один переход внутри сайта (тогда «закрыть читалку» = «назад»)
let lastMainHash = '#/';

function showView(name) {
  if (currentView === name) return;
  currentView = name;
  $('#view-home').hidden = name !== 'home';
  $('#view-catalog').hidden = name !== 'catalog';
  if (name !== 'catalog') hideCatalog();
}

/** Читалка открывается поверх каталога: если зашли сразу по ссылке на книгу, под ней нужен каталог. */
function routeReader(parts) {
  if (!currentView) {
    showView('catalog');
    showCatalog(normalizeState(DEFAULT_STATE));
    setActiveNav('books');
  }
  const opts = { returnHash: lastMainHash, fromApp: hashChangedInApp };
  if (parts[1] === 'local') {
    const book = findLocalBook(parts[2]);
    if (book) {
      openLocal(book, Number.parseInt(parts[3], 10) || 0, opts);
      return;
    }
  } else if (parts[1] === 'ia' && isValidIaId(parts[2]) && openArchive(parts[2], opts)) {
    return;
  }
  location.replace('#/books'); // неизвестная книга — в каталог, без записи в историю
}

export function route() {
  const { parts, params } = parseHash(location.hash);
  closeMenu();
  closeDetails({ restoreFocus: false });

  if (parts[0] === 'read') {
    routeReader(parts);
    return;
  }

  hideReader();
  lastMainHash = location.hash || '#/';

  if (parts[0] === 'books' || parts[0] === 'genre') {
    showView('catalog');
    const state = stateFromRoute(parts, params);
    showCatalog(state);
    setActiveNav(state.genre || 'books');
    return;
  }

  const wasHome = currentView === 'home';
  showView('home');
  if (parts[0] === 'contacts') {
    setActiveNav('contacts');
    requestAnimationFrame(scrollToContacts);
  } else {
    setActiveNav('home');
    if (!wasHome) window.scrollTo(0, 0);
  }
}

export function startRouter() {
  window.addEventListener('hashchange', () => {
    hashChangedInApp = true;
    route();
  });
  route();
}
