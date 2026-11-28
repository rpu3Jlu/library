/**
 * localStorage бросает исключение в приватном режиме Safari и при запрете cookies.
 * Настройки и прогресс чтения — не критичные данные, поэтому при ошибке молча работаем без них.
 */
export const store = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* хранилище недоступно или переполнено — настройка просто не сохранится */
    }
  },
};
