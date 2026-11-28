/**
 * Результат последнего поиска по фонду: где нашлись слова и какие основы подсвечивать.
 * Общий для карточек, подсказок и окна книги, чтобы «стр. 3 · …фрагмент…» совпадал везде.
 */
let context = new Map();
let matched = new Set();

export function setSearchContext(nextContext, nextMatched) {
  context = nextContext || new Map();
  matched = nextMatched || new Set();
}

export const hitsFor = (uid) => context.get(uid) || null;
export const matchedTerms = () => matched;
