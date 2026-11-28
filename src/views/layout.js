/** Общие части страницы: меню, подвал, переключатели темы и языка, статичные иконки в разметке. */
import { $, $$ } from '../core/dom.js';
import { ICONS } from '../core/icons.js';
import { escapeHtml as esc } from '../core/html.js';
import { shelf } from '../core/shelf.js';
import { store } from '../core/storage.js';
import { GENRES } from '../config/catalog.js';
import { t, getLang, genreName, setLang } from '../i18n/index.js';
import { withViewTransition } from '../ui/motion.js';

let currentNav = 'home';

const TAB_KEYS = new Set(['home', 'books', 'shelf']);

/** Подсвечивает пункт меню и вкладку. Разделы в нижних вкладках входят в «Каталог». */
export function setActiveNav(key) {
  currentNav = key;
  const isGenre = GENRES.some((g) => g.id === key);
  const tabKey = TAB_KEYS.has(key) ? key : isGenre ? 'books' : '';
  const mark = (a, on) => {
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  };
  $$('#nav a').forEach((a) => mark(a, a.dataset.nav === key));
  $$('.tabbar a').forEach((a) => mark(a, a.dataset.nav === tabKey));
}

/** Счётчик книг на полке в меню и во вкладке; пустая полка — без нуля. */
export function syncShelfCount(n = shelf.count()) {
  $$('[data-shelf-count]').forEach((node) => {
    node.hidden = !n;
    node.textContent = String(n);
  });
}

export function closeMenu() {
  $('#nav').classList.remove('open');
  $('#burger').setAttribute('aria-expanded', 'false');
}

/** Пункты меню и подвала строятся из config/catalog.js: новый раздел появляется сам. */
export function renderNav() {
  const link = (href, key, label, icon) =>
    `<a href="${esc(href)}" data-nav="${esc(key)}">${ICONS[icon] || ''}<span>${esc(label)}</span></a>`;
  $('#nav').innerHTML =
    link('#/', 'home', t('nav.home'), 'home') +
    link('#/books', 'books', t('nav.catalog'), 'grid') +
    GENRES.map((g) => link(`#/genre/${g.id}`, g.id, genreName(g), g.icon)).join('') +
    `<a href="#/shelf" data-nav="shelf">${ICONS.bookmark}<span>${esc(t('nav.shelf'))}</span><span class="count" data-shelf-count hidden></span></a>` +
    `<a href="#/contacts" data-action="contacts" data-nav="contacts">${ICONS.phone}<span>${esc(t('nav.contacts'))}</span></a>`;
  setActiveNav(currentNav);
  syncShelfCount();
  $('#footerGenres').innerHTML =
    GENRES.map((g) => `<li><a href="#/genre/${esc(g.id)}">${esc(genreName(g))}</a></li>`).join('') +
    `<li><a href="#/books">${esc(t('genres.all'))}</a></li>`;
}

/** Статичные иконки в разметке: <i data-icon="search"></i>. */
export function fillIcons(root = document) {
  $$('[data-icon]', root).forEach((node) => {
    const icon = ICONS[node.dataset.icon];
    if (icon && !node.firstElementChild) node.insertAdjacentHTML('afterbegin', icon);
  });
}

export function syncLangButtons() {
  $$('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === getLang())));
}

function toggleTheme() {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  store.set('eb-theme', next);
}

export function initLayout({ onContacts }) {
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-action="theme"]')) {
      withViewTransition(toggleTheme);
      return;
    }
    if (e.target.closest('[data-action="contacts"]')) {
      e.preventDefault();
      closeMenu();
      onContacts();
      setActiveNav('contacts');
      return;
    }
    const scrollBtn = e.target.closest('[data-scroll]');
    if (scrollBtn) {
      const target = document.getElementById(scrollBtn.dataset.scroll);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (!e.target.closest('#nav') && !e.target.closest('#burger')) closeMenu();
  });
  $$('.lang button').forEach((b) =>
    b.addEventListener('click', () => withViewTransition(() => setLang(b.dataset.lang))),
  );
  $('#burger').addEventListener('click', () => {
    const open = $('#nav').classList.toggle('open');
    $('#burger').setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && $('#nav').classList.contains('open')) {
      closeMenu();
      $('#burger').focus();
    }
  });
  const header = $('#hdr');
  window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 10), {
    passive: true,
  });
  $('#year').textContent = String(new Date().getFullYear());
}
