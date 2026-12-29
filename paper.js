/* Pop-up Book portfolio template. Copyright (c) 2026 Daniel Obeng, danielobeng.dev. MIT licence. */
/* Cut paper. Shapes are cut from thin card, creased down the middle, and glued to both pages, the way a real pop-up is made.
   Nothing here is animated by hand: when a page moves, fold() works out where the paper has to go. */
window.makePaper = () => {
  const T = window.THREE, S = T.Shape, V2 = T.Vector2, font = new T.Font(window.LETTERS), THICK = .024;

  // ---- Paper ---------------------------------------------------------------------------------------------------
  const grain = (() => { const n = 256, c = Object.assign(document.createElement('canvas'), { width: n, height: n }), q = c.getContext('2d'), d = q.createImageData(n, n); let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < n * n; i++) { const v = 240 + r() * 15; d.data.set([v, v, v, 255], i * 4); } q.putImageData(d, 0, 0); q.globalAlpha = .05; for (let i = 0; i < 420; i++) { q.strokeStyle = i % 2 ? '#fff' : '#777'; q.beginPath(); const x = r() * n, y = r() * n; q.moveTo(x, y); q.quadraticCurveTo(x + r() * 18, y + r() * 18, x + r() * 30 - 15, y + r() * 30 - 15); q.stroke(); } const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; })();
  const card = new T.MeshStandardMaterial({ vertexColors: true, map: grain, roughness: .94, shadowSide: T.DoubleSide });

  // ---- Shapes. Numbers are in book units: a page is 3 wide. u goes across from the crease, v goes up ------------------
  const pts = a => a.map(p => new V2(p[0], p[1]));
  const cut = {
    poly: (...p) => new S(pts(p)),
    /* Straight sides and a bottom, with a smooth curve along the top */
    hill: (top, base = 0) => { const s = new S(); s.moveTo(top[0][0], base); s.lineTo(...top[0]); s.splineThru(pts(top.slice(1))); s.lineTo(top.at(-1)[0], base); s.closePath(); return s; },
    /* A smooth closed shape through the points */
    blob: (...p) => new S(new T.CatmullRomCurve3(p.map(q => new T.Vector3(q[0], q[1], 0)), true, 'centripetal').getPoints(p.length * 8).slice(0, -1).map(q => new V2(q.x, q.y))),
    disc: (u, v, r, a = 0, b = Math.PI * 2) => { const s = new S(); s.absarc(u, v, r, a, b, false); return s; },
    oval: (u, v, rx, ry, turn = 0) => { const s = new S(); s.absellipse(u, v, rx, ry, 0, Math.PI * 2, false, turn); return s; },
    rect: (u, v, w, h, r = 0) => { const s = new S(); if (!r) return new S(pts([[u, v], [u + w, v], [u + w, v + h], [u, v + h]])); s.moveTo(u + r, v); s.lineTo(u + w - r, v); s.quadraticCurveTo(u + w, v, u + w, v + r); s.lineTo(u + w, v + h - r); s.quadraticCurveTo(u + w, v + h, u + w - r, v + h); s.lineTo(u + r, v + h); s.quadraticCurveTo(u, v + h, u, v + h - r); s.lineTo(u, v + r); s.quadraticCurveTo(u, v, u + r, v); return s; },
    arch: (u, v, w, h) => { const s = new S(), r = w / 2; s.moveTo(u, v); s.lineTo(u + w, v); s.lineTo(u + w, v + h - r); s.absarc(u + r, v + h - r, r, 0, Math.PI, false); s.lineTo(u, v); return s; },
    /* The same shape with others cut out of it */
    hole: (shape, ...cuts) => { for (const c of cuts) shape.holes.push(new T.Path(c.getPoints(22))); return shape; },
    /* Teeth between two radii: suns, badges, flowers */
    star: (u, v, r1, r2, n, turn = 0) => new S(Array.from({ length: n * 2 }, (_, i) => { const a = turn + i * Math.PI / n, r = i % 2 ? r2 : r1; return new V2(u + Math.cos(a) * r, v + Math.sin(a) * r); })),
    petals: (u, v, r, n, deep = .22, turn = 0) => new S(Array.from({ length: n * 14 }, (_, i) => { const a = turn + i / (n * 14) * Math.PI * 2, k = r * (1 - deep + deep * Math.abs(Math.cos((a - turn) * n / 2)) ** .6); return new V2(u + Math.cos(a) * k, v + Math.sin(a) * k); })),
    waves: (from, to, v, high, n, base = 0) => { const s = new S(), w = (to - from) / n; s.moveTo(from, base); s.lineTo(from, v); for (let i = 0; i < n; i++) { const x = from + i * w; s.quadraticCurveTo(x + w * .18, v + high * 1.5, x + w * .62, v + high); s.quadraticCurveTo(x + w * .8, v + high * .25, x + w, v); } s.lineTo(to, base); s.closePath(); return s; },
    pine: (u, v, w, h, n = 3) => { const right = []; for (let i = 0; i < n; i++) { const a = i / n; right.push([w / 2 * (1 - a * .78), h * a * .86], [w / 2 * (1 - a * .78) * .46, h * (a * .86 + .86 / n)]); } right[right.length - 1] = [0, h]; return new S(pts([...right.map(p => [u + p[0], v + p[1]]), ...right.slice(0, -1).reverse().map(p => [u - p[0], v + p[1]])])); },
    /* Letters. Returns the shapes and how wide they came out */
    text: (words, { size = .5, wide = 9, u = 0, v = 0 } = {}) => {
      const known = [...String(words)].map(ch => window.LETTERS.glyphs[ch] ? ch : (ch.normalize('NFD')[0] in window.LETTERS.glyphs ? ch.normalize('NFD')[0] : { 'Ł': 'L', 'ł': 'l', 'Đ': 'D', 'đ': 'd', 'Ħ': 'H', 'ħ': 'h' }[ch] || ' ')).join(''), box = shapes => { const b = new T.Box2(); for (const s of shapes) for (const p of s.getPoints(4)) b.expandByPoint(p); return b; };
      const b = box(font.generateShapes(known, 1)); if (b.isEmpty()) return Object.assign([], { width: 0, size }); const f = Math.min(size, wide / (b.max.x - b.min.x)), out = font.generateShapes(known, f), mid = (b.min.x + b.max.x) / 2 * f; const move = p => p.curves.forEach(c => { for (const k of ['v0', 'v1', 'v2', 'v3']) if (c[k] && !c[k].done) { c[k].x += u - mid; c[k].y += v; c[k].done = 1; } }); for (const s of out) { move(s); s.holes.forEach(move); } return Object.assign(out, { width: (b.max.x - b.min.x) * f, size: f });
    }
  };

  // ---- From flat shapes to card with a thickness, split where it creases --------------------------------------------------
  const tint = new T.Color();
  function sheet() { return { p: [], n: [], c: [], t: [] }; }
  function press(to, shapes, colour, w, side, mitre, thick = THICK) {
    tint.set(colour); const face = tint.toArray(), edge = tint.clone().lerp(new T.Color('#fff'), .28).toArray();
    const point = (u, v, z, nx, ny, nz, c) => { to.p.push(Math.abs(u) < 1e-6 && side ? -side * mitre * z : u, v, z); to.n.push(nx, ny, nz); to.c.push(...c); to.t.push(u * .55 + w, v * .55); };
    /* Keep the part of a polygon on one side of the crease */
    const clip = poly => { if (!side) return poly; const out = []; for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length], ia = a.x * side >= 0, ib = b.x * side >= 0; if (ia) out.push(a); if (ia !== ib) { const k = a.x / (a.x - b.x); out.push({ x: 0, y: a.y + (b.y - a.y) * k }); } } return out; };
    for (const shape of [shapes].flat()) {
      const fine = shape.curves.some(c => c.isEllipseCurve) || shape.holes.some(o => o.curves.some(c => c.isEllipseCurve)) ? 22 : 7, flat = new T.ShapeGeometry(shape, fine), q = flat.attributes.position, ix = flat.index; for (let i = 0; i < ix.count; i += 3) { const tri = clip([0, 1, 2].map(k => ({ x: q.getX(ix.getX(i + k)), y: q.getY(ix.getX(i + k)) }))); for (let k = 1; k + 1 < tri.length; k++) { for (const m of [tri[0], tri[k], tri[k + 1]]) point(m.x, m.y, w + thick, 0, 0, 1, face); for (const m of [tri[0], tri[k + 1], tri[k]]) point(m.x, m.y, w, 0, 0, -1, face); } } flat.dispose();
      const { shape: outer, holes } = shape.extractPoints(fine); [outer, ...holes].forEach((ring, h) => { if (T.ShapeUtils.isClockWise(ring) === !h) ring = ring.slice().reverse(); for (let i = 0; i < ring.length; i++) { let a = ring[i], b = ring[(i + 1) % ring.length]; if (side) { const ia = a.x * side >= 0, ib = b.x * side >= 0; if (!ia && !ib) continue; if (ia !== ib) { const k = a.x / (a.x - b.x), m = { x: 0, y: a.y + (b.y - a.y) * k }; if (ia) b = m; else a = m; } } const dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy); if (l < 1e-6) continue; const nx = dy / l, ny = -dx / l; for (const [m, z] of [[a, w], [b, w], [b, w + thick], [a, w], [b, w + thick], [a, w + thick]]) point(m.x, m.y, z, nx, ny, 0, edge); } });
    }
  }
  function build(s, material = card) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(s.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(s.n, 3)); g.setAttribute('color', new T.Float32BufferAttribute(s.c, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(s.t, 2)); const m = new T.Mesh(g, material); m.castShadow = m.receiveShadow = true; return m; }
  function flat(parts) { const s = sheet(); parts.forEach(([shapes, colour, w = 0, thick]) => press(s, shapes, colour, w, 0, 0, thick)); return build(s); }

  // ---- One pop-up layer --------------------------------------------------------------------------------------------------
  /* A layer: { z, lean, card, slide, parts }. z is where its crease meets the spine (minus is further away). lean is the angle its glue lines
     make with the spine: smaller folds deeper. card: true stands straight across, not creased.
     A part: { cut, colour, w } is glued on, w above the layer. With `at` it can move: { cut, colour, w, at: [u, v], to: { u, v, turn, size }, sway, spin, glow }.
     Its shape is then drawn around 0, 0. `to` and `glow` follow the pull tab. */
  function makeLayer(l) {
    const group = new T.Group(), lean = (l.lean ?? 64) * Math.PI / 180, dir = l.out ? 1 : -1, cos = Math.cos(lean), sin = Math.sin(lean), mitre = dir * -Math.cos(lean) / Math.sin(lean), halves = (l.card ? [0] : [-1, 1]).map(side => { const g = new T.Group(); g.matrixAutoUpdate = false; group.add(g); return { g, side, s: sheet() }; }), moving = [];
    for (const p of l.parts) {
      if (!p.at) { for (const h of halves) press(h.s, p.cut, p.colour, p.w || 0, h.side, mitre, p.thick); continue; }
      const h = halves.find(h => !h.side || h.side === (p.at[0] < 0 ? -1 : 1)), s = sheet(); press(s, p.cut, p.colour, 0, 0, 0, p.thick); if (p.with) for (const x of p.with) press(s, x.cut, x.colour, x.w || THICK, 0, 0); let mat = card;
      if (p.glow || p.clear) { mat = card.clone(); if (p.glow) { mat.vertexColors = false; mat.color.set(p.colour); } if (p.clear) { mat.transparent = true; mat.opacity = 0; mat.depthWrite = false; } }
      const m = build(s, mat); if (p.clear || p.glow) m.castShadow = false; m.position.set(p.at[0], p.at[1], p.w || 0); h.g.add(m); moving.push({ m, p, mat, from: new T.Color(p.colour), glow: p.glow && new T.Color(p.glow) });
    }
    for (const h of halves) if (h.s.p.length) h.g.add(build(h.s)); if (l.picture) picture(l, halves, mitre);
    const pL = new T.Vector3(), pR = new T.Vector3(), c = new T.Vector3(), g = new T.Vector3(), n = new T.Vector3(), Z = new T.Vector3(0, 0, 1);
    return { group, moving, fold(left, right, give, pull, t, still) {
      const mid = (left + right) / 2, h = (left - right) / 2 + give; group.visible = h > .025; if (!group.visible) return;
      pR.set(Math.cos(mid - h), Math.sin(mid - h), 0); pL.set(Math.cos(mid + h), Math.sin(mid + h), 0); const lift = (l.slide || 0) * pull;
      if (l.card) { c.set(Math.cos(mid), Math.sin(mid), 0); const fall = Math.cos(h); c.multiplyScalar(Math.sqrt(Math.max(0, 1 - fall * fall))).addScaledVector(Z, -dir * fall).normalize(); }
      else { const y = Math.atan2(cos, -dir * sin * Math.cos(h)); c.set(Math.cos(mid) * Math.sin(y), Math.sin(mid) * Math.sin(y), Math.cos(y)); }
      for (const { g: half, side } of halves) {
        if (side) { const p = side > 0 ? pR : pL; g.copy(p).multiplyScalar(sin).addScaledVector(Z, dir * cos).multiplyScalar(side); } else g.copy(pR).sub(pL).multiplyScalar(.5);
        n.crossVectors(g, c).normalize(); half.matrix.makeBasis(g, c, n).setPosition(c.x * lift, c.y * lift, l.z + c.z * lift); half.matrixWorldNeedsUpdate = true;
      }
      for (const { m, p, mat, from, glow } of moving) {
        const d = p.wait || 0, k = Math.min(1, Math.max(0, (pull - d) / (1 - Math.min(.9, d)))), to = p.to || {}, s = 1 + ((to.size ?? 1) - 1) * k, beat = still ? 0 : t;
        m.position.set(p.at[0] + (to.u || 0) * k, p.at[1] + (to.v || 0) * k + (p.bob ? Math.sin(beat * 1.5 + p.at[0] * 3) * p.bob : 0), p.w || 0); m.scale.setScalar(Math.max(.001, s * (p.size ?? 1))); m.rotation.z = (p.turn || 0) + (to.turn || 0) * k + (p.sway ? Math.sin(beat * (p.pace || 1.4) + p.at[0] * 2.3 + p.at[1]) * p.sway : 0) + (p.spin ? beat * p.spin : 0);
        if (glow) { mat.color.lerpColors(from, glow, k); mat.emissive.copy(glow); mat.emissiveIntensity = k * .75; } if (p.clear) mat.opacity = p.clear * k;
      }
    } };
  }
  /* A layer made from your own transparent PNG or SVG */
  function picture(l, halves, mitre) {
    new T.TextureLoader().load(l.picture, tex => { tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 8; const w = l.wide || 5, h = w * tex.image.height / tex.image.width, mat = new T.MeshStandardMaterial({ map: tex, roughness: .94, alphaTest: .5, side: T.DoubleSide, alphaToCoverage: true }); for (const half of halves) { const g = new T.PlaneGeometry(w / 2, h); g.translate(half.side * w / 4, h / 2, 0); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) / 2 + (half.side > 0 ? .5 : 0)); void mitre; const m = new T.Mesh(g, mat); m.castShadow = m.receiveShadow = true; m.customDepthMaterial = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking, map: tex, alphaTest: .5 }); half.g.add(m); } l.ready?.(); }, undefined, () => console.warn('The picture ' + l.picture + ' could not be loaded. Pictures only load once the site is online or on a local server.'));
  }
  return { cut, makeLayer, flat, card, grain, THICK };
};
