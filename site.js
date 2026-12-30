/* Young Pugwash. Small helpers for all pages.
   Without this file the pages still work. It does not store or send any data. */
(function () {
  const $ = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)];
  const now = new Date(), wish = location.search.slice(1).split('&')[0], make = (tag, text, name) => { const e = document.createElement(tag); if (text) e.textContent = text; if (name) e.className = name; return e; };
  document.documentElement.classList.add('js');

  // addresses from the first version of the website still work
  if ($('.home:not(.short)')) {
    const moved = { talk: 'about.html#rules', who: 'about.html#who', do: 'groups.html#do', post: '#start', teacher: '#start', expert: '#start', official: '#start', journalist: '#start', funder: '#start', organiser: '#start', way: '#start', cities: 'events.html#governments', 'start-a-group': 'groups.html#start' }, old = location.hash.slice(1);
    if (moved[old]) { location.replace(moved[old]); if (moved[old][0] !== '#') return; }
    else if (old && !document.getElementById(old) && /^(brussels|canada|croatia|france|germany|india|iran|israel|italy|japan|kazakhstan|netherlands|nigeria|pakistan|russia|safrica|spain|uganda|uk|usa)$/.test(old)) { location.replace('groups.html#' + old); return; }
  }

  // events that are over disappear, and an empty list disappears too. data-until: the last day of a text. data-from: its first day.
  // A deadline has its own data-until inside the event, so that the event stays when the deadline is over.
  all('[data-from]').forEach(e => { e.hidden = now < new Date(e.dataset.from + 'T00:00:00'); });
  // An event with an address of its own (id) moves to the list of past events, so that links from calendars and messages still find it.
  const past = $('#past .dates');
  all('[data-until]').forEach(e => {
    if (now <= new Date(e.dataset.until + 'T23:59:59')) return;
    if (past && e.id && e.matches('.dates > li')) { e.className = ''; past.append(e); } else e.remove();
  });
  if (past && past.children.length) {
    const day = li => li.querySelector('time').dateTime;
    [...past.children].sort((a, b) => day(b).localeCompare(day(a))).forEach(li => past.append(li));
    past.closest('section').hidden = false;
    const wanted = document.getElementById(location.hash.slice(1));
    if (wanted && past.contains(wanted)) wanted.scrollIntoView();
  }
  all('.soon').forEach(box => { if (!box.querySelector('li')) box.remove(); });
  all('.dates').filter(list => !list.querySelector('li')).forEach(list => {
    const part = list.closest('section'), none = part.querySelector('.none');
    if (none) { none.hidden = false; list.remove(); part.querySelectorAll('[href$=".ics"]').forEach(a => a.remove()); }
    else { all('[href="#' + part.id + '"]').forEach(a => a.remove()); part.remove(); }
  });

  // the menu comes back when a visitor scrolls up
  const menu = $('.bar nav'), brand = $('.brand');
  if (menu && 'inert' in menu) {
    const bar = make('div', '', 'again'), home = make('a', '', 'home');
    home.href = brand.getAttribute('href'); home.setAttribute('aria-label', 'Young Pugwash'); home.innerHTML = brand.innerHTML;
    bar.setAttribute('role', 'navigation'); bar.setAttribute('aria-label', 'Menu, again'); bar.inert = true;
    bar.append(home, ...[...menu.children].map(a => a.cloneNode(true)));
    document.body.append(bar);
    // on a narrow phone, the words become smaller until they fit. Below 14 pixels, the last word goes: it is still in the menu at the top and in the footer
    const px = parseFloat, fit = () => {
      const items = [...bar.children]; bar.style.fontSize = ''; items.forEach(e => { e.style.display = ''; });
      for (;;) {
        const s = getComputedStyle(bar), seen = items.filter(e => e.getBoundingClientRect().width), [sign, ...words] = seen.map(e => e.getBoundingClientRect().width);
        const room = bar.clientWidth - px(s.paddingLeft) - px(s.paddingRight) - sign - words.length * px(s.columnGap), need = words.reduce((a, b) => a + b, 0);
        if (need <= room) return;
        const size = px(s.fontSize) * room / need * .99;
        if (size >= 14 || words.length < 4) { bar.style.fontSize = size + 'px'; return; }
        seen.pop().style.display = 'none';
      }
    };
    let last = scrollY;
    addEventListener('scroll', () => {
      const y = scrollY, on = y > innerHeight && (y < last - 3 || (y < last + 3 && !bar.inert));
      if (on === bar.inert) { if (on) fit(); bar.inert = !on; bar.classList.toggle('on', on); }
      if (Math.abs(y - last) > 3) last = y;
    }, { passive: true });
  }

  // Start here: one line is open. On a wide screen, the open line cannot be closed, because its text stands beside the list
  const lines = all('.pick details'), wide = matchMedia('(min-width: 62rem)');
  lines.forEach(d => {
    d.addEventListener('toggle', () => { if (d.open && d.hasAttribute('name')) lines.forEach(o => { if (o !== d) o.open = false; }); });
    d.firstElementChild.addEventListener('click', e => { if (wide.matches && d.open) e.preventDefault(); });
  });

  // the languages: close the window with Escape or with a click somewhere else
  const tongue = $('.tongue');
  if (tongue) {
    addEventListener('click', e => { if (!tongue.contains(e.target)) tongue.open = false; });
    addEventListener('keydown', e => { if (e.key === 'Escape' && tongue.open) { tongue.open = false; tongue.querySelector('summary').focus(); } });
  }
  // a visitor whose browser speaks another language sees one link to it
  const hello = { ar: 'هذه الصفحة بالعربية', de: 'Diese Seite auf Deutsch', es: 'Esta página en español', fa: 'این صفحه به فارسی', fr: 'Cette page en français', he: 'הדף הזה בעברית', hi: 'यह पेज हिन्दी में', hr: 'Ova stranica na hrvatskom', it: 'Questa pagina in italiano', ja: 'このページを日本語で読む', ko: '이 페이지를 한국어로 보기', nl: 'Deze pagina in het Nederlands', pl: 'Ta strona po polsku', pt: 'Esta página em português', ru: 'Эта страница по-русски', tr: 'Bu sayfa Türkçe', uk: 'Ця сторінка українською', ur: 'یہ صفحہ اردو میں', zh: '本页中文版' };
  const mine = (navigator.languages || [navigator.language || '']).map(l => l.slice(0, 2).toLowerCase()).map(l => l === 'iw' ? 'he' : l).find(l => l === 'en' || hello[l]), line = $('.sea .acts');
  if (line && mine && mine !== 'en' && document.documentElement.lang === 'en') {
    const a = make('a', hello[mine], 'mother'); a.href = mine + '.html'; a.lang = a.hreflang = mine; if (/^(ar|fa|he|ur)$/.test(mine)) a.dir = 'rtl'; line.append(a);
  }

  // tonight's story: a different one every day. On the date of a story, the page shows this story.
  const cards = all('.tonight .card'), two = n => String(n).padStart(2, '0'), date = two(now.getMonth() + 1) + '-' + two(now.getDate());
  if (cards.length) {
    const today = cards.find(c => c.dataset.day === date) || cards[Math.floor((now - now.getTimezoneOffset() * 6e4) / 864e5) % cards.length];
    cards.forEach(c => { c.hidden = c !== today; }); today.prepend($('#tonight'));
  }

  // eight topics: each one has its own address, for example ?space
  const lights = all('input[name="light"]'), board = $('.board'), shelf = $('.library');
  function pick(id) { const l = lights.find(x => x.id === id); if (l) { l.checked = true; follow(); } return l; }
  function follow() {
    const l = lights.find(x => x.checked), on = l && l.id !== 'all';
    if (shelf) { if (on) shelf.dataset.light = l.id; else delete shelf.dataset.light; }
    try { history.replaceState(history.state, '', (on ? '?' + l.id : location.pathname) + location.hash); } catch (e) {}
  }
  lights.forEach(l => l.addEventListener('change', follow));
  if (board) board.addEventListener('click', e => { if (e.target.matches('.back')) setTimeout(() => $('#all').focus({ preventScroll: true })); });
  if (/^[a-z]+$/.test(wish) && lights.length) { const l = pick(wish); if (l && board && !location.hash) board.scrollIntoView({ behavior: 'instant', block: 'center' }); }

  // on the page of the groups: the email already says what keeps the visitor awake, and where
  const say = { nuclear: 'nuclear weapons', ai: 'AI', biology: 'biology', chemistry: 'chemistry', cyber: 'cyber security', quantum: 'quantum technology', space: 'space', climate: 'climate change' }[wish];
  const country = $('#country'), mails = all('a[href^="mailto:"]').map(a => [a, a.getAttribute('href')]), chosen = $('#chosen');
  function letters() {
    mails.forEach(([a, h]) => {
      if (say) h = h.replace('interest%20me%3A%20', '$&' + encodeURIComponent(say)).replace('online%20or%20in%20person%3F', '$&%20I%20am%20interested%20in%20' + encodeURIComponent(say) + '.');
      if (country && country.value.trim()) h = h.replace('city%3A%20', 'city%3A%20' + encodeURIComponent(country.value.trim()));
      a.setAttribute('href', h);
    });
  }
  if (say && chosen) chosen.textContent = 'You chose ' + say + '. Your email to most groups already says so.';
  if (say) letters();
  if (country) {
    const words = s => ' ' + s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\p{L}]+/gu, ' ').trim() + ' ';
    const tell = $('.find .tell'), start = all('a[href^="mailto:"]').find(a => /start%20a%20group/.test(a.href)), places = all('.places [data-near]');
    country.addEventListener('input', () => {
      letters();
      const typed = words(country.value), hit = typed !== ' niger ' && places.find(a => a.dataset.near.split(',').some(w => typed.includes(words(w)) || (typed.length > 5 && words(w).startsWith(typed.trimEnd()))));
      all('.world a').forEach(x => x.classList.toggle('here-is', !!hit && x.hash === hit.hash));
      if (typed.trim().length < (/[\u0400-\uffff]/.test(typed) ? 2 : 3)) { tell.replaceChildren(); return; }
      const b = make('strong', hit ? /#(brussels|safrica)$/.test(hit.hash) ? 'A new group is starting. ' : 'There is a group. ' : 'There is no group yet. You can take part on your own or start the first group. '), a = make('a', hit ? 'Go to ' + hit.textContent : 'What you can do');
      a.href = hit ? hit.getAttribute('href') : (start ? '' : 'groups.html') + '#missing';
      if (tell.textContent !== b.textContent + a.textContent) tell.replaceChildren(b, a);
    });
  }

  // arrive at the right place, even if the letters load late
  let moved = false;
  ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(e => addEventListener(e, () => { moved = true; }, { once: true, passive: true }));
  if (location.hash.length > 1 && document.fonts) document.fonts.ready.then(() => {
    let place = null; try { place = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) {}
    if (place && !moved) place.scrollIntoView({ behavior: 'instant' });
  });
  // paper shows everything
  addEventListener('beforeprint', () => all('details:not(.tongue)').forEach(d => { d.removeAttribute('name'); d.open = true; }));
})();
