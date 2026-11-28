/** Число из адреса или формы, зажатое в допустимый диапазон; мусор превращается в значение по умолчанию. */
export function clampInt(value, min, max, fallback) {
  const n = Number.parseInt(value, 10);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
}

/** Темы Open Library приходят строчными («civil law») — для подписи нужна заглавная первая буква. */
export const capitalize = (s) => String(s || '').replace(/^\p{L}/u, (c) => c.toUpperCase());

/** Пробелы между разрядами («23 167») читаются легче, чем «23167», и в RU, и в UZ. */
export const formatNumber = (n) => Number(n || 0).toLocaleString('ru-RU');
