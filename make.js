/* Poster and logo */
(function () {
  const $ = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)], SERIF = 'Literata, Georgia, serif', SANS = 'Sofia, system-ui, sans-serif';
  const load = src => new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
  const pics = Promise.all([load('assets/sky-1957.svg'), load('assets/lodge.svg')]);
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
  // what the visitor wrote. The day, the time and the place have no example text, so nobody prints an example by mistake
  const val = id => $('#' + id).value.trim(), LINK = /https?:\/\/[^\s<>"“”«»]+/i, SIGNUP = 'Online. You get the link when you sign up', NEED = { ask: 'question', day: 'day', time: 'time', where: 'place' }, missing = () => Object.keys(NEED).filter(id => !val(id));
  const when = () => [val('day') || 'Day', val('time') || 'time'].join(', ');
  // A poster is public, so it never shows what opens a meeting: an ID, a password or a number to dial in. These words come from the invitations of Zoom, Teams, Meet and Webex in the 20 languages of this website
  const SURE = ['(?:meeting|webinar|conference|event|zoom|teams)[\\s-]?(?:id|number|no|key)', 'pass\\s?code', 'pass\\s?word', 'pwd', 'access[\\s-]?(?:code|number)', 'host[\\s-]?key', 'dial[\\s-]?in', 'one[\\s-]tap(?:\\smobile)?',
    '(?:besprechungs|konferenz|webinar)[\\s-]?(?:id|nummer)', 'kenncode', 'kennwort', 'passwort', 'zugangs(?:code|daten)', 'zugriffscode', 'einwahl\\p{L}*', 'schnelleinwahl\\p{L}*',
    '(?:id|identifiant|num[ée]ro|n°) de (?:la )?r[ée]union', 'code secret', 'code d[’\'] ?acc[èe]s', 'mot de passe', 'id de (?:la )?reuni[óo]n', 'c[óo]digo de acceso', 'contrase[ñn]a', 'id (?:della )?riunione', 'codice (?:di |d[’\'])accesso',
    'id da reuni[ãa]o', 'senha(?: de acesso)?', 'c[óo]digo de acesso', 'palavra[\\s-]passe', 'vergader(?:ings)?[\\s-]?id', 'toegangscode', 'wachtwoord', '(?:identyfikator|id) spotkania', 'kod dost[ęe]pu', 'id sastanka', 'pristupn[ia] (?:kod|[šs]ifra)', 'lozinka', 'zaporka',
    'toplant[ıi] (?:kimli[ğg]i|no|numaras[ıi]|id)', '(?:ge[çc]i[şs]|eri[şs]im) kodu', 'идентификатор (?:конференции|собрания|встречи)', 'код доступа', 'ідентифікатор (?:конференції|наради|зустрічі)', 'код доступу',
    'معر[\\u0651]?ف الاجتماع', 'رمز (?:المرور|الدخول|الوصول)', 'كلمة (?:المرور|السر)', 'شناسه[\\u0654]? (?:جلسه|نشست)', 'رمز (?:عبور|ورود)', 'گذرواژه', 'کد (?:عبور|دسترسی|ورود)', 'מזהה ה?פגישה', 'קוד (?:סיסמה|גישה)', 'मीटिंग (?:आईडी|id)', 'पासकोड', 'पासवर्ड', 'میٹنگ (?:آئی ڈی|id)', 'پاس ?کوڈ', 'پاس ?ورڈ'].join('|'),
    // these words can also belong to a place or a question. They count only with a colon or a number behind them
    PERHAPS = ['id', 'pin', 'clave', 'parola', '[şs]ifre', '[šs]ifra', 'has[łl]o', 'пароль', 'идентификатор', 'ідентифікатор', 'סיסמה'].join('|'), EAST = '(?:ミーティング|会議|会议|會議|회의) ?(?:ID|号|號)|パスコード|パスワード|暗証番号|암호|비밀번호|패스코드|密码|密碼|口令',
    // a meeting in Google Meet has a code such as abc-defg-hij. Whoever has it can open the meeting
    MEET = '(?<![\\p{L}\\d-])[a-z]{3}-[a-z]{4}-[a-z]{3}(?![\\p{L}\\d-])', NEXT = '\\s*(?:[:：#=]\\s*\\S|\\s\\S*\\d)', ROOM = /https?:\/\/[^\s/]*(?:zoom\.(?:us|com)|teams\.(?:microsoft|live)\.com|meet\.google\.com|webex\.com|whereby\.com|jit\.si|gotomeet(?:ing)?\.com)\//i,
    OPENS = { where: new RegExp('(?<!\\p{L})(?:' + SURE + ')(?!\\p{L})|(?<!\\p{L})(?:' + PERHAPS + '|phone|tel|dial|sip)(?!\\p{L})' + NEXT + '|' + EAST + '|' + MEET + '|\\+\\d[\\d\\s().-]{7,}\\d|(?<![\\d+.,/-])[1-9]\\d{2}[\\s-]\\d{3,4}[\\s-]\\d{3,4}(?!\\d)|(?<!\\d)\\d{9,13}(?!\\d)', 'iu'),
      other: new RegExp('(?<!\\p{L})(?:' + SURE + '|' + PERHAPS + ')(?!\\p{L})' + NEXT + '|(?:' + EAST + ')' + NEXT + '|' + MEET, 'iu') };
  // a text in two parts: what the poster may show and what only the email has. The letters of a link do not count as a password
  const part = (text, id) => {
    const first = (text.match(LINK) || [''])[0], link = first && whole(first), code = [];
    const rest = text.split(/[\r\n]+/).map(l => {
      const m = l.replace(new RegExp(LINK, 'gi'), x => '/'.repeat(x.length)).match(OPENS[id === 'where' || id === 'link' ? 'where' : 'other']); if (!m) return l;
      const open = /[([{]\s*$/.test(l.slice(0, m.index)), close = open ? l.slice(m.index).search(/[)\]}]/) : -1, end = close < 0 ? l.length : m.index + close, mine = l.slice(m.index, end);
      code.push(mine.replace(new RegExp(LINK, 'gi'), ' ').replace(/\s+/g, ' ').trim());
      return l.slice(0, m.index).replace(/[\s([{]+$/, '') + (link && mine.includes(link) ? ' ' + link : '') + (close < 0 ? '' : l.slice(end + 1));
    }).join('\n');
    let all = ''; for (const c of code.filter(Boolean)) if ((all + '\n' + c).length <= 600) all += (all ? '\n' : '') + c;
    return { link, code: all, rest };
  };
  // A phone number or an email address can be right on a poster. But the visitor has to choose this, so at first they are in the invitation only
  const MAIL = /[\p{L}\d._%+-]+@[\p{L}\d-]+(?:\.[\p{L}\d-]+)+/u, DIGITS = /(?<![\d.,:/-])(?:\+|00 ?)?\(?\d(?:[\s().\/-]{0,2}\d){6,14}(?![\d:])/g, ASKS = /(?<!\p{L})(?:tel|telephone|phone|call|mobile|cell|text|sms|whatsapp|signal|telegram|fax|handy|telefon|tél|móvil|número)(?!\p{L})/iu;
  // dates, times, years and the postcodes of the United States have many digits, too
  const phone = text => { const t = text.replace(/\d{1,4}([./-])\d{1,2}\1\d{1,4}|\d{1,2}[.:]\d{2}\s?[-–]\s?\d{1,2}[.:]\d{2}|\b\d{4}\s?[-–/]\s?\d{4}\b|\b\d{5}-\d{4}\b/g, x => '_'.repeat(x.length)); return (t.match(DIGITS) || []).find(x => /^(?:\+|0|\(0)/.test(x) || ASKS.test(t) || x.replace(/\D/g, '').length > 8) || ''; };
  const contact = text => [(text.match(MAIL) || [''])[0], phone(text.replace(MAIL, ' '))].filter(Boolean);
  async function poster(canvas, W) {
    const [sky, lodge] = await pics, H = Math.round(W * 1.41429), c = canvas.getContext('2d'), u = W / 1080, m = 84 * u, right = document.dir === 'rtl';
    canvas.width = W; canvas.height = H;
    const g = c.createLinearGradient(0, 0, 0, H * .66); g.addColorStop(0, '#070C22'); g.addColorStop(1, '#090F28'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    // date, place and the last line: each has as many lines as it needs. Then the house and the question move up
    const lh = W * 330 / 1440 * 1.32; space(c, '-0.02em');
    const day = fit(c, when(), W - 2 * m, 104 * u, s => '500 ' + s + 'px ' + SERIF, 74 * u, 34 * u, 1.1); space(c, '0px');
    const where = fit(c, val('where') || 'Place', W - 2 * m, 94 * u, s => '600 ' + s + 'px ' + SANS, 38 * u, 28 * u, 1.2), note = fit(c, $('#note').value || ' ', W - 2 * m, 76 * u, s => '400 ' + s + 'px ' + SANS, 30 * u, 24 * u, 1.25);
    const more = (day.L.length - 1) * day.s * 1.1 + (where.L.length - 1) * where.s * 1.2 + (note.L.length - 1) * note.s * 1.25, up = Math.max(0, more - (74 * u - day.s) * .6), top = H * .60 - up;
    if (sky) { c.globalAlpha = .85; c.drawImage(sky, -W * .62, top + lh * .5 - W * 2 * .375, W * 2, W * 2 * .375); c.globalAlpha = 1; }
    if (lodge) c.drawImage(lodge, W - W * 1.32, top, W * 1.32, lh);
    flag(c, m, m, 104 * u, '#2344A8', '#FFF');
    c.textBaseline = 'alphabetic'; c.fillStyle = '#FFF'; c.font = '600 ' + 44 * u + 'px ' + SERIF; space(c, '-0.015em');
    c.fillText('Young', m + 128 * u, m + 43 * u); c.fillText('Pugwash', m + 128 * u, m + 92 * u);
    const place = $('#group').value.trim(); space(c, '0px'); if (place) { c.font = '600 ' + 30 * u + 'px ' + SANS; c.fillStyle = '#BAC7E8'; c.fillText(place, m + 128 * u, m + 134 * u); }
    space(c, '-0.026em'); const ask = fit(c, $('#ask').value || ' ', W - 2 * m, H * .355 - up, s => '500 ' + s + 'px ' + SERIF, 168 * u, 40 * u, 1.04);
    c.font = '500 ' + ask.s + 'px ' + SERIF; c.fillStyle = '#FFF'; let y = m + 250 * u + ask.s * .78; ask.L.forEach(l => { c.fillText(l, m - ask.s * .02, y); y += ask.s * 1.04; });
    const lines = (t, font, lead, done = true) => { c.font = font; c.globalAlpha = done ? 1 : .42; t.L.forEach((l, i) => { if (i) y += t.s * lead; c.fillText(l, m, y, W - 2 * m); }); c.globalAlpha = 1; };
    y = top + lh + 29.6 * u + day.s * .6; space(c, '-0.02em'); lines(day, '500 ' + day.s + 'px ' + SERIF, 1.1, val('day') && val('time')); y += 56 * u; space(c, '0px');
    lines(where, '600 ' + where.s + 'px ' + SANS, 1.2, val('where')); y += 50 * u; c.fillStyle = '#BAC7E8';
    lines(note, '400 ' + note.s + 'px ' + SANS, 1.25);
    c.font = '600 ' + 28 * u + 'px ' + SANS; c.fillStyle = '#FFF'; c.fillText('youngpugwash.org', m, H - m * .72);
    canvas.setAttribute('aria-label', (missing().length ? 'Your poster is not finished: ' : 'Your poster: ') + [val('ask'), when(), val('where') || 'Place', val('note')].filter(Boolean).join('. '));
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
  // the invitation has the same words as the poster and a link to the case. It opens in the email program of the visitor
  const SITE = 'https://youngpugwash.org/', cases = [...$('#from').options].filter(o => o.dataset.page), JULY = new Date() < new Date('2027-07-08T00:00:00');
  let plan = false, chosen = false; // the link in the calendar asks for 7 July. Another day gets the normal invitation, unless the visitor wants the anniversary
  const anniversary = () => { const day = val('day'), seventh = /\b7(?:th)?\.?(?: of)? ?july\b|\bjuly 7\b/i.test(day); if (!chosen) $('#anniv').checked = plan && seventh; $('#seventy').hidden = !JULY || !(plan || /\bjul/i.test(day)); if ($('#seventy').hidden) $('#anniv').checked = false; return $('#anniv').checked; };
  const letter = () => {
    const july = anniversary(), link = val('link'), code = val('code'), call = val('call'), ask = val('ask'), one = cases.find(o => o.text === ask), any = ask === $('#ask').defaultValue, group = val('group');
    const text = ['Hello,', (july ? 'On 7 July 1957, 22 scientists met in the village of Pugwash in Canada to talk about nuclear war. 70 years later, ' : '') + 'I would like to ' + (one ? 'discuss one true case with a few people. It takes 30 minutes.' : any ? 'discuss a few true cases with you and others.' : 'invite you to a discussion.'),
      'The question: ' + ask + '\r\nWhen: ' + when() + '\r\nWhere: ' + val('where') + (link ? '\r\nLink: ' + link : '') + (code ? '\r\n' + (new RegExp('^' + MEET + '$', 'iu').test(code) ? 'Meeting code: ' : /\p{L}/u.test(code) ? '' : 'Meeting ID: ') + code.replace(/\r?\n/g, '\r\n') : '') + (group ? '\r\nGroup: ' + group : ''), val('note'),
      one ? 'The case: ' + SITE + one.dataset.page + '\r\nThis page asks for your decision first. Then it shows what happened.' : 'More: ' + SITE + (any ? 'nights.html' : ''),
      call ? (/\p{L}{3}/u.test(call.replace(MAIL, '')) ? '' : 'Questions? ') + call : '',
      july ? 'About 7 July: ' + SITE + 'events.html#seventy' : '', val('where') === SIGNUP && !link && !code ? 'Would you like to come? Please reply. Then I will send you the link.' : 'Would you like to come?'].filter(Boolean);
    $('#text').textContent = text.join('\n\n').replace(/\r/g, '');
    $('#mail').href = 'mailto:?subject=' + encodeURIComponent(ask) + '&body=' + encodeURIComponent(text.join('\r\n\r\n'));
  };
  // a link that does not work is worse than no link
  const broken = () => val('link') && val('link').replace(LINK, '') !== '' ? 'The link should begin with https:// and have no spaces.' : '';
  const left = () => {
    const m = missing().map(id => NEED[id]), text = m.length ? 'Still missing: ' + m.join(', ').replace(/, ([^,]*)$/, ' and $1') + '.' : '';
    $('#left').textContent = text; $('#left-mail').textContent = [broken(), text && text + ' The fields are above, next to the poster.'].filter(Boolean).join(' '); all('.left').forEach(x => { if (!x.textContent) x.classList.remove('now'); });
  };
  // an unfinished poster cannot be saved or sent. The page goes to the first empty field
  const ready = mail => { ['where', 'link', 'code', 'ask', 'day', 'time', 'note', 'group'].forEach(id => settle($('#' + id))); const m = missing(); if (mail && !m.length && broken()) m.push('link'); if (!m.length) return true; $(mail ? '#left-mail' : '#left').classList.add('now'); $('#' + m[0]).focus(); return false; };
  let painting; const draw = () => { painting = poster($('#post'), 1080); letter(); left(); };
  // a link can bring the question of a case and the day of the anniversary: make.html?plan=july or make.html?ask=Do%20you%20fly%3F
  const wish = new URLSearchParams(location.search), asked = wish.get('plan') === 'july' ? 'Do you report an attack?' : wish.get('ask');
  if (cases.some(o => o.text === asked)) { $('#ask').value = asked; $('#from').value = asked; }
  if (wish.get('plan') === 'july' && JULY) { plan = true; $('#day').value = 'Wednesday, 7 July 2027'; }
  // a whole link moves from the field for the place to the field for the link, because a field on the poster has room for 90 letters only
  // the full stop after a link and a bracket that was open before it belong to the sentence. A bracket inside the link stays
  const whole = t => { const n = r => (t.match(r) || []).length, open = n(/[([{]/g); let shut = n(/[)\]}]/g), end = t.length; for (; end; end--) { const c = t[end - 1]; if (/[)\]}]/.test(c) && shut > open) shut--; else if (!/[.,;:!?'’*]/.test(c)) break; } return t.slice(0, end); };
  // an ID or a password never goes on the poster. A phone number or a code with letters can, if the visitor wants it
  const KEYS = new RegExp('(?<!\\p{L})(?:' + SURE + '|' + PERHAPS + ')(?!\\p{L})|' + EAST, 'iu'), secret = t => KEYS.test(t) || ROOM.test(t);
  // what stays in the field for the place: no empty brackets, no “see” or “at” in front of the link, no second link. “Zoom Meeting” alone is no place
  const around = (text, at, link) => (text.slice(0, at).replace(/\b(?:at|on|via|see|here|link|under|through|using|by|with|and)[\s:]*$/i, '') + text.slice(at + link.length).replace(new RegExp(LINK, 'gi'), ''))
    .replace(/([([{<“"«])\s*([)\]}>”"»])/g, ' ').replace(/^\s*\[([^\]]*)\]/, '$1').replace(/\s+([.,;:!?])/g, '$1').replace(/\s+/g, ' ').trim().replace(/^(?:[.,;:!?–—-]|(?:and|or)\b)+\s*/i, '').replace(/[\s,;]+(?:and|or|with|by)$/i, '').replace(/[\s.,;:!?–—-]+$/, m => (/p\.?m$|a\.?m$/i.test(text.slice(0, text.lastIndexOf(m.trim()))) ? m.trim() : ''));
  const SERVICE = new Set('zoom microsoft ms teams google meet webex cisco jitsi skype whereby meeting meetings webinar conference call video join joining online now here click open the a our this to on via by with using at link invitation phone and or'.split(' ')), service = t => t.toLowerCase().split(/[^\p{L}]+/u).filter(Boolean).every(w => SERVICE.has(w));
  const untip = e => e.parentNode.querySelectorAll('.cut').forEach(x => x.remove());
  const tip = (e, text, label, back) => {
    const p = document.createElement('span'); p.className = 'note cut'; p.setAttribute('role', 'alert'); p.textContent = text + (label ? ' ' : ''); e.after(p); if (!label) return;
    const b = document.createElement('button'); b.type = 'button'; b.className = 'fill'; b.textContent = label; b.addEventListener('click', () => { p.remove(); back(); draw(); e.focus(); }); p.append(b);
  };
  // the visitor decides that everybody may read it. Then the page leaves this text alone
  const chose = new Set(), PUBLIC = 'Show it on the poster, too';
  // The link, the ID and the password of a meeting belong together. Another place or another link never keeps those of the old one, unless the visitor wants it
  const seen = new WeakMap(); let place = '', mate = null; // the place before the last change, and the link that belongs to the ID and the password
  const online = t => !t || /online|zoom|teams|meet|webex|jitsi|skype/i.test(t);
  const drop = (e, text, only) => {
    const old = { link: val('link'), code: val('code') }, was = mate; if (!(old.link && !only) && !old.code) return false;
    if (!only) $('#link').value = ''; $('#code').value = ''; mate = null;
    untip(e); tip(e, text, 'Put them back', () => { if (!only) $('#link').value = old.link; $('#code').value = old.code; mate = was; }); return true;
  };
  const OLD = 'The link and the details of the earlier meeting are no longer in the invitation.';
  // does the ID of a meeting belong to this link? The links of Zoom have the ID in them
  const other = (link, code) => { const a = (link.match(/\/j\/(\d{9,11})/) || [])[1], b = (code.replace(/[^\d\n]+(?=\d{2})/g, m => (/^[ -]$/.test(m) ? '' : '\n')).match(/^\d{9,11}$/m) || [])[0]; return Boolean(a && b && a !== b); };
  // the link and the details for joining go to their own fields. The page cannot know if the other words are a place, so it asks
  const move = (text, e) => {
    if (chose.has(text)) return false;
    const { link, code, rest } = part(text, e.id); if (!link && !code) return false;
    const at = link ? rest.indexOf(link) : rest.length, left = e.id === 'link' ? '' : around(rest, at < 0 ? rest.length : at, at < 0 ? '' : link), town = left && left.length <= 90 && !service(left) ? left : 'Online';
    // a new invitation replaces the old one. A new link without a password does not get the old password
    const before = { link: val('link'), code: val('code') }, old = link && before.link && link !== before.link || code && before.link && !link && other(before.link, code);
    if (link) $('#link').value = link; else if (old) $('#link').value = '';
    if (code) $('#code').value = code; else if (old) $('#code').value = '';
    if (code) mate = val('link');
    if (e.id !== 'link') e.value = town;
    if (!val('where')) $('#where').value = 'Online';
    place = val('where'); seen.set($('#where'), $('#where').value); seen.set($('#link'), $('#link').value); seen.set($('#code'), $('#code').value);
    const asks = e.id !== 'link' && !/^online$/i.test(town) ? ' Is “' + town + '” the place?' : '', open = code && !link && !secret(code);
    if (e.id === 'link') { if (code) tip(e, 'The details for joining are in the next field.'); }
    else if (code) tip(e, 'A poster is public, so ' + (link ? 'the link and the details for joining are' : open ? 'this number or code is' : 'the details for joining are') + ' in the invitation only.' + asks, open && PUBLIC, () => { $('#code').value = before.code; chose.add(text); e.value = place = text; seen.set(e, text); });
    else tip(e, 'A poster is public, so the link is in the invitation only.' + (text.match(new RegExp(LINK, 'gi')).length > 1 ? ' The text had more than one link. The invitation has the first one.' : '') + asks);
    draw(); return true;
  };
  // the other fields of the poster: a password or the link of an online meeting goes, every other link can stay, for example to sign up
  const clear = e => {
    if (e.id === 'where' && val('where') !== SIGNUP && move(val('where'), e)) return true;
    const text = e.value; if (chose.has(text.trim())) return false;
    const { link, code, rest } = e.id === 'where' ? {} : part(text, e.id), room = !!link && ROOM.test(link + '/');
    if (!code && !room) {
      const found = contact(text.replace(new RegExp(LINK, 'gi'), ' ')); if (!found.length) return false;
      // the whole last line goes, because “Questions? Call” makes no sense without the number. In the other fields, only the number or the address goes
      const line = e.id === 'note', had = val('call'); $('#call').value = (line ? text.trim() : found.join(', ')).slice(0, 160);
      e.value = line ? '' : found.reduce((t, x) => t.replace(x, ' '), text).replace(/\s+/g, ' ').replace(/[\s,;:(–—-]+\)?$/, '').replace(/[\s,;:–—-]+(?:tel|telephone|phone|call|mobile|e-?mail|mail|write to|contact)\.?$/i, '').trim();
      untip(e); tip(e, 'Everyone can read a poster, so ' + (line ? 'this line is' : MAIL.test(found[0]) ? 'the email address is' : 'the phone number is') + ' in the invitation only.', PUBLIC, () => { chose.add(text.trim()); e.value = text; seen.set(e, text); $('#call').value = had; }); draw(); return true;
    }
    const had = val('code'); if (room && !val('link')) $('#link').value = link; if (code) mate = val('link'); if (code) $('#code').value = [val('code'), code].filter((x, i, a) => x && a.indexOf(x) === i).join('\n').slice(0, 600);
    e.value = around(rest, room ? Math.max(0, rest.indexOf(link)) : rest.length, room ? link : ''); untip(e);
    tip(e, 'A poster is public, so ' + (code ? 'the details for joining are' : 'the link is') + ' in the invitation only.', !room && !secret(code) && PUBLIC, () => { chose.add(text.trim()); e.value = text; seen.set(e, text); $('#code').value = had; }); draw(); return true;
  };
  // a field that is full cuts a longer text. The visitor has to know this
  all('#poster input[maxlength], #poster textarea, #invitation input[maxlength], #invitation textarea').forEach(e => e.addEventListener('paste', ev => {
    const text = (ev.clipboardData?.getData('text') || '').trim(), old = e.parentNode.querySelectorAll('.cut'); old.forEach(x => x.remove());
    if (['where', 'link'].includes(e.id) && move(text, e)) return ev.preventDefault();
    if (e.id === 'code') { const all = part(text, 'where'); if (all.link || all.code) { if (all.link || other(val('link'), all.code)) $('#link').value = all.link; mate = val('link'); seen.set($('#link'), val('link')); e.value = all.code || text.replace(all.link, '').trim().slice(0, 600); if (!val('where')) $('#where').value = place = 'Online'; seen.set(e, e.value); draw(); return ev.preventDefault(); } }
    const more = e.value.length - (e.selectionEnd - e.selectionStart) + text.length - e.maxLength;
    if (more > 0) { const p = document.createElement('span'); p.className = 'note cut'; p.setAttribute('role', 'alert'); p.textContent = 'This field has room for ' + e.maxLength + ' letters. The last ' + more + ' are missing.'; e.after(p); }
  }));
  // the page looks at a field when the visitor leaves it or presses a button. “seen” has the text that it has looked at already
  const settle = e => {
    if (seen.get(e) === e.value) return; untip(e);
    if (e.id === 'where') {
      const was = place; if (!clear(e) && was !== val('where') && online(was) && val('where') && !online(val('where')) && (val('code') || ROOM.test(val('link') + '/'))) drop(e, OLD);
      place = val('where');
    } else if (e.id === 'link') {
      const m = val('link').match(LINK); if (m && m[0] === val('link')) e.value = whole(m[0]); if (val('link') && !val('where')) { $('#where').value = place = 'Online'; }
      if (val('link') && val('code') && mate === '') mate = val('link'); // the ID was there first
      else if (val('link') && val('code') && mate !== null && mate !== val('link')) drop(e, 'The ID and the password of the earlier link are no longer in the invitation.', true);
    } else if (e.id === 'code') mate = val('code') ? val('link') : null;
    else clear(e);
    seen.set(e, e.value); draw();
  };
  // A new note moves the buttons below it. So the page waits until the mouse button or the finger is up again, or the click would miss
  let down = false; const up = () => { down = false; };
  addEventListener('pointerdown', () => { down = true; }, true); addEventListener('pointerup', up, true); addEventListener('pointercancel', up, true);
  const calm = f => { if (!down) return f(); const go = () => { removeEventListener('pointerup', go, true); removeEventListener('pointercancel', go, true); setTimeout(f, 0); }; addEventListener('pointerup', go, true); addEventListener('pointercancel', go, true); };
  all('#where, #link, #code, #ask, #day, #time, #note, #group').forEach(e => e.addEventListener('change', () => calm(() => settle(e))));
  const fill = text => { const e = $('#where'); untip(e); e.value = place = text; seen.set(e, text); drop(e, OLD); draw(); };
  $('#signup').addEventListener('click', () => fill(SIGNUP));
  $('#anniv').addEventListener('click', () => { chosen = true; });
  $('#copy').addEventListener('click', async () => { if (!ready(true)) return; try { await navigator.clipboard.writeText($('#text').textContent); $('#copied').textContent = 'Copied.'; } catch { const r = document.createRange(); r.selectNodeContents($('#text')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); $('#copied').textContent = 'The text is selected. Press Ctrl and C, or Cmd and C on a Mac.'; } setTimeout(() => { $('#copied').textContent = ''; }, 6e3); });
  all('#poster input, #poster textarea, #invitation input, #invitation textarea').forEach(e => e.addEventListener('input', ev => { if (ev.inputType !== 'insertFromPaste') untip(e); draw(); })); $('#name').addEventListener('input', logos);
  $('#from').addEventListener('change', e => { if (e.target.value) { $('#ask').value = e.target.value; draw(); } });
  $('#later').addEventListener('click', () => { fill('Venue to follow'); $('#where').focus(); });
  $('#mail').addEventListener('click', e => { if (!ready(true)) e.preventDefault(); });
  $('#save-post').addEventListener('click', async () => { if (!ready()) return; await painting; save($('#post'), 'poster ' + $('#ask').value.slice(0, 40)); });
  $('#save-a4').addEventListener('click', async () => { if (!ready()) return; const big = document.createElement('canvas'); await poster(big, 2480); save(big, 'poster a4 ' + $('#ask').value.slice(0, 40)); });
  all('.logos li').forEach(li => li.querySelector('button').addEventListener('click', () => save(li.querySelector('canvas'), 'young pugwash ' + ($('#name').value.trim() || 'your country') + ' ' + li.querySelector('canvas').dataset.look)));
  if (wish.has('logo')) $('#logo').scrollIntoView({ behavior: 'instant' });
  const letters = ['500 80px Literata', '600 80px Literata', '400 30px Sofia', '600 30px Sofia'];
  Promise.all(letters.map(f => document.fonts.load(f, 'Young Pugwash 7 July: café Čapek'))).then(() => { draw(); logos(); });
  document.fonts.addEventListener('loadingdone', () => { draw(); logos(); });   // other alphabets load when somebody types them
})();
