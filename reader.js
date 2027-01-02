/* Pop-up Book portfolio template. Copyright (c) 2026 Daniel Obeng, danielobeng.dev. MIT licence. */
/* Everything around the book: words, buttons, links, and the ordinary page people get when 3D isn't possible. */
(() => {
  const me = window.PORTFOLIO, $ = id => document.getElementById(id), root = document.documentElement;
  function help(text) { document.body.append(Object.assign(document.createElement('p'), { className: 'help', textContent: text })); root.classList.add('ready'); }
  if (!me) return help("content.js has a mistake in it, so the page can't read it. Look at the last line you changed: it's usually a missing comma or quote.");
  const list = v => Array.isArray(v) ? v : v ? [v] : []; me.writing = list(me.writing).filter(p => p?.id && p.title);
  if (!me.writing.length) return help('content.js needs a list called writing, with at least one piece that has an id and a title.');
  // Words are always added as plain text, never as code
  function el(tag, props = {}, ...kids) { const e = document.createElement(tag); for (const [k, v] of Object.entries(props)) if (v !== undefined && v !== null && v !== false) k.startsWith('on') ? e.addEventListener(k.slice(2), v) : e.setAttribute(k, v === true ? '' : v); e.append(...kids.filter(c => c !== null && c !== undefined && c !== false && c !== '')); return e; }
  const ICON = { left: 'M14.500 5.500 8 12l6.500 6.500', right: 'M9.500 5.500 16 12l-6.500 6.500', close: 'm6.500 6.500 11 11M17.500 6.500l-11 11' }, icon = n => { const s = el('span', { class: 'icon', 'aria-hidden': 'true' }); s.innerHTML = `<svg viewBox="0 0 24 24"><path d="${ICON[n]}"/></svg>`; return s; };
  const full = String(me.name || 'Your name'), rows = (full.includes('|') ? full.split('|') : full.split(' ')).map(r => r.trim()).filter(Boolean), name = rows.join(' '), calm = matchMedia('(prefers-reduced-motion: reduce)'), ask = new URLSearchParams(location.search);
  /* Long names: join the shortest neighbours until they fit on four lines, so no part of a name is left out */
  while (rows.length > 4) { let k = 0; rows.forEach((r, i) => { if (i < rows.length - 1 && (r + rows[i + 1]).length < (rows[k] + rows[k + 1]).length) k = i; }); rows.splice(k, 2, rows[k] + ' ' + rows[k + 1]); }
  const keep = { get(k) { try { return localStorage.getItem('popup-' + k); } catch { return null; } }, set(k, v) { try { localStorage.setItem('popup-' + k, v); } catch { /* private window */ } } }, say = t => { $('says').textContent = ''; setTimeout(() => $('says').textContent = t, 40); };
  const about = me.about && { id: 'about', about: true, kind: '', ...me.about, title: me.about.title || 'About' }, all = [null, ...me.writing, ...(about ? [about] : [])];
  let still = keep.get('still') ? keep.get('still') === 'yes' : calm.matches, book = null, plain = false, at = 0, open = false, looks = [];

  // ---- Words on the page ------------------------------------------------------------------------------------------------
  $('home').textContent = name; $('next').append(icon('right')); $('back').append(icon('left')); $('shut').append(icon('close'));
  function verse(p) { return list(p.text).map(t => el('p', {}, ...(p.verse ? String(t).split('\n').map(l => el('span', {}, l + ' ')) : [t]))); }
  function aboutWords(a) {
    const w = [...list(a.text).map(t => el('p', {}, t))];
    if (a.email) { const link = el('a', { class: 'address', href: 'mailto:' + a.email }, a.email), copy = el('button', { class: 'button', onclick: async () => { try { await navigator.clipboard.writeText(a.email); copy.textContent = 'Copied'; say('Address copied'); } catch { getSelection().selectAllChildren(link); copy.textContent = 'Press Ctrl+C or ⌘C'; } setTimeout(() => copy.textContent = 'Copy address', 2500); } }, 'Copy address'); w.push(el('div', { class: 'mail' }, link, copy)); }
    if (a.facts) { const dl = el('dl'); for (const [k, v] of Object.entries(a.facts)) dl.append(el('div', {}, el('dt', {}, k), el('dd', {}, v))); w.push(dl); } if (list(a.links).length) w.push(el('div', { class: 'links' }, ...a.links.map(out))); return w;
  }
  const out = l => el('a', { class: 'button', href: l.url, target: '_blank', rel: 'noopener' }, l.name, el('span', { class: 'unseen' }, ' (opens a new tab)')), about2 = p => [p.kind, p.note].filter(Boolean).join('. ');
  const words = p => p.about ? aboutWords(p) : [...verse(p), p.link && el('p', { class: 'more' }, out(p.link))].filter(Boolean);

  // ---- Where you are: #piece is a page of the book, #piece/read is its words -------------------------------------------------
  function read(hash) { let h = ''; try { h = decodeURIComponent(hash.replace(/^#/, '')); } catch { /* not one of ours */ } const [id, r] = h.split('/'), i = all.findIndex(p => p?.id === id); return i > 0 ? [i, r === 'read'] : [0, false]; }
  function go(hash) { if (location.hash !== hash) history.pushState(null, '', hash || location.pathname + location.search); show(); }
  const pulls = () => { const v = book.pulled(at), tab = looks[at].tab; $('pull').hidden = !tab; $('pull').textContent = tab; $('pull').setAttribute('aria-pressed', v); };
  function show({ focus = true, now = false } = {}) {
    const [i, r] = read(location.hash), was = at, opened = open, p = all[i], look = looks[i]; at = i; open = r; book.toPage(i, now); book.read(r); root.style.setProperty('--table', look.table); root.style.setProperty('--ink', look.ink); root.classList.toggle('night', !!look.night); root.classList.toggle('reading', r); root.classList.toggle('at-name', !i);
    $('title').textContent = p ? p.title : name; $('kind').textContent = p ? about2(p) : me.intro || ''; $('kind').hidden = !$('kind').textContent; $('read').textContent = p ? p.about ? 'About and contact' : 'Read it' : me.start || 'Open the book'; $('read').hidden = !!p && !words(p).length; pulls(); $('count').textContent = `${i + 1} of ${all.length}`; $('back').disabled = !i; $('next').disabled = i === all.length - 1; $('caption').classList.toggle('long', (p ? p.title : name).length > 20);
    $('sheet').inert = !r; $('caption').inert = r; if (r) { $('sheet-title').textContent = p.title; $('sheet-kind').textContent = about2(p); $('sheet-kind').hidden = !about2(p); $('sheet-words').className = p.verse ? 'verse' : ''; $('sheet-words').replaceChildren(...words(p)); $('scroll').scrollTop = 0; if (focus) $('sheet-title').focus({ preventScroll: true }); }
    else if (focus && opened) $('read').focus({ preventScroll: true }); else if (focus && was !== i) say(p ? `${p.title}. ${about2(p)}` : name);
  }
  const link = i => all[i] ? '#' + all[i].id : '', turn = d => { const i = at + d; if (i >= 0 && i < all.length) go(link(i)); };
  addEventListener('popstate', () => { if (!plain) show(); }); $('home').onclick = () => plain ? scrollTo(0, 0) : go(''); $('back').onclick = () => turn(-1); $('next').onclick = () => turn(1); $('shut').onclick = () => go(link(at)); $('read').onclick = () => go(at ? link(at) + '/read' : link(1)); $('pull').onclick = () => { book.pull(at, book.pulled(at) ? 0 : 1); pulls(); };
  /* On a phone, a swipe goes on or back: sideways, or up and down, starting anywhere, however short. taken() says when a swipe on the picture already means something else */
  function swipes(move, taken = () => false) {
    let s = null; const scrolls = b => { for (; b && b !== document.body; b = b.parentElement) if (b.scrollHeight > b.clientHeight + 2 && /auto|scroll/.test(getComputedStyle(b).overflowY)) return true; return false; };
    addEventListener('touchstart', e => { const t = e.touches[0]; s = e.touches.length > 1 || root.classList.contains('plain') || document.querySelector('dialog[open]') || e.target.closest('input, textarea, select, #top, #menu') ? null : { x: t.clientX, y: t.clientY, t: e.timeStamp, picture: e.target.matches('canvas'), long: scrolls(e.target) }; }, { passive: true }); addEventListener('touchcancel', () => { s = null; });
    addEventListener('touchend', e => { const h = s; s = null; if (!h) return; const x = e.changedTouches[0].clientX - h.x, y = e.changedTouches[0].clientY - h.y, side = Math.abs(x) > Math.abs(y), far = side ? x : y; if (Math.abs(far) < 32 || (!side && h.long) || (h.picture && taken({ side, quick: e.timeStamp - h.t < 320 }))) return; move(-Math.sign(far)); });
  }
  swipes(d => { if (!open) turn(d); }, w => w.side);   // the pages follow your finger
  let rest = 0; addEventListener('wheel', e => { if (plain || open || e.ctrlKey || e.target.closest('#menu')) return; const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX, t = performance.now(); if (Math.abs(d) > 14 && t > rest) { rest = t + 850; turn(Math.sign(d)); } }, { passive: true });
  addEventListener('keydown', e => { if (plain || e.altKey || e.ctrlKey || e.metaKey) return; if (e.key === 'Escape') { if (!$('menu').hidden) { menu(false); $('menu-button').focus(); } else if (open) go(link(at)); } else if (e.target.closest('#menu')) return; else if (e.key === 'ArrowRight') turn(1); else if (e.key === 'ArrowLeft') turn(-1); });

  // ---- Menu ------------------------------------------------------------------------------------------------------------------------
  const M = $('menu'), item = (t, f) => el('button', { onclick: f }, t), jump = f => () => { menu(false); f(); };
  M.append(el('div', {}, ...all.slice(1).map((p, k) => item(p.about ? 'About and contact' : p.title, jump(() => plain ? $('piece-' + p.id).scrollIntoView() : go(link(k + 1)))))));
  const motion = item('', () => { still = !still; keep.set('still', still ? 'yes' : 'no'); motion.textContent = still ? 'Turn motion on' : 'Turn motion off'; book?.run(); }), page = item('See as a page', jump(() => plain ? toBook() : toPage())); motion.textContent = still ? 'Turn motion on' : 'Turn motion off'; M.append(el('div', { class: 'ways' }, page, motion)); if (me.credit) M.append(el('p', {}, 'Design by ', el('a', { href: 'https://danielobeng.dev', target: '_blank', rel: 'noopener' }, 'Daniel Obeng')));
  function menu(v) { M.hidden = !v; $('menu-button').setAttribute('aria-expanded', v); if (v) M.querySelector('button').focus(); } $('menu-button').onclick = () => menu(M.hidden); addEventListener('pointerdown', e => { if (!M.hidden && !e.target.closest('#menu, #menu-button')) menu(false); }, true); M.addEventListener('focusout', e => { if (e.relatedTarget && !e.relatedTarget.closest('#menu, #menu-button')) menu(false); });

  // ---- The same writing as an ordinary page ----------------------------------------------------------------------------------------------
  function toPage() {
    plain = true; root.classList.add('plain', 'ready'); root.classList.remove('reading', 'night'); book?.pause(true); const P = $('page'); P.hidden = false; $('caption').hidden = $('sheet').hidden = true;
    if (!P.childNodes.length) P.append(el('header', {}, el('h1', {}, ...rows.map((r, i) => el('span', {}, r + (i < rows.length - 1 ? ' ' : '')))), me.intro && el('p', {}, me.intro)), ...all.slice(1).map((p, i) => el('article', { id: 'piece-' + p.id, style: `--table:${looks[i + 1]?.table || '#EE9DB6'};--ink:${looks[i + 1]?.ink || '#22306E'}` }, el('div', { class: 'head' }, el('h2', {}, p.title), about2(p) && el('p', {}, about2(p))), el('div', { class: 'words' + (p.verse ? ' verse' : '') }, ...words(p)))));
    page.textContent = 'Back to the book'; page.hidden = motion.hidden = !book; const [i] = read(location.hash); if (i) $('piece-' + all[i].id).scrollIntoView(); else scrollTo(0, 0);
  }
  function toBook() { plain = false; root.classList.remove('plain'); $('page').hidden = true; $('caption').hidden = $('sheet').hidden = false; page.textContent = 'See as a page'; book.pause(false); show({ focus: false }); }

  // ---- Start ----------------------------------------------------------------------------------------------------------------------------------
  async function begin() {
    try {
      const scenes = makeScenes(makePaper()), known = ['harbour', 'street', 'forest', 'mountain', 'garden']; looks = all.map((p, i) => { if (!p) return scenes.name(rows); const s = p.scene, own = s && typeof s === 'object' && list(s.pictures).length, key = p.about && !s ? 'letter' : known.includes(s) || s === 'letter' ? s : known[(i - 1) % known.length], look = own ? scenes.own({ ...s, pictures: list(s.pictures) }) : scenes[key](); return { ...look, line: String(p.line || '').split('|').map(t => t.trim()), reads: true }; });
      if (ask.has('page')) throw null; const q = ask.get('quality'); await Promise.race([document.fonts.load('40px Caprasimo'), new Promise(r => setTimeout(r, 2500))]);
      book = makeBook({ canvas: $('book'), pages: looks, name: rows, still: () => still, quality: q === null ? undefined : clamp(+q || 0), onTurn: i => go(link(i)), onRead: i => go(link(i) + '/read'), onPull: () => pulls(), onLost: () => { book = null; toPage(); } });
    } catch (error) { if (error) console.warn('This is the page version. ' + error.message); return toPage(); }
    const [first] = read(location.hash); root.style.setProperty('--table', looks[first].table); root.style.setProperty('--ink', looks[first].ink); await book.start(); if (ask.has('test')) window.BOOK = book; setTimeout(() => { if (!plain && book) { show({ focus: false, now: !!first || still }); root.classList.add('ready'); } }, first || still ? 0 : 420);
  }
  const clamp = v => Math.min(2, Math.max(0, v)); requestAnimationFrame(() => setTimeout(begin, 30));
})();
