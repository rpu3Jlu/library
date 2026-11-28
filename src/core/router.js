/**
 * Маршруты живут в hash (#/books?…): так сайт работает на статическом хостинге и с диска,
 * без серверной настройки переадресаций.
 */
export function parseHash(hash) {
  const raw = String(hash || '').replace(/^#\/?/, '');
  const [path, query = ''] = raw.split('?');
  const parts = path
    .split('/')
    .filter(Boolean)
    .map((p) => {
      try {
        return decodeURIComponent(p);
      } catch {
        return p; // битый %-код в ссылке не должен ронять роутер
      }
    });
  return { parts, params: new URLSearchParams(query) };
}
