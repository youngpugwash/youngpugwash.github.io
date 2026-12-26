/* The two pages with stories. The visitor chooses one of two answers, then the light goes on.
   Without this file every story opens with "Turn on the light".
   The answers stay in this browser tab. Only the link for a friend has them, after the "#". */
(function () {
  const $ = (s, e) => (e || document).querySelector(s), all = (s, e) => [...(e || document).querySelectorAll(s)];
  const make = (tag, text, name) => { const e = document.createElement(tag); if (text) e.textContent = text; if (name) e.className = name; return e; };
  const end = $('#decisions'), calm = matchMedia('(prefers-reduced-motion: reduce)');
  if (!end) return;
  const stories = all('.tale').map(tale => {
    const box = $('details', tale), words = box.dataset.choose.split('|');
    return { id: tale.id, tale, box, words, they: words.indexOf(box.dataset.they), hour: $('time', tale).textContent, place: $('h2 span', tale).textContent, mine: -1, friend: -1 };
  });
  const said = make('p', '', 'hide'); said.setAttribute('role', 'status'); end.after(said);
  const code = who => stories.map(s => s[who] + 1).join(''), good = s => s.length === stories.length && /^[012]*[12][012]*$/.test(s);
  // the link of a friend: #friend=... and, on the way back, also your own answers: &you=...
  const link = new URLSearchParams(location.hash.slice(1)), friend = link.get('friend') || '', you = link.get('you') || '', asked = good(friend), back = asked && good(you);
  const low = s => s[0].toLowerCase() + s.slice(1), word = n => ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'][n] || String(n);

  // two windows below each question
  stories.forEach(s => {
    const ask = $('h3', s.tale), two = make('div', '', 'two' + (s.words.join('').length > 8 ? ' long' : ''));
    ask.id = 'ask-' + s.id;
    two.setAttribute('role', 'group'); two.setAttribute('aria-labelledby', ask.id);
    s.panes = s.words.map((w, i) => {
      const b = make('button', w); b.type = 'button'; b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', () => { choose(s, i); see(s, calm.matches ? 'instant' : 'smooth'); });
      two.append(b); return b;
    });
    s.box.before(two); s.tale.classList.add('asks');
    // "Turn off the light" takes the answer back
    s.box.addEventListener('toggle', () => { if (!s.box.open && s.mine > -1) { s.mine = -1; show(); } });
  });

  function choose(s, i) {
    s.mine = i; s.box.open = true; show();
    said.textContent = $('.short', s.tale).textContent + (s.friend < 0 ? '' : s.friend === i ? ' Your friend chose the same.' : ' Your friend chose ' + low(s.words[s.friend]) + '.');
  }
  // the reader sees the question, both windows and the answer, on a high screen also the picture
  function see(s, behavior) {
    const short = $('.short', s.tale).getBoundingClientRect(), ask = $('h3', s.tale).getBoundingClientRect();
    const down = Math.min(short.bottom - innerHeight + 56, ask.top - 24);
    if (down > 0 || behavior === 'instant') scrollBy({ top: down, behavior });
  }

  function show() {
    const done = stories.filter(s => s.mine > -1), same = done.filter(s => s.mine === s.they).length, n = stories.length, other = done.filter(s => s.friend > -1), apart = other.filter(s => s.friend !== s.mine);
    stories.forEach(s => s.panes.forEach((b, i) => {
      b.setAttribute('aria-pressed', String(s.mine === i));
      b.textContent = s.words[i];
      if (s.mine > -1 && s.friend > -1) { const who = [s.mine === i && 'You', s.friend === i && (s.mine === i ? 'your friend' : 'Your friend')].filter(Boolean).join(' and '); if (who) b.append(make('small', who)); }
    }));
    end.hidden = !done.length;
    $('.count').textContent = 'You have answered ' + (done.length < n ? word(done.length) + ' of ' + word(n) : 'all ' + word(n)) + ' questions. ' + (done.length === 1 ? 'Your answer was ' + (same ? 'the same as' : 'different from what happened') + (same ? ' in the story.' : '.') : same === 0 ? 'No answer was the same as in the story.' : (word(same)[0].toUpperCase() + word(same).slice(1)) + (same === 1 ? ' answer was' : ' answers were') + ' the same as in the story.');
    $('.mine').replaceChildren(...stories.map(s => {
      const li = make('li', '', s.id), a = make('a'); a.href = '#' + s.id;
      a.append(make('b', s.hour), make('span', s.mine < 0 ? 'Not yet' : 'You: ' + low(s.words[s.mine])));
      if (s.mine > -1 && s.friend > -1) a.append(make('span', 'Friend: ' + low(s.words[s.friend])));
      li.classList.toggle('on', s.mine > -1); li.classList.toggle('apart', apart.includes(s)); li.append(a); return li;
    }));
    if (other.length) {
      const p = $('.friend');
      if (!apart.length) p.textContent = 'You and your friend agree' + (other.length < n ? ' so far. ' : ' about everything. ') + 'Ask somebody else too.';
      else {
        p.replaceChildren('You and your friend disagree about ' + (apart.length === 1 ? 'one story: ' : word(apart.length) + ' stories: '));
        apart.forEach((s, i) => { const a = make('a', s.hour); a.href = '#' + s.id; p.append(i ? (i === apart.length - 1 ? ' and ' : ', ') : '', a); });
        p.append('. Talk about ' + (apart.length === 1 ? 'it.' : 'them.'));
      }
      $('.decisions .go').textContent = back ? 'Ask another friend' : 'Send your answers back';
    }
    const next = stories.find(s => s.mine < 0), link = $('.next');
    link.hidden = !next; if (next) { link.href = '#' + next.id; link.textContent = 'Next question: ' + next.hour + ', ' + next.place; }
    try { history.replaceState(Object.assign({}, history.state, { answers: code('mine') }), ''); } catch (e) {}
  }

  // the link for a friend leads to the website, also from a copy of this page
  $('.decisions .go').addEventListener('click', async () => {
    const page = location.pathname.split('/').pop() || 'nights.html', site = $('meta[property="og:image"]').content;
    const reply = asked && !back, tell = $('.copied'), text = reply ? 'I have answered too. See where we disagree.' : 'I have decided. What would you do?';
    const url = new URL('../' + (/\.html$/.test(page) ? page : page + '.html'), site).href + '#friend=' + code('mine') + (reply ? '&you=' + code('friend') : '');
    if (navigator.share) try { await navigator.share({ title: document.title.split(' | ')[0], text, url }); return; } catch (e) { if (e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(text + ' ' + url); tell.textContent = 'The link is copied. Paste it into a message.'; }
    catch (e) { const f = make('input'); f.readOnly = true; f.value = url; f.setAttribute('aria-label', 'The link for your friend'); tell.replaceChildren('Copy this link: ', f); f.select(); }
  });

  const before = (history.state || {}).answers || '', now = (location.search.match(/^\?([ab])$/) || [])[1], here = stories.find(s => '#' + s.id === location.hash);
  const fill = (who, s) => stories.forEach((x, i) => { x[who] = +s[i] - 1; if (who === 'mine' && x.mine > -1) x.box.open = true; });
  if (good(before)) fill('mine', before); else if (back) fill('mine', you);
  if (asked) {
    fill('friend', friend);
    const note = make('p', back ? 'Your friend has answered too. ' : 'A friend has already decided. Now it is your turn. After each answer, you see what your friend chose.', 'turn');
    if (back) { const a = make('a', 'See where you disagree'); a.href = '#decisions'; note.append(a); }
    $('.intro .lead').after(note);
  }
  // a visitor who has chosen on the first page sees the answer at once
  if (now && here) {
    choose(here, now === 'a' ? 0 : 1);
    try { history.replaceState(history.state, '', location.pathname + location.hash); } catch (e) {}
    document.fonts.ready.then(() => requestAnimationFrame(() => see(here, 'instant')));
  } else if (stories.some(s => s.mine > -1)) {
    show();
    if (back) document.fonts.ready.then(() => requestAnimationFrame(() => end.scrollIntoView({ block: 'start', behavior: 'instant' })));
  }
})();
