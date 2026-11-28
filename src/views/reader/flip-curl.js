/**
 * Загибающийся лист на холсте. Страницы под холстом — обычные картинки, и до конца переворота
 * их не трогают: иначе при каждом движении мыши текст скана будет перерисовываться и дрожать.
 * На холсте рисуются только открывшийся кусок следующей страницы и сам лист.
 *
 * Геометрия считается для правой страницы: лист сгибается по серединному перпендикуляру
 * между углом листа и точкой, куда этот угол тянут. Левая сторона получается зеркалом (dir = -1).
 */

// Бумага скана: белая, как у страниц в режиме «Страницы». Тени — чёрные с прозрачностью, это не цвет.
const PAPER = '#ffffff';

const dot = (a, b) => a.x * b.x + a.y * b.y;
const sub = (a, b) => ({ x: a.x - b.x, y: a.y - b.y });
const lerp = (a, b, t) => a + (b - a) * t;

/** Часть многоугольника по одну сторону прямой (point, normal); side = 1 или -1. */
export function cut(polygon, point, normal, side) {
  const out = [];
  polygon.forEach((a, i) => {
    const b = polygon[(i + 1) % polygon.length];
    const da = dot(sub(a, point), normal) * side;
    const db = dot(sub(b, point), normal) * side;
    if (da >= 0) out.push(a);
    if (da * db < 0) {
      const t = da / (da - db);
      out.push({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t) });
    }
  });
  return out;
}

/** Бумага не растягивается: угол не отходит от корешка дальше ширины страницы и её диагонали. */
export function constrain(point, corner, w, h) {
  const near = { x: 0, y: corner.y };
  const far = { x: 0, y: h - corner.y };
  const limit = (p, center, radius) => {
    const d = sub(p, center);
    const length = Math.hypot(d.x, d.y);
    return length > radius
      ? { x: center.x + (d.x / length) * radius, y: center.y + (d.y / length) * radius }
      : p;
  };
  return limit(limit(point, near, w), far, Math.hypot(w, h));
}

/**
 * Холст во весь экран: загнутый лист вылетает за пределы книги, и его нельзя обрезать по ней.
 * Он кладётся в layer, а не рядом с книгой: у области книги есть container-type, и fixed внутри неё
 * отсчитывался бы от этой области, а не от окна.
 */
