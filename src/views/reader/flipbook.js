/**
 * Книга с перелистыванием для сканов: разворот на широком экране, одна страница на узком.
 * Здесь — состояние книги и анимация переворота; рисует лист flip-curl.js,
 * мышь и пальцы обрабатывает flip-gestures.js, номера страниц считает flip-layout.js.
 */
import { createCurl } from './flip-curl.js';
import { createPageImages } from './flip-images.js';
import { bindGestures, reducedMotion } from './flip-gestures.js';
import {
  WIDE_QUERY,
  isSpreadLayout,
  spreadOf as spreadFor,
  lastSpread as lastFor,
  pagesOf as pagesFor,
  firstPage,
  clampPage,
  edgeWidth,
  readShare,
  turnSides,
} from './flip-layout.js';

const lerp = (a, b, t) => a + (b - a) * t;
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

export function createFlipbook({ root, layer, total, url, label, start, onChange, onPreview, signal }) {
  root.innerHTML = `
    <div class="flip-stack flip-stack-left"></div>
    <div class="flip-page flip-left"><img alt="" draggable="false"></div>
    <div class="flip-page flip-right"><img alt="" draggable="false"></div>
    <div class="flip-stack flip-stack-right"></div>`;
  const curl = createCurl(layer);
  const slots = { left: root.querySelector('.flip-left'), right: root.querySelector('.flip-right') };
  const images = createPageImages(url);
  const screen = matchMedia(WIDE_QUERY);
  const isWide = () => isSpreadLayout(screen.matches, total);
  const spreadOf = (page) => spreadFor(page, isWide());
  const lastSpread = () => lastFor(total, isWide());
  const pagesOf = (index) => pagesFor(index, total, isWide());
  root.style.setProperty('--edge', `${edgeWidth(total)}px`);

  let spread = 0;
  let session = null;
  let frame = 0;
  let clearing = 0;
  let goal = null;
  let request = 0;

  const quietly = (promise) => promise.catch(() => {});
  const inBook = (index) => index >= 0 && index <= lastSpread();
  const loadSpread = (index) => (inBook(index) ? images.load(pagesOf(index)) : Promise.resolve([]));
  const isReady = (index) => images.has(pagesOf(index), pagesOf(spread));
  /** Страницы готовятся заранее: кадр переворота не должен ждать сеть. */
  const prepare = (index) => images.load(pagesOf(index), pagesOf(spread));

  function setSlot(slot, page) {
    const element = slots[slot];
    const image = element.firstElementChild;
    if (element.dataset.page === String(page)) return;
    element.dataset.page = page;
    element.classList.toggle('blank', !page);
    if (page) {
      image.src = url(page);
      image.alt = label(page);
    } else {
      image.removeAttribute('src');
      image.alt = '';
    }
  }

  /** Обрез слева растёт, справа тает — так видно, какая часть фрагмента уже прочитана. */
  function setStacks(index) {
    const share = readShare(index, total, isWide());
    root.style.setProperty('--stack-left', share.toFixed(3));
    root.style.setProperty('--stack-right', (1 - share).toFixed(3));
  }

  function rest(index) {
    if (index === goal) goal = null;
    const { left, right } = pagesOf(index);
    setSlot('left', left);
    setSlot('right', right);
    setStacks(index);
    quietly(loadSpread(index + 1));
    quietly(loadSpread(index - 1));
  }

  /** Корешок и верх правой страницы в координатах окна — от них считается вся геометрия листа. */
  function measure() {
    const right = slots.right.getBoundingClientRect();
    const spine = Math.round(right.left);
    const top = Math.round(right.top);
    return { spine, top, w: Math.round(right.right) - spine, h: Math.round(right.bottom) - top };
  }

  const draw = () =>
    curl.draw({
      session,
      box: measure(),
      area: layer.getBoundingClientRect(),
      wide: isWide(),
      image: images.ready,
      // Пустая сторона разворота — это фон читалки, а не бумага.
      blank: getComputedStyle(root.parentElement).backgroundColor,
    });

  function stopSession() {
    session = null;
    cancelAnimationFrame(frame);
    frame = 0;
    curl.clear();
    curl.show(false);
  }

  /** Холст убирается, когда страницы под ним уже отрисованы, иначе мелькнёт пустой лист. */
  function settle(landed) {
    const finalSpread = landed ? session.target : spread;
    session = null;
    cancelAnimationFrame(frame);
    frame = 0;
    const moved = finalSpread !== spread;
    spread = finalSpread;
    rest(spread);
    clearing += 1;
    const id = clearing;
    const decoded = Object.values(slots)
      .map((slot) => slot.firstElementChild)
      .filter((image) => image.getAttribute('src'))
      .map((image) => image.decode().catch(() => {}));
    const wait = new Promise((resolve) => setTimeout(resolve, 160));
    Promise.race([Promise.all(decoded), wait]).then(() => {
      if (id === clearing && !session) stopSession();
    });
    if (moved) onChange(firstPage(pagesOf(spread)), pagesOf(spread));
  }

  function tick(now) {
    if (!session) return;
    const s = session;
    if (s.auto) {
      const t = Math.min(1, (now - s.auto.start) / s.auto.duration);
      const e = easeInOut(t);
      s.point = {
        x: lerp(s.auto.from.x, s.auto.to.x, e),
        y: lerp(s.auto.from.y, s.auto.to.y, e) + Math.sin(Math.PI * e) * s.auto.lift,
      };
      draw();
      if (t >= 1) {
        settle(s.auto.complete);
        return;
      }
    } else {
      // Лист догоняет палец с небольшой задержкой: так он ощущается бумагой, а не курсором.
      const step = 1 - Math.exp(-(now - (s.last ?? now - 16)) / (s.peek ? 130 : 60));
      s.last = now;
      s.point.x += (s.aim.x - s.point.x) * step;
      s.point.y += (s.aim.y - s.point.y) * step;
      draw();
      if (s.peek && !s.hovered && Math.hypot(s.point.x - s.aim.x, s.point.y - s.aim.y) < 0.6) {
        settle(false);
        return;
      }
    }
    frame = requestAnimationFrame(tick);
  }

  /** На узком экране лист назад прилетает слева: это прямой переворот, проигранный наоборот. */
  function open(target, corner) {
    const sides = turnSides(pagesOf(spread), pagesOf(target), isWide(), target > spread);
    const { h, w } = measure();
    const { reversed } = sides;
    const home = { x: w, y: corner * h };
    const away = { x: -w, y: corner * h };
    session = {
      ...sides,
      corner,
      target,
      home,
      away,
      point: reversed ? { ...away } : { ...home },
      aim: reversed ? { ...away } : { ...home },
    };
    clearing += 1;
    curl.show(true);
    draw();
    return session;
  }

  function play(complete) {
    const s = session;
    setStacks(complete ? s.target : spread);
    if (complete) onPreview(pagesOf(s.target));
    const towardsAway = s.reversed ? !complete : complete;
    const to = towardsAway ? s.away : s.home;
    const { h } = measure();
    const remaining = Math.hypot(to.x - s.point.x, to.y - s.point.y) / Math.max(1, 2 * s.home.x);
    s.peek = false;
    s.auto = {
      start: performance.now(),
      from: { ...s.point },
      to,
      complete,
      duration: Math.max(240, (620 + s.home.x * 0.25) * Math.min(1, remaining + 0.15)),
      lift: (s.corner ? -1 : 1) * h * 0.04 * Math.min(1, remaining * 2),
    };
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(tick);
  }

  function instant(index) {
    spread = index;
    rest(index);
    onChange(firstPage(pagesOf(index)), pagesOf(index));
  }

  /** Быстрые нажатия считаются от последней цели, а не от листа, который ещё летит. */
  async function turnTo(index) {
    if (!inBook(index)) return;
    goal = index;
    if (session) settle(session.auto ? session.auto.complete : false);
    if (index === spread) return;
    request += 1;
    const id = request;
    root.classList.add('busy');
    let loaded = true;
    try {
      await prepare(index);
    } catch {
      loaded = false; // битая картинка не должна запирать книгу: листаем без анимации, страница покажет alt
    } finally {
      if (id === request) root.classList.remove('busy');
    }
    if (id !== request || signal.aborted) return;
    if (!loaded || reducedMotion() || Math.abs(index - spread) > 1) instant(index);
    else {
      open(index, 1);
      play(true);
    }
  }

  /** Начать перетаскивание листа; false — листать некуда или страницы ещё не загружены. */
  function begin(cornerY, side, peek) {
    const target = spread + side;
    if (!inBook(target) || !isReady(target)) return false;
    open(target, cornerY);
    session.peek = peek;
    session.hovered = peek;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(tick);
    return true;
  }

  bindGestures(root, {
    signal,
    measure,
    isWide,
    session: () => session,
    canTurn: (side) => inBook(spread + side),
    prefetch: (side) => quietly(prepare(spread + side)),
    begin,
    play,
    turn: (side) => turnTo(spread + side),
  });

  function rebuild() {
    const page = firstPage(pagesOf(spread));
    if (session) stopSession();
    spread = spreadOf(page);
    root.classList.toggle('flip-single', !isWide());
    rest(spread);
    onChange(firstPage(pagesOf(spread)), pagesOf(spread));
  }
  screen.addEventListener('change', rebuild, { signal });
  signal.addEventListener('abort', () => {
    request += 1;
    stopSession();
    curl.remove();
    root.innerHTML = '';
  });

  root.classList.toggle('flip-single', !isWide());
  spread = spreadOf(clampPage(start, total));
  rest(spread);
  quietly(loadSpread(spread));

  return {
    go: (page) => turnTo(spreadOf(clampPage(page, total))),
    next: () => turnTo((goal ?? spread) + 1),
    previous: () => turnTo((goal ?? spread) - 1),
    atStart: () => spread === 0,
    atEnd: () => spread === lastSpread(),
    pages: () => pagesOf(spread),
  };
}
