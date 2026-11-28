/**
 * Полнотекстовый поиск по фонду института, работает без интернета.
 *
 * Индекс строится один раз при запуске: основа слова → список вхождений [книга, поле, страница].
 * Все слова запроса должны найтись (логическое И); вес зависит от поля и точности совпадения.
 * Фабрика, а не синглтон: тесты строят свой индекс на маленьком наборе книг.
 */
import { escapeHtml } from '../../core/html.js';
import { WORD_RE, toKey, termOf, tokenize, distance } from './text.js';

// Поля: 0 название, 1 автор, 2 темы/раздел/тип, 3 издательство, 4 описание, 5 текст страниц.
const WEIGHTS = [10, 6, 4, 3, 2, 1];
const PAGE_FIELD = 5;
const FIELD_SETS = { all: [0, 1, 2, 3, 4, 5], title: [0], author: [1], subject: [2] };
// Качество совпадения: точное > продолжение слова > обрезанное слово > опечатки.
const QUALITY = { exact: 1, prefix: 0.85, truncated: 0.8, typo1: 0.6, typo2: 0.4 };
const PHRASE_BONUS = 8;

export function createSearchEngine() {
  let books = [];
  let postings = new Map();
  let vocab = [];
  let display = new Map(); // основа → слово как оно написано в тексте (для «Возможно, вы искали»)
  let freq = new Map();
  let pagesById = new Map();

  function add(term, bookIdx, field, page) {
    if (!term) return;
    let list = postings.get(term);
    if (!list) postings.set(term, (list = []));
    const last = list[list.length - 1];
    if (last && last[0] === bookIdx && last[1] === field && last[2] === page) return;
    list.push([bookIdx, field, page]);
  }

  function indexText(text, bookIdx, field, page = 0) {
    for (const word of tokenize(text)) {
      if (word.length < 2) continue;
      const term = termOf(word);
      add(term, bookIdx, field, page);
      if (!display.has(term)) display.set(term, word.toLowerCase());
    }
  }

  function pagesOf(book, fulltext) {
    if (book.format === 'pdf') return Array.isArray(fulltext[book.id]) ? fulltext[book.id].map(String) : [];
    return book.chapters.map((c) =>
      [c.title.ru, c.title.uz]
        .concat(c.content.ru, c.content.uz)
        .filter((x) => typeof x === 'string')
        .join('\n'),
    );
  }

  /**
   * @param describe (book) → строка с названиями темы/раздела/типа на всех языках:
   *   индекс не знает про переводы, их подставляет вызывающий код.
   */
  function build(list, fulltext = {}, describe = () => '') {
    books = list;
    postings = new Map();
    display = new Map();
    pagesById = new Map();
    list.forEach((b, idx) => {
      indexText(`${b.title.ru} ${b.title.uz}`, idx, 0);
      indexText(`${b.author.ru} ${b.author.uz}`, idx, 1);
      indexText(describe(b), idx, 2);
      indexText(b.publisher || '', idx, 3);
      indexText(`${b.description.ru} ${b.description.uz}`, idx, 4);
      const pages = pagesOf(b, fulltext);
      pagesById.set(b.id, pages);
      pages.forEach((text, p) => indexText(text, idx, PAGE_FIELD, p + 1));
    });
    vocab = Array.from(postings.keys());
    freq = new Map(vocab.map((t) => [t, postings.get(t).length]));
  }

  /** Все основы словаря, подходящие к слову запроса, с качеством совпадения. */
  function expand(term) {
    const found = new Map();
    if (postings.has(term)) found.set(term, QUALITY.exact);
    const fuzzyMax = term.length >= 8 ? 2 : term.length >= 4 ? 1 : 0;
    for (const v of vocab) {
      if (found.has(v)) continue;
      if (term.length >= 3 && v.startsWith(term)) {
        found.set(v, QUALITY.prefix);
      } else if (v.length >= 4 && term.startsWith(v) && term.length - v.length <= 2) {
        found.set(v, QUALITY.truncated);
      } else if (fuzzyMax && Math.abs(v.length - term.length) <= fuzzyMax && v[0] === term[0]) {
        const d = distance(term, v, fuzzyMax);
        // Две опечатки допускаем осторожнее: длина почти та же и совпадают первые две буквы.
        const sameStart = Math.abs(v.length - term.length) <= 1 && v.slice(0, 2) === term.slice(0, 2);
        if (d <= fuzzyMax && (d === 1 || sameStart)) found.set(v, d === 1 ? QUALITY.typo1 : QUALITY.typo2);
      }
    }
    return found;
  }

  function queryTerms(query) {
    const seen = new Set();
    return tokenize(query)
      .map(termOf)
      .filter((t) => t.length >= 2 && !seen.has(t) && seen.add(t));
  }

  function matchTerm(term, allowed, matched) {
    const perBook = new Map(); // книга → { best, pages, fields }
    for (const [token, quality] of expand(term)) {
      let used = false;
      for (const [bookIdx, f, page] of postings.get(token)) {
        if (!allowed.has(f)) continue;
        used = true;
        let entry = perBook.get(bookIdx);
        if (!entry) perBook.set(bookIdx, (entry = { best: 0, pages: new Set(), fields: new Set() }));
        entry.best = Math.max(entry.best, WEIGHTS[f] * quality);
        entry.fields.add(f);
        if (f === PAGE_FIELD) entry.pages.add(page);
      }
      if (used) matched.add(token);
    }
    return perBook;
  }

  /** Логическое И: остаются книги, где нашлись все слова; страницы со всеми словами ценнее. */
  function intersect(combined, next) {
    for (const [bookIdx, entry] of combined) {
      const other = next.get(bookIdx);
      if (!other) {
        combined.delete(bookIdx);
        continue;
      }
      entry.best += other.best;
      other.fields.forEach((f) => entry.fields.add(f));
      const both = new Set([...entry.pages].filter((p) => other.pages.has(p)));
      entry.pages = both.size ? both : new Set([...entry.pages, ...other.pages]);
    }
  }

  /**
   * @returns {{ results: Map<string,{score,pages,fields}>, matched: Set<string>, terms: string[] }}
   *   matched — основы, которые совпали: по ним подсвечиваются слова в названиях и фрагментах.
   */
  function search(query, { field = 'all' } = {}) {
    const terms = queryTerms(query);
    const allowed = new Set(FIELD_SETS[field] || FIELD_SETS.all);
    const matched = new Set();
    if (!terms.length) return { results: new Map(), matched, terms };

    let combined = null;
    for (const term of terms) {
      const perBook = matchTerm(term, allowed, matched);
      if (!combined) combined = perBook;
      else intersect(combined, perBook);
    }

    const results = new Map();
    const phrase = toKey(query.trim());
    for (const [bookIdx, entry] of combined) {
      const book = books[bookIdx];
      const phraseBonus = toKey(`${book.title.ru} ${book.title.uz}`).includes(phrase) ? PHRASE_BONUS : 0;
      results.set(book.id, {
        score: entry.best + phraseBonus + Math.min(1, entry.pages.size * 0.2),
        pages: [...entry.pages].sort((a, b) => a - b),
        fields: entry.fields,
      });
    }
    return { results, matched, terms };
  }

  /** Экранированный HTML с <mark> на словах, чьи основы совпали с запросом. */
  function markup(text, matched) {
    const raw = String(text ?? '');
    if (!matched || !matched.size) return escapeHtml(raw);
    let out = '';
    let last = 0;
    for (const m of raw.matchAll(WORD_RE)) {
      out += escapeHtml(raw.slice(last, m.index));
      out += matched.has(termOf(m[0])) ? `<mark>${escapeHtml(m[0])}</mark>` : escapeHtml(m[0]);
      last = m.index + m[0].length;
    }
    return out + escapeHtml(raw.slice(last));
  }

  /** Короткий фрагмент страницы вокруг первого найденного слова, обрезанный по границам слов. */
  function snippet(bookId, page, matched, maxLen = 170) {
    const text = String((pagesById.get(bookId) || [])[page - 1] || '').replace(/\s*\n\s*/g, ' · ');
    if (!text) return '';
    let pos = -1;
    for (const m of text.matchAll(WORD_RE)) {
      if (matched.has(termOf(m[0]))) {
        pos = m.index;
        break;
      }
    }
    if (pos === -1) return markup(text.slice(0, maxLen), matched);
    const start = Math.max(0, pos - 50);
    let piece = text.slice(start, start + maxLen);
    if (start > 0) piece = '…' + piece.replace(/^\S*\s/, '');
    if (start + maxLen < text.length) piece = piece.replace(/\s\S*$/, '') + '…';
    return markup(piece, matched);
  }

  /** «Возможно, вы искали…»: для каждого незнакомого слова — самое частое близкое слово словаря. */
  function suggest(query) {
    let changed = false;
    const words = tokenize(query).map((word) => {
      const term = termOf(word);
      if (postings.has(term) || term.length < 3) return word;
      let best = null;
      let bestScore = Infinity;
      for (const v of vocab) {
        if (Math.abs(v.length - term.length) > 2) continue;
        const d = distance(term, v, 2);
        if (d > 2) continue;
        const score = d * 1000 - freq.get(v); // меньше опечаток важнее, при равенстве — частое слово
        if (score < bestScore) {
          bestScore = score;
          best = v;
        }
      }
      if (!best) return word;
      changed = true;
      return display.get(best) || word;
    });
    return changed ? words.join(' ') : null;
  }

  return { build, search, markup, snippet, suggest };
}

/** Общий индекс сайта: строится в main.js, читается каталогом, карточками и окном книги. */
export const searchEngine = createSearchEngine();
