/**
 * Нормализация слов для поиска по фонду. Всё приводится к латинскому «ключу», чтобы
 * «siyosatshunoslik» находил «Сиёсатшунослик», а узбекские ў/қ/ғ/ҳ и o'/g' совпадали с любым написанием.
 */
const CYR = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'j', з: 'z', и: 'i', й: 'y', к: 'k',
  л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'x', ц: 'ts',
  ч: 'ch', ш: 'sh', щ: 'sh', ъ: '', ы: 'i', ь: '', э: 'e', ю: 'yu', я: 'ya', ў: 'o', қ: 'k', ғ: 'g',
  ҳ: 'h', і: 'i', ә: 'a', ө: 'o', ү: 'u', ң: 'n',
}; // prettier-ignore

// Разные латинские транслитерации одного звука сводятся к одной: «kh» и «x», «q» и «k».
const LAT_FIX = [
  [/kh/g, 'x'],
  [/zh/g, 'j'],
  [/q/g, 'k'],
  [/w/g, 'v'],
  [/ä/g, 'a'],
  [/ö/g, 'o'],
  [/ü/g, 'u'],
  [/ß/g, 'ss'],
  [/[éèê]/g, 'e'],
];

// Русские окончания (уже в латинском ключе), от длинных к коротким: срезается самое длинное подходящее.
const ENDINGS = [
  'iyami', 'yami', 'ami', 'iyax', 'yax', 'ogo', 'ego', 'omu', 'emu', 'iye', 'iya', 'iyu', 'uyu', 'aya',
  'yaya', 'iy', 'yy', 'oy', 'ey', 'ov', 'ev', 'om', 'em', 'am', 'im', 'ix', 'ax', 'ie', 'ye', 'ya', 'yu',
  'oe', 'ee', 'a', 'e', 'i', 'o', 'u', 'y',
]; // prettier-ignore

const MIN_STEM = 4; // короче основы перестают различать слова («прав» ≠ «пра»)

export const WORD_RE = /[\p{L}\p{N}][\p{L}\p{N}'ʻ’ʼ`]*/gu;

export function toKey(word) {
  const s = word.toLowerCase().replace(/['ʻ’ʼ`‘]/g, '');
  let out = '';
  for (const ch of s) out += CYR[ch] !== undefined ? CYR[ch] : ch;
  for (const [re, rep] of LAT_FIX) out = out.replace(re, rep);
  return out;
}

export function stem(key) {
  if (key.length < MIN_STEM + 1 || /^\d+$/.test(key)) return key;
  for (const end of ENDINGS) {
    if (key.endsWith(end) && key.length - end.length >= MIN_STEM) return key.slice(0, -end.length);
  }
  return key;
}

export const termOf = (word) => stem(toKey(word));
export const tokenize = (text) => String(text || '').match(WORD_RE) || [];

/** Расстояние Левенштейна с ранним выходом: на каждый символ запроса проверяется весь словарь. */
export function distance(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let rowMin = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
      if (cur[j] < rowMin) rowMin = cur[j];
    }
    if (rowMin > max) return max + 1;
    prev = cur;
  }
  return prev[b.length];
}