export function createCurl(layer) {
  const canvas = document.createElement('canvas');
  canvas.className = 'flip-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  layer.append(canvas);
  const ctx = canvas.getContext('2d');

  function fit() {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    const width = Math.round(innerWidth * ratio);
    const height = Math.round(innerHeight * ratio);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      canvas.style.width = `${innerWidth}px`;
      canvas.style.height = `${innerHeight}px`;
    }
    return ratio;
  }

  function trace(points) {
    ctx.beginPath();
    points.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
    ctx.closePath();
  }

  /** Страница рисуется на своём месте в покое; поворот, если нужен, задан снаружи. */
  function paintPage(scene, page, slot) {
    const { w, h } = scene.box;
    const x = slot === 'right' ? 0 : -w;
    const image = page && scene.image(page);
    // null — пустая сторона разворота (фон читалки), undefined — чистый оборот одиночного листа.
    ctx.fillStyle = page === null ? scene.blank : PAPER;
    ctx.fillRect(x, 0, w, h);
    if (!page) return;
    if (image) {
      const scale = Math.min(w / image.naturalWidth, h / image.naturalHeight);
      const dw = image.naturalWidth * scale;
      const dh = image.naturalHeight * scale;
      ctx.drawImage(image, x + (slot === 'right' ? 0 : w - dw), (h - dh) / 2, dw, dh);
    }
    // Тень у корешка та же, что у картинок в CSS: иначе на стыке холста и страницы будет шов.
    const shade = ctx.createLinearGradient(0, 0, slot === 'right' ? w * 0.09 : -w * 0.09, 0);
    shade.addColorStop(0, 'rgb(0 0 0 / 22%)');
    shade.addColorStop(0.17, 'rgb(0 0 0 / 8%)');
    shade.addColorStop(1, 'rgb(0 0 0 / 0%)');
    ctx.fillStyle = shade;
    ctx.fillRect(x, 0, w, h);
  }

  function paintReveal(scene, reveal, along) {
    const { session: s, box } = scene;
    ctx.save();
    trace(reveal);
    ctx.clip();
    if (!s.reversed) paintPage(scene, s.under, s.frontSlot);
    const from = along(0);
    const to = along(box.w * 0.28);
    const shadow = ctx.createLinearGradient(from.x, from.y, to.x, to.y);
    shadow.addColorStop(0, 'rgb(0 0 0 / 24%)');
    shadow.addColorStop(1, 'rgb(0 0 0 / 0%)');
    ctx.fillStyle = shadow;
    ctx.fillRect(s.dir > 0 ? 0 : -box.w, 0, box.w, box.h);
    ctx.restore();
  }

  function paintLeaf(scene, leaf, m, n, along, fade, ratio) {
    const { session: s, box } = scene;
    const { dir } = s;
    ctx.globalAlpha = fade;
    ctx.save();
    ctx.shadowColor = 'rgb(0 0 0 / 28%)';
    ctx.shadowBlur = s.peek ? 14 : 26;
    ctx.shadowOffsetX = s.peek ? -3 * dir * ratio : 0;
    ctx.shadowOffsetY = s.peek ? -3 * ratio : 0;
    ctx.fillStyle = PAPER;
    trace(leaf);
    ctx.fill();
    ctx.restore();

    // Оборот листа: страница отражена через корешок и через линию сгиба.
    ctx.save();
    trace(leaf);
    ctx.clip();
    const scale = 2 * dot(m, n);
    ctx.transform(
      2 * n.x * n.x - 1,
      2 * n.x * n.y * dir,
      -2 * n.x * n.y * dir,
      1 - 2 * n.y * n.y,
      dir * scale * n.x,
      scale * n.y,
    );
    paintPage(scene, s.back, s.backSlot);
    // У приподнятого угла виден только край обратной стороны: бумага прячет фон сканера.
    if (s.peek) {
      ctx.globalAlpha = fade * 0.82;
      ctx.fillStyle = PAPER;
      ctx.fillRect(s.backSlot === 'right' ? 0 : -box.w, 0, box.w, box.h);
    }
    ctx.restore();

    // Изгиб: темнее у сгиба, чуть светлее на выпуклой части — без этого лист выглядит плоской картонкой.
    ctx.save();
    trace(leaf);
    ctx.clip();
    const from = along(0);
    const to = along(-box.w * 0.55);
    const gloss = ctx.createLinearGradient(from.x, from.y, to.x, to.y);
    gloss.addColorStop(0, 'rgb(0 0 0 / 20%)');
    gloss.addColorStop(0.07, 'rgb(0 0 0 / 6%)');
    gloss.addColorStop(0.24, 'rgb(255 255 255 / 16%)');
    gloss.addColorStop(0.5, 'rgb(255 255 255 / 0%)');
    gloss.addColorStop(1, 'rgb(0 0 0 / 6%)');
    ctx.fillStyle = gloss;
    ctx.fillRect(-3 * box.w, -2 * box.h, 6 * box.w, 5 * box.h);
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  function paintScene(scene, ratio) {
    const { session: s, box, wide } = scene;
    const { spine, top, w, h } = box;
    ctx.translate(spine, top);
    const real = (p) => ({ x: s.dir * p.x, y: p.y });
    const c = { x: w, y: s.corner * h };
    const p = wide ? constrain(s.point, c, w, h) : { ...s.point };
    const pull = sub(c, p);
    const length = Math.hypot(pull.x, pull.y);
    if (length < 0.5) {
      // Лист назад на узком экране ещё не прилетел: под холстом пока старая страница, закрываем её.
      if (s.reversed) paintPage(scene, s.front, s.frontSlot);
      return;
    }
    const n = { x: pull.x / length, y: pull.y / length };
    const m = { x: (c.x + p.x) / 2, y: (c.y + p.y) / 2 };
    const rect = [
      { x: 0, y: 0 },
      { x: w, y: 0 },
      { x: w, y: h },
      { x: 0, y: h },
    ];
    const front = cut(rect, m, n, -1);
    const reveal = cut(rect, m, n, 1);
    const reflect = (q) => {
      const d = 2 * dot(sub(q, m), n);
      return { x: q.x - d * n.x, y: q.y - d * n.y };
    };
    const leaf = reveal.map(reflect);
    const realN = real(n);
    const realM = real(m);
    const along = (distance) => ({ x: realM.x + realN.x * distance, y: realM.y + realN.y * distance });

    if (reveal.length > 2) paintReveal(scene, reveal.map(real), along);
    // На узком экране лист назад прилетает слева, и его видимая часть — новая страница, а не старая под холстом.
    if (s.reversed && front.length > 2) {
      ctx.save();
      trace(front.map(real));
      ctx.clip();
      paintPage(scene, s.front, s.frontSlot);
      ctx.restore();
    }
    if (leaf.length > 2) {
      // На узком экране лист уходит за левый край — гасим его, чтобы он не висел над пустотой.
      const fade = wide ? 1 : Math.min(1, Math.max(0, (p.x + w) / (w * 0.3)));
      paintLeaf(scene, leaf.map(real), m, n, along, fade, ratio);
    }
  }

  function clear() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  /** scene: { session, box: {spine, top, w, h}, area, wide, image(page), blank } */
  function draw(scene) {
    const ratio = fit();
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ctx.save();
    // Поднятый угол не должен залезать на панель читалки: рисуем только внутри области просмотра.
    const { area } = scene;
    ctx.beginPath();
    ctx.rect(area.left, area.top, area.width, area.height);
    ctx.clip();
    paintScene(scene, ratio);
    ctx.restore();
  }

  return {
    draw,
    clear,
    show: (on) => canvas.classList.toggle('on', on),
    remove: () => canvas.remove(),
  };
}
