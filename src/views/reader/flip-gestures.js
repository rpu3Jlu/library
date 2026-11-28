/**
 * Мышь и пальцы для книги: лист тянется за указателем, нажатие без движения перелистывает,
 * а на устройствах с мышью угол листа чуть приподнимается при наведении — подсказка, что его можно взять.
 * При «уменьшить движение» лист не загибается: свайп или нажатие просто перелистывают.
 */
const DRAG_START = 8; // меньше — дрожание пальца при обычном нажатии запускало бы перетаскивание
const canHover = () => matchMedia('(hover: hover)').matches;
export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function bindGestures(root, book) {
  const on = (type, handler) => root.addEventListener(type, handler, { signal: book.signal });
  let press = null;

  /** На развороте сторона — от корешка; на одной странице — левая или правая половина листа. */
  const sideOf = (e) => {
    const { spine, w } = book.measure();
    if (book.isWide()) return e.clientX >= spine ? 1 : -1;
    return e.clientX >= spine + w * 0.5 ? 1 : -1;
  };
  const pointOf = (e, dir) => {
    const { spine, top } = book.measure();
    return { x: dir * (e.clientX - spine), y: e.clientY - top };
  };
  const cornerOf = (e) => {
    const { top, h } = book.measure();
    return e.clientY - top < h / 2 ? 0 : 1;
  };
  const peekZone = () => Math.min(180, Math.max(90, book.measure().w * 0.2));
  const peekAim = (e, s) => {
    const { w, h } = book.measure();
    const zone = peekZone();
    const point = pointOf(e, s.dir);
    const x = Math.min(w - w * 0.1, Math.max(w - zone, point.x));
    const inset = Math.min(zone * 0.8, Math.max(w * 0.08, s.corner ? h - point.y : point.y));
    return { x, y: s.corner ? h - inset : inset };
  };

  on('pointerdown', (e) => {
    if (e.button || !e.isPrimary) return;
    press = { x: e.clientX, y: e.clientY, side: sideOf(e), dragging: false, moved: false, id: e.pointerId };
    if (book.canTurn(press.side)) book.prefetch(press.side);
    const s = book.session();
    if (s?.peek) {
      s.peek = false;
      s.hovered = false;
      press.dragging = true;
      root.setPointerCapture(e.pointerId);
    }
  });

  function dragMove(e) {
    const dx = e.clientX - press.x;
    const dy = e.clientY - press.y;
    if (Math.hypot(dx, dy) >= DRAG_START) press.moved = true;
    if (!press.dragging) {
      if (!press.moved || reducedMotion()) return;
      // Вертикальный жест пальцем — прокрутка или масштаб страницы, книгу не трогаем.
      if (e.pointerType === 'touch' && Math.abs(dy) > Math.abs(dx)) {
        press = null;
        return;
      }
      if (book.session()?.auto) return;
      if (!book.session() && !book.begin(cornerOf(e), press.side, false)) return;
      press.dragging = true;
      root.setPointerCapture(e.pointerId);
    }
    const s = book.session();
    if (s && !s.auto) {
      const { h } = book.measure();
      const aim = pointOf(e, s.dir);
      s.aim = { x: aim.x, y: Math.min(h + 16, Math.max(-16, aim.y)) };
    }
  }

  function hoverMove(e) {
    const s = book.session();
    if (e.pointerType !== 'mouse' || !canHover() || reducedMotion() || s?.auto) return;
    const wide = book.isWide();
    const { spine, top, w, h } = book.measure();
    const left = wide ? spine - w : spine;
    const zone = peekZone();
    const side = e.clientX > spine + w - zone ? 1 : e.clientX < left + zone ? -1 : 0;
    const y = e.clientY - top;
    const near = side && (y < zone || y > h - zone);
    if (s?.peek) {
      const sameCorner = near && s.dir === (wide ? side : 1);
      s.hovered = Boolean(sameCorner);
      s.aim = sameCorner ? peekAim(e, s) : { ...s.home };
    } else if (near && !s && (side > 0 || wide)) {
      if (book.begin(cornerOf(e), side, true)) book.session().aim = peekAim(e, book.session());
      else if (book.canTurn(side)) book.prefetch(side);
    }
  }

  on('pointermove', (e) => {
    if (press && e.pointerId === press.id) dragMove(e);
    else hoverMove(e);
  });

  on('pointerleave', () => {
    const s = book.session();
    if (s?.peek) {
      s.hovered = false;
      s.aim = { ...s.home };
    }
  });

  const release = (e) => {
    if (!press || e.pointerId !== press.id) return;
    const { dragging, moved, side, x } = press;
    press = null;
    const up = e.type === 'pointerup';
    const s = book.session();
    if (!moved) {
      // Нажатие без движения перелистывает; уже приподнятый угол просто доводится до конца.
      if (s?.peek || (dragging && s && !s.auto)) book.play(up);
      else if (up) book.turn(side);
      return;
    }
    if (reducedMotion()) {
      if (up && Math.abs(e.clientX - x) >= DRAG_START) book.turn(e.clientX < x ? 1 : -1);
      return;
    }
    if (!dragging || !s || s.auto) return;
    const { w } = book.measure();
    // Лист перелистывается, если его довели до середины, иначе возвращается на место.
    const passed = s.reversed ? s.point.x > w * 0.1 : s.point.x < (book.isWide() ? 0 : w * 0.45);
    book.play(up && passed);
  };
  on('pointerup', release);
  on('pointercancel', release);
}
