/**
 * Выпуски одного журнала различаются только номером в конце id: pravovedenie-67-4, pravovedenie-66-3.
 * Без номера остаётся id самого журнала.
 */
export const journalKey = (book) => book.id.replace(/(-\d+)+$/, '');

/** Номер выпуска из хвоста id как список чисел: pravovedenie-67-4 → [67, 4]. */
const issueNumbers = (book) => (book.id.match(/(-\d+)+$/)?.[0] ?? '').split('-').filter(Boolean).map(Number);

/** Сравнение выпусков по тому и номеру: больше — свежее. */
function compareIssues(a, b) {
  const x = issueNumbers(a);
  const y = issueNumbers(b);
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    const diff = (x[i] ?? 0) - (y[i] ?? 0);
    if (diff) return diff;
  }
  return 0;
}

/**
 * От каждого журнала остаётся самый свежий выпуск — на месте первого встреченного, чтобы порядок ленты
 * не менялся. Свежесть решают том и номер, а не порядок в данных: у выпусков одной партии одинаковые
 * дата добавления и год. Книги (не журналы) проходят как есть.
 */
export function oneIssuePerJournal(books) {
  const latest = new Map();
  for (const b of books) {
    if (b.type !== 'journal') continue;
    const key = journalKey(b);
    const best = latest.get(key);
    if (!best || compareIssues(b, best) > 0) latest.set(key, b);
  }
  const placed = new Set();
  return books.flatMap((b) => {
    if (b.type !== 'journal') return [b];
    const key = journalKey(b);
    if (placed.has(key)) return [];
    placed.add(key);
    return [latest.get(key)];
  });
}
