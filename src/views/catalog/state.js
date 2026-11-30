/**
 * Общее состояние каталога. Вынесено отдельно, потому что его читают и меняют несколько модулей
 * (элементы управления, сетка результатов, полки), а циклические импорты между ними недопустимы.
 */
import { DEFAULT_STATE } from '../../core/url-state.js';
import { t, getLang, L } from '../../i18n/index.js';
import { localBooks } from '../../services/local-library.js';
import { localSearch } from '../../services/search/local-search.js';
import { searchEngine } from '../../services/search/engine.js';

export const el = {};

export const catalog = {
  state: { ...DEFAULT_STATE },
  visible: false,
  box: null,
  controller: null, // запрос сетки результатов
  shelvesController: null, // запросы полок: отменяются все сразу при уходе со страницы
  shelfObserver: null,
  shelfData: {},
  mode: null, // 'grid' | 'shelves' — что сейчас нарисовано, для перерисовки при смене языка
  results: freshResults(),
};

export function freshResults(patch = {}) {
  return {
    local: [],
    ctx: null,
    docs: [],
    numFound: 0,
    page: 0,
    exhausted: false, // Open Library вернул страницу без новых книг — дальше не листаем
    loading: false,
    error: null,
    loadingMore: false,
    moreError: null,
    remoteUsed: true, // ищем ли в Open Library / Internet Archive
    ...patch,
  };
}

/** Поиск по фонду с текущим языком интерфейса (от него зависит сортировка по названию). */
export const searchLocal = (s) =>
  localSearch(s, localBooks(), searchEngine, { titleOf: (b) => L(b.title), locale: getLang() });

/** Подпись онлайн-части выдачи: один источник или оба сразу. */
export const remoteName = (s) => t(s.src ? 'src.' + s.src : 'src.remote');
