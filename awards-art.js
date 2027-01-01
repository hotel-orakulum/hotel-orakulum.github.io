// Both images are rendered on this device. Only the game invitation has a URL.
window.HotelArt = (() => {
  'use strict';
  const W = 1200, H = 630;
  const sans = 'Jost, system-ui, sans-serif', display = 'Limelight, Georgia, serif';
  const cream = '#fff5e6', sun = '#ffe27a', rack = '#083441';
  const fonts = document.fonts && Promise.all([
    document.fonts.load('400 65px Limelight', 'Hotel Orákulum'),
    document.fonts.load('400 44px Jost', 'Abc ŽŤ'),
    document.fonts.load('500 24px Jost', 'Abc ŽŤ'),
    document.fonts.load('600 40px Jost', 'Abc ŽŤ')
  ]).catch(() => {}); // System faces are sufficient if a local font is unavailable.

  // Reuse the offline guide's illustration, minus the prop we draw for each stage.
  // Never put a name, language or player data in the SVG or its URL.
  let scene;
  async function loadScene() {
    const response = await fetch('about/hotel.svg');
    if (!response.ok) throw Error('Hotel illustration unavailable');
    const doc = new DOMParser().parseFromString(await response.text(), 'image/svg+xml');
    const svg = doc.documentElement;
    doc.getElementById('tray-key').remove();
    svg.setAttribute('width', '1980');
    svg.setAttribute('height', '1710');
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(svg));
    });
  }

  function face(c, size, family, weight, tracking) {
    c.font = weight + ' ' + size + 'px ' + family;
    if ('letterSpacing' in c) c.letterSpacing = (tracking * size) + 'px';
    c.textBaseline = 'alphabetic';
  }

  // Find a balanced two-line heading, avoiding a preposition at the end of line one.
  function split(c, text, limit) {
    const words = text.split(' ');
    let best, score = Infinity;
    for (let i = 1; i < words.length; i++) {
      const first = words.slice(0, i).join(' '), second = words.slice(i).join(' ');
      const a = c.measureText(first).width, b = c.measureText(second).width;
      if (Math.max(a, b) > limit) continue;
      const dangling = /^(a|s|k|z|v|o|u|i|&|de|of|the|la|in|et|à)$/iu.test(words[i - 1]);
      const diff = Math.abs(a - b) + (a < b ? .05 * limit : 0) + (dangling ? .44 * limit : 0);
      if (diff < score) { score = diff; best = [first, second]; }
    }
    return best;
  }

  function text(c, value, width, max, weight, options = {}) {
    const {family = sans, spacing = 0, secondLine, leading = 1.12, minimum = 14} = options;
    const source = value.trim().replace(/\s+/gu, ' ').normalize('NFC');
    const measure = t => c.measureText(t).width;
    let size = max, rows;
    for (; size >= minimum; size--) {
      face(c, size, family, weight, spacing);
      const total = measure(source);
      if (total <= width) { rows = [source]; break; }
      if (secondLine && size <= secondLine && total <= 2.06 * width) {
        rows = split(c, source, width);
        if (rows) break;
      }
    }
    // A long, unbroken name still gets both lines and keeps every grapheme.
    if (!rows) {
      rows = [source];
      if (secondLine) {
        const letters = typeof Intl.Segmenter === 'function'
          ? Array.from(new Intl.Segmenter().segment(source), part => part.segment)
          : Array.from(source);
        face(c, 32, family, weight, spacing);
        const half = measure(source) / 2;
        let n = 1;
        while (n < letters.length - 1 && measure(letters.slice(0, n).join('')) < half) n++;
        rows = [letters.slice(0, n).join('').trimEnd(), letters.slice(n).join('').trimStart()];
      }
      for (size = secondLine || max; size > 9; size--) {
        face(c, size, family, weight, spacing);
        if (rows.every(t => measure(t) <= width)) break;
      }
    }
    face(c, size, family, weight, spacing);
    const cap = c.measureText('H').actualBoundingBoxAscent || size * .71;
    // Allow room for accents above the second line and marks below the first.
    const advance = rows.length === 1 ? 0 : Math.max(size * leading,
      (c.measureText(rows[0]).actualBoundingBoxDescent || 0) +
      (c.measureText(rows[1]).actualBoundingBoxAscent || cap) + size * .11);
    return {
      height: cap + advance, width: Math.max(...rows.map(measure)),
      paint(x, top, color) {
        face(c, size, family, weight, spacing);
        c.textAlign = 'left';
        c.fillStyle = color;
        rows.forEach((s, i) => c.fillText(s, x, top + cap + i * advance, width));
      }
    };
  }

  function count(c, {stage, of}) {
    const pieces = [String(stage), of, '5'];
    let size = 70, parts, width, gap;
    do {
      parts = pieces.map((t, i) => i === 1
        ? text(c, t, 250, Math.round(size * (of === '/' ? .72 : .51)), 500, {spacing: -.02})
        : text(c, t, 250, size, 400, {family: display, spacing: -.02}));
      gap = size * .155;
      width = parts.reduce((sum, t) => sum + t.width, 0) + gap * 2;
      if (width <= 169) break;
      size--;
    } while (size > 15);
    let at = 56;
    parts.forEach((t, i) => {
      const lift = i === 1 && of !== '/' ? .058 * size : 0;
      t.paint(at, 565 - t.height / 2 + lift, cream);
      at += t.width + gap;
    });
    return 56 + width;
  }

  const metals = [
    {edge:'#732f1e', mid:'#e7844e', sun:'#ffcd93', shade:'#ae4a2b', text:'#ffb383'},
    {edge:'#42546e', mid:'#bccbe3', sun:'#ffffff', shade:'#798da9', text:'#d9e6ff'},
    {edge:'#8e4918', mid:'#ffcf36', sun:'#fff69c', shade:'#e78818', text:'#ffdf60'},
    {edge:'#165b66', mid:'#8debe6', sun:'#e0ffff', shade:'#339fb3', text:'#96f9ea'},
    {edge:'#793817', mid:'#ffba37', sun:'#fff6a2', shade:'#d3671b', text:'#ffde70'}
  ];
  const star = new Path2D('M0 -12Q1 -1 8 0 Q1 1 0 12 Q-1 1 -8 0 Q-1 -1 0 -12Z');

  function block(c, x, y, width, height, color) {
    c.fillStyle = color;
    c.fillRect(x, y, width, height);
  }

  function path(c, d, fill, stroke, width = 1) {
    const p = typeof d === 'string' ? new Path2D(d) : d;
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(p); }
    if (fill) { c.fillStyle = fill; c.fill(p, 'evenodd'); }
  }

  function glint(c, x, y, r, color = sun) {
    c.save();
    c.translate(x, y);
    c.scale(r / 12, r / 12);
    path(c, star, color);
    c.restore();
  }

  // Distinct bows and cuts keep the tiers recognisable without relying on hue.
  const bowPaths = [
    'M48 0A48 48 0 1 1-48 0A48 48 0 1 1 48 0Z',
    'M-20 -47H20L47 -20V20L20 47H-20L-47 20V-20Z',
    'M48 0A48 48 0 1 1-48 0A48 48 0 1 1 48 0Z',
    'M-48 -8L-8 -48H8L48 -8V8L8 48H-8L-48 8Z',
    'M48 0A48 48 0 1 1-48 0A48 48 0 1 1 48 0Z'
  ];
  const shanks = [
    'M32 -12H174V31H151V12H131V38H107V12H32Z',
    'M32 -12H174V40H152V12H129V30H108V12H32Z',
    'M32 -12H174V32H153V12H130V40H107V12H32Z',
    'M32 -12H174V38H152V25H132V38H109V12H32Z',
    'M32 -12H174V39H156V20H140V32H123V12H107V39H89V12H32Z'
  ];

  function key(c, n, x, y, scale, mode) {
    const m = metals[n - 1], tray = mode === 'tray';
    const bow = new Path2D(bowPaths[n - 1]), shaft = new Path2D(shanks[n - 1]);
    const crown = new Path2D('M-25 -37L-32 -66L-13 -55L0 -76L13 -55L32 -66L25 -37Z');
    const ring = new Path2D(bow), inset = n === 4 ? .51 : .525;
    ring.addPath(bow, {a: inset, d: inset});
    const bands = new Path2D('M53 -20H67V20H53Z');
    if (n >= 4) bands.rect(73, -17, 7, 34);
    const parts = [shaft, ring];
    if (n >= 2) parts.push(bands);
    if (n === 5) parts.push(crown);
    c.save();
    c.translate(x - scale * 63, y);
    c.scale(scale, scale);
    c.lineJoin = 'round';
    if (mode === 'locked') {
      for (const d of parts) path(c, d, rack, '#659098', 5.5);
      c.restore();
      return;
    }
    const outline = tray ? '#29172b' : m.edge;
    if (tray) {
      c.save();
      c.translate(0, 3.8);
      for (const d of parts) path(c, d, m.shade, outline, 9);
      c.restore();
    }
    for (const d of parts) path(c, d, null, outline, tray ? 8.5 : 4);
    for (const d of parts) path(c, d, m.mid);

    // Flat facets and highlights, clipped to each key's silhouette.
    c.save();
    c.clip(shaft);
    block(c, 43, -12, 134, 6.4, m.sun);
    block(c, 42, 6, 134, 38, m.shade);
    block(c, 88, 11, 82, 21, m.mid);
    if (n !== 5) block(c, 98, 12, 28, 24, m.mid);
    path(c, 'M91 -13H108L94 10H77Z', '#ffffff59');
    c.restore();
    c.save();
    c.clip(ring, 'evenodd');
    block(c, -52, -53, 104, 106, m.mid);
    path(c, 'M-49 -26L-8 -51L11 -52L-49 14ZM-48 25L22 -51H32L-46 36Z', m.sun);
    path(c, 'M-49 13Q-26 56 19 34Q45 21 49 -6L55 52H-55Z', m.shade);
    if (n === 4) path(c, 'M-48 -8L-17 -8L13 -49L-8 -49Z', m.sun);
    c.scale(.885, .885);
    path(c, bow, null, m.sun, 3.6);
    c.restore();
    c.save();
    const inner = n === 4 ? .52 : .53;
    c.scale(inner, inner);
    path(c, bow, tray ? '#123947' : null, m.edge, 6);
    c.restore();
    if (n >= 2) {
      path(c, bands, m.mid, m.edge, 4);
      block(c, 53, -20, 6, 36, m.sun);
      if (n >= 4) block(c, 73, -17, 4, 34, m.sun);
    }
    if (n === 5) {
      path(c, crown, m.mid, m.edge, 4);
      path(c, 'M-26 -45H26L25 -38H-25Z', m.sun);
      path(c, 'M0 -68L7 -56L0 -48L-7 -56Z', '#ac2b49');
      glint(c, 0, 0, 18, tray ? m.sun : m.mid);
    }
    c.restore();
  }

  function hotel(c, o, image) {
    block(c, 0, 0, W, H, '#0d4655');
    c.save();
    c.translate(828, 655);
    c.scale(880, 629);
    const glow = c.createRadialGradient(0, 0, 0, 0, 0, 1);
    glow.addColorStop(0, '#1c7980');
    glow.addColorStop(1, '#1c798000');
    block(c, -1, -1, 2, 2, glow);
    c.restore();

    c.save();
    const scale = 574 / 660;
    c.translate(626, 496 - 570 * scale);
    c.scale(scale, scale);
    c.drawImage(image, 0, 0, 660, 570);
    path(c, 'M126 430Q235 409 358 430Q235 449 126 430', '#fff5e6');
    path(c, 'M138 430Q234 414 349 430Q234 445 138 430', '#e4c9aa');
    key(c, o.stage, 242, 371, 1.14, 'tray');
    glint(c, 111, 316, 15, '#fff8cd');
    glint(c, 136, 283, 7);
    glint(c, 302, 340, 11, '#fff8cd');
    glint(c, 329, 353, 5, '#fff8cd');
    if (o.full) {
      glint(c, 156, 188, 23);
      glint(c, 84, 153, 9, cream);
      glint(c, 269, 282, 11, cream);
      glint(c, 207, 54, 14, cream);
      glint(c, 546, 65, 7, cream);
      glint(c, 592, 241, 16, '#fffcee');
    }
    c.restore();
  }

  function certificate(c, o, image) {
    c.imageSmoothingQuality = 'high';
    c.direction = 'ltr';
    hotel(c, o, image);
    const x = 56, limit = 565;
    const logo = text(c, 'Hotel Orákulum', limit, 65, 400, {family: display, spacing: -.039});
    logo.paint(x, 50, cream);
    block(c, x + 3, 130, logo.width - 25, 1.4, '#85afb1');
    glint(c, x + logo.width - 5, 131, 12);

    const body = [
      [text(c, o.caption, limit, 25, 540), sun, 23],
      [text(c, o.title, limit, o.name ? 49 : 55, 585, {spacing: -.018, secondLine: o.name ? 44 : 49}), cream, 34]
    ];
    if (o.name) {
      body.push([text(c, o.name, limit, 40, 545, {spacing: -.012, secondLine: 30, minimum: 20, leading: 1.17}), cream, 16]);
    }
    body.push([text(c, o.date, limit, 23, 440), '#d0e6e2', 0]);
    let y = 306 - body.reduce((sum, [line, , gap]) => sum + line.height + gap, 0) / 2;
    for (const [line, color, gap] of body) {
      line.paint(x, y, color);
      y += line.height + gap;
    }

    block(c, 0, 496, W, 134, rack);
    block(c, 0, 496, W, 3, sun);
    block(c, 0, 503, W, 1, '#477682');
    const separator = count(c, o) + 22;
    glint(c, separator, 565, 12);
    const label = text(c, o.key, 483 - separator, 34, 540, {secondLine: 27});
    label.paint(separator + 22, 565 - label.height / 2, metals[o.stage - 1].text);
    for (let i = 0; i < 5; i++) {
      const left = 511 + i * 131, pos = left + 65;
      block(c, left, 531, 1.2, 68, '#3e6c77');
      key(c, i + 1, pos, 565, .434, o.keys[i] ? 'earned' : 'locked');
      if (o.full) glint(c, pos, 607, 6, sun);
      else if (i + 1 === o.stage) glint(c, pos, 607, 7, metals[i].text);
    }
  }

  // Standalone invitation to the game. It has its own artwork and typography.
  function fit(c, text, width, maxSize, maxLines, family = sans, weight = 400, tracking = 0, leading = 1.22) {
    const words = text.trim().split(/\s+/u);
    const measure = t => c.measureText(t).width;
    function wrap(limit) {
      const result = [];
      let row = '';
      for (const word of words) {
        const next = row ? row + ' ' + word : word;
        if (row && measure(next) > limit) {
          result.push(row);
          row = word;
        } else row = next;
      }
      result.push(row);
      return result;
    }
    let size = maxSize, lines;
    for (; size > 16; size--) {
      face(c, size, family, weight, tracking);
      lines = wrap(width);
      if (lines.length <= maxLines && lines.every(t => measure(t) <= width)) break;
    }
    if (size === 16 || (maxLines > 1 && size < maxSize * .45 && words.length === 1)) {
      // For a single, unusually long string, use the second line as well.
      const letters = Array.from(text.normalize('NFC'));
      lines = maxLines > 1 ? [letters.slice(0, Math.ceil(letters.length / 2)).join(''),
        letters.slice(Math.ceil(letters.length / 2)).join('')] : [text];
      size = maxSize;
      while (size > 16) {
        face(c, size, family, weight, tracking);
        if (lines.every(t => measure(t) <= width)) break;
        size--;
      }
    } else if (lines.length > 1) {
      let lo = 0, hi = width;
      for (let i = 0; i < 7; i++) {
        const mid = (lo + hi) / 2, rows = wrap(mid);
        if (rows.length <= lines.length) { hi = mid; lines = rows; }
        else lo = mid;
      }
    }
    return {
      height: size * (1 + leading * (lines.length - 1)),
      paint(x, top, color, align = 'left') {
        face(c, size, family, weight, tracking);
        c.textAlign = align;
        c.fillStyle = color;
        lines.forEach((s, i) => c.fillText(s, x, top + size * (.81 + leading * i), width));
      }
    };
  }

  function logo(c, x, y, color, size) {
    face(c, size, display, 400, 0);
    c.textAlign = 'left';
    c.fillStyle = color;
    c.fillText('Hotel', x, y + size * .8);
    c.fillText('Orákulum', x, y + size * 1.85);
  }

  // Reuse the game's Elemír vector primitives directly. This keeps fine lines
  // sharp in the saved image and avoids external requests.
  function attendant(c, { character }, x, bottom, width) {
    if (!character) return;
    const figure = new DOMParser().parseFromString(
      '<svg xmlns="http://www.w3.org/2000/svg">' + character + '</svg>', 'image/svg+xml'
    ).documentElement.firstElementChild;
    const scale = width / 177;
    c.save();
    c.translate(x, bottom);
    c.scale(scale, scale);
    c.beginPath();
    c.rect(0, -184, 177, 184);
    c.clip();
    c.translate(12, -192);
    function paint(node) {
      const at = k => node.getAttribute(k);
      if (node.localName === 'g') {
        // The only nested group is the prop on the serving tray.
        c.save();
        c.translate(32, 137);
        for (const p of node.children) paint(p);
        c.restore();
        return;
      }
      let path;
      if (node.localName === 'path') path = new Path2D(at('d'));
      else {
        path = new Path2D();
        path.ellipse(+at('cx'), +at('cy'), +(at('r') || at('rx')), +(at('r') || at('ry')), 0, 0, 2 * Math.PI);
      }
      if (at('fill') !== 'none') {
        c.fillStyle = at('fill') || '#000';
        c.fill(path);
      }
      if (at('stroke')) {
        c.strokeStyle = at('stroke');
        c.lineWidth = +at('stroke-width') || 1;
        c.lineCap = at('stroke-linecap') || 'butt';
        c.stroke(path);
      }
    }
    if (figure) for (const shape of figure.children) paint(shape);
    c.restore();
  }

  function skyline(c) {
    const sky = c.createLinearGradient(0, 0, W, 630);
    sky.addColorStop(.23, '#0b3d4c');
    sky.addColorStop(1, '#16717b');
    c.fillStyle = sky;
    c.fillRect(0, 0, W, 630);
    c.save();
    c.translate(624, 0);
    c.scale(576 / 330, 576 / 330);
    function arc(r, start = 0, end = Math.PI * 2) {
      c.beginPath();
      c.arc(205, 141, r, start, end);
    }
    arc(113);
    c.fillStyle = '#ffe8b5';
    c.fill();
    c.strokeStyle = '#fff5b776';
    arc(122);
    c.stroke();
    c.strokeStyle = '#ffedb43d';
    c.lineWidth = .6;
    for (let i = 0; i < 13; i++) {
      arc(136 + i * 2.7, 3.62, 5.25);
      c.stroke();
    }
    function tower(x, y, width, rows, cols) {
      c.save();
      c.translate(x, y);
      c.fillStyle = '#bd503d';
      c.fillRect(0, -8, width, 12);
      c.fillRect(width * .12, -15, width * .76, 9);
      c.fillRect(width * .28, -22, width * .44, 9);
      c.fillStyle = '#ffe18a';
      c.fillRect(width * .3, -24, width * .4, 2);
      for (let b = 0; b < rows; b++) {
        c.fillStyle = b % 2 ? '#ef7956' : '#f38760';
        c.fillRect(0, b * 25, width, 25);
        for (let a = 0; a < cols; a++) {
          const X = 5 + (a + .5) * ((width - 10) / cols), Y = 11 + b * 25;
          c.fillStyle = (a + 3 * b) % 5 === 0 || (a + 2 * b) % 11 === 0
            ? '#64283a' : (a + b) % 2 ? '#ffdb79' : '#fff2bf';
          c.beginPath();
          c.arc(X, Y, 4.7, Math.PI, 0);
          c.lineTo(X + 4.7, Y + 9);
          c.lineTo(X - 4.7, Y + 9);
          c.fill();
        }
      }
      c.restore();
    }
    tower(20, 179, 150, 9, 9);
    tower(248, 105, 130, 12, 8);
    c.fillStyle = '#ffe4a0';
    const star = new Path2D('M0 -1.6 Q.09 -.08 1 0 Q.09 .11 0 1.6 Q-.09 .11 -1 0 Q-.09 -.08 0 -1.6');
    for (const [x, y, r] of [[43, 51, 4], [135, 32, 3], [244, 33, 2], [40, 188, 3]]) {
      c.save();
      c.translate(x, y);
      c.scale(r, r);
      c.fill(star);
      c.restore();
    }
    c.restore();
  }

  function game(c, o, h) {
    const ivory = '#fff6e8';
    skyline(c);
    attendant(c, o, 728, h + 13, 466);
    logo(c, 67, 68, ivory, 100);
    const question = fit(c, o.ui.teaser, 570, 45, 3, sans, 450);
    const course = fit(c, o.ui.course, 559, 30, 1);
    question.paint(67, 367 - question.height / 2, ivory);
    course.paint(67, 467, '#f4e3bf');
    fit(c, o.brand, 555, 25, 1, sans, 400, .02).paint(67, 541, '#ead9af');
  }

  const latest = new WeakMap();
  async function draw(canvas, options) {
    latest.set(canvas, options);
    await fonts;
    const cert = options.kind === 'cert';
    // Multiple redraws can share the same load. A failed request can be retried.
    if (cert && !scene) {
      scene = loadScene().catch(error => { scene = undefined; throw error; });
    }
    const image = cert && await scene;
    if (latest.get(canvas) !== options) return;
    latest.delete(canvas);
    const scale = options.cover ? 1 : cert ? 2 : 1.5;
    canvas.width = W * scale;
    canvas.height = H * scale;
    const c = canvas.getContext('2d', { alpha: false });
    c.scale(scale, scale);
    if (cert) certificate(c, options, image);
    else game(c, options, H);
  }

  return { draw };
})();
