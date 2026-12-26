/* Young Pugwash. The visitor chooses one light and the page follows it.
   Without this file the pages still work. It does not store or send any data. */
(function () {
  const $ = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)];
  const lights = all('input[name="light"]'), what = $('#what'), chosen = $('#chosen'), read = $('#about-what'), yours = $('.yours'), country = $('#country'), ask = $('.ask'), asks = $('.ask span');
  const texts = [what, chosen, read].filter(Boolean), first = texts.map(e => e.textContent), mails = all('a[href^="mailto:"]').map(a => [a, a.href]), home = !!what, front = !!$('.hello');
  const allOn = ($('label[for="all"]') || {}).textContent || 'All lights on';   // in the language of the page
  const big = t => t[0].toUpperCase() + t.slice(1), now = new Date();
  let question = asks && asks.textContent;

  // events that are over
  all('[data-until]').forEach(e => {
    if (now < new Date(e.dataset.until + 'T23:59:59')) return;
    if (e.matches('li')) e.remove(); else e.classList.add('over');
  });
  if (home && !$('.events article:not(.over)')) $('.events h2').textContent = 'Last event';

  // the menu comes back when a visitor scrolls up
  const menu = $('nav');
  if (menu && 'inert' in menu) {
    const bar = document.createElement('div'), top = document.createElement('a'), icon = new Image();
    icon.src = 'images/icon.svg'; icon.alt = 'Young Pugwash'; icon.width = icon.height = 30;
    top.className = 'top-link'; top.href = front ? '#' : 'index.html'; top.append(icon);
    bar.className = 'bar'; bar.setAttribute('role', 'navigation'); bar.setAttribute('aria-label', 'Menu, again'); bar.inert = true;
    bar.append(top, ...[...menu.querySelectorAll(':scope > a:not(.home)')].map(a => a.cloneNode(true)));
    document.body.append(bar);
    let last = scrollY;
    addEventListener('scroll', () => {
      const y = scrollY, on = y > innerHeight && (y < last - 3 || (y < last + 3 && !bar.inert));
      if (on === bar.inert) { bar.inert = !on; bar.classList.toggle('on', on); }
      if (Math.abs(y - last) > 3) last = y;
    }, { passive: true });
  }

  // the languages: close the window with Escape or with a click somewhere else
  const tongue = $('.tongue');
  if (tongue) {
    addEventListener('click', e => { if (!tongue.contains(e.target)) tongue.open = false; });
    addEventListener('keydown', e => { if (e.key === 'Escape' && tongue.open) { tongue.open = false; tongue.querySelector('summary').focus(); } });
  }
  // a visitor whose browser speaks another language sees one quiet link to it
  const hello = { ar: 'هذه الصفحة بالعربية', de: 'Diese Seite auf Deutsch', es: 'Esta página en español', fr: 'Cette page en français', it: 'Questa pagina in italiano', ja: 'このページを日本語で読む', ko: '이 페이지를 한국어로 보기', nl: 'Deze pagina in het Nederlands', pl: 'Ta strona po polsku', pt: 'Esta página em português', ru: 'Эта страница по-русски', zh: '本页中文版' };
  const mine = (navigator.languages || [navigator.language || '']).map(l => l.slice(0, 2).toLowerCase()).find(l => l === 'en' || hello[l]), line = $('.hello .in');
  if (line && mine && mine !== 'en' && document.documentElement.lang === 'en') {
    const a = document.createElement('a'); a.href = mine + '.html'; a.lang = a.hreflang = mine; a.className = 'mother'; a.textContent = hello[mine]; if (mine === 'ar') a.dir = 'rtl'; line.append(a);
  }

  // tonight's story: a different one every day. On the date of a story, the page shows this story.
  const cards = all('.tonight .card'), two = n => String(n).padStart(2, '0'), date = two(now.getMonth() + 1) + '-' + two(now.getDate());
  const today = cards.find(c => c.dataset.day === date) || cards[Math.floor((now - now.getTimezoneOffset() * 6e4) / 864e5) % cards.length];
  function show(card, title) {
    cards.forEach(c => { c.hidden = c !== card; });
    if (card) { $('#tonight').textContent = title; card.prepend($('#tonight')); }
  }
  show(today, 'Tonight’s story');
  // arrive at the right place, even if the letters load late
  let moved = false;
  ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(e => addEventListener(e, () => { moved = true; }, { once: true, passive: true }));
  if (location.hash.length > 1 && document.fonts) document.fonts.ready.then(() => {
    const place = document.getElementById(location.hash.slice(1));
    if (place && !moved) place.scrollIntoView({ behavior: 'instant' });   // nights.js then shows the answer
  });
  // on the page of the stories: print all answers
  addEventListener('beforeprint', () => all('.tale details').forEach(d => { d.open = true; }));

  function follow() {
    const light = lights.find(l => l.checked), on = light && light.id !== 'all', say = on ? light.value : '', many = /s$/.test(say);
    texts.forEach((e, i) => { e.textContent = first[i]; });
    yours.textContent = '';
    show(on ? cards.find(c => c.matches('.new.' + light.id)) || cards.find(c => c.matches('.' + light.id)) : today, on ? 'A true story about ' + say : 'Tonight’s story');
    if (asks) { asks.textContent = on ? allOn : question; if (on) ask.setAttribute('role', 'button'); else ask.removeAttribute('role'); }
    if (on) {
      if (home) {
        what.textContent = say + (many ? ' mean' : ' means');
        read.textContent = say;
        chosen.textContent = 'You chose ' + say + '. Write to the group near you. Your email is ready.';
      }
      const name = document.createElement('b'), back = document.createElement('button');
      name.className = light.id; name.textContent = big(say);
      back.type = 'button'; back.textContent = allOn; back.onclick = () => choose('all', true);
      yours.append(name, back);
    }
    // the ready-made email says what keeps the visitor awake, and where
    mails.forEach(([a, href]) => {
      let h = href;
      if (on) h = h.replace('awake%3A%20', 'awake%3A%20' + encodeURIComponent(say));
      if (country && country.value.trim()) h = h.replace('city%3A%20', 'city%3A%20' + encodeURIComponent(country.value.trim()));
      a.href = h;
    });
    // the light goes with the visitor from one page to the other
    all('a[href^="index.html"], a[href^="library.html"], .tongue a').forEach(a => { const [p, hash] = a.getAttribute('href').split('#'); a.setAttribute('href', p.split('?')[0] + (on ? '?' + light.id : '') + (hash ? '#' + hash : '')); });
    // an address for each subject, for example ?space
    try { history.replaceState(null, '', (on ? '?' + light.id : location.pathname) + location.hash); } catch (e) {}
  }
  function choose(id, back) {
    const l = lights.find(x => x.id === id);
    if (!l) return;
    l.checked = true; follow();
    if (back) l.focus({ preventScroll: true });
  }
  lights.forEach(l => l.addEventListener('change', follow));
  // the letters with a window in the name are switches too: touch one, touch it again for all lights
  all('.touch').forEach(t => {
    const own = all('.village .l.' + t.dataset.light), box = $('.village');
    t.addEventListener('mouseenter', () => { box.classList.add('over'); own.forEach(l => l.classList.add('now')); });
    t.addEventListener('mouseleave', () => { box.classList.remove('over'); own.forEach(l => l.classList.remove('now')); });
    t.addEventListener('click', () => choose(document.getElementById(t.dataset.light).checked ? 'all' : t.dataset.light));
  });
  if (home) {
    // the second link in the first screen: to the eight windows, or back to all lights
    ask.addEventListener('click', e => { if (ask.getAttribute('role')) { e.preventDefault(); choose('all'); } });
    ask.addEventListener('keydown', e => { if (e.key === ' ' && ask.getAttribute('role')) { e.preventDefault(); choose('all'); } });
    const words = s => ' ' + s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\p{L}]+/gu, ' ').trim() + ' ';
    country.addEventListener('input', () => {
      country.style.setProperty('--n', Math.max(12, country.value.length)); follow();
      // is there a group already? Then show the way to its window
      const typed = words(country.value), group = all('[data-near]').find(li => li.dataset.near.split(',').some(w => typed.includes(words(w)) || (typed.length > 5 && words(w).startsWith(typed.trimEnd())))), near = $('.start .near');
      all('.world a').forEach(x => x.classList.toggle('here', !!group && x.hash === '#' + group.id));
      $('.start').classList.toggle('known', !!group);
      if (!group) near.textContent = '';
      else if (near.dataset.group !== group.id || !near.textContent) {
        const b = document.createElement('strong'), a = document.createElement('a');
        b.textContent = 'There is already a light. '; a.href = '#' + group.id; a.textContent = 'Go to ' + group.querySelector('h3').textContent;
        near.dataset.group = group.id; near.replaceChildren(b, a);
      }
    });
    // late at night the page asks a little more personally
    const h = now.getHours();
    if (h > 21 || h < 5) question = asks.textContent = ask.dataset.all = 'It is ' + now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + '. What keeps you awake?';
  }
  // the wall of clocks: the time in each city. At night the clock is lit.
  document.documentElement.classList.add('js');
  all('.dial').forEach(d => { d.append(document.createElement('i')); d.nextElementSibling.append(document.createElement('time')); });
  function tick() {
    const t = new Date();
    all('.dial').forEach(d => {
      let s; try { s = t.toLocaleTimeString('en-GB', { timeZone: d.dataset.zone, hour: '2-digit', minute: '2-digit' }); } catch (e) { return; }
      const [h, m] = s.split(':').map(Number);
      d.style.setProperty('--h', (h % 12 * 30 + m / 2) + 'deg'); d.style.setProperty('--m', m * 6 + 'deg');
      d.classList.toggle('lamp-on', h < 6 || h > 19); d.classList.toggle('low-sun', h === 6 || h === 7 || h === 18 || h === 19);
      d.nextElementSibling.lastChild.textContent = s;
    });
  }
  if ($('.dial')) { tick(); setInterval(tick, 15000); }
  // the clock on the table shows the time of the visitor
  all('.clock').forEach(c => {
    c.querySelector('.hour').setAttribute('transform', 'rotate(' + (now.getHours() % 12 * 30 + now.getMinutes() / 2) + ' 48 56)');
    c.querySelector('.minute').setAttribute('transform', 'rotate(' + now.getMinutes() * 6 + ' 48 56)');
  });
  const wish = location.search.slice(1).split('&')[0];
  if (lights.length) choose(wish);
  else if (/^[a-z]+$/.test(wish) && !location.hash) { const s = $('article#' + wish); if (s) s.scrollIntoView({ behavior: 'instant' }); }
})();
