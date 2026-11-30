/**
 * Кэш ответов: память (быстро, до перезагрузки) + sessionStorage (переживает перезагрузку вкладки).
 * Open Library просит не чаще 1 запроса в секунду, а пользователи часто листают туда-обратно —
 * повторный запрос должен браться отсюда.
 */
const PREFIX = 'spbu-ol:v1:';
const TTL_MS = 30 * 60 * 1000;
const MEMORY_LIMIT = 150;

const memory = new Map();

/** Map хранит порядок вставки: переставляя ключ в конец, получаем LRU без отдельной структуры. */
function remember(key, value) {
  memory.delete(key);
  memory.set(key, value);
  if (memory.size > MEMORY_LIMIT) memory.delete(memory.keys().next().value);
}

export function readCache(key, now = Date.now()) {
  if (memory.has(key)) {
    const value = memory.get(key);
    remember(key, value);
    return value;
  }
  try {
    const raw = sessionStorage.getItem(PREFIX + key);
    if (raw) {
      const entry = JSON.parse(raw);
      if (entry && now - entry.t < TTL_MS) {
        remember(key, entry.v);
        return entry.v;
      }
      sessionStorage.removeItem(PREFIX + key);
    }
  } catch {
    /* хранилище недоступно или запись повреждена — просто идём в сеть */
  }
  return undefined;
}

function clearSession() {
  try {
    for (let i = sessionStorage.length - 1; i >= 0; i--) {
      const k = sessionStorage.key(i);
      if (k && k.startsWith(PREFIX)) sessionStorage.removeItem(k);
    }
  } catch {
    /* нечего чистить */
  }
}

export function writeCache(key, value) {
  remember(key, value);
  const payload = JSON.stringify({ t: Date.now(), v: value });
  try {
    sessionStorage.setItem(PREFIX + key, payload);
  } catch {
    // Почти всегда это переполнение квоты: освобождаем место от своих старых ответов и пробуем ещё раз.
    try {
      clearSession();
      sessionStorage.setItem(PREFIX + key, payload);
    } catch {
      /* хватит и кэша в памяти */
    }
  }
}

export function clearCache() {
  memory.clear();
  clearSession();
}

/** Ответ из кэша или из сети; кладётся уже обработанный результат — повторно разбирать сырой JSON незачем. */
export async function cached(key, load) {
  const hit = readCache(key);
  if (hit !== undefined) return hit;
  const value = await load();
  writeCache(key, value);
  return value;
}
