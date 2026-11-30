/**
 * Какой режим PDF-книги показать. Чистая функция без DOM — её проверяют юнит-тесты.
 *
 * На экране от планшета и шире книга по умолчанию открывается «Книгой»: разворот вписан в окно
 * целиком и читается как настоящий том. На телефоне удобнее «Страницы» — лента, которую листают пальцем.
 * Если читатель сам выбрал режим, его выбор важнее умолчания.
 */
export const BOOK_FIRST_QUERY = '(min-width: 700px)';

export const VIEWS = ['pages', 'book', 'pdf'];

export function pickView({ saved, hasImages, hasPdf, wide }) {
  // Без картинок страниц листать нечего: остаётся только оригинальный файл.
  if (!hasImages) return 'pdf';
  const view = VIEWS.includes(saved) ? saved : wide ? 'book' : 'pages';
  return view === 'pdf' && !hasPdf ? 'pages' : view;
}
