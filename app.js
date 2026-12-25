(function () {
  'use strict';
  var W = window.WEDDING, $ = function (id) { return document.getElementById(id); };
  var qs = new URLSearchParams(location.search);

  /* ---------- guest name from the link: ?to=Name+Surname ---------- */
  function cleanName(raw) {
    var s = (raw || '').normalize('NFC')
      .replace(/[\u0000-\u001f\u007f-\u009f\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff\ufffd]/g, ' ')
      .replace(/\s+/g, ' ').trim();
    var ch = window.Intl && Intl.Segmenter
      ? Array.from(new Intl.Segmenter('gu', { granularity: 'grapheme' }).segment(s), function (x) { return x.segment; })
      : Array.from(s);
    return ch.length > 90 ? ch.slice(0, 90).join('').trim() + '…' : s;
  }
  var guest = cleanName(qs.get('to'));

  /* ---------- wording ---------- */
  var T = {
    gu: {
      ganesh: '॥ શ્રી ગણેશાય નમઃ ॥', loadTo: 'આપશ્રીને આમંત્રણ', open: 'આમંત્રણ ખોલો', weds: 'સંગ',
      bless: 'જય શ્રી કૃષ્ણ', dear: 'સ્નેહીશ્રી', dearAll: 'સ્નેહીશ્રી તથા પરિવાર',
      invite: 'અમારા આંગણે રૂડો અવસર આવ્યો છે. આપને સપરિવાર પધારવા હાર્દિક આમંત્રણ છે.', chi: 'ચિ. ',
      sonOf: 'સુપુત્ર', dauOf: 'સુપુત્રી', couple: 'શુભ લગ્ન', families: 'અમારો પરિવાર',
      date: 'તારીખ', time: 'સમય', place: 'સ્થળ', dress: 'પહેરવેશ', dinner: 'ભોજન',
      venue: 'લગ્ન સ્થળ', map: 'નકશો ખોલો', noMap: 'નકશાની લિંક હજી ઉમેરી નથી',
      presence: 'આપની હાજરી એ જ અમારી સૌથી મોટી ભેટ', come: 'જરૂરથી પધારજો',
      left: 'શુભ ઘડીને બાકી', d: 'દિવસ', h: 'કલાક', m: 'મિનિટ', s: 'સેકન્ડ',
      noDate: 'તારીખ ટૂંક સમયમાં જણાવીશું', today: 'આજે જ છે એ શુભ દિવસ', past: 'આપના આશીર્વાદ બદલ આભાર',
      reply: 'WhatsApp પર જવાબ આપો', call: 'ફોન:', noPhone: 'ફોન નંબર હજી ઉમેર્યો નથી',
      wa: 'જય શ્રી કૃષ્ણ 🙏\nઅમે લગ્નમાં જરૂર આવીશું.', from: 'લિ. સ્નેહાધીન',
      hint: 'આગળ જોવા ઉપર સરકાવો', hintWho: 'કોઈને પણ સ્પર્શ કરો', hintDay: 'પ્રસંગને સ્પર્શ કરીને જુઓ', page: 'પાનું', soundOn: 'સંગીત ચાલુ કરો', soundOff: 'સંગીત બંધ કરો',
      otherTip: 'Prefer English?', tryName: 'મહેમાનનું નામ', show: 'બતાવો', title: 'લગ્ન આમંત્રણ'
    },
    en: {
      ganesh: '॥ Shree Ganeshay Namah ॥', loadTo: 'An invitation for you', open: 'Open the invitation', weds: 'weds',
      bless: 'Jai Shree Krishna', dear: 'Dear', dearAll: 'Dear family and friends',
      invite: 'With joy, we invite you and your family to join us and bless the couple.', chi: '',
      sonOf: 'Son of', dauOf: 'Daughter of', couple: 'The wedding of', families: 'With our families',
      date: 'Date', time: 'Time', place: 'Place', dress: 'Dress', dinner: 'Dinner',
      venue: 'Wedding venue', map: 'Open the map', noMap: 'The map link is not added yet',
      presence: 'Your presence is the greatest gift to us', come: 'We can’t wait to see you',
      left: 'Until the wedding', d: 'Days', h: 'Hours', m: 'Minutes', s: 'Seconds',
      noDate: 'The date will be shared soon', today: 'Today is the day', past: 'Thank you for your blessings',
      reply: 'Reply on WhatsApp', call: 'Call', noPhone: 'The phone number is not added yet',
      wa: 'Jai Shree Krishna 🙏\nWe will be there for the wedding.', from: 'Invited with love by the',
      hint: 'Scroll to move ahead', hintWho: 'Tap anyone to say hello', hintDay: 'Tap a function to see it', page: 'Page', soundOn: 'Turn music on', soundOff: 'Turn music off',
      otherTip: 'ગુજરાતીમાં વાંચવું છે?', tryName: 'Guest name', show: 'Show', title: 'Wedding invitation'
    }
  };
  var pick = 'lang' + location.search, kept = null; try { kept = sessionStorage.getItem(pick); } catch (e) {} // a refresh keeps the guest's own choice
  var lang = T[kept] ? kept : T[qs.get('lang')] ? qs.get('lang') : (T[W.startLanguage] ? W.startLanguage : 'gu');
  function t(k) { return T[lang][k]; }
  function v(o) { return (o && (o[lang] || o.gu || o.en)) || ''; }

  /* ---------- small DOM helper: text only, never HTML ---------- */
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function add(p) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) p.appendChild(arguments[i]); return p; }
  function nameEl(tag) {
    if (!guest) return null;
    var len = Array.from(guest).length;
    return el(tag, 'guest' + (len > 44 ? ' xlong' : len > 20 ? ' long' : ''), guest);
  }

  /* ---------- the scenes, in order ---------- */
  var couple = W.firstName === 'bride' ? ['bride', 'groom'] : ['groom', 'bride'];
  // pages: Ganesh and the names, the invitation, the families, the functions day by day, and the reply page
  var SCN = [{ art: 'bless', card: 'hero' }, { art: 'couple', card: 'couple' }];
  if (W.groomFamily && W.brideFamily) SCN.push({ art: 'family', card: 'family' });
  var left = (W.events || []).slice();
  (W.days || []).forEach(function (d) {
    var ev = left.filter(function (e) { return (d.events || []).indexOf(e.scene) >= 0; }); if (!ev.length) return;
    left = left.filter(function (e) { return ev.indexOf(e) < 0; });
    SCN.push({ card: 'day', day: d, evs: ev });
  });
  for (; left.length; left = left.slice(3)) SCN.push({ card: 'day', day: {}, evs: left.slice(0, 3) }); // a function in no group still gets shown
  SCN.push({ art: 'end', card: 'end' });
  SCN.forEach(function (s) { if (s.evs) { s.sel = Math.max(0, s.evs.findIndex(function (e) { return e.scene === s.day.show; })); s.f = s.evs.map(function (e, i) { return i === s.sel ? 1 : 0; }); } });
  function artOf(s) { return s.evs ? s.evs[s.sel].scene : s.art; }
  var N = SCN.length, NIGHT = { garba: 1, varmala: 1, wedding: 1, guest: 1, end: 1 }, PREVIEW = !!W.previewNameBox;
  var THUMB = { randal: 'randal', haldi: 'haldi', mehndi: 'mehndi', mandap: 'pavilion', garba: 'garbaW1', jaan: 'car', varmala: 'gate', wedding: 'kund', ganesh: 'ganesh' };

  var cards = [], openBtn, clockEls = null;
  function coupleTitle() {
    var h = el('h1'); h.append(v(W[couple[0]])); h.append(el('span', 'amp', t('weds'))); h.append(v(W[couple[1]])); return h;
  }
  function row(dl, k, txt) { if (txt) add(dl, el('dt', '', k), el('dd', '', txt)); }
  function button(label, fn) { var b = el('button', 'btn', label); b.type = 'button'; b.onclick = fn; return b; }
  function link(label, href) { var a = el('a', 'btn', label); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer'; return a; }

  // the usual place of a day, so a function held elsewhere shows its own place
  function placeOf(D) { var n = {}, best = null; (W.events || []).forEach(function (e) { if ((D.events || []).indexOf(e.scene) < 0) return; var k = v(e.place); n[k] = (n[k] || 0) + 1; if (!best || n[k] >= n[v(best)]) best = e.place; }); return best; }
  function mark(s) { if (s.rows) s.rows.forEach(function (r, i) { r.setAttribute('aria-pressed', String(i === s.sel)); }); }
  function choose(s, i) { // a tap on a function brings its picture
    used1.day = 1; if (i === s.sel) return; s.sel = i; mark(s); if (calm) s.f = s.f.map(function (x, k) { return k === i ? 1 : 0; });
    var c = cards[SCN.indexOf(s)]; if (c) c.classList.toggle('night', !!NIGHT[artOf(s)]); dirty = true;
  }

  var langBtns = [$('to-gu'), $('to-en')];
  function build() {
    document.documentElement.lang = lang;
    var pair = v(W[couple[0]]) + ' ' + t('weds') + ' ' + v(W[couple[1]]);
    document.title = (guest ? guest + ' | ' : '') + pair;
    $('loadTo').textContent = guest ? t('loadTo') : t('dearAll');
    var ln = nameEl('p'); $('loadName').className = ln ? ln.className : 'guest'; $('loadName').textContent = guest;
    langBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.id === 'to-' + lang)); });
    dots.forEach(function (b, i) { b.setAttribute('aria-label', t('page') + ' ' + (i + 1)); }); hintFor = null;
    soundLabel();
    var main = $('cards'); main.replaceChildren(); clockEls = null;
    if (openBtn) openBtn.remove();
    cards = SCN.map(function (s) {
      var c = el('section', 'card s-' + s.card + (NIGHT[artOf(s)] ? ' night' : '')), dl, b;
      if (s.card === 'hero') add(c, el('p', 'kicker', t('ganesh')), coupleTitle(), el('p', 'date', v(W.dateText)));
      else if (s.card === 'couple') {
        var pr = el('div', 'pair');
        couple.forEach(function (w) {
          var par = v(W[w + 'Parents']);
          add(pr, add(el('div'), el('b', '', t('chi') + v(W[w])), par && el('span', '', t(w === 'groom' ? 'sonOf' : 'dauOf')), par && el('span', '', par)));
        });
        add(c, el('p', 'kicker', guest ? t('dear') : t('dearAll')), nameEl('p'), el('p', 'text', t('invite')), pr);
      } else if (s.card === 'family') {
        var fm = el('div', 'pair');
        couple.forEach(function (w) {
          var F = W[w + 'Family'], d = add(el('div'), el('b', '', v(F.title)));
          (v(F.names) || []).forEach(function (n) { add(d, el('span', '', n)); }); add(fm, d);
        });
        add(c, el('p', 'kicker', t('families')), fm);
      } else if (s.evs) {
        var D = s.day, map = D.map && /^https:\/\//.test(W.venue.mapLink), pl = v(D.place);
        dl = el('div', 'evs'); s.rows = s.evs.map(function (e, i) {
          var r = el('button', 'ev'), im = el('img'), sub = [v(e.day), !pl || v(e.place) !== v(placeOf(D)) ? v(e.place) : '', v(e.dinner) && t('dinner') + ' ' + v(e.dinner), v(e.dress) && t('dress') + ': ' + v(e.dress)].filter(Boolean).join(' · ');
          r.type = 'button'; im.src = 'art/' + (THUMB[e.scene] || 'kalash') + '.webp'; im.alt = '';
          add(r, im, el('b', '', v(e.title)), el('time', '', v(e.time)), sub && el('small', '', sub));
          r.onclick = function () { choose(s, i); }; add(dl, r); return r;
        });
        b = pl && add(el('p', 'where'), el('span', '', pl), map ? link(t('map'), W.venue.mapLink) : null);
        add(c, v(D.top) && el('p', 'kicker', v(D.top)), v(D.title) && el('h2', '', v(D.title)), b, dl); mark(s);
      } else {
        clockEls = { box: el('div', 'clock'), msg: el('p', 'date'), n: [] };
        ['d', 'h', 'm', 's'].forEach(function (k) { b = el('b', '', '0'); clockEls.n.push(b); add(clockEls.box, add(el('div'), b, el('span', '', t(k)))); });
        clockEls.head = el('p', 'kicker', t('left'));
        var wa = String(W.whatsappNumber || '').replace(/\D/g, ''), bs = el('div', 'btns'), calls = el('div', 'btns calls');
        add(bs, wa ? link(t('reply'), 'https://wa.me/' + wa + '?text=' + encodeURIComponent(t('wa') + (guest ? '\n' + guest : '')))
          : PREVIEW && button(t('reply'), function () { toast(t('noPhone')); }));
        (W.contacts || []).forEach(function (p) {
          var n = String(p.number || '').replace(/\D/g, ''); if (!n) return;
          b = link(t('call') + ' ' + v(p.name), 'tel:+' + n); b.removeAttribute('target');
          add(b, el('span', 'num', '+' + n.replace(/^(91)(\d{5})(\d{5})$/, '$1 $2 $3'))); add(calls, b);
        });
        add(c, clockEls.head, clockEls.box, clockEls.msg, el('p', 'text', t('presence')), bs.childNodes.length && bs, calls.childNodes.length && calls, v(W.family) && el('p', 'kicker sign', t('from') + ' ' + v(W.family)));
      }
      return add(main, c).lastChild;
    });
    openBtn = add(el('button', 'btn'), nameEl('span'), el('span', '', t('open')));
    openBtn.id = 'open'; openBtn.type = 'button'; openBtn.onclick = begin;
    add(main, openBtn); // beside the cards: a moving card would drag a fixed button with it
    tick(); layout(true);
  }

  /* ---------- countdown ---------- */
  function tick() {
    if (!clockEls) return;
    var end = W.countdownTo ? Date.parse(W.countdownTo) : NaN, left = end - Date.now(), msg = '';
    if (isNaN(end)) msg = t('noDate');
    else if (left <= 0) {
      var f = function (d) { return new Date(d).toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' }); };
      msg = f(end) === f(Date.now()) ? t('today') : t('past');
    }
    clockEls.box.style.display = clockEls.head.style.display = msg ? 'none' : '';
    clockEls.msg.textContent = msg; clockEls.msg.style.display = msg ? '' : 'none';
    if (msg) return;
    var s = Math.floor(left / 1000), p = [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
    p.forEach(function (x, i) { clockEls.n[i].textContent = i ? String(x).padStart(2, '0') : x; });
  }
  setInterval(tick, 1000);

  var toastT; function toast(m) { var n = $('toast'); n.textContent = m; n.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(function () { n.classList.remove('on'); }, 2600); }

  /* ---------- the painted world ---------- */
  var cv = $('world'), g = cv.getContext('2d', { alpha: false }), rc = document.createElement('canvas'), rg = rc.getContext('2d'), wc = document.createElement('canvas'), wg = wc.getContext('2d'), bc = document.createElement('canvas'), bg = bc.getContext('2d'), bc2 = document.createElement('canvas'), bd = bc2.getContext('2d');
  var IMG = {}, w = 1, h = 1, res = 1, wide = 0, side = false, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var GAP = 14, EYE = 6, HOR = 0.6;
  // [picture, x on phone, x on desktop, depth, height, options]
  // options: f flip, w width given instead of height, a ground line, sway, glow spots, up lift
  var FL = { diya: [[0.5, 0.25, 1.35]], lamp: [[0.5, 0.235, 0.8]], float: [[0.507, 0.1, 0.85]], kund: [[0.5, 0.1, 2.7]], randal: [[0.094, 0.65, 0.75], [0.5, 0.65, 0.75], [0.906, 0.65, 0.75]] };
  var DAIS = function (wd, z) { return ['dais', 0, 0, z || 0.02, 0, { w: wd, a: 0.42 }]; };
  var ISLE = function (x, X, z, wd) { return ['isle', x, X, z + 0.02, 0, { w: wd, a: 0.42 }]; };
  // second drawings of the same person: a dance step, and closed eyes for a blink
  var STEP = { garbaW1: 1, garbaW2: 1, garbaW3: 1, garbaM1: 1, garbaM2: 1, garbaM3: 1 }, BLINK = { groom: 1, bride: 1, groom_mala: 1, bride_mala: 1, groom_haldi: 1, bride_mehndi: 1 };
  var FOOT = { garbaW1: 0.026, garbaW2: 0.026, garbaW3: 0.026, garbaM1: 0.026, garbaM2: 0.026, garbaM3: 0.026, car: 0.02 };
  var ART = {
    hero: [['pavilion', 0, 0, 2.6, 4.6], DAIS([4.6, 6.4], 2.6), ISLE(-3.4, -6.6, 4.2, 5), ISLE(3.4, 6.6, 4.2, 5), ['mango', -3.3, -6.6, 4.2, 5.6], ['blossom', 3.3, 6.6, 4.2, 5.6],
      ['peacock', -1.75, -3.3, 1.4, 2.1, { f: 1 }], ['float', 1.5, 3.2, 0.6, 0.62], ['float', -1.2, -4.6, -0.8, 0.55], ['lotus', 1.9, 6.0, -2.4, 1.7], ['lotus', -1.7, -5.2, -2.6, 1.5, { f: 1 }]],
    bless: [DAIS([4.8, 7.4]), ['ganesh', 0, 0, 0.1, 4], ['banana', -1.75, -3.4, 0.9, 4.6], ['banana', 1.75, 3.4, 0.9, 4.6, { f: 1 }], ['kalash', -1.55, -2.5, -0.3, 1.15], ['kalash', 1.55, 2.5, -0.3, 1.15],
      ['diya', -0.85, -1.5, -0.55, 0.32], ['diya', 0.85, 1.5, -0.55, 0.32], ['diya', 0, 0, -0.62, 0.34], ISLE(-4.4, -7, 4.8, 4.6), ISLE(4.4, 7, 4.8, 4.6), ['mango', -4.4, -7, 4.8, 5], ['mango', 4.4, 7, 4.8, 5],
      ['lotus', -1.9, -5.6, -2.5, 1.4, { f: 1 }], ['lotus', 1.9, 5.6, -2.5, 1.4]],
    couple: [['pavilion', 0, 0, 1.9, 5.5], ['swag', 0, 0, 1.2, 1.5, { up: 1.12 }], DAIS([4.4, 6.4]), ['@0', -0.78, -0.95, 0, 3.05], ['@1', 0.78, 0.95, 0, 3.05],
      ISLE(-4, -6.6, 4, 5), ISLE(4, 6.6, 4, 5), ['blossom', -4, -6.6, 4, 5.4], ['blossom', 4, 6.6, 4, 5.4, { f: 1 }], ['peacock', -2.3, -3.6, 1.2, 2.4], ['peacock', 2.3, 3.6, 1.2, 2.4, { f: 1 }],
      ['float', -1.3, -3.4, -1.6, 0.42], ['float', 1.3, 3.4, -1.6, 0.42]],
    family: [['haveli', 0, 0, 2.2, 5], ISLE(0, 0, 2, 9), DAIS([4.6, 6.6]), ['lamp', -1.75, -2.6, 0.2, 2.5], ['lamp', 1.75, 2.6, 0.2, 2.5], ['kalash', -1, -1.5, 0.3, 1.2], ['kalash', 1, 1.5, 0.3, 1.2], ['diya', 0, 0, -0.55, 0.36],
      ISLE(-4.6, -7.4, 4.4, 5), ISLE(4.6, 7.4, 4.4, 5), ['mango', -4.6, -7.4, 4.4, 5.2], ['blossom', 4.6, 7.4, 4.4, 5.2], ['float', -1.3, -4, -1.7, 0.42], ['float', 1.3, 4, -1.7, 0.42], ['lotus', -1.9, -6, -2.5, 1.3, { f: 1 }], ['lotus', 1.9, 6, -2.5, 1.3]],
    randal: [DAIS([4.8, 7]), ['randal', 0, 0, -0.05, 2.1], ['lamp', -1.95, -2.75, 0.9, 3], ['lamp', 1.95, 2.75, 0.9, 3], ['swag', 0, 0, 1.4, 2.6, { up: 1.75 }], ['kalash', -1.55, -3, -0.5, 0.95], ['kalash', 1.55, 3, -0.5, 0.95],
      ISLE(-4, -6.6, 4, 5), ISLE(4, 6.6, 4, 5), ['banana', -2.7, -4.6, 2.6, 4.6], ['banana', 2.7, 4.6, 2.6, 4.6, { f: 1 }], ['mango', -4.2, -7.2, 4, 5.2], ['blossom', 4.2, 7.2, 4, 5.2, { f: 1 }], ['float', -1.3, -4.2, -1.7, 0.42], ['float', 1.3, 4.2, -1.7, 0.42]],
    haldi: [DAIS([4.8, 7]), ['drape_y', 0, 0, 1, 4.35], ['groom_haldi', 0, 0, -0.05, 3.05], ['haldi', 0, 0, -0.75, 0.52], ['kalash', -1.75, -3.6, 0.2, 1.1], ['kalash', 1.75, 3.6, 0.2, 1.1], ['garbaW1', -9, -2.55, -0.1, 3.1, { fill: 1 }], ['garbaM1', 9, 2.55, -0.1, 3.1, { f: 1, fill: 1 }],
      ISLE(-4.2, -7.4, 4, 5), ISLE(4.2, 7.4, 4, 5), ['mango', -4, -7.4, 4, 5.2], ['mango', 4, 7.4, 4, 5.2, { f: 1 }], ['float', -1.4, -4, -1.8, 0.4], ['float', 1.4, 4, -1.8, 0.4]],
    mehndi: [DAIS([4.8, 7]), ['drape_g', 0, 0, 1.1, 4.35], ['poufs', 0, 0, 0.65, 0.92], ['bride_mehndi', 0, 0, -0.05, 2.95], ['mehndi', 0, 0, -0.8, 0.4], ['peacock', -1.95, -3.4, 0.4, 2.2], ['peacock', 1.95, 3.4, 0.4, 2.2, { f: 1 }],
      ISLE(-4.2, -7, 4, 5), ISLE(4.2, 7, 4, 5), ['blossom', -4, -7, 4, 5.4], ['blossom', 4, 7, 4, 5.4, { f: 1 }], ['float', -1.4, -4, -1.8, 0.4], ['float', 1.4, 4, -1.8, 0.4]],
    ganesh: [DAIS([4.8, 7.4]), ['ganesh', 0, 0, 0.1, 4], ['banana', -1.75, -3.4, 0.9, 4.6], ['banana', 1.75, 3.4, 0.9, 4.6, { f: 1 }], ['kalash', -1.55, -2.5, -0.3, 1.15], ['kalash', 1.55, 2.5, -0.3, 1.15]],
    mandap: [DAIS([4.8, 7], 1.4), ['pavilion', 0, 0, 1.6, 5], ['swag', 0, 0, 0.8, 1.4, { up: 1.02 }], ['kalash', 0, 0, 1, 1.5], ['banana', -1.7, -2.6, 1.8, 4.4], ['banana', 1.7, 2.6, 1.8, 4.4, { f: 1 }], ISLE(-1.7, -4.4, 0.3, 2.6), ISLE(1.7, 4.4, 0.3, 2.6),
      ['cow', -1.42, -4.4, 0.3, 1.75], ['cow', 1.42, 4.4, 0.3, 1.75, { f: 1 }], ['diya', -0.4, -1.2, 0.5, 0.32], ['diya', 0.4, 1.2, 0.5, 0.32], ISLE(4.6, 7.4, 5, 4.6), ['mango', 4.6, 7.4, 5, 4.8], ISLE(-4.6, -7.4, 5, 4.6), ['blossom', -4.6, -7.4, 5, 5]],
    garba: [DAIS([5.2, 9], 0.6), ['truss', 0, 0, 3.2, 4.6], ['garbaW1', -0.46, -1.15, 0, 2.7, { side: 0.08 }], ['garbaM1', 0.94, 1.25, 0, 2.8, { side: 0.08 }],
      ['dais', 0, 0, 1.5, 0, { w: [5.6, 9.4], up: 1.12 }], ['garbaM3', -1.92, -3.5, 1.2, 2.55, { side: 0.1, up: 1.3 }], ['garbaW2', -0.66, -1.2, 1.3, 2.5, { side: -0.1, up: 1.3 }], ['garbaM2', 0.66, 1.2, 1.3, 2.55, { side: 0.1, up: 1.3 }], ['garbaW3', 1.92, 3.5, 1.2, 2.5, { side: -0.1, up: 1.3 }],
      ['lights', 0, 0, 4.4, 5.9], ISLE(-5, -8, 5, 5), ISLE(5, 8, 5, 5), ['blossom', -5, -8, 5, 5.4], ['blossom', 5, 8, 5, 5.4], ['float', -1.35, -4.6, -1.9, 0.4], ['float', 1.35, 4.8, -1.9, 0.4], ['float', 9, -7, -0.6, 0.5], ['float', 9, 7, 0.6, 0.55]],
    jaan: [['lawn', 0, 0, 0.52, 0, { w: 14, a: 0.42 }], ['car', 0, 0.6, 0.4, 3.7, { drive: 1 }], ['truck', -1.6, -4.7, 2.7, 3.7, { drive: 0.8 }], ['garbaW3', -9, -2.9, 0.2, 3, { drive: 0.6 }], ['garbaW2', 9, 3.4, 0.9, 3.1, { drive: 0.6 }], ['jayaben', -9, -5.55, -0.15, 2.45, { drive: 0.6 }],
      ['mango', 4, 7, 6, 5.2], ['blossom', -4.4, -8.4, 6, 5.2], ['lotus', -1.8, -6, -2.5, 1.4, { f: 1 }], ['lotus', 1.8, 6, -2.5, 1.4]],
    venue: [['lawn', 0, 0, 1.4, 0, { w: 15, a: 0.42 }], ['pavilion', 0, 0, 5.4, 4.6], ['gate', 0, 0, 1, 4.9], ['banana', -2.7, -4, 2, 4.4], ['banana', 2.7, 4, 2, 4.4, { f: 1 }], ['mango', -4.6, -7, 4, 5.4], ['mango', 4.6, 7, 4, 5.4, { f: 1 }], ['kalash', -1.1, -1.3, 0.2, 1.05], ['kalash', 1.1, 1.3, 0.2, 1.05], ['cow', -9, -5.2, 0.3, 1.8], ['peacock', 9, 5.2, 0.3, 2.1, { f: 1 }],
      ['float', -0.9, -2, -1.5, 0.42], ['float', 0.9, 2, -1.5, 0.42], ['lotus', -1.8, -5.8, -2.5, 1.4, { f: 1 }], ['lotus', 1.8, 5.8, -2.5, 1.4]],
    varmala: [DAIS([4.8, 7]), ['gate', 0, 0, 1.5, 4.35], ['@0+', -0.72, -0.85, 0, 2.6], ['@1+', 0.72, 0.85, 0, 2.55], ['lights', 0, 0, 3.6, 5], ['kalash', -1.86, -2.8, 0.1, 0.9], ['kalash', 1.86, 2.8, 0.1, 0.9],
      ISLE(-4.2, -6.8, 4, 5), ISLE(4.2, 6.8, 4, 5), ['blossom', -4.2, -6.8, 4, 5.4], ['blossom', 4.2, 6.8, 4, 5.4, { f: 1 }], ['float', -1.3, -3.8, -1.7, 0.44], ['float', 1.3, 3.8, -1.7, 0.44], ['float', -2.6, -6.4, 0.4, 0.55], ['float', 2.6, 6.4, 0.4, 0.55]],
    wedding: [['pavilion', 0, 0, 1.9, 4.75], ['swag', 0, 0, 1.2, 1.3, { up: 0.97 }], DAIS([4.8, 7.2]), ['@0+', -0.98, -1.2, 0.3, 2.6], ['@1+', 0.98, 1.2, 0.3, 2.6], ['kund', 0, 0, -0.3, 0.6], ['kalash', -1.86, -2.9, 0.1, 0.9], ['kalash', 1.86, 2.9, 0.1, 0.9],
      ISLE(-4.4, -7, 4.4, 5), ISLE(4.4, 7, 4.4, 5), ['banana', -4, -6.6, 4.4, 5], ['banana', 4, 6.6, 4.4, 5, { f: 1 }], ['float', -1.2, -4, -1.7, 0.45], ['float', 1.2, 4, -1.7, 0.45], ['float', -2.6, -6.6, 0.6, 0.6], ['float', 2.6, 6.6, 0.6, 0.6]],
    guest: [DAIS([3, 3.6]), ['diya', 0, 0, 0, 1.15], ['float', -1.4, -2.6, 0.9, 0.7], ['float', 1.5, 2.8, 1.3, 0.75], ['float', -2.4, -5, 2.6, 0.7], ['float', 2.6, 5.4, 3, 0.7], ['float', -0.8, -4, -1.6, 0.42], ['float', 1.1, 4.4, -1.8, 0.42], ['float', 0.4, -1, 5, 0.7], ['pavilion', 0, 0, 8.6, 5.5]],
    end: [['pavilion', 0, 0, 3.4, 4.6], DAIS([4.6, 6.4], 3.4), ['@0', -0.5, -0.6, 3, 2], ['@1', 0.5, 0.6, 3, 2], ISLE(-3.6, -6.4, 4.4, 5), ISLE(3.6, 6.4, 4.4, 5), ['mango', -3.6, -6.4, 4.4, 5.4], ['blossom', 3.6, 6.4, 4.4, 5.4],
      ['float', -1.1, -2.4, 0.4, 0.55], ['float', 1.2, 2.6, 0.2, 0.55], ['lotus', -1.8, -5.6, -2.5, 1.5, { f: 1 }], ['lotus', 1.8, 5.6, -2.5, 1.5]]
  };
  // sky top, middle, horizon; night strength
  var SKY = {
    hero: ['#eab3c6', '#ffd2b4', '#fff3da', 0], bless: ['#efb2bd', '#ffd3ab', '#fff4d8', 0], randal: ['#eaa9c4', '#ffcdbd', '#fff4e0', 0], haldi: ['#fbc58d', '#ffe2ae', '#fffbe8', 0], mehndi: ['#a6d8d2', '#d9ede2', '#fff7e6', 0], varmala: ['#33205f', '#8b4a94', '#f8b3a2', 0.6], couple: ['#d3b1e6', '#f9c3d6', '#fff0e2', 0],
    family: ['#b3c4f0', '#efd0e6', '#fff4e0', 0],
    ganesh: ['#efb2bd', '#ffd3ab', '#fff4d8', 0], mandap: ['#a8c4f2', '#dbdaf6', '#fff2e4', 0], garba: ['#1c1350', '#50308e', '#cf86b8', 1],
    jaan: ['#f0a0a0', '#ffcf9f', '#fff4d6', 0], venue: ['#eaa9c4', '#ffcdbd', '#fff4e0', 0], wedding: ['#3b1a48', '#95405f', '#f7b886', 0.7],
    guest: ['#0d1238', '#28357e', '#8878c4', 1], end: ['#2b2463', '#8060aa', '#f8c0aa', 0.6]
  };
  var ORDER = couple.map(function (x) { return x; });
  function skyOf(i) { // the sky of a page, blended while its function changes
    var s = SCN[i]; if (!s.evs) return SKY[s.art] || SKY.bless;
    var n = 0, o = null; s.evs.forEach(function (e, q) { var f = s.f[q]; if (f <= 0) return; var K = SKY[e.scene] || SKY.bless; n += f; o = o ? [0, 1, 2].map(function (j) { return mix(o[j], K[j], f / n); }).concat(o[3] + (K[3] - o[3]) * f / n) : K; }); return o || SKY.bless;
  }
  var DROP = { haldi: 1, jaan: 1, mandap: 1 }; // scenes where marigold petals fall instead of rose
  var SPOT = { family: [[0, 0, 0, 2.6], [-0.95, -1.3, 0.2, 2.6], [0.95, 1.3, 0.2, 2.6], [-1.7, -2.5, 0.5, 2.5], [1.7, 2.5, 0.5, 2.5], [-9, -3.7, 0.7, 2.4], [9, 3.7, 0.7, 2.4]], haldi: [[-1.95, -3.7, -0.1, 2.4], [1.95, 3.7, -0.1, 2.4], [-3, -5.6, 0.7, 2.4], [3, 5.6, 0.7, 2.4]], mehndi: [[-1.85, -4.7, -0.1, 2.4], [1.85, 4.7, -0.1, 2.4]], couple: [[-2.05, -4.6, -0.2, 2.3], [2.05, 4.6, -0.2, 2.3], [-3.2, -5.9, 0.6, 2.3], [3.2, 5.9, 0.6, 2.3]], garba: [], jaan: [[-1.62, -2.9, -0.35, 2.05], [1.62, 2.9, -0.35, 2.05], [-2.6, -5.2, 0, 2.3], [2.7, 5.2, 0, 2.3]] };

  var hex = function (s) { return [1, 3, 5].map(function (i) { return parseInt(s.substr(i, 2), 16); }); };
  Object.keys(SKY).forEach(function (k) { for (var i = 0; i < 3; i++) SKY[k][i] = hex(SKY[k][i]); });
  var mix = function (a, b, k) { return [0, 1, 2].map(function (i) { return a[i] + (b[i] - a[i]) * k; }); };
  var rgb = function (c, a) { return 'rgba(' + (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0) + ',' + (a == null ? 1 : a) + ')'; };
  var sm = function (x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); };
  var seed = 5, rnd = function () { seed = seed * 16807 % 2147483647; return seed / 2147483647; };

  var items = [], names = {}, first = {};
  // scenes stand to the left and right in turn, so the camera glides past people and never through them
  function sceneX(q) { var i = Math.floor(q), f = q - i, D = 7.6 + 4.4 * wide, a = i % 2 ? D : 0, b = i % 2 ? 0 : D; return a + (b - a) * sm(f / 0.62); }
  function place() {
    items = [];
    var used = { couple: 0, family: 0, garba: 0, jaan: 0, haldi: 0, mehndi: 0 }, need = {};
    SCN.forEach(function (S0, i) {
      (S0.evs || [S0]).forEach(function (E, qi) { var s = { art: S0.evs ? E.scene : S0.art };
      var own = (W.people || []).some(function (p) { return p.scene === s.art; }); // our own people take the place of the stand-ins
      var list = (ART[s.art] || ART.bless).filter(function (a) { return !(own && a[5] && a[5].fill); });
      (W.people || []).forEach(function (p, n) {
        if (p.scene !== s.art || !p.picture) return;
        names['p' + n] = p.picture; if (p.blink) names['p' + n + '_blink'] = p.blink;
        if (s.art === 'garba' && !p.at) { list.push(['~p' + n, 6 + used.garba++, 0, 0.6, p.tall || 3]); return; }
        var q = p.at || (SPOT[s.art] && SPOT[s.art][used[s.art]++]); if (q) list.push(['p' + n, q[0], q[1], q[2], q[3], { sway: 1, name: p.name }]);
      });
      var ring = list.filter(function (a) { return a[0][0] === '~'; }).length;
      list.forEach(function (a) {
        var o = a[5] || {}, id = a[0], r = -1;
        if (id[0] === '@') id = ORDER[+id[1]] + (id[2] ? '_mala' : ''); if (id[0] === '~') { r = a[1] / ring; id = id.slice(1); }
        if (id !== 'lights') {
          names[id] = names[id] || 'art/' + id + '.webp'; if (i < 2) need[id] = 1;
          if (STEP[id]) names[id + 'b'] = 'art/' + id + 'b.webp';
          if (BLINK[id]) names[id + '_blink'] = 'art/' + id + '_blink.webp';
          if (id === 'car') names.wheel = 'art/wheel.webp';
        }
        items.push({ id: id, ev: S0.evs ? qi : -1, sc: i, xp: r < 0 ? a[1] : 0, xd: r < 0 ? a[2] : 0, z: i * GAP + a[3], h: a[4] * (id === 'groom' || id === 'groom_mala' ? 1.1 : 1), o: o, ring: r, ph: rnd() * 6.28 });
      });
      });
      if (i < N - 1) for (var k = 0; k < 3; k++) { // lotuses drifting between scenes
        var sg = k % 2 ? 1 : -1; items.push({ id: 'float', ev: -1, sc: i + (k + 1) / 4, xp: sg * (0.9 + rnd()), xd: sg * (2 + rnd() * 4), z: i * GAP + 7.4 + k * 1.2, h: 0.55, o: {}, ring: -1, ph: rnd() * 6.28 });
      }
    });
    names.toran = 'art/toran.webp'; names.lotus = 'art/lotus.webp'; need.toran = 1; first = need;
  }

  var stars = [], petals = [], hills = [];
  for (var i = 0; i < 110; i++) stars.push([rnd(), rnd() * 0.56, rnd() * 1.4 + 0.5, rnd() * 6.28]);
  for (i = 0; i < 22; i++) petals.push([rnd(), rnd(), 0.5 + rnd() * 0.8, rnd() * 6.28, 0.5 + rnd()]);
  for (i = 0; i < 3; i++) hills.push([rnd() * 9, rnd() * 9, rnd() * 9]);

  var glow = document.createElement('canvas'); glow.width = glow.height = 128;
  (function () { var c = glow.getContext('2d'), a = c.createRadialGradient(64, 64, 0, 64, 64, 64); a.addColorStop(0, 'rgba(255,238,170,1)'); a.addColorStop(0.22, 'rgba(255,190,80,.55)'); a.addColorStop(1, 'rgba(255,140,30,0)'); c.fillStyle = a; c.fillRect(0, 0, 128, 128); })();

  var shade = document.createElement('canvas'); shade.width = shade.height = 64;
  (function () { var c = shade.getContext('2d'), a = c.createRadialGradient(32, 32, 0, 32, 32, 32); a.addColorStop(0, 'rgba(50,16,30,.55)'); a.addColorStop(0.6, 'rgba(50,16,30,.28)'); a.addColorStop(1, 'rgba(50,16,30,0)'); c.fillStyle = a; c.fillRect(0, 0, 64, 64); })();
  /* the dream: clouds, mist, light and petals, each painted once and reused */
  function pic(W1, H1, f) { var c = document.createElement('canvas'); c.width = W1; c.height = H1; f(c.getContext('2d'), W1, H1); return c; }
  function puff(c, x, y, r, col, al) { var a = c.createRadialGradient(x, y, 0, x, y, r); a.addColorStop(0, 'rgba(' + col + ',' + al + ')'); a.addColorStop(0.45, 'rgba(' + col + ',' + al * 0.55 + ')'); a.addColorStop(1, 'rgba(' + col + ',0)'); c.fillStyle = a; c.fillRect(x - r, y - r, r * 2, r * 2); }
  function cloudPic(n) { return pic(420, 170, function (c, W1, H1) {
    for (var k = 0; k < n; k++) { var u = rnd(), x = 70 + u * (W1 - 140), top = Math.sin(u * 3.14), r = 24 + top * 34 * (0.6 + rnd() * 0.6); puff(c, x, H1 * 0.66 - top * 38 * rnd(), r, '255,255,255', 0.34); }
    for (k = 0; k < 9; k++) puff(c, 80 + k * 32, H1 * 0.7, 36, '255,236,240', 0.22);
  }); }
  var CLOUD = [cloudPic(34), cloudPic(26), cloudPic(42)], MIST = pic(256, 64, function (c) { c.scale(1, 0.25); puff(c, 128, 128, 128, '255,255,255', 0.95); });
  var DOT = pic(64, 64, function (c) { puff(c, 32, 32, 32, '255,250,232', 1); }), ORB = pic(64, 64, function (c) { var a = c.createRadialGradient(32, 32, 0, 32, 32, 31); a.addColorStop(0, 'rgba(255,248,230,.5)'); a.addColorStop(0.72, 'rgba(255,244,222,.62)'); a.addColorStop(0.9, 'rgba(255,240,214,.3)'); a.addColorStop(1, 'rgba(255,240,214,0)'); c.fillStyle = a; c.fillRect(0, 0, 64, 64); });
  var RAYS = pic(512, 512, function (c) {
    c.translate(256, 256); for (var k = 0; k < 9; k++) { c.save(); c.rotate(k / 9 * 6.283 + rnd() * 0.3); var wd = 0.1 + rnd() * 0.12, a = c.createLinearGradient(0, 0, 250, 0); a.addColorStop(0, 'rgba(255,248,222,.7)'); a.addColorStop(0.5, 'rgba(255,248,222,.3)'); a.addColorStop(1, 'rgba(255,248,222,0)'); c.fillStyle = a; for (var q = 1; q <= 14; q++) { c.globalAlpha = 0.05; c.beginPath(); c.moveTo(0, 0); c.lineTo(250, -250 * wd * q / 14); c.lineTo(250, 250 * wd * q / 14); c.fill(); } c.restore(); }
  });
  function petalPic(a0, a1, a2) { return pic(48, 60, function (c) {
    var a = c.createRadialGradient(24, 46, 2, 24, 30, 32); a.addColorStop(0, a2); a.addColorStop(0.45, a0); a.addColorStop(1, a1); c.fillStyle = a;
    c.beginPath(); c.moveTo(24, 57); c.bezierCurveTo(2, 42, 3, 12, 20, 4); c.quadraticCurveTo(24, 9, 28, 4); c.bezierCurveTo(45, 12, 46, 42, 24, 57); c.fill();
  }); }
  var ROSE = petalPic('#f7a3bd', '#fbc9d6', '#ee7fa2'), GOLD = petalPic('#ffc65c', '#ffe09a', '#f7a42f');
  var ROSE2 = blurOf(ROSE, 15), GOLD2 = blurOf(GOLD, 15), clouds = [], motes = [], beat = false, lite = false; // lite: a slow phone gives up the extra glow first, and only then the sharpness
  function blurOf(im, H1) { return pic(Math.max(1, Math.round(im.width * H1 / im.height)) + 4, H1 + 4, function (c, W1, h1) { c.imageSmoothingQuality = 'high'; c.drawImage(im, 2, 2, W1 - 4, h1 - 4); }); }
  for (i = 0; i < 9; i++) clouds.push([rnd() * 1.6, 0.03 + rnd() * 0.4, 0.55 + rnd() * 0.75, i % 3, 0.35 + rnd() * 0.65]);
  for (i = 0; i < 26; i++) motes.push([rnd(), rnd(), rnd(), rnd() * 6.28, 0.4 + rnd()]);
  // far trees and palaces melt a little, so the family in front stands out
  var FAR = /^(mango|blossom|banana|pavilion|haveli|truss|gate)$/;
  function soft(im) { if (!im.soft) { if (made) return null; made = 1; im.soft = blurOf(im, 150); } return im.soft; }
  // the raised stage of the garba night: pleated maroon cloth, from the platform down to the floor
  function riser(g, rx, ry, dep, y0) {
    var a = g.createLinearGradient(-rx, 0, rx, 0); a.addColorStop(0, '#4d0d24'); a.addColorStop(0.3, '#a3213f'); a.addColorStop(0.62, '#7c1531'); a.addColorStop(1, '#3a081a');
    var hem = function (y, up) { g.ellipse(0, y, rx, ry, 0, up ? Math.PI : 0, up ? Math.PI * 2 : Math.PI); };
    g.beginPath(); g.moveTo(rx, y0); g.lineTo(rx, y0 + dep); hem(y0 + dep); g.lineTo(-rx, y0); hem(y0, 1); g.closePath(); g.fillStyle = a; g.fill();
    g.lineWidth = Math.max(1, rx * 0.012); for (var k = 1; k < 26; k++) { var t = k / 26 * Math.PI, x = Math.cos(t) * rx, y = Math.sin(t) * ry; g.strokeStyle = k % 2 ? 'rgba(30,2,14,.38)' : 'rgba(255,170,150,.16)'; g.beginPath(); g.moveTo(x, y0 + y); g.lineTo(x, y0 + y + dep); g.stroke(); }
   
  }
  // strings of small lamps, S is the size of one unit on screen
  function lamps(c, S, time) {
    var cols = ['#ffe9a3', '#ffd05a', '#ffb3c8', '#fff3cf'], half = 3.4 + wide * 5, n = 3 + Math.round(wide * 3), W1 = half * 2 / n;
    for (var k = 0; k < n; k++) for (var row = 0; row < 2; row++) {
      var x0 = -half + k * W1, top = -(5.5 - row * 0.75), sag = 0.75 - row * 0.15;
      c.strokeStyle = 'rgba(70,40,60,.55)'; c.lineWidth = Math.max(1, S * 0.012); c.beginPath();
      for (var q = 0; q <= 16; q++) { var u = q / 16, yy = top + sag * 4 * u * (1 - u); c[q ? 'lineTo' : 'moveTo']((x0 + u * W1) * S, yy * S); } c.stroke();
      for (q = 0; q < 9; q++) {
        u = (q + 0.5) / 9; yy = top + sag * 4 * u * (1 - u) + 0.07; var tw = 0.72 + 0.28 * Math.sin(time * 2.1 + q * 1.7 + k * 2.3 + row), rr = S * 0.26 * tw;
        c.save(); c.globalAlpha *= tw; c.globalCompositeOperation = 'lighter'; c.drawImage(glow, (x0 + u * W1) * S - rr, yy * S - rr, rr * 2, rr * 2); c.restore();
        c.fillStyle = cols[(q + row) % 4]; c.beginPath(); c.arc((x0 + u * W1) * S, yy * S, S * 0.045, 0, 6.283); c.fill();
      }
    }
  }

  function layout(force) {
    var W0 = window.innerWidth, H0 = window.innerHeight, d = Math.min(window.devicePixelRatio || 1, 2) * quality;
    d = Math.min(d, Math.sqrt(2600000 / (W0 * H0)));
    if (!force && w === W0 && h === H0 && res === d) return;
    w = W0; h = H0; res = d;
    cv.width = Math.round(w * d); cv.height = Math.round(h * d);
    rc.width = wc.width = Math.round(w * d / 2); rc.height = wc.height = Math.round(h * d / 2);
    bc.width = Math.max(2, Math.round(w / 4)); bc.height = Math.max(2, Math.round(h / 4)); bc2.width = Math.max(2, Math.round(w / 9)); bc2.height = Math.max(2, Math.round(h / 9));
    side = h <= 520 && w / h >= 1.3;
    wide = sm(((side ? w * 0.46 : w) / h - 0.62) / 0.75);
    dirty = true;
  }

  function flame(c, x, y, s, time, ph, night) {
    var f = 1 + Math.sin(time * 9 + ph) * 0.08 + Math.sin(time * 23 + ph * 2) * 0.05;
    c.save(); c.globalCompositeOperation = 'lighter'; var r = s * (2.2 + night * 2.6) * f; c.globalAlpha *= 0.55 + 0.4 * night; c.drawImage(glow, x - r, y - s * 0.6 - r, r * 2, r * 2); c.restore();
    [[1, '#f0700f'], [0.68, '#ffb52e'], [0.36, '#fff6cf']].forEach(function (q) {
      var k = s * q[0], top = y - k * 1.5 * f, lean = Math.sin(time * 5 + ph) * k * 0.12;
      c.fillStyle = q[1]; c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x - k * 0.62, y - k * 0.1, x - k * 0.34, y - k * 0.8, x + lean, top); c.bezierCurveTo(x + k * 0.34, y - k * 0.8, x + k * 0.62, y - k * 0.1, x, y); c.fill();
    });
  }

  // people and things a guest can touch
  var PERSON = /^(p\d+|groom|bride|garba|jayaben)/, WHO = { garbaW1: 'bride', garbaM1: 'groom', garbaW2: 'gopi', garbaM2: 'shubham', garbaW3: 'twinkle', garbaM3: 'chirag', jayaben: 'jayaben' }, HOP = 0.85, BIG = /^(mango|blossom|banana|pavilion|haveli|gate|truss|drape|swag|lights|lawn|isle|dais|kund|poufs|toran)/, seen = [], bits = [], parX = 0, parTo = 0, tagIt = null, used1 = {};
  function label(it) {
    var k = WHO[it.id] || it.id, q; if (it.o && it.o.name) return v(it.o.name); if (/^groom/.test(k)) return v(W.groom); if (/^bride/.test(k)) return v(W.bride);
    q = (W.people || []).filter(function (x) { return x.name && x.picture === 'art/' + k + '.webp'; })[0]; return q ? v(q.name) : '';
  }
  // people take on the light of the scene they stand in: the evening colour from above, the glow of the lamps from below
  var MOOD = { garba: ['#f3edfb', '#ffb060', 0.5], varmala: ['#f7e6ee', '#ffb25a', 0.38], wedding: ['#fbe4d6', '#ffa548', 0.5], end: ['#e4d3ea', '#ffb25a', 0.4], couple: ['#fff0ec', '#fff', 0], haldi: ['#fff8e8', '#fff', 0], jaan: ['#fff5df', '#fff', 0], mehndi: ['#f1faf4', '#fff', 0] }, made = 0;
  function inLight(im, art) {
    var m = MOOD[art]; if (!m || !im) return im; var box = im.lit || (im.lit = {}); if (box[art]) return box[art]; if (made) return im; made = 1;
    var c = el('canvas'), x, gr, H = Math.min(900, im.height), Wd = Math.round(im.width * H / im.height); c.width = Wd; c.height = H; x = c.getContext('2d'); x.drawImage(im, 0, 0, Wd, H);
    x.globalCompositeOperation = 'multiply'; x.fillStyle = m[0]; x.fillRect(0, 0, Wd, H);
    if (m[2]) { gr = x.createLinearGradient(0, H, 0, H * 0.12); gr.addColorStop(0, m[1]); gr.addColorStop(1, 'rgba(255,170,90,0)'); x.globalCompositeOperation = 'soft-light'; x.globalAlpha = m[2]; x.fillStyle = gr; x.fillRect(0, 0, Wd, H); x.globalAlpha = 1; }
    x.globalCompositeOperation = 'destination-in'; x.drawImage(im, 0, 0, Wd, H); return (box[art] = c);
  }
  function under(x, y) { // the front-most thing at this point
    for (var i = seen.length - 1; i >= 0; i--) {
      var q = seen[i]; if (q.flat || q.al < 0.5 || BIG.test(q.id)) continue;
      var hw = q.W * (PERSON.test(q.id) ? 0.36 : 0.45); if (Math.abs(x - q.x) < hw && y > q.y - q.up - q.H * 0.98 && y < q.y - q.up + 4) return q;
    } return null;
  }
  function shower(x, y, n) { var now = performance.now() / 1000; if (calm) return; for (var i = 0; i < n; i++) { var a = Math.random() * 6.283, s = 0.25 + Math.random() * 0.55; bits.push([x, y, Math.cos(a) * s * 0.8, Math.sin(a) * s - 0.55, Math.random() * 6.28, now, 0.7 + Math.random() * 0.8, i % 3]); } if (bits.length > 160) bits.splice(0, bits.length - 160); }
  function touch(x, y) {
    var q = under(x, y), now = performance.now() / 1000, name = q ? label(q.it) : '';
    if (q) { q.it.hop = now; if (name) { used1.who = 1; tagIt = { it: q.it, till: now + 2.8 }; $('tag').textContent = name; } }
    shower(x, q && name ? q.y - q.up - q.H * 0.9 : y, q ? (q.id === 'ganesh' ? 34 : 16) : 9); dirty = true;
  }

  function draw(p, time) {
    var i0 = Math.max(0, Math.min(N - 1, Math.floor(p))), i1 = Math.min(N - 1, i0 + 1), k = sm(p - i0);
    var A = skyOf(i0), B = skyOf(i1), C = [mix(A[0], B[0], k), mix(A[1], B[1], k), mix(A[2], B[2], k)], night = A[3] + (B[3] - A[3]) * k, blush = 4 * k * (1 - k) * (0.18 + 0.32 * Math.abs(A[3] - B[3])); // one sky turns into the next through rose, never through grey
    C = [mix(C[0], [214, 120, 176], blush), mix(C[1], [250, 170, 178], blush), mix(C[2], [255, 214, 192], blush)];
    var hy = h * (HOR + 0.055 * (1 - wide)), cx = side ? w * 0.74 : w / 2, U = h * 0.1 * EYE, cam = p * GAP - EYE + (calm ? 0 : Math.sin(time * 0.23) * 0.07), camX = sceneX(p) + parX + (calm ? 0 : Math.sin(time * 0.17) * 0.045), i, a, y, it;
    g.setTransform(res, 0, 0, res, 0, 0); g.globalAlpha = 1; g.imageSmoothingQuality = 'high'; // small pictures stay clean
    var sky = g.createLinearGradient(0, 0, 0, hy); sky.addColorStop(0, rgb(C[0])); sky.addColorStop(0.55, rgb(C[1])); sky.addColorStop(1, rgb(C[2]));
    g.fillStyle = sky; g.fillRect(0, 0, w, hy + 1);
    // stars and moon, or a soft sun
    if (night > 0.02) {
      g.fillStyle = '#fff6da'; for (i = 0; i < stars.length; i++) { a = stars[i]; g.globalAlpha = night * (0.45 + 0.45 * Math.sin(time * 1.4 + a[3])); g.beginPath(); g.arc(a[0] * w, a[1] * h, a[2], 0, 6.283); g.fill(); }
    }
    var rich = !lite, haze = mix(C[2], C[1], 0.3 - night * 0.3), big = Math.max(w, h * 0.62);
    var sx = cx + w * (side ? -0.1 : 0.27), sy = h * 0.5, sr = h * 0.05;
    a = g.createRadialGradient(sx, sy, 0, sx, sy, sr * 8); a.addColorStop(0, 'rgba(255,249,226,' + (0.95 - night * 0.35) + ')'); a.addColorStop(0.18, 'rgba(255,244,214,' + (0.5 - night * 0.2) + ')'); a.addColorStop(0.5, 'rgba(255,232,206,' + (0.16 - night * 0.03) + ')'); a.addColorStop(1, 'rgba(255,232,206,0)'); g.fillStyle = a; g.fillRect(sx - sr * 8, sy - sr * 8, sr * 16, sr * 16);
    if (rich) { g.save(); g.translate(sx, sy); g.rotate(calm ? 0 : time * 0.012); g.globalAlpha = 0.55 - night * 0.3; a = h * 1.3; g.drawImage(RAYS, -a / 2, -a / 2, a, a); g.restore(); }
    g.globalAlpha = 1; a = g.createRadialGradient(sx, sy, sr * 0.72, sx, sy, sr * 1.12); a.addColorStop(0, night > 0.5 ? 'rgba(255,247,224,1)' : 'rgba(255,253,240,1)'); a.addColorStop(1, 'rgba(255,248,226,0)'); g.fillStyle = a; g.fillRect(sx - sr * 1.2, sy - sr * 1.2, sr * 2.4, sr * 2.4);
    for (i = 0; i < clouds.length; i++) { // slow clouds, the near ones slide a little faster than the far ones
      a = clouds[i]; var cw = big * a[2], ch = cw * 0.4, ox = (((a[0] + (calm ? 0 : time * 0.0022 * a[4]) - camX * 0.012 * a[4] - p * 0.05) % 1.6) + 1.6) % 1.6; g.globalAlpha = (0.55 - night * 0.36) * (0.5 + a[4] * 0.5); g.drawImage(CLOUD[a[3]], (ox - 0.3) * (w + cw * 0.4) - cw / 2, a[1] * h, cw, ch);
    } g.globalAlpha = 1;
    // far hills, each one paler and lost in mist at its foot
    for (i = 0; i < 3; i++) {
      a = hills[i]; var hc = mix(C[2], mix(C[0], [120, 88, 150], 0.5 + night * 0.1), 0.2 + i * 0.13), hg = g.createLinearGradient(0, hy - h * 0.12, 0, hy); hg.addColorStop(0, rgb(hc)); hg.addColorStop(1, rgb(mix(hc, haze, 0.75))); g.fillStyle = hg; g.beginPath(); g.moveTo(0, hy + 1);
      for (var x = 0; x <= w + 12; x += 12) { var q = (x - cx) / h * 5 + p * (0.5 + i * 0.35) + camX * (0.03 + i * 0.02); g.lineTo(x, hy - h * (0.082 - i * 0.02) - h * (0.032 - i * 0.006) * (Math.sin(q * 1.1 + a[0]) + 0.5 * Math.sin(q * 2.3 + a[1]) + 0.16 * Math.sin(q * 4.9 + a[2]))); }
      g.lineTo(w, hy + 1); g.fill();
    }
    // water: the colour of the sky, with the light lying across it
    a = g.createLinearGradient(0, hy, 0, h); a.addColorStop(0, rgb(haze)); a.addColorStop(0.3, rgb(mix(C[2], C[1], 0.75))); a.addColorStop(1, rgb(mix(C[1], C[0], 0.75 + night * 0.2)));
    g.fillStyle = a; g.fillRect(0, hy, w, h - hy);
    g.save(); g.translate(sx, hy); g.scale(0.34, 1); a = g.createRadialGradient(0, 0, 0, 0, 0, h * 0.42); a.addColorStop(0, 'rgba(255,250,228,' + (0.75 - night * 0.3) + ')'); a.addColorStop(1, 'rgba(255,246,220,0)'); g.fillStyle = a; g.fillRect(-h * 0.45, 0, h * 0.9, h * 0.45); g.restore();

    // gather what is in view
    made = 0;
    var L = [];
    for (i = 0; i < items.length; i++) {
      it = items[i]; var im = it.id === 'lights' ? glow : IMG[it.id]; if (!im) continue;
      var X = it.xp + (it.xd - it.xp) * wide, z = it.z, fx = it.o.f ? -1 : 1, rot = 0, up = it.o.up || 0, roll = 0, tall = 1, shut = null, sha = 0;
      if (it.sc === Math.floor(it.sc)) { X += it.sc % 2 ? 7.6 + 4.4 * wide : 0; } else X += sceneX(it.sc); X -= camX;
      if (it.o.side && !calm) X += Math.sin(time * 0.95) * it.o.side; var dd = z - cam; if (it.ring >= 0) { var th = it.ring * 6.283 + time * 0.2, R = 1.5 + wide * 1.7; X += Math.cos(th) * R; z += Math.sin(th) * (0.95 + wide * 0.35); dd = z - cam; }
      if (dd < 1.3 || dd > 19) continue;
      var al = sm((19 - dd) / 5.5) * (/^(mango|blossom)/.test(it.id) || it.id === 'isle' && it.z - it.sc * GAP > 2 ? sm((dd - 5.4) / 3) : FAR.test(it.id) || it.id === 'isle' ? sm((dd - 4) / 1.9) : sm((dd - 1.4) / 1.7)); if (it.ev >= 0) al *= sm(SCN[it.sc].f[it.ev]); if (al < 0.01) continue;
      if (it.o.drive) { var away = Math.max(-1, Math.min(1, p - it.sc)), go2 = -away * 8 * it.o.drive - (calm ? 0 : 0.28 * Math.sin(time * 0.45)); X += go2; roll = -go2; }
      if (STEP[it.id] && !calm) { // step, hop, step, hop: each beat swaps the drawing at the top of the hop
        var bt = time * 1.9 + it.ph * 0.5, bf = bt - Math.floor(bt); if (Math.floor(bt + 0.5) % 2 && IMG[it.id + 'b']) im = IMG[it.id + 'b'];
        up += Math.sin(bf * 3.1416) * 0.1; tall = 1 - Math.pow(1 - Math.sin(bf * 3.1416), 6) * 0.035;
      } else if ((BLINK[it.id] || it.o.sway) && !calm) { // breathe, sway a little, and close the eyes softly now and then
        tall = 1 + Math.sin(time * 1.5 + it.ph) * 0.005; rot = Math.sin(time * 0.8 + it.ph) * 0.007;
        var bk = (time + it.ph * 1.3) % 4.3 / 0.26; if (bk < 1 && IMG[it.id + '_blink']) { shut = IMG[it.id + '_blink']; sha = Math.min(1, Math.sin(bk * 3.1416) * 1.5); }
      }
      if (PERSON.test(it.id) && it.sc === Math.floor(it.sc)) { var mo = it.ev >= 0 ? SCN[it.sc].evs[it.ev].scene : SCN[it.sc].art; im = inLight(im, mo); if (shut) shut = inLight(shut, mo); }
      var hp = it.hop ? (time - it.hop) / HOP : 9; if (hp >= 0 && hp < 1 && !calm) { up += Math.abs(Math.sin(hp * 6.283)) * (1 - hp) * (PERSON.test(it.id) ? 0.34 : 0.16); rot += Math.sin(hp * 12.566) * (1 - hp) * 0.03; }
      if (it.id === 'float') { up = Math.sin(time * 0.9 + it.ph) * 0.02; rot = Math.sin(time * 0.7 + it.ph) * 0.012; }
      if (it.id === 'parasol') rot = Math.sin(time * 0.8) * 0.02;
      if (it.id === 'swag') rot = Math.sin(time * 0.7 + it.ph) * 0.006;
      if (it.id === 'peacock' || it.id === 'cow') tall = 1 + Math.sin(time * 1.2 + it.ph) * 0.006;
      var S = U / dd, wd = it.o.w, H, WW;
      if (wd) { WW = (wd.length ? wd[0] + (wd[1] - wd[0]) * wide : wd) * S; H = WW * im.height / im.width; } else { H = it.h * S; WW = H * im.width / im.height; if (it.id === 'lights') WW = 20 * S; }
      var sxx = cx + X * S; if (sxx + WW / 2 < 0 || sxx - WW / 2 > w) continue;
      L.push({ it: it, lit: hp >= 0 && hp < 3 ? 1 - hp / 3 : 0, im: im, shut: shut, sha: sha, id: it.id, z: z, x: sxx, y: hy + 2 * S, W: WW, H: H, al: al, fx: fx, rot: rot, up: up * S, a: it.o.a == null ? 1 : it.o.a, S: S, ph: it.ph, flat: !!wd, tall: tall, roll: roll, air: up > 0.6 || it.id === 'float' || it.id === 'lights', foot: FOOT[it.id] || 0 });
    }
    L.sort(function (m, n) { return n.z - m.z; }); seen = L;

    // reflections, painted once then rippled in strips
    rg.setTransform(1, 0, 0, 1, 0, 0); rg.clearRect(0, 0, rc.width, rc.height); rg.setTransform(res / 2, 0, 0, res / 2, 0, 0);
    for (i = 0; i < L.length; i++) { it = L[i]; if (it.flat || it.id === 'lights') continue; rg.globalAlpha = it.al * 0.62; rg.save(); rg.translate(it.x, it.y + it.up); rg.scale(it.fx, -0.8); rg.rotate(-it.rot); rg.drawImage(it.im, -it.W / 2, -it.H * (1 - it.foot), it.W, it.H); rg.restore(); }
    // whole pixels only, so no lines show between the strips
    var top = Math.floor(hy * res / 2), st = Math.max(1, Math.round(rc.height / 300)); wg.setTransform(1, 0, 0, 1, 0, 0); wg.clearRect(0, 0, wc.width, wc.height);
    for (y = top; y < rc.height; y += st) { var dp = (y - top) / (rc.height - top), yy0 = y * 2 / res, off = (Math.sin(yy0 * 0.11 + time * 1.7) + 0.6 * Math.sin(yy0 * 0.043 - time * 1.1)) * (0.6 + dp * 4.2) * res / 2; wg.drawImage(rc, 0, y, rc.width, st, off, y, rc.width, st); }
    a = wg.createLinearGradient(0, top, 0, rc.height); a.addColorStop(0, 'rgba(0,0,0,.28)'); a.addColorStop(1, 'rgba(0,0,0,.6)'); wg.globalCompositeOperation = 'destination-out'; wg.fillStyle = a; wg.fillRect(0, top, rc.width, rc.height); wg.globalCompositeOperation = 'source-over';
    g.globalAlpha = 1; g.drawImage(wc, 0, 0, w, h);
    // sparkles on the water, soft at both ends
    for (i = 0; i < 40; i++) { a = stars[i]; var yy = hy + (h - hy) * Math.pow(a[0], 1.6), tw = Math.sin(time * 1.3 + a[3] * 3); if (tw < 0.1) continue; g.globalAlpha = (tw - 0.1) * 0.5; var gw = 14 + 80 * (yy - hy) / (h - hy); g.drawImage(MIST, ((a[1] * 1.9 + a[0] * 3.7) % 1) * w - gw / 2, yy, gw, 2 + gw * 0.035); }
    // mist along the shore, so there is no hard line between water and land
    function veil(al, up, dn) { var m = g.createLinearGradient(0, hy - h * up, 0, hy + h * dn); m.addColorStop(0, rgb(haze, 0)); m.addColorStop(0.55, rgb(haze, al)); m.addColorStop(1, rgb(haze, 0)); g.globalAlpha = 1; g.fillStyle = m; g.fillRect(0, hy - h * up, w, h * (up + dn)); }
    veil(0.7 - night * 0.2, 0.05, 0.06); var LAY = [14, 12.4, 11, 9.8, 8.8], ly = 0;

    for (i = 0; i < L.length; i++) {
      it = L[i]; while (ly < 5 && it.z - cam < LAY[ly]) { ly++; veil(0.13 - night * 0.01, 0.2, 0.08); }
      if (it.id === 'lights') { g.globalAlpha = it.al; g.save(); g.translate(it.x, it.y); lamps(g, it.S, time); g.restore(); continue; }
      if (!it.flat && !it.air) { var sw = it.W * (it.id === 'gate' || it.id === 'truss' ? 0 : 0.86), sh = Math.min(it.S * 0.34, sw * 0.2); g.globalAlpha = it.al * (1 - Math.min(0.5, it.up / it.S * 3)); if (sw) g.drawImage(shade, it.x - sw / 2, it.y - sh * 0.55, sw, sh); }
      g.globalAlpha = it.al; g.save(); g.translate(it.x, it.y - it.up); if (it.rot && it.up > it.S * 0.6) { g.translate(0, -it.H); g.rotate(it.rot); g.translate(0, it.H); } else if (it.rot) g.rotate(it.rot); g.scale(it.fx, it.tall); if (it.id === 'dais' && it.up > it.S * 0.5) riser(g, it.W * 0.485, it.H * 0.30, it.up, -it.H * 0.03); g.drawImage(it.im, -it.W / 2, -it.H * (it.a - it.foot), it.W, it.H); if (rich && FAR.test(it.id) && it.z - cam > 7.2) { var sf = soft(it.im); if (sf) { g.globalAlpha = it.al * Math.min(0.62, (it.z - cam - 7.2) * 0.3); g.drawImage(sf, -it.W / 2 * sf.width / (sf.width - 4), -it.H * (it.a - it.foot) - it.H * 2 / 150, it.W * sf.width / (sf.width - 4), it.H * 154 / 150); g.globalAlpha = it.al; } }
      if (it.id === 'isle' || it.id === 'lawn') { g.globalAlpha = it.al * (0.95 - night * 0.5); g.drawImage(MIST, -it.W * 0.62, it.H * 0.2, it.W * 1.24, it.H * 0.62); g.globalAlpha = it.al; } if (it.shut) { g.globalAlpha = it.al * it.sha; g.drawImage(it.shut, -it.W / 2, -it.H * (it.a - it.foot), it.W, it.H); g.globalAlpha = it.al; }
      if (it.id === 'car' && IMG.wheel) for (n = 0; n < 2; n++) { var wr = it.H * 0.0868; g.save(); g.translate(((n ? 1062 : 230) / 1300 - 0.5) * it.W, (946 / 1060 - 1 + it.foot) * it.H); g.rotate(it.roll * it.S / wr); g.drawImage(IMG.wheel, -wr * 1.196, -wr * 1.196, wr * 2.392, wr * 2.392); g.restore(); }
      var fl = FL[it.id]; if (fl) for (var n = 0; n < fl.length; n++) flame(g, (fl[n][0] - 0.5) * it.W, -it.H + fl[n][1] * it.H, (it.id === 'randal' ? it.S * 0.13 : it.id === 'diya' ? it.H * 0.42 : it.id === 'float' ? it.H * 0.3 : it.S * 0.11) * fl[n][2] * (1 + it.lit * 0.9), time, it.ph, Math.min(1, night + it.lit));
      g.restore();
    }
    // garland across the top at the start and the end
    var tor = Math.max(1 - p * 2.2, 0), im2 = IMG.toran; if (im2 && tor > 0) { var tw2 = Math.max(w, h * 0.95), th2 = tw2 * im2.height / im2.width; g.globalAlpha = 1; g.save(); if (w > h * 0.7) { g.beginPath(); g.rect(0, 0, w / 2 - tw2 * 0.06, h); g.rect(w / 2 + tw2 * 0.06, 0, w, h); g.clip(); } // on wide screens the middle strand would hang behind the names
      g.drawImage(im2, w / 2 - tw2 / 2, -th2 * (0.42 + (1 - tor)) , tw2, th2); g.restore(); }
    // the whole picture glows softly: its own light, blurred and laid back over it
    if (rich) {
      var bw = bc.width, bh = bc.height; if ((beat = !beat)) { bg.setTransform(1, 0, 0, 1, 0, 0); bg.globalCompositeOperation = 'copy'; bg.globalAlpha = 1; bg.drawImage(cv, 0, 0, bw, bh); bd.setTransform(1, 0, 0, 1, 0, 0); bd.globalCompositeOperation = 'copy'; bd.drawImage(bc, 0, 0, bc2.width, bc2.height);
      bd.globalCompositeOperation = 'multiply'; bd.drawImage(bc, 0, 0, bc2.width, bc2.height); } g.imageSmoothingQuality = 'high'; g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.06 + night * 0.32; g.drawImage(bc2, 0, 0, w, h); g.globalCompositeOperation = 'soft-light'; g.globalAlpha = 0.34; g.drawImage(bc2, 0, 0, w, h); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
    }
    // drifting lights: pale and round by day, like fireflies at night
    if (!calm) for (i = 0; i < motes.length * (0.6 + wide * 0.4); i++) {
      a = motes[i]; var my = 1.05 - ((a[1] + time * 0.012 * a[4]) % 1.15), mx = a[0] + Math.sin(time * 0.3 * a[4] + a[3]) * 0.04, tk = 0.5 + 0.5 * Math.sin(time * (0.7 + a[2]) + a[3]), orb = a[2] > 0.72, mr = h * (orb ? 0.012 + a[2] * 0.016 : 0.004 + a[2] * 0.006);
      g.globalAlpha = (orb ? 0.2 + 0.16 * tk : 0.35 + 0.6 * tk) * Math.min(1, my * 6); if (night > 0.4 && !orb) { g.globalCompositeOperation = 'lighter'; mr *= 1.9; g.drawImage(glow, mx * w - mr, my * h - mr, mr * 2, mr * 2); g.globalCompositeOperation = 'source-over'; } else g.drawImage(orb ? ORB : DOT, mx * w - mr, my * h - mr, mr * 2, mr * 2);
    }
    // falling petals: soft, never edge-on, and a few large ones out of focus close to the eye
    var gold = DROP[artOf(SCN[Math.round(p)])]; if (!calm) for (i = 0; i < petals.length * (0.6 + wide * 0.4); i++) {
      a = petals[i]; var near = i % 7 === 0, ps = h * (near ? 0.036 : 0.015) * a[2], py = ((a[1] + time * (near ? 0.05 : 0.03) * a[4]) % 1.15) * h - h * 0.06, px = ((a[0] + Math.sin(time * 0.5 + a[3]) * 0.05 + time * 0.008) % 1.1 - 0.05) * w;
      g.globalAlpha = near ? 0.38 : 0.9; g.save(); g.translate(px, py); g.rotate(time * a[4] * 0.7 + a[3]); g.scale(1, 0.62 + 0.38 * Math.sin(time * 1.6 * a[4] + a[3])); g.drawImage(gold ? (near ? GOLD2 : GOLD) : (near ? ROSE2 : ROSE), -ps / 2, -ps * 0.62, ps, ps * 1.25); g.restore();
    }
    // petals thrown by a touch
    for (i = bits.length - 1; i >= 0; i--) {
      a = bits[i]; var bt2 = time - a[5]; if (bt2 > 1.7) { bits.splice(i, 1); continue; } if (bt2 < 0) bt2 = 0; var bi = a[7] === 1 ? ROSE : GOLD, bs = h * 0.017 * a[6]; if (a[7] === 2) { bs *= 1.5 * (1 - bt2 / 1.8); g.globalAlpha = Math.min(1, (1.7 - bt2) * 1.2); g.globalCompositeOperation = 'lighter'; g.drawImage(glow, a[0] + a[2] * h * 0.6 * bt2 - bs, a[1] + a[3] * h * 0.3 * bt2 - bs, bs * 2, bs * 2); g.globalCompositeOperation = 'source-over'; continue; }
      g.globalAlpha = Math.min(1, (1.7 - bt2) * 1.6); g.save(); g.translate(a[0] + a[2] * h * 0.4 * bt2, a[1] + (a[3] * bt2 + 0.62 * bt2 * bt2) * h * 0.42); g.rotate(a[4] + bt2 * 5); g.scale(1, 0.65 + 0.35 * Math.sin(bt2 * 9 + a[4])); g.drawImage(bi, -bs / 2, -bs * 0.6, bs, bs * 1.2); g.restore();
    }
    g.globalAlpha = 1;
  }
  // the name tag follows the person who was touched
  function tagFrame(now) {
    var n = $('tag'), q = tagIt && now < tagIt.till ? seen.filter(function (x) { return x.it === tagIt.it; })[0] : null, on = !!(q && q.al > 0.6);
    n.classList.toggle('on', on); if (!on) return;
    var hw = n.offsetWidth / 2 + 8; n.style.transform = 'translate(' + Math.max(hw, Math.min(w - hw, q.x)).toFixed(1) + 'px,' + (q.y - q.up - q.H - 10).toFixed(1) + 'px) translate(-50%,-100%)';
  }

  /* ---------- moving through the invitation ---------- */
  // The guest's own scroll moves everything. Nothing moves ahead by itself; a stop between two pages settles gently on the nearest one.
  var sc = $('scroll'), pos = 0, goal = 0, to = 0, opened = false, dirty = true, quality = 1, slow = 0, frames = 0, last = 0;
  var glide = null, down = false, movedAt = 0, byHand = 0, asked = false, dots = [], hintFor = null, hintT = 0;
  function pageH() { return sc.clientHeight || h || 1; }
  function go(i) {
    i = Math.max(0, Math.min(N - 1, i)); var H = pageH();
    if (calm) { sc.scrollTop = i * H; goal = pos = i; dirty = true; settle(); return; }
    glide = { a: sc.scrollTop, b: i * H, t: -1, d: Math.min(2200, 700 + 420 * Math.abs(i * H - sc.scrollTop) / H) };
  }
  function settle() { // which page the guest is on now
    var i = Math.max(0, Math.min(N - 1, Math.round(pos))); if (i === to && asked) return; to = i; asked = true;
    dots.forEach(function (b, k) { if (k === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    cards.forEach(function (c, k) { c.setAttribute('aria-hidden', k === i ? 'false' : 'true'); c.inert = k !== i; }); openBtn.inert = i !== 0;
  }
  function paintNav() { asked = false; settle(); }
  function meet() { if (opened) return; opened = true; $('sound').hidden = false; $('steps').hidden = false; document.body.classList.add('open'); play(); }
  function begin() { meet(); go(1); }
  // one small line at the bottom: how to move, then what can be touched
  function hintNow(now) {
    var s = SCN[to], k = !opened || to === 0 || to === N - 1 ? '' : byHand < 2 && to === 1 ? 'hint' : s.card === 'family' && !used1.who ? 'hintWho' : s.evs && s.evs.length > 1 && !used1.day ? 'hintDay' : '';
    if (Math.abs(pos - to) > 0.08) k = ''; if (k !== hintFor) { hintFor = k; hintT = now; $('hint').hidden = true; if (k) $('hint').replaceChildren(el('span', k === 'hint' ? 'up' : '', t(k))); }
    if (k && $('hint').hidden && now - hintT > 700) $('hint').hidden = false;
  }
  function showCards() {
    for (var i = 0; i < N; i++) { var c = cards[i], d = pos - i, a = sm(1 - (Math.abs(d) - 0.1) / 0.3); c.classList.toggle('on', a > 0.01); c.classList.toggle('live', a > 0.9); c.style.opacity = a; c.style.transform = calm ? '' : 'translateY(' + (-d * 60).toFixed(1) + 'px) scale(' + (1 + d * 0.12).toFixed(3) + ')'; if (!i) { openBtn.style.opacity = a; openBtn.style.visibility = a > 0.01 ? '' : 'hidden'; } }
  }
  function frame(now) {
    requestAnimationFrame(frame); if (!ready) return;
    var dt = Math.max(0, now - last), H = pageH(), i; last = now;
    if (dt < 200 && !document.hidden) { frames++; slow += dt; if (frames === 50) { if (slow / frames > 34) { if (!lite) lite = true; else if (quality > 0.5) { quality *= 0.75; layout(); } } frames = slow = 0; } }
    if (glide) { // a tap on a dot, a key, or the last bit of a scroll
      if (glide.t < 0) glide.t = now; var k = Math.min(1, (now - glide.t) / glide.d);
      sc.scrollTop = glide.a + (glide.b - glide.a) * (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2); if (k === 1) glide = null;
    } else if (!down && now - movedAt > 140) {
      var off = sc.scrollTop / H - to; // a small nudge comes back, a real scroll carries on to the next page
      if (Math.abs(sc.scrollTop - Math.round(sc.scrollTop / H) * H) > 1.5) { i = off > 0 ? Math.floor(sc.scrollTop / H + (off < 1 ? 0.86 : 0.5)) : Math.ceil(sc.scrollTop / H - (off > -1 ? 0.86 : 0.5)); glide = { a: sc.scrollTop, b: Math.max(0, Math.min(N - 1, i)) * H, t: -1, d: 620 }; }
    }
    goal = Math.max(0, Math.min(N - 1, sc.scrollTop / H));
    if (pos !== goal) { pos = calm ? goal : pos + (goal - pos) * (1 - Math.exp(-dt / 95)); if (Math.abs(goal - pos) < 0.0006) pos = goal; dirty = true; if (pos > 0.3) meet(); }
    if (!glide && Math.abs(pos - Math.round(pos)) < 0.06 || Math.abs(pos - to) > 0.9) settle();
    SCN.forEach(function (s) { if (s.evs) s.evs.forEach(function (e, q) { var g1 = q === s.sel ? 1 : 0; if (s.f[q] !== g1) { s.f[q] = Math.max(0, Math.min(1, s.f[q] + (g1 ? 1 : -1) * dt / 650)); dirty = true; } }); });
    if (parX !== parTo) { parX += (parTo - parX) * (1 - Math.exp(-dt / 160)); if (Math.abs(parTo - parX) < 0.001) parX = parTo; dirty = true; }
    if (dirty) showCards();
    if (dirty || !calm) draw(pos, calm ? 0 : now / 1000);
    tagFrame(now / 1000); hintNow(now); dirty = false;
  }

  sc.addEventListener('scroll', function () { if (!glide) movedAt = performance.now(); }, { passive: true });
  function hand() { glide = null; movedAt = performance.now(); }
  sc.addEventListener('wheel', function (e) { if (Math.abs(e.deltaY) > 3) { if (!glide) byHand++; hand(); } }, { passive: true });
  sc.addEventListener('touchstart', function () { down = true; hand(); }, { passive: true });
  ['touchend', 'touchcancel'].forEach(function (n) { sc.addEventListener(n, function (e) { if (e.touches && e.touches.length) return; down = false; movedAt = performance.now(); byHand++; if (want && au.paused) play(); }, { passive: true }); });
  sc.addEventListener('mousedown', function () { glide = null; down = true; }); addEventListener('mouseup', function () { if (down) { down = false; movedAt = performance.now(); } });
  sc.addEventListener('click', function (e) { if (want && au.paused) play(); if (e.target.closest && e.target.closest('button,a,input')) return; touch(e.clientX, e.clientY); });
  sc.addEventListener('mousemove', function (e) { if (calm) return; parTo = (e.clientX / w - 0.5) * 0.5; if (!e.target.closest('button,a')) sc.style.cursor = under(e.clientX, e.clientY) ? 'pointer' : ''; });
  document.addEventListener('mouseleave', function () { parTo = 0; });
  addEventListener('keydown', function (e) {
    if (/input/i.test(e.target.tagName)) return;
    var f = { ArrowDown: 1, ArrowRight: 1, PageDown: 1, ArrowUp: -1, ArrowLeft: -1, PageUp: -1 }[e.key]; if (f) { e.preventDefault(); byHand++; go((glide ? Math.round(glide.b / pageH()) : to) + f); }
    if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); go(e.key === 'Home' ? 0 : N - 1); }
  });
  $('pages').style.height = N * 100 + '%';
  SCN.forEach(function (s, i) { var b = el('button'); b.type = 'button'; b.onclick = function () { go(i); }; dots.push(add($('steps'), b).lastChild); });
  addEventListener('resize', function () { var p = to; layout(); glide = null; sc.scrollTop = p * pageH(); pos = goal = p; dirty = true; });
  // each side of the switch names its own language, so a second tap never flips it back
  function setLang(l) { nudged = true; nudge(false); if (l === lang) return; lang = l; try { sessionStorage.setItem(pick, l); } catch (e) {} build(); paintNav(); showCards(); }
  $('to-gu').onclick = function () { setLang('gu'); }; $('to-en').onclick = function () { setLang('en'); };
  var nudged = false;
  function nudge(on) { if (on && nudged) return; document.body.classList.toggle('nudge', on); if (on) { var o = lang === 'gu' ? 'en' : 'gu'; $('tip').textContent = t('otherTip'); $('tip').onclick = function () { setLang(o); }; nudged = true; setTimeout(function () { nudge(false); }, 6500); } }

  /* ---------- music ---------- */
  var au = $('music'), want = false; au.volume = 0.55;
  function soundLabel() {
    var on = !au.paused; $('sound').setAttribute('aria-label', t(on ? 'soundOff' : 'soundOn'));
    $('sound').innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/>' + (on ? '<path d="M16.5 9a4 4 0 010 6M19 6.5a8 8 0 010 11"/>' : '<path d="M17 9.5l5 5M22 9.5l-5 5"/>') + '</svg>';
  }
  function play() { want = true; var r = au.play(); if (r && r.catch) r.catch(function () { soundLabel(); }); }
  au.addEventListener('play', soundLabel); au.addEventListener('pause', soundLabel);
  $('sound').onclick = function () { if (au.paused) play(); else { want = false; au.pause(); } };
  document.addEventListener('visibilitychange', function () { if (document.hidden) au.pause(); else if (want) play(); });

  /* ---------- preview only: try a guest name ---------- */
  if (W.previewNameBox) {
    var f = el('form'); f.id = 'try'; var inp = el('input'); inp.placeholder = t('tryName'); inp.setAttribute('aria-label', 'Guest name'); inp.value = guest;
    var sb = el('button', '', 'OK'); add(f, inp, sb); document.body.appendChild(f);
    f.onsubmit = function (e) { e.preventDefault(); guest = cleanName(inp.value); inp.blur(); build(); paintNav(); showCards(); };
  }

  /* ---------- load pictures, then start ---------- */
  var ready = false; place(); build(); paintNav();
  var ids = Object.keys(names), now0 = ids.filter(function (id) { return first[id]; }), later = ids.filter(function (id) { return !first[id]; }), done = 0;
  function one(id) {
    return new Promise(function (ok) {
      var im = new Image(); im.decoding = 'async';
      im.onload = function () { IMG[id] = im; dirty = true; ok(); }; im.onerror = function () { ok(); }; // a missing picture never blocks the invitation
      im.src = names[id];
    });
  }
  function show(id) { return one(id).then(function () { $('bar').style.width = Math.round(++done / now0.length * 100) + '%'; }); }
  var fonts = document.fonts && document.fonts.load ? Promise.all(['20px Shaadi', '20px Vivah'].map(function (x) { return document.fonts.load(x, 'અA'); })).catch(function () {}) : null;
  var start = function () { if (ready) return; ready = true; last = performance.now(); sc.scrollTop = 0; layout(true); showCards(); document.body.classList.remove('loading'); $('loader').classList.add('done'); setTimeout(function () { $('loader').style.display = 'none'; }, 1100); setTimeout(function () { nudge(true); }, 3500); };
  Promise.all(now0.map(show).concat(fonts)).then(function () { later.forEach(one); setTimeout(start, 500); }); // the later scenes load while the first ones play
  setTimeout(start, 20000); // very slow line: begin with whatever has arrived
  requestAnimationFrame(frame);
})();
