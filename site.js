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
        seen.filter(e => !e.matches('.home, .join')).pop().style.display = 'none';
      }
    };
    let last = scrollY;
    addEventListener('scroll', () => {
      const y = scrollY, on = y > innerHeight && (y < last - 3 || (y < last + 3 && !bar.inert));
      if (on === bar.inert) { if (on) fit(); bar.inert = !on; bar.classList.toggle('on', on); document.documentElement.style.setProperty('--again', on ? bar.offsetHeight + 'px' : '0px'); }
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
  // in the library, the screen shows how the new list begins, also if the visitor chose a topic from far down the page or on a phone
  function begin(l) {
    const first = all('.shelf-part .entry').find(e => e.offsetHeight), top = $('main').getBoundingClientRect().top;
    if (!first) return;
    const by = top < 0 ? top : Math.min(first.getBoundingClientRect().bottom + 20 - innerHeight, l.getBoundingClientRect().top - 12);
    if (top < 0) scrollBy({ top: by, behavior: 'instant' });
    else if (by > 0) scrollBy({ top: by, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }
  lights.forEach(l => l.addEventListener('change', () => { follow(); if (shelf) begin(l); }));
  if (board) board.addEventListener('click', e => { if (e.target.matches('.back')) setTimeout(() => $('#all').focus({ preventScroll: true })); });
  if (/^[a-z]+$/.test(wish) && lights.length) { const l = pick(wish); if (l && board && !location.hash) board.scrollIntoView({ behavior: 'instant', block: 'center' }); }

  // Many people read their email in the browser, so a click on an email link opens nothing. Then the address and the text can be copied
  let box;
  const help = { en: 'No email opened?|Copy address|Copy text|Copied', ar: 'لم يُفتح شيء؟|نسخ العنوان|نسخ النص|تم النسخ', de: 'Hat sich nichts geöffnet?|Adresse kopieren|Text kopieren|Kopiert', es: '¿No se abre nada?|Copiar la dirección|Copiar el texto|Copiado', fa: 'چیزی باز نشد؟|کپی نشانی|کپی متن|کپی شد', fr: 'Rien ne s’ouvre ?|Copier l’adresse|Copier le texte|Copié', he: 'לא נפתח כלום?|העתקת הכתובת|העתקת הטקסט|הועתק', hi: 'कुछ नहीं खुला?|पता कॉपी करें|टेक्स्ट कॉपी करें|कॉपी हो गया', hr: 'Ništa se ne otvara?|Kopiraj adresu|Kopiraj tekst|Kopirano', it: 'Non si apre nulla?|Copia l’indirizzo|Copia il testo|Copiato', ja: '何も開かない場合|アドレスをコピー|文面をコピー|コピーしました', ko: '아무것도 열리지 않나요?|주소 복사|내용 복사|복사됨', nl: 'Gaat er niets open?|Adres kopiëren|Tekst kopiëren|Gekopieerd', pl: 'Nic się nie otwiera?|Kopiuj adres|Kopiuj tekst|Skopiowano', pt: 'Não abriu nada?|Copiar o endereço|Copiar o texto|Copiado', ru: 'Ничего не открылось?|Скопировать адрес|Скопировать текст|Скопировано', tr: 'Hiçbir şey açılmıyor mu?|Adresi kopyala|Metni kopyala|Kopyalandı', uk: 'Нічого не відкрилося?|Скопіювати адресу|Скопіювати текст|Скопійовано', ur: 'کچھ نہیں کھلا؟|پتہ کاپی کریں|متن کاپی کریں|کاپی ہو گیا', zh: '没有打开？|复制地址|复制正文|已复制' };
  const copy = async text => {
    try { await navigator.clipboard.writeText(text); }
    catch (e) { const t = make('textarea'); t.value = text; t.style.cssText = 'position:fixed;opacity:0'; document.body.append(t); t.select(); document.execCommand('copy'); t.remove(); }
  };
  addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href^="mailto:"]'); if (!a) return;
    const [ask, address, words, done] = (help[document.documentElement.lang.slice(0, 2)] || help.en).split('|'), [to, more = ''] = a.getAttribute('href').slice(7).split('?'), body = more.split('&').find(x => x.startsWith('body=')) || '';
    const button = (label, text) => { const b = make('button', label); b.type = 'button'; b.addEventListener('click', async () => { const had = document.activeElement; await copy(text); if (had === b) b.focus(); b.textContent = done; setTimeout(() => { b.textContent = label; }, 2500); }); return b; };
    if (box) box.remove();
    box = make('p', '', 'copy'); box.setAttribute('role', 'status');
    const place = a.closest('.acts, .links, p') || a;
    place.after(box);
    const parts = [make('span', ask)]; if (to) { const b = make('b', to); b.dir = 'ltr'; parts.push(b, button(address, to)); } if (body) parts.push(button(words, decodeURIComponent(body.slice(5)).replace(/\r/g, '')));
    setTimeout(() => box.append(...parts));
  });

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
    // Accents, signs and capital letters do not count, and U.S.A. is the same as USA
    const words = s => ' ' + s.toLowerCase().replace(/\b([a-z])\.(?=[a-z]\b)/g, '$1').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\p{L}]+/gu, ' ').trim() + ' ';
    const tell = $('.find .tell'), start = all('a[href^="mailto:"]').find(a => /start%20a%20group/.test(a.href)), places = all('.places [data-near]');
    // Towns that data-near does not mention. A town in two countries stands in both lines: then the visitor chooses
    const towns = {
      brussels: 'Antwerp, Antwerpen, Anvers, Ghent, Gent, Gand, Leuven, Louvain, Liège, Bruges, Brugge, Namur, Mons, Charleroi',
      canada: 'Calgary, Edmonton, Winnipeg, Saskatoon, Regina, Guelph, Sherbrooke, Kelowna, Pugwash',
      croatia: 'Split, Rijeka, Osijek, Zadar, Dubrovnik, Pula',
      france: 'Nantes, Nice, Rennes, Montpellier, Rouen, Reims, Dijon, Tours, Angers, Nancy, Metz, Clermont-Ferrand, Aix-en-Provence, Poitiers, Orléans, Caen, Brest, Besançon, Limoges, Saint-Étienne',
      germany: 'Dresden, Stuttgart, Düsseldorf, Dortmund, Essen, Bremen, Hannover, Hanover, Nürnberg, Nuremberg, Göttingen, Freiburg, Tübingen, Münster, Aachen, Karlsruhe, Mannheim, Jena, Halle, Potsdam, Kiel, Mainz, Marburg, Konstanz, Passau, Bamberg, Bayreuth, Augsburg, Regensburg, Würzburg, Darmstadt, Kassel, Hagen, Bielefeld, Bochum, Rostock, Erfurt, Weimar, Trier, Saarbrücken, Ulm, Chemnitz, Magdeburg, Giessen, Gießen',
      india: 'Hyderabad, Pune, Ahmedabad, Jaipur, Lucknow, Kanpur, Kochi, Varanasi, Bhopal, Chandigarh, Guwahati, Manipal, Sonipat',
      iran: 'Isfahan, Esfahan, Shiraz, Tabriz, Mashhad, Qom, Karaj, Ahvaz',
      israel: 'Beersheba, Beer Sheva, Rehovot, Herzliya',
      italy: 'Venice, Venezia, Genoa, Genova, Palermo, Catania, Bari, Padua, Padova, Trieste, Siena, Perugia, Pavia, Trento, Verona, Parma, Modena, Ferrara, Cagliari, Salerno, Lecce, Ancona, Udine, Brescia, Bergamo, Urbino',
      japan: 'Nagoya, Sapporo, Fukuoka, Sendai, Kobe, Yokohama, Tsukuba, Kanazawa, Okinawa, Niigata, Nara, 名古屋, 札幌, 福岡, 仙台, 神戸, 横浜, 沖縄',
      kazakhstan: 'Shymkent, Karaganda, Semey, Nur-Sultan, Шымкент, Караганда, Семей',
      netherlands: 'Groningen, Eindhoven, Maastricht, Nijmegen, Tilburg, Wageningen, Enschede, Twente, Breda, Arnhem, Haarlem, Middelburg',
      nigeria: 'Ibadan, Kano, Kaduna, Port Harcourt, Enugu, Ilorin, Zaria, Abeokuta, Owerri, Calabar, Nsukka, Ile-Ife, Akure',
      pakistan: 'Rawalpindi, Peshawar, Quetta, Faisalabad, Multan, Hyderabad',
      russia: 'Saint Petersburg, Kazan, Novosibirsk, Yekaterinburg, Tomsk, Nizhny Novgorod, Samara, Vladivostok, Dubna, Петербург, Казань, Новосибирск, Екатеринбург, Томск, Владивосток, Дубна',
      safrica: 'Durban, Stellenbosch, Bloemfontein, Port Elizabeth, Gqeberha, Potchefstroom, Harare, Bulawayo, Lusaka, Windhoek, Gaborone, Maputo, Lilongwe, Blantyre, Maseru',
      spain: 'Bilbao, Zaragoza, Málaga, Murcia, Palma, Santiago de Compostela, Vigo, Oviedo, Valladolid, Alicante, Pamplona, San Sebastián, Donostia, Girona, Tarragona, Cádiz',
      uganda: 'Entebbe, Gulu, Mbarara, Makerere, Mombasa, Kisumu, Eldoret, Dar es Salaam, Dodoma, Arusha, Kigali',
      uk: 'Cardiff, Belfast, Swansea, Liverpool, Sheffield, Nottingham, Newcastle, Southampton, Portsmouth, Brighton, Exeter, York, Durham, Warwick, Coventry, Leicester, Reading, Bath, Norwich, Aberdeen, Dundee, St Andrews, Stirling, Lancaster, Canterbury, Plymouth, Hull, Loughborough, Aberystwyth',
      usa: 'Philadelphia, Houston, Atlanta, Seattle, Austin, Dallas, Miami, Pittsburgh, Detroit, Minneapolis, Berkeley, Stanford, Princeton, New Haven, Ithaca, Ann Arbor, Phoenix, Baltimore, Cleveland, St Louis, New Orleans, Portland, Salt Lake City, Nashville, Cambridge, Birmingham, Hanover, Dartmouth' };
    // Regions, states and provinces. A region counts more than a town, so “Ontario, London” is in Canada
    const regions = {
      brussels: 'Flanders, Wallonia',
      canada: 'Ontario, Quebec, British Columbia, Alberta, Manitoba, Saskatchewan, Nova Scotia, New Brunswick, Newfoundland, Labrador, Prince Edward Island, Yukon, Nunavut, Northwest Territories',
      germany: 'Bavaria, Bayern, Saxony, Sachsen, Hesse, Hessen, Thuringia, Thüringen, Brandenburg, Baden-Württemberg, Nordrhein-Westfalen, Niedersachsen, Saarland, Rheinland-Pfalz, Schleswig-Holstein, Mecklenburg-Vorpommern',
      india: 'Kerala, Goa, Tamil Nadu, Karnataka, Maharashtra, Punjab, West Bengal, Gujarat, Rajasthan, Uttar Pradesh, Bihar, Telangana, Haryana, Assam',
      italy: 'Tuscany, Toscana, Sicily, Sicilia, Sardinia, Sardegna, Lombardy, Lombardia, Veneto, Piedmont, Piemonte',
      pakistan: 'Sindh, Punjab, Balochistan, Khyber Pakhtunkhwa',
      spain: 'Catalonia, Catalunya, Andalusia, Andalucía',
      usa: 'Alabama, Alaska, Arizona, Arkansas, California, Colorado, Connecticut, Delaware, Florida, Hawaii, Idaho, Illinois, Indiana, Iowa, Kansas, Kentucky, Louisiana, Maine, Maryland, Massachusetts, Michigan, Minnesota, Mississippi, Missouri, Montana, Nebraska, Nevada, New Hampshire, New Jersey, New Mexico, North Carolina, North Dakota, Ohio, Oklahoma, Oregon, Pennsylvania, Rhode Island, South Carolina, South Dakota, Tennessee, Texas, Utah, Vermont, Virginia, West Virginia, Wisconsin, Wyoming, New England' };
    // “London, ON” and “Cambridge, MA”: the two letters at the end stand for a state, a province or a country
    const short = { usa: 'AL AK AZ AR CA CO CT DE FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY DC', canada: 'AB BC MB NB NL NS NT NU ON PE QC SK YT' };
    const AU = 'NSW QLD VIC TAS ACT WA SA NT', australia = ['Sydney, Melbourne, Brisbane, Perth, Adelaide, Canberra, Hobart, Darwin', 'New South Wales, Queensland, Tasmania, South Australia, Western Australia, Northern Territory'];   // WA is also Washington
    // Large cities in countries without a group
    const elsewhere = 'Abidjan, Abu Dhabi, Accra, Addis Ababa, Algiers, Alger, Amman, Ankara, Antananarivo, Ashgabat, Asunción, Athens, Auckland, Baghdad, Baku, Bangkok, Basel, Beijing, Beirut, Belgrade, Bergen, Bern, Bishkek, Bogotá, Bratislava, Brasília, Bucharest, Budapest, Buenos Aires, Busan, Cairo, Caracas, Casablanca, Cebu, Chișinău, Colombo, Copenhagen, Dakar, Damascus, Dhaka, Dili, Doha, Douala, Dubai, Dublin, Dushanbe, Freetown, Geneva, Genève, Gdańsk, Guatemala City, Hanoi, Havana, Helsinki, Ho Chi Minh City, Hong Kong, Istanbul, Jakarta, Kabul, Kathmandu, Khartoum, Kingston Jamaica, Kinshasa, Kraków, Krakow, Kuala Lumpur, Kuwait City, Kyiv, Kiev, La Paz, Lausanne, Libreville, Lima, Lisbon, Lisboa, Ljubljana, Lomé, Luanda, Luxembourg City, Macau, Malmö, Managua, Manila, Medellín, Mexico City, Ciudad de México, Minsk, Mogadishu, Monrovia, Monterrey, Montevideo, Muscat, Odesa, Oslo, Panama City, Phnom Penh, Podgorica, Porto, Prague, Praha, Pristina, Pyongyang, Quito, Rabat, Reykjavik, Riga, Rio de Janeiro, Riyadh, San Salvador, Santiago, Santo Domingo, São Paulo, Sarajevo, Seoul, Shanghai, Shenzhen, Skopje, Sofia, Stockholm, Surabaya, Suva, Taipei, Tallinn, Tashkent, Tbilisi, Tegucigalpa, Thessaloniki, Tirana, Tripoli, Tunis, Ulaanbaatar, Uppsala, Vienna, Wien, Vientiane, Vilnius, Warsaw, Warszawa, Wellington, Wrocław, Yangon, Yaoundé, Yerevan, Yogyakarta, Zurich, Zürich';
    const alias = 'USA, U S A, US, U S, America, United States of America, UK, U K, Great Britain, Britain, England, Scotland, Wales, Northern Ireland, Holland, Nihon, Nippon, Bharat, Rossiya, East Africa, Southern Africa', aliases = { usa: 'U S A, U S, America', uk: 'U K' };
    // The browser knows the names of all countries in English and in the language of the visitor. First the countries of each group, then those without one
    const codes = { brussels: 'BE', canada: 'CA', croatia: 'HR', france: 'FR', germany: 'DE', india: 'IN', iran: 'IR', israel: 'IL', italy: 'IT', japan: 'JP', kazakhstan: 'KZ', netherlands: 'NL', nigeria: 'NG', pakistan: 'PK', russia: 'RU', safrica: 'ZA BW LS MW MZ NA SZ ZM ZW', spain: 'ES', uganda: 'UG KE RW TZ', uk: 'GB', usa: 'US' };
    const without = 'AD AE AF AG AL AM AO AR AT AU AZ BA BB BD BF BG BH BI BJ BN BO BR BS BT BY BZ CD CF CG CH CI CL CM CN CO CR CU CV CY CZ DJ DK DM DO DZ EC EE EG ER ET FI FJ FM GA GD GH GM GN GQ GR GT GW GY HN HT HU ID IE IQ IS JM JO KG KH KI KM KN KP KR KW LA LB LC LI LK LR LT LU LV LY MA MC MD ME MG MH MK ML MM MN MR MT MU MV MX MY NE NI NO NP NR NZ OM PA PE PG PH PL PS PT PW PY QA RO RS SA SB SC SD SE SG SI SK SL SM SN SO SR SS ST SV SY TD TG TH TJ TL TM TN TO TR TT TV TW UA UY UZ VA VC VE VN VU WS XK YE';
    const says = { brussels: 'A new group is starting in Brussels. ', safrica: 'A new group is starting for Southern Africa. ', uganda: 'ISYP lists a group for Uganda and East Africa. ' };
    // Each name has a level: a country (3) counts more than a region (2), and a region more than a town (1)
    let names;
    const load = () => {
      names = [];
      const lands = new Set(alias.split(',').map(words)), add = (name, place, level) => { const w = words(name); if (w.trim()) names.push([w, place, level === 1 && lands.has(w) ? 3 : level]); }, of = [];
      if (window.Intl && Intl.DisplayNames) new Set(['en', ...(navigator.languages || []), ...'de fr es it nl pl pt ru uk ar fa he hi ur ja ko zh tr hr'.split(' ')]).forEach(l => {
        try {
          const d = new Intl.DisplayNames([l], { type: 'region' });
          places.forEach(p => (codes[p.hash.slice(1)] || '').split(' ').forEach(c => { if (c) { of.push([d.of(c), p]); lands.add(words(d.of(c))); } }));
          if (l === 'en' || (navigator.languages || []).includes(l)) without.split(' ').forEach(c => of.push([d.of(c), null]));
        } catch (e) {}
      });
      places.forEach(p => { const k = p.hash.slice(1); (p.dataset.near + ', ' + (aliases[k] || '') + ', ' + (towns[k] || '')).split(',').forEach(n => add(n, p, 1)); (regions[k] || '').split(',').forEach(n => add(n, p, 2)); });
      [...australia, elsewhere].forEach((t, i) => t.split(',').forEach(n => add(n, null, i === 1 ? 2 : 1)));
      'Korea, Congo, Czech Republic, Ivory Coast, Burma, Turkey, Türkiye, Emirates, UAE, Palestine, Vatican, Bosnia, South America, Latin America, Central America'.split(',').forEach(n => add(n, null, 3));
      of.forEach(([n, p]) => add(n, p, 3));
    };
    // On a phone, the keyboard covers the lower part of the screen. Then the answer moves above it
    const lift = () => {
      const v = window.visualViewport; if (!v || document.activeElement !== country || v.height > innerHeight - 120) return;
      const by = Math.min(tell.getBoundingClientRect().bottom + 16 - v.offsetTop - v.height, country.getBoundingClientRect().top - v.offsetTop - 12);
      if (by > 0) scrollBy({ top: by, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    };
    // Enter follows the only link. An email or a choice between two countries only gets the focus
    country.addEventListener('keydown', e => {
      const a = tell.querySelectorAll('a'); if (e.key !== 'Enter' || !a.length) return;
      e.preventDefault(); country.blur(); if (a.length === 1 && !/^mailto:/.test(a[0].getAttribute('href'))) a[0].click(); else a[0].focus();
    });
    const at = p => p && p.hash.slice(1), both = (a, b) => a.filter(x => b.includes(x));
    // The groups that the letters at the end can mean, and null if they are also the code of a country without a group: ID is Idaho and Indonesia
    const ending = text => { const m = text.match(/,\s*([a-z]{2,3})\.?\s*$/i) || text.match(/\S\s+([A-Z]{2,3})\.?\s*$/); return m ? m[1].toUpperCase() : ''; };
    const letterCode = c => c ? [...places.filter(p => ((short[at(p)] || '') + ' ' + (codes[at(p)] || '')).split(' ').includes(c)), ...((without + ' ' + AU).split(' ').includes(c) ? [null] : [])] : [];
    // At each level the last name counts. Of two names at the same place, the longer one counts, so “New Mexico” is not Mexico
    function look(typed, text) {
      if (!names) load();
      const all = names.filter(([w]) => typed.includes(w)).map(([w, p, level]) => ({ from: typed.lastIndexOf(w), end: typed.lastIndexOf(w) + w.length, p, level })), full = all.filter(x => !all.some(y => y.from <= x.from && y.end >= x.end && y.end - y.from > x.end - x.from));
      const best = n => { const x = full.filter(y => y.level === n).sort((a, b) => b.end - a.end || a.from - b.from), top = x.filter(y => y.end === x[0].end).map(y => y.p); return [...new Set(top.some(Boolean) ? top.filter(Boolean) : top)]; };
      const end = ending(text), code = letterCode(end), levels = [best(3), best(2), best(1)];
      // The letters decide between towns of the same name. “Reading, PA” is in Pennsylvania, although most people know the other Reading
      if (code.length && !levels[0].length && !levels[1].length) {
        const x = both(levels[2], code), known = code.filter(Boolean), state = known.filter(p => (short[at(p)] || '').split(' ').includes(end));
        if (x.some(Boolean) || (x.length && (!state.length || AU.split(' ').includes(end)))) return x;
        if (x.length) return code;   // “Athens, GA” and “Tunis, TN” can mean two places, so the page asks
        return !levels[2].length || known.length > 1 || !known.length ? code : state.length ? state : levels[2];
      }
      const first = levels.find(x => x.length);
      if (first) return levels.reduce((a, b) => { const x = both(a, b); return x.length ? x : a; }, first);
      const begin = typed.trimEnd(), near = [...new Set(names.filter(([w]) => w.startsWith(begin)).map(x => x[1]))];
      return near.length === 1 && begin.length > 5 ? near : near.length ? [] : undefined;   // [] = the visitor is still typing, undefined = no such name
    }
    let later;
    country.addEventListener('input', () => {
      letters(); clearTimeout(later); if (box) box.remove();
      const typed = words(country.value), long = typed.trim().length, found = long < 2 ? [] : look(typed, country.value), groups = (found || []).filter(Boolean);
      const link = (text, href) => { const a = make('a', text); a.href = href; return a; };
      const show = (...parts) => { if (tell.textContent !== parts.map(p => p.textContent || p).join('')) { tell.replaceChildren(...parts); lift(); } };
      all('.world a').forEach(x => x.classList.toggle('here-is', groups.some(g => g.hash === x.hash)));
      if (groups.length === 1 && found.includes(null)) show(make('strong', 'Is this in ' + (at(groups[0]) === 'usa' ? 'the ' : '') + groups[0].textContent + '? '), link('Go to ' + groups[0].textContent, groups[0].getAttribute('href')), ' If not, we know of no group there yet. ', link('What you can do', '#missing'));   // “Tunis, TN”: Tennessee or Tunisia
      else if (groups.length === 1) {
        // On the page of the groups, the email is one click away. An entry with the class "first" is read before writing
        const id = at(groups[0]), mail = $('#' + id + ':not(.first) a[href^="mailto:"]'), go = mail && link(mail.textContent, mail.getAttribute('href'));
        if (go) go.className = 'go';
        show(...[make('strong', says[id] || 'There is a group. '), go, link(go ? 'About this group' : 'Go to ' + groups[0].textContent, groups[0].getAttribute('href'))].filter(Boolean));
      }
      else if (groups.length) show(make('strong', 'Which country do you mean? '), ...groups.flatMap((g, i) => [i ? ' or ' : '', link(g.textContent, g.getAttribute('href'))]).filter(Boolean));
      else if (found && found.length) show(make('strong', 'We know of no group there yet. You can take part on your own or start the first group. '), link('What you can do', (start ? '' : 'groups.html') + '#missing'));
      else if (found || long < (/[\u0400-\uffff]/.test(typed) ? 2 : 3)) tell.replaceChildren();
      else { tell.replaceChildren(); later = setTimeout(() => show(make('strong', 'We could not match this place. Choose a country from the list or ask ISYP for an introduction. '), link('Write to ISYP', 'mailto:office@isyp.org?subject=' + encodeURIComponent('Is there a group near me?') + '&body=' + encodeURIComponent('Hello,\r\n\r\nI live in ' + country.value.trim() + '. Is there a Student/Young Pugwash group near me?\r\n\r\nThank you'))), 600); }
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
