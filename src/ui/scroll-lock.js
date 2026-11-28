/**
 * Блокировка прокрутки страницы под модальными слоями. Владельцев несколько (окно книги и читалка
 * могут быть открыты одновременно), поэтому прокрутка возвращается, только когда закрылись все.
 */
const owners = new Set();

export const scrollLock = {
  lock(owner) {
    owners.add(owner);
    document.body.style.overflow = 'hidden';
  },
  unlock(owner) {
    owners.delete(owner);
    if (!owners.size) document.body.style.overflow = '';
  },
};
