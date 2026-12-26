/* The poster and the logo. Everything stays in this browser. */
(function () {
  const $ = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)], SERIF = 'Literata, Georgia, serif', SANS = 'Sofia, system-ui, sans-serif';
  const load = src => new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
  const pics = Promise.all([load('images/sky-1957.svg'), load('images/lodge.svg')]);
  function flag(c, x, y, s, blue, white) { c.fillStyle = blue; c.fillRect(x, y, s, s); if (white) { c.fillStyle = white; c.fillRect(x + s / 3, y + s / 3, s / 3, s / 3); } else c.clearRect(x + s / 3, y + s / 3, s / 3, s / 3); }
  function space(c, em) { if ('letterSpacing' in c) c.letterSpacing = em; }
  // break a text into lines and find the largest size that fits
  function fit(c, text, w, h, font, max, min, lead) {
    for (let s = max; ; s -= 2) {
      c.font = font(s); const L = []; let l = '';
      for (const t of text.trim().split(/\s+/)) { const n = l ? l + ' ' + t : t; if (l && c.measureText(n).width > w) { L.push(l); l = t; } else l = n; }
      L.push(l);
      if (s <= min || (L.length * s * lead <= h && L.every(x => c.measureText(x).width <= w))) return { s, L };
    }
  }
  async function poster(canvas, W) {
    const [sky, lodge] = await pics, H = Math.round(W * 1.41429), c = canvas.getContext('2d'), u = W / 1080, m = 84 * u, right = document.dir === 'rtl';
    canvas.width = W; canvas.height = H;
    const g = c.createLinearGradient(0, 0, 0, H * .66); g.addColorStop(0, '#070C22'); g.addColorStop(1, '#090F28'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const top = H * .60, lh = W * 330 / 1440 * 1.32;
    if (sky) { c.globalAlpha = .85; c.drawImage(sky, -W * .62, top + lh * .5 - W * 2 * .375, W * 2, W * 2 * .375); c.globalAlpha = 1; }
    if (lodge) c.drawImage(lodge, W - W * 1.32, top, W * 1.32, lh);
    flag(c, m, m, 104 * u, '#2344A8', '#FFF');
    c.textBaseline = 'alphabetic'; c.fillStyle = '#FFF'; c.font = '600 ' + 44 * u + 'px ' + SERIF; space(c, '-0.015em');
    c.fillText('Young', m + 128 * u, m + 43 * u); c.fillText('Pugwash', m + 128 * u, m + 92 * u);
    const place = $('#group').value.trim(); space(c, '0px'); if (place) { c.font = '600 ' + 30 * u + 'px ' + SANS; c.fillStyle = '#BAC7E8'; c.fillText(place, m + 128 * u, m + 134 * u); }
    space(c, '-0.026em'); const ask = fit(c, $('#ask').value || ' ', W - 2 * m, H * .355, s => '500 ' + s + 'px ' + SERIF, 168 * u, 40 * u, 1.04);
    c.font = '500 ' + ask.s + 'px ' + SERIF; c.fillStyle = '#FFF'; let y = m + 250 * u + ask.s * .78; ask.L.forEach(l => { c.fillText(l, m - ask.s * .02, y); y += ask.s * 1.04; });
    y = top + lh + 74 * u; space(c, '-0.02em'); const day = fit(c, $('#day').value || ' ', W - 2 * m, 90 * u, s => '500 ' + s + 'px ' + SERIF, 74 * u, 30 * u, 1.1);
    c.font = '500 ' + day.s + 'px ' + SERIF; c.fillText(day.L.join(' '), m, y); y += 56 * u; space(c, '0px');
    c.font = '600 ' + 38 * u + 'px ' + SANS; c.fillText($('#where').value, m, y, W - 2 * m); y += 50 * u;
    c.font = '400 ' + 30 * u + 'px ' + SANS; c.fillStyle = '#BAC7E8'; c.fillText($('#note').value, m, y, W - 2 * m);
    c.font = '600 ' + 28 * u + 'px ' + SANS; c.fillStyle = '#FFF'; c.fillText('youngpugwash.github.io', m, H - m * .72);
    canvas.setAttribute('aria-label', 'Your poster: ' + [$('#ask'), $('#day'), $('#where'), $('#note')].map(e => e.value).join('. '));
  }
  const LOOK = { colour: ['#2344A8', '#FFF', '#0B1230'], night: ['#2344A8', '#FFF', '#FFF'], black: ['#000', '', '#000'] };
  function logo(canvas, word) {
    const c = canvas.getContext('2d'), [blue, white, ink] = LOOK[canvas.dataset.look], s = 420; c.clearRect(0, 0, canvas.width, canvas.height);
    flag(c, 50, 50, s, blue, white); c.textBaseline = 'alphabetic'; c.fillStyle = ink; space(c, '-0.02em'); c.font = '600 176px ' + SERIF;
    c.fillText('Young', 536, 172); c.fillText('Pugwash', 536, 342);
    space(c, '0px'); let z = 92; do { c.font = '600 ' + z + 'px ' + SANS; z -= 3; } while (c.measureText(word).width > 900 && z > 24); c.fillText(word, 541, 462);
  }
  const logos = () => all('.logos canvas').forEach(k => logo(k, $('#name').value.trim() || $('#name').placeholder));
  function save(canvas, name) { canvas.toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name.replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '').toLowerCase() + '.png'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 9e3); }, 'image/png'); }
  const draw = () => poster($('#post'), 1080);
  all('#poster input, #poster textarea').forEach(e => e.addEventListener('input', draw)); $('#name').addEventListener('input', logos);
  $('#from').addEventListener('change', e => { if (e.target.value) { $('#ask').value = e.target.value; draw(); } });
  $('#save-post').addEventListener('click', () => save($('#post'), 'poster ' + $('#ask').value.slice(0, 40)));
  $('#save-a4').addEventListener('click', async () => { const big = document.createElement('canvas'); await poster(big, 2480); save(big, 'poster a4 ' + $('#ask').value.slice(0, 40)); });
  all('.logos li').forEach(li => li.querySelector('button').addEventListener('click', () => save(li.querySelector('canvas'), 'young pugwash ' + ($('#name').value.trim() || 'your country') + ' ' + li.querySelector('canvas').dataset.look)));
  const q = new URLSearchParams(location.search); if (q.has('logo')) $('#logo').scrollIntoView({ behavior: 'instant' });
  const letters = ['500 80px Literata', '600 80px Literata', '400 30px Sofia', '600 30px Sofia'];
  Promise.all(letters.map(f => document.fonts.load(f, 'Young Pugwash 7 July: café Čapek'))).then(() => { draw(); logos(); });
  document.fonts.addEventListener('loadingdone', () => { draw(); logos(); });   // other alphabets load when somebody types them
})();
