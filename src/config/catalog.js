/**
 * Настройки каталога. Здесь, а не в коде страниц, чтобы новый раздел или язык добавлялся одной строкой.
 *
 * Раздел (GENRES):
 *   id      — латиницей, становится адресом раздела #/genre/<id>;
 *   subject — тема Open Library, по которой загружаются книги раздела;
 *   ru / uz — название на двух языках;
 *   icon    — ключ из core/icons.js;
 *   subs    — подкатегории (тоже темы Open Library). Перевод подписи — ключ subj.<тема> в i18n,
 *             без перевода выводится сама тема с заглавной буквы.
 *
 * Язык фильтра (LANGUAGES): трёхбуквенный MARC-код, потому что так язык хранится в Open Library.
 */
export const GENRES = [
  {
    id: 'economics',
    subject: 'economics',
    ru: 'Экономика',
    uz: 'Iqtisodiyot',
    icon: 'chart',
    subs: [
      'finance',
      'insurance',
      'management',
      'marketing',
      'economic history',
      'macroeconomics',
      'microeconomics',
    ],
  },
  {
    id: 'programming',
    subject: 'computer programming',
    ru: 'Программирование',
    uz: 'Dasturlash',
    icon: 'code',
    subs: [
      'information technology',
      'management information systems',
      'python',
      'javascript',
      'algorithms',
      'databases',
    ],
  },
  {
    id: 'law',
    subject: 'law',
    ru: 'Право',
    uz: 'Huquq',
    icon: 'scale',
    subs: [
      'constitutional law',
      'civil law',
      'criminal law',
      'international law',
      'conflict of laws',
      'comparative law',
      'maritime law',
      'jurisprudence',
      'political science',
    ],
  },
];

export const LANGUAGES = [
  { code: 'rus', ru: 'Русский', uz: 'Rus tili' },
  { code: 'uzb', ru: 'Узбекский', uz: "O'zbek tili" },
  { code: 'eng', ru: 'Английский', uz: 'Ingliz tili' },
  { code: 'ger', ru: 'Немецкий', uz: 'Nemis tili' },
];

/** Типы изданий есть только у книг фонда института; подписи — ключи type.* в i18n. */
export const BOOK_TYPES = [
  'textbook',
  'lectures',
  'monograph',
  'journal',
  'collection',
  'laws',
  'business',
  'popular',
  'stories',
  'guide',
];

export const SETTINGS = Object.freeze({
  pageSize: 20, // книг на страницу и на полку раздела
  debounceMs: 400, // пауза после ввода: реже бьём по лимиту Open Library (1 запрос/с)
  minQueryLength: 3, // короче — слишком много шума и в фонде, и в Open Library
  defaultFullOnly: true, // по умолчанию показываем только то, что можно прочитать целиком
  minYear: 1450, // книгопечатание; всё раньше в фильтре — опечатка
});
