/**
 * Реестр книг, показанных на странице. В разметке карточки хранится только uid,
 * а объект книги берётся отсюда: не нужно сериализовать данные в data-атрибуты.
 */
const books = new Map();

export function register(book) {
  books.set(book.uid, book);
  return book.uid;
}

export const getBook = (uid) => books.get(uid);

/** Читалка Internet Archive по одному ia-идентификатору восстанавливает название книги для шапки. */
export function findByIa(iaId) {
  for (const book of books.values()) if (book.ia && book.ia.includes(iaId)) return book;
  return null;
}
