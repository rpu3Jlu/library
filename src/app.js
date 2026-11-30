/**
 * Роутер. Маршруты в hash, чтобы сайт работал без сервера:
 *   #/                     главная
 *   #/books?…              каталог (все разделы)
 *   #/genre/<id>?…         раздел
 *   #/book/local/<id>      страница книги фонда
 *   #/book/ol/<OL…W>       страница книги Open Library
 *   #/book/ia/<id>         страница книги Internet Archive
 *   #/book/oa/<W…>         страница книги OpenAlex
 *   #/book/ws/<pageid>     страница текста Викитеки
 *   #/shelf                моя полка
 *   #/read/local/<id>/<n>  читалка: книга фонда, глава (с 0) или страница (с 1)
 *   #/read/ia/<id>         читалка: полная книга Internet Archive
 *   #/read/ws/<pageid>     читалка: текст Викитеки
 *   #/contacts             главная + прокрутка к контактам
 *
 * Экраны описаны таблицей VIEWS: новый экран — новая строка и контейнер #view-<имя> в index.html.
 * Читалка — не экран, а слой поверх текущего экрана.
 */
import { $, $$ } from './core/dom.js';
import { parseHash } from './core/router.js';
import { DEFAULT_STATE, normalizeState, stateFromRoute } from './core/url-state.js';
import { findLocalBook } from './services/local-library.js';
import { isValidIaId } from './services/open-library/index.js';
import { isValidWikisourceId } from './services/wikisource/index.js';
import { showBook, hideBook, currentBookUid } from './views/book/index.js';
import { nameCover, withViewTransition } from './ui/motion.js';
import { showCatalog, hideCatalog } from './views/catalog/index.js';
import { openLocal, openArchive, openWikisource, hideReader } from './views/reader/index.js';
import { showShelf } from './views/shelf.js';
import { scrollToContacts } from './views/contacts.js';
import { setActiveNav, closeMenu } from './views/layout.js';

const VIEWS = {
  home: { hide: () => {} },
  catalog: { hide: hideCatalog },
  book: { hide: hideBook },
  shelf: { hide: () => {} },
};

let currentView = null;
let hashChangedInApp = false; // был ли переход внутри сайта (тогда «закрыть читалку» = «назад»)
let lastMainHash = '#/';

function showView(name) {
  if (currentView === name) return;
  const leavingBook = currentView === 'book' ? currentBookUid() : null;
  if (currentView) VIEWS[currentView].hide();
  currentView = name;
  $$('main > .view').forEach((node) => {
    node.hidden = node.id !== `view-${name}`;
  });
  // Адреса и телефоны — на главной; на остальных страницах до них ведёт пункт меню «Контакты».
  $('#contacts').hidden = name !== 'home';
  // Со страницы книги обратно в список: обложка «возвращается» в свою карточку, если она на экране.
  if (leavingBook) {
    const card = document.querySelector(
      `#view-${name} .bcard[data-uid="${CSS.escape(leavingBook)}"] .volume-box`,
    );
    nameCover(card);
  }
}

/** Читалка открывается поверх экрана: если зашли сразу по ссылке на книгу, под ней нужен каталог. */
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
  } else if (parts[1] === 'ws' && isValidWikisourceId(parts[2])) {
    openWikisource(parts[2], opts);
    return;
  }
  location.replace('#/books'); // неизвестная книга — в каталог, без записи в историю
}

function routeBook(parts) {
  showView('book');
  setActiveNav('books');
  window.scrollTo(0, 0);
  return showBook(parts[1], parts[2] || '').then((found) => {
    if (!found) location.replace('#/books');
  });
}

function routeHome(parts) {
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

export function route() {
  const { parts, params } = parseHash(location.hash);
  closeMenu();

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
  } else if (parts[0] === 'book' && ['local', 'ol', 'ia', 'oa', 'ws'].includes(parts[1])) {
    return routeBook(parts); // промис: переход экрана ждёт, пока страница книги нарисуется
  } else if (parts[0] === 'shelf') {
    showView('shelf');
    setActiveNav('shelf');
    window.scrollTo(0, 0);
    showShelf();
  } else {
    routeHome(parts);
  }
}

export function startRouter() {
  window.addEventListener('hashchange', (e) => {
    hashChangedInApp = true;
    // Читалка — слой поверх страницы, а не новый экран. В плавном переходе шапка и обложка книги
    // рисуются отдельными слоями над всем и мелькают поверх открывающейся читалки.
    const reader = (url) => new URL(url).hash.startsWith('#/read/');
    if (reader(e.oldURL) || reader(e.newURL)) route();
    else withViewTransition(route);
  });
  route();
}
