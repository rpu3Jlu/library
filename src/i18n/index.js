/**
 * Переводы интерфейса RU / UZ. Словари лежат в JSON, чтобы правка текста не требовала трогать код.
 * Если ключа нет в узбекском словаре, берётся русский: недопереведённая строка лучше пустой.
 */
import ru from './ru.json';
import uz from './uz.json';
import { store } from '../core/storage.js';
import { capitalize } from '../core/format.js';
import { LANGUAGES } from '../config/catalog.js';

export const dictionaries = { ru, uz };

let lang = store.get('eb-lang', 'ru');
if (!dictionaries[lang]) lang = 'ru';
const listeners = new Set();

export const getLang = () => lang;

export function t(key, vars) {
  let text = dictionaries[lang][key];
  if (text === undefined) text = dictionaries.ru[key];
  if (text === undefined) return key; // ключ в интерфейсе заметнее пустого места — так проще найти пропуск
  if (vars)
    text = text.replace(/\{(\w+)\}/g, (m, name) => (vars[name] !== undefined ? String(vars[name]) : m));
  return text;
}

export const has = (key) => dictionaries[lang][key] !== undefined || dictionaries.ru[key] !== undefined;

/** Значение текущего языка из объекта { ru, uz } — так хранятся названия и описания книг фонда. */
export const L = (obj) => (obj ? obj[lang] || obj.ru || '' : '');

export const genreName = (genre) => (genre ? genre[lang] || genre.ru : '');
export const subjectLabel = (subject) =>
  has('subj.' + subject) ? t('subj.' + subject) : capitalize(subject);

export function languageName(code) {
  const item = LANGUAGES.find((l) => l.code === code);
  return item ? item[lang] || item.ru : String(code || '').toUpperCase();
}

/** Переводит статичную разметку по атрибутам data-i18n*, чтобы index.html не дублировал строки. */
export function applyStatic(root = document) {
  document.documentElement.lang = lang;
  document.title = t('doc.title');
  root.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  // innerHTML только для своих строк из словаря: внешние данные сюда не попадают.
  root.querySelectorAll('[data-i18n-html]').forEach((el) => {
    el.innerHTML = t(el.dataset.i18nHtml);
  });
  root.querySelectorAll('[data-i18n-ph]').forEach((el) => {
    el.placeholder = t(el.dataset.i18nPh);
  });
  root.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    el.setAttribute('aria-label', t(el.dataset.i18nAria));
  });
  root.querySelectorAll('[data-i18n-title]').forEach((el) => {
    el.title = t(el.dataset.i18nTitle);
  });
}

export function setLang(next) {
  if (!dictionaries[next] || next === lang) return;
  lang = next;
  store.set('eb-lang', next);
  applyStatic();
  listeners.forEach((fn) => fn(lang));
}

/** Модули сами перерисовывают свои части при смене языка: так i18n не знает о страницах. */
export const onLangChange = (fn) => listeners.add(fn);
