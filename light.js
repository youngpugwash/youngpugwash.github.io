/* Young Pugwash Europe. The visitor chooses one light and the page follows it.
   Without this file the pages still work. It stores nothing and sends nothing. */
(function () {
  const $ = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)];
  const lights = all('input[name="light"]'), what = $('#what'), chosen = $('#chosen'), talks = $('#talks'), read = $('#about-what'), yours = $('.yours'), country = $('#country'), ask = $('.ask'), asks = $('.ask span');
  const texts = [what, chosen, talks, read].filter(Boolean), first = texts.map(e => e.textContent), mails = all('a[href^="mailto:"]').map(a => [a, a.href]), home = !!what;
  const big = t => t[0].toUpperCase() + t.slice(1), now = new Date();
  let question = asks && asks.textContent;

  // events that are over
  all('[data-until]').forEach(e => {
    if (now < new Date(e.dataset.until + 'T23:59:59')) return;
    if (e.matches('li')) e.remove(); else e.classList.add('over');
  });
  if (home && !$('.events article:not(.over)')) $('.events h2').textContent = 'Last event';

  function follow() {
    const light = lights.find(l => l.checked), on = light && light.id !== 'all', say = on ? light.value : '', many = /s$/.test(say);
    texts.forEach((e, i) => { e.textContent = first[i]; });
    yours.textContent = '';
    if (asks) { asks.textContent = on ? 'All lights on' : question; if (on) ask.setAttribute('role', 'button'); else ask.removeAttribute('role'); }
    if (on) {
      if (home) {
        const n = +($('.street .' + light.id + ' b') || {}).textContent;
        what.textContent = say + (many ? ' mean' : ' means');
        read.textContent = say;
        chosen.textContent = 'You chose ' + say + '. Write to the group near you. Your email is ready.';
        talks.textContent = n === 0 ? big(say) + ' is still dark. Yours can be the first talk.' : n === 1 ? 'One talk was about ' + say + '.' : n + ' talks were about ' + say + '.';
      }
      const name = document.createElement('b'), back = document.createElement('button');
      name.className = light.id; name.textContent = big(say);
      back.type = 'button'; back.textContent = 'All lights on'; back.onclick = () => choose('all', true);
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
    all('a[href^="index.html"], a[href^="links.html"]').forEach(a => { const [p, hash] = a.getAttribute('href').split('#'); a.setAttribute('href', p.split('?')[0] + (on ? '?' + light.id : '') + (hash ? '#' + hash : '')); });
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
    country.addEventListener('input', () => { country.style.setProperty('--n', Math.max(12, country.value.length)); follow(); });
    // late at night the page asks a little more personally
    const h = now.getHours();
    if (h > 21 || h < 5) question = asks.textContent = ask.dataset.all = 'It is ' + now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + '. What keeps you awake?';
  }
  // the clock on the table shows the time of the visitor
  all('.clock').forEach(c => {
    c.querySelector('.hour').setAttribute('transform', 'rotate(' + (now.getHours() % 12 * 30 + now.getMinutes() / 2) + ' 48 56)');
    c.querySelector('.minute').setAttribute('transform', 'rotate(' + now.getMinutes() * 6 + ' 48 56)');
  });
  choose(location.search.slice(1).split('&')[0]);
})();
