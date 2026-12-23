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
      invite: 'બે પરિવારના મિલનના આ શુભ પ્રસંગે આપને સપરિવાર પધારવા અમારું હાર્દિક આમંત્રણ છે.',
      sonOf: 'સુપુત્ર', dauOf: 'સુપુત્રી', couple: 'શુભ લગ્ન', families: 'અમારો પરિવાર',
      date: 'તારીખ', time: 'સમય', place: 'સ્થળ', dress: 'પહેરવેશ', dinner: 'ભોજન',
      venue: 'લગ્ન સ્થળ', map: 'નકશો ખોલો', noMap: 'નકશાની લિંક હજી ઉમેરી નથી',
      presence: 'આપની હાજરી એ જ અમારી સૌથી મોટી ભેટ', come: 'જરૂરથી પધારજો',
      left: 'શુભ ઘડીને બાકી', d: 'દિવસ', h: 'કલાક', m: 'મિનિટ', s: 'સેકન્ડ',
      noDate: 'તારીખ ટૂંક સમયમાં જણાવીશું', today: 'આજે જ છે એ શુભ દિવસ', past: 'આપના આશીર્વાદ બદલ આભાર',
      reply: 'WhatsApp પર જવાબ આપો', call: 'ફોન:', noPhone: 'ફોન નંબર હજી ઉમેર્યો નથી',
      wa: 'જય શ્રી કૃષ્ણ 🙏\nઅમે લગ્નમાં જરૂર આવીશું.', from: 'નિમંત્રક',
      hint: 'આગળ જોવા ઉપર સરકાવો', next: 'આગળ', back: 'પાછળ', soundOn: 'સંગીત ચાલુ કરો', soundOff: 'સંગીત બંધ કરો',
      otherTip: 'Prefer English?', tryName: 'મહેમાનનું નામ', show: 'બતાવો', title: 'લગ્ન આમંત્રણ'
    },
    en: {
      ganesh: '॥ Shree Ganeshay Namah ॥', loadTo: 'An invitation for you', open: 'Open the invitation', weds: 'weds',
      bless: 'Jai Shree Krishna', dear: 'Dear', dearAll: 'Dear family and friends',
      invite: 'As our two families come together, we warmly invite you and your family to join us and bless the couple.',
      sonOf: 'Son of', dauOf: 'Daughter of', couple: 'The wedding of', families: 'With our families',
      date: 'Date', time: 'Time', place: 'Place', dress: 'Dress', dinner: 'Dinner',
      venue: 'Wedding venue', map: 'Open the map', noMap: 'The map link is not added yet',
      presence: 'Your presence is the greatest gift to us', come: 'We can’t wait to see you',
      left: 'Until the wedding', d: 'Days', h: 'Hours', m: 'Minutes', s: 'Seconds',
      noDate: 'The date will be shared soon', today: 'Today is the day', past: 'Thank you for your blessings',
      reply: 'Reply on WhatsApp', call: 'Call', noPhone: 'The phone number is not added yet',
      wa: 'Jai Shree Krishna 🙏\nWe will be there for the wedding.', from: 'Invited by',
      hint: 'Swipe up to move ahead', next: 'Next', back: 'Back', soundOn: 'Turn music on', soundOff: 'Turn music off',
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
  var SCN = [{ art: 'hero' }, { art: 'bless' }, { art: 'couple' }];
  if (W.groomFamily && W.brideFamily) SCN.push({ art: 'family' });
  (W.events || []).forEach(function (e) { SCN.push({ art: e.scene, ev: e }); });
  var wed = SCN.findIndex(function (s) { return s.art === 'varmala' || s.art === 'wedding'; });
  SCN.splice(wed > 0 ? wed : SCN.length, 0, { art: 'venue' });
  SCN.push({ art: 'guest' }, { art: 'end' });
  var N = SCN.length, NIGHT = { garba: 1, varmala: 1, wedding: 1, guest: 1, end: 1 }, PREVIEW = !!W.previewNameBox;

  var cards = [], openBtn, clockEls = null;
  function coupleTitle() {
    var h = el('h1'); h.append(v(W[couple[0]])); h.append(el('span', 'amp', t('weds'))); h.append(v(W[couple[1]])); return h;
  }
  function row(dl, k, txt) { if (txt) add(dl, el('dt', '', k), el('dd', '', txt)); }
  function button(label, fn) { var b = el('button', 'btn', label); b.type = 'button'; b.onclick = fn; return b; }
  function link(label, href) { var a = el('a', 'btn', label); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer'; return a; }

  var langBtns = [$('to-gu'), $('to-en')];
  function build() {
    document.documentElement.lang = lang;
    var pair = v(W[couple[0]]) + ' ' + t('weds') + ' ' + v(W[couple[1]]);
    document.title = (guest ? guest + ' | ' : '') + pair;
    $('loadTo').textContent = guest ? t('loadTo') : t('dearAll');
    var ln = nameEl('p'); $('loadName').className = ln ? ln.className : 'guest'; $('loadName').textContent = guest;
    langBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.id === 'to-' + lang)); });
    $('next').setAttribute('aria-label', t('next')); $('back').setAttribute('aria-label', t('back'));
    $('hint').replaceChildren(el('span', '', t('hint')));
    soundLabel();
    var main = $('cards'); main.replaceChildren(); clockEls = null;
    if (openBtn) openBtn.remove();
    cards = SCN.map(function (s) {
      var c = el('section', 'card s-' + s.art + (NIGHT[s.art] ? ' night' : '')), dl, b;
      if (s.art === 'hero') add(c, el('p', 'kicker', t('ganesh')), coupleTitle(), el('p', 'date', v(W.dateText)));
      else if (s.art === 'bless') {
        add(c, el('h2', '', t('bless')), el('p', 'kicker', guest ? t('dear') : t('dearAll')), nameEl('p'), el('p', 'text', t('invite')));
      } else if (s.art === 'couple') {
        var pr = el('div', 'pair');
        couple.forEach(function (w) {
          var par = v(W[w + 'Parents']);
          add(pr, add(el('div'), el('b', '', v(W[w])), par && el('span', '', t(w === 'groom' ? 'sonOf' : 'dauOf')), par && el('span', '', par)));
        });
        add(c, el('p', 'kicker', t('couple')), pr, !v(W.groomParents) && el('p', 'date', v(W.dateText)));
      } else if (s.art === 'family') {
        var fm = el('div', 'pair');
        couple.forEach(function (w) {
          var F = W[w + 'Family'], d = add(el('div'), el('b', '', v(F.title)));
          (v(F.names) || []).forEach(function (n) { add(d, el('span', '', n)); }); add(fm, d);
        });
        add(c, el('p', 'kicker', t('families')), fm);
      } else if (s.ev) {
        dl = el('dl'); row(dl, t('date'), v(s.ev.date)); row(dl, t('time'), v(s.ev.time)); row(dl, t('place'), v(s.ev.place)); row(dl, t('dinner'), v(s.ev.dinner)); row(dl, t('dress'), v(s.ev.dress));
        add(c, el('h2', '', v(s.ev.title)), dl);
      } else if (s.art === 'venue') {
        add(c, el('p', 'kicker', t('venue')), el('h2', '', v(W.venue.name)), v(W.venue.address) && el('p', 'text', v(W.venue.address)),
          /^https:\/\//.test(W.venue.mapLink) ? link(t('map'), W.venue.mapLink) : PREVIEW && button(t('map'), function () { toast(t('noMap')); }));
      } else if (s.art === 'guest') {
        add(c, guest ? nameEl('h2') : el('h2', '', t('dearAll')), el('p', 'text', t('presence')), el('p', 'kicker', t('come')), v(W.family) && el('p', 'date', t('from') + ': ' + v(W.family)));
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
        add(c, clockEls.head, clockEls.box, clockEls.msg, bs.childNodes.length && bs, calls.childNodes.length && calls);
      }
      return add(main, c).lastChild;
    });
    openBtn = add(el('button', 'btn'), nameEl('span'), el('span', '', t('open')));
    openBtn.id = 'open'; openBtn.type = 'button'; openBtn.onclick = begin; openBtn.hidden = opened;
    if (opened) openBtn.style.display = 'none';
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
  var cv = $('world'), g = cv.getContext('2d', { alpha: false }), rc = document.createElement('canvas'), rg = rc.getContext('2d'), wc = document.createElement('canvas'), wg = wc.getContext('2d');
  var IMG = {}, w = 1, h = 1, res = 1, wide = 0, side = false, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var GAP = 14, EYE = 6, HOR = 0.6;
  // [picture, x on phone, x on desktop, depth, height, options]
  // options: f flip, w width given instead of height, a ground line, sway, glow spots, up lift
  var FL = { diya: [[0.5, 0.25, 1.35]], lamp: [[0.5, 0.235, 0.8]], float: [[0.507, 0.1, 0.85]], kund: [[0.5, 0.1, 2.7]], randal: [[0.094, 0.65, 0.75], [0.5, 0.65, 0.75], [0.906, 0.65, 0.75]] };
  var DAIS = function (wd, z) { return ['dais', 0, 0, z || 0.02, 0, { w: wd, a: 0.42 }]; };
  var ISLE = function (x, X, z, wd) { return ['isle', x, X, z + 0.02, 0, { w: wd, a: 0.42 }]; };
  // second drawings of the same person: a dance step, and closed eyes for a blink
  var STEP = { garbaW1: 1, garbaW2: 1, garbaM1: 1, garbaM2: 1 }, BLINK = { groom: 1, bride: 1, groom_mala: 1, bride_mala: 1, groom_haldi: 1, bride_mehndi: 1 };
  var FOOT = { garbaW1: 0.026, garbaW2: 0.026, garbaM1: 0.026, garbaM2: 0.026, car: 0.02 };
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
    mandap: [DAIS([4.8, 7], 1.4), ['pavilion', 0, 0, 1.6, 5], ['swag', 0, 0, 0.8, 1.4, { up: 1.02 }], ['kalash', 0, 0, 1, 1.5], ['banana', -1.7, -2.6, 1.8, 4.4], ['banana', 1.7, 2.6, 1.8, 4.4, { f: 1 }], ISLE(-1.6, -4.4, -0.2, 2.6), ISLE(1.6, 4.4, -0.2, 2.6),
      ['cow', -1.35, -4.4, -0.2, 2.2], ['cow', 1.35, 4.4, -0.2, 2.2, { f: 1 }], ['diya', -0.4, -1.2, 0.5, 0.32], ['diya', 0.4, 1.2, 0.5, 0.32], ISLE(4.6, 7.4, 5, 4.6), ['mango', 4.6, 7.4, 5, 4.8], ISLE(-4.6, -7.4, 5, 4.6), ['blossom', -4.6, -7.4, 5, 5]],
    garba: [DAIS([5.2, 9], 0.6), ['truss', 0, 0, 3.2, 4.6], ['~garbaW1', 0, 1, 0.6, 3.3], ['~garbaM1', 1, 0, 0.6, 3.4], ['~garbaW2', 2, 0, 0.6, 3.3], ['~garbaM2', 3, 0, 0.6, 3.4], ['~garbaW1', 4, 0, 0.6, 3.3], ['~garbaW2', 5, 0, 0.6, 3.3],
      ['kalash', 0, 0, 0.6, 1.1], ['lights', 0, 0, 4.4, 5.6], ISLE(-5, -8, 5, 5), ISLE(5, 8, 5, 5), ['blossom', -5, -8, 5, 5.4], ['blossom', 5, 8, 5, 5.4], ['float', -1.4, -4, -1.6, 0.5], ['float', 1.3, 4.2, -1.9, 0.46], ['float', 0, -7, -1.2, 0.5], ['float', 2.6, 7, 1, 0.6]],
    jaan: [['lawn', 0, 0, 0.52, 0, { w: 14, a: 0.42 }], ['car', 0.1, 0.6, 0.1, 4.2, { drive: 1 }], ['truck', -1.6, -4.7, 2.7, 3.7, { drive: 0.8 }], ['garbaM1', -9, -3.6, 0.2, 3, { drive: 0.6 }], ['garbaW1', 9, 4.1, 0.5, 3, { drive: 0.6 }], ['garbaM2', 2.9, 5.9, 0.9, 3.1, { drive: 0.6 }], ['garbaW2', -9, -5.6, 0.7, 3, { drive: 0.6 }],
      ['mango', 4, 7, 6, 5.2], ['blossom', -4.4, -8.4, 6, 5.2], ['lotus', -1.8, -6, -2.5, 1.4, { f: 1 }], ['lotus', 1.8, 6, -2.5, 1.4]],
    venue: [['lawn', 0, 0, 1.4, 0, { w: 15, a: 0.42 }], ['pavilion', 0, 0, 5.4, 4.6], ['gate', 0, 0, 1, 4.9], ['banana', -2.7, -4, 2, 4.4], ['banana', 2.7, 4, 2, 4.4, { f: 1 }], ['mango', -4.6, -7, 4, 5.4], ['mango', 4.6, 7, 4, 5.4, { f: 1 }], ['kalash', -1.1, -1.3, 0.2, 1.05], ['kalash', 1.1, 1.3, 0.2, 1.05], ['cow', -9, -5.2, 0.3, 1.8], ['peacock', 9, 5.2, 0.3, 2.1, { f: 1 }],
      ['float', -0.9, -2, -1.5, 0.42], ['float', 0.9, 2, -1.5, 0.42], ['lotus', -1.8, -5.8, -2.5, 1.4, { f: 1 }], ['lotus', 1.8, 5.8, -2.5, 1.4]],
    varmala: [DAIS([4.8, 7]), ['gate', 0, 0, 1.5, 5.1], ['@0+', -0.72, -0.85, 0, 2.85], ['@1+', 0.72, 0.85, 0, 2.75], ['parasol', 0, 0, 0.3, 1.45, { up: 3 }], ['lights', 0, 0, 3.6, 5.4], ['kalash', -1.8, -2.8, -0.1, 1.05], ['kalash', 1.8, 2.8, -0.1, 1.05],
      ISLE(-4.2, -6.8, 4, 5), ISLE(4.2, 6.8, 4, 5), ['blossom', -4.2, -6.8, 4, 5.4], ['blossom', 4.2, 6.8, 4, 5.4, { f: 1 }], ['float', -1.3, -3.8, -1.7, 0.44], ['float', 1.3, 3.8, -1.7, 0.44], ['float', -2.6, -6.4, 0.4, 0.55], ['float', 2.6, 6.4, 0.4, 0.55]],
    wedding: [['pavilion', 0, 0, 1.9, 5.5], ['swag', 0, 0, 1.2, 1.5, { up: 1.12 }], DAIS([4.8, 7.2]), ['@0+', -0.95, -1.2, 0.3, 2.8], ['@1+', 0.95, 1.2, 0.3, 2.8], ['kund', 0, 0, -0.3, 0.62], ['kalash', -1.85, -2.9, 0, 1.1], ['kalash', 1.85, 2.9, 0, 1.1],
      ISLE(-4.4, -7, 4.4, 5), ISLE(4.4, 7, 4.4, 5), ['banana', -4, -6.6, 4.4, 5], ['banana', 4, 6.6, 4.4, 5, { f: 1 }], ['float', -1.2, -4, -1.7, 0.45], ['float', 1.2, 4, -1.7, 0.45], ['float', -2.6, -6.6, 0.6, 0.6], ['float', 2.6, 6.6, 0.6, 0.6]],
    guest: [DAIS([3, 3.6]), ['diya', 0, 0, 0, 1.15], ['float', -1.4, -2.6, 0.9, 0.7], ['float', 1.5, 2.8, 1.3, 0.75], ['float', -2.4, -5, 2.6, 0.7], ['float', 2.6, 5.4, 3, 0.7], ['float', -0.8, -4, -1.6, 0.42], ['float', 1.1, 4.4, -1.8, 0.42], ['float', 0.4, -1, 5, 0.7], ['pavilion', 0, 0, 8.6, 5.5]],
    end: [['pavilion', 0, 0, 3.4, 4.6], DAIS([4.6, 6.4], 3.4), ['@0', -0.5, -0.6, 3, 2], ['@1', 0.5, 0.6, 3, 2], ISLE(-3.6, -6.4, 4.4, 5), ISLE(3.6, 6.4, 4.4, 5), ['mango', -3.6, -6.4, 4.4, 5.4], ['blossom', 3.6, 6.4, 4.4, 5.4],
      ['float', -1.1, -2.4, 0.4, 0.55], ['float', 1.2, 2.6, 0.2, 0.55], ['lotus', -1.8, -5.6, -2.5, 1.5, { f: 1 }], ['lotus', 1.8, 5.6, -2.5, 1.5]]
  };
  // sky top, middle, horizon; night strength
  var SKY = {
    hero: ['#f9bd84', '#ffdfb4', '#fff3da', 0], bless: ['#f9b055', '#fdd48a', '#fff3cf', 0], randal: ['#f7a59a', '#fdd0b4', '#fff1d8', 0], haldi: ['#8fc9ec', '#c9e6f4', '#fff6dc', 0], mehndi: ['#8fd3c6', '#c9ebdb', '#fdf4da', 0], varmala: ['#2c1250', '#8a2f6e', '#f59a86', 0.6], couple: ['#f6a5b0', '#fccac2', '#ffeedb', 0],
    family: ['#a9d3a0', '#dcebc0', '#fff6dc', 0],
    ganesh: ['#f9b055', '#fdd48a', '#fff3cf', 0], mandap: ['#93c7ec', '#c8e4f5', '#fff4df', 0], garba: ['#190d40', '#47217a', '#b85c9c', 1],
    jaan: ['#f7c044', '#ffdd85', '#fff5d2', 0], venue: ['#f79f87', '#fcc7ae', '#ffecd8', 0], wedding: ['#36091c', '#7d1a34', '#e08a50', 0.8],
    guest: ['#0d1238', '#28357e', '#8878c4', 1], end: ['#2f1a5a', '#7c3f86', '#f0a285', 0.6]
  };
  var ORDER = couple.map(function (x) { return x; });
  var DROP = { haldi: 1, jaan: 1, mandap: 1 }; // scenes where marigold petals fall instead of rose
  var SPOT = { family: [[0, 0, 0, 2.6], [-0.95, -1.3, 0.2, 2.6], [0.95, 1.3, 0.2, 2.6], [-1.7, -2.5, 0.5, 2.5], [1.7, 2.5, 0.5, 2.5], [-9, -3.7, 0.7, 2.4], [9, 3.7, 0.7, 2.4]], haldi: [[-1.95, -3.7, -0.1, 2.4], [1.95, 3.7, -0.1, 2.4], [-3, -5.6, 0.7, 2.4], [3, 5.6, 0.7, 2.4]], mehndi: [[-1.85, -4.7, -0.1, 2.4], [1.85, 4.7, -0.1, 2.4]], couple: [[-2.05, -4.6, -0.2, 2.3], [2.05, 4.6, -0.2, 2.3], [-3.2, -5.9, 0.6, 2.3], [3.2, 5.9, 0.6, 2.3]], garba: [], jaan: [[-1.4, -2.9, -0.5, 2.2], [1.5, 2.9, -0.5, 2.2], [-2.6, -5.2, 0, 2.3], [2.7, 5.2, 0, 2.3]] };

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
    SCN.forEach(function (s, i) {
      var own = (W.people || []).some(function (p) { return p.scene === s.art; }); // our own people take the place of the stand-ins
      var list = (ART[s.art] || ART.bless).filter(function (a) { return !(own && a[5] && a[5].fill); });
      (W.people || []).forEach(function (p, n) {
        if (p.scene !== s.art || !p.picture) return;
        names['p' + n] = p.picture; if (p.blink) names['p' + n + '_blink'] = p.blink;
        if (s.art === 'garba' && !p.at) { list.push(['~p' + n, 6 + used.garba++, 0, 0.6, p.tall || 3]); return; }
        var q = p.at || (SPOT[s.art] && SPOT[s.art][used[s.art]++]); if (q) list.push(['p' + n, q[0], q[1], q[2], q[3], { sway: 1 }]);
      });
      var ring = list.filter(function (a) { return a[0][0] === '~'; }).length;
      list.forEach(function (a) {
        var o = a[5] || {}, id = a[0], r = -1;
        if (id[0] === '@') id = ORDER[+id[1]] + (id[2] ? '_mala' : ''); if (id[0] === '~') { r = a[1] / ring; id = id.slice(1); }
        if (id !== 'lights') {
          names[id] = names[id] || 'art/' + id + '.webp'; if (i < 3) need[id] = 1;
          if (STEP[id]) names[id + 'b'] = 'art/' + id + 'b.webp';
          if (BLINK[id]) names[id + '_blink'] = 'art/' + id + '_blink.webp';
          if (id === 'car') names.wheel = 'art/wheel.webp';
        }
        items.push({ id: id, sc: i, xp: a[1], xd: a[2], z: i * GAP + a[3], h: a[4] * (id === 'groom' || id === 'groom_mala' ? 1.1 : 1), o: o, ring: r, ph: rnd() * 6.28 });
      });
      if (i < N - 1) for (var k = 0; k < 3; k++) { // lotuses drifting between scenes
        var sg = k % 2 ? 1 : -1; items.push({ id: 'float', sc: i + (k + 1) / 4, xp: sg * (0.9 + rnd()), xd: sg * (2 + rnd() * 4), z: i * GAP + 7.4 + k * 1.2, h: 0.55, o: {}, ring: -1, ph: rnd() * 6.28 });
      }
    });
    names.petal = 'art/petal.webp'; names.toran = 'art/toran.webp'; names.lotus = 'art/lotus.webp'; need.petal = need.toran = 1; first = need;
  }

  var stars = [], petals = [], hills = [];
  for (var i = 0; i < 110; i++) stars.push([rnd(), rnd() * 0.56, rnd() * 1.4 + 0.5, rnd() * 6.28]);
  for (i = 0; i < 22; i++) petals.push([rnd(), rnd(), 0.5 + rnd() * 0.8, rnd() * 6.28, 0.5 + rnd()]);
  for (i = 0; i < 3; i++) hills.push([rnd() * 9, rnd() * 9, rnd() * 9]);

  var glow = document.createElement('canvas'); glow.width = glow.height = 128;
  (function () { var c = glow.getContext('2d'), a = c.createRadialGradient(64, 64, 0, 64, 64, 64); a.addColorStop(0, 'rgba(255,238,170,1)'); a.addColorStop(0.22, 'rgba(255,190,80,.55)'); a.addColorStop(1, 'rgba(255,140,30,0)'); c.fillStyle = a; c.fillRect(0, 0, 128, 128); })();

  var shade = document.createElement('canvas'); shade.width = shade.height = 64;
  (function () { var c = shade.getContext('2d'), a = c.createRadialGradient(32, 32, 0, 32, 32, 32); a.addColorStop(0, 'rgba(50,16,30,.55)'); a.addColorStop(0.6, 'rgba(50,16,30,.28)'); a.addColorStop(1, 'rgba(50,16,30,0)'); c.fillStyle = a; c.fillRect(0, 0, 64, 64); })();
  var petal2 = null;
  function yellowPetal() {
    var im = IMG.petal; if (petal2 || !im) return petal2; petal2 = document.createElement('canvas'); petal2.width = im.width; petal2.height = im.height;
    var c = petal2.getContext('2d'); c.drawImage(im, 0, 0); c.globalCompositeOperation = 'source-atop'; c.fillStyle = 'rgba(255,176,22,.82)'; c.fillRect(0, 0, petal2.width, petal2.height); return petal2;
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

  function draw(p, time) {
    var i0 = Math.max(0, Math.min(N - 1, Math.floor(p))), i1 = Math.min(N - 1, i0 + 1), k = sm(p - i0);
    var A = SKY[SCN[i0].art] || SKY.bless, B = SKY[SCN[i1].art] || SKY.bless, C = [mix(A[0], B[0], k), mix(A[1], B[1], k), mix(A[2], B[2], k)], night = A[3] + (B[3] - A[3]) * k;
    var hy = h * (HOR + 0.055 * (1 - wide)), cx = side ? w * 0.74 : w / 2, U = h * 0.1 * EYE, cam = p * GAP - EYE, camX = sceneX(p), i, a, y, it;
    g.setTransform(res, 0, 0, res, 0, 0); g.globalAlpha = 1; g.imageSmoothingQuality = 'high'; // small pictures stay clean
    var sky = g.createLinearGradient(0, 0, 0, hy); sky.addColorStop(0, rgb(C[0])); sky.addColorStop(0.55, rgb(C[1])); sky.addColorStop(1, rgb(C[2]));
    g.fillStyle = sky; g.fillRect(0, 0, w, hy + 1);
    // stars and moon, or a soft sun
    if (night > 0.02) {
      g.fillStyle = '#fff6da'; for (i = 0; i < stars.length; i++) { a = stars[i]; g.globalAlpha = night * (0.45 + 0.45 * Math.sin(time * 1.4 + a[3])); g.beginPath(); g.arc(a[0] * w, a[1] * h, a[2], 0, 6.283); g.fill(); }
    }
    var sx = cx + w * (side ? -0.1 : 0.27), sy = h * 0.5, sr = h * 0.055;
    g.globalAlpha = 0.9; a = g.createRadialGradient(sx, sy, 0, sx, sy, sr * 5); a.addColorStop(0, night > 0.5 ? 'rgba(255,244,214,.55)' : 'rgba(255,250,225,.95)'); a.addColorStop(1, 'rgba(255,240,200,0)'); g.fillStyle = a; g.fillRect(sx - sr * 5, sy - sr * 5, sr * 10, sr * 10);
    g.globalAlpha = 1; g.fillStyle = night > 0.5 ? '#fff4d2' : '#fffbe8'; g.beginPath(); g.arc(sx, sy, sr, 0, 6.283); g.fill();
    // far hills, sliding slower than the camera
    for (i = 0; i < 3; i++) {
      a = hills[i]; g.fillStyle = rgb(mix(C[2], mix(C[0], [70, 40, 90], 0.45 + night * 0.2), 0.16 + i * 0.13)); g.beginPath(); g.moveTo(0, hy + 1);
      for (var x = 0; x <= w + 12; x += 12) { var q = (x - cx) / h * 5 + p * (0.5 + i * 0.35) + camX * (0.03 + i * 0.02); g.lineTo(x, hy - h * (0.075 - i * 0.02) - h * (0.03 - i * 0.006) * (Math.sin(q * 1.1 + a[0]) + 0.6 * Math.sin(q * 2.3 + a[1]) + 0.3 * Math.sin(q * 4.9 + a[2]))); }
      g.lineTo(w, hy + 1); g.fill();
    }
    // water
    a = g.createLinearGradient(0, hy, 0, h); a.addColorStop(0, rgb(mix(C[2], C[1], 0.35))); a.addColorStop(0.35, rgb(mix(C[1], C[0], 0.45))); a.addColorStop(1, rgb(mix(C[0], [60, 40, 90], 0.22 + night * 0.12)));
    g.fillStyle = a; g.fillRect(0, hy, w, h - hy);

    // gather what is in view
    var L = [];
    for (i = 0; i < items.length; i++) {
      it = items[i]; var im = it.id === 'lights' ? glow : IMG[it.id]; if (!im) continue;
      var X = it.xp + (it.xd - it.xp) * wide, z = it.z, fx = it.o.f ? -1 : 1, rot = 0, up = it.o.up || 0, roll = 0, tall = 1, shut = null, sha = 0;
      if (it.sc === Math.floor(it.sc)) { X += it.sc % 2 ? 7.6 + 4.4 * wide : 0; } else X += sceneX(it.sc); X -= camX;
      var dd = z - cam; if (it.ring >= 0) { var th = it.ring * 6.283 + time * 0.2, R = 1.5 + wide * 1.7; X += Math.cos(th) * R; z += Math.sin(th) * (0.95 + wide * 0.35); dd = z - cam; }
      if (dd < 1.3 || dd > 19) continue;
      var al = sm((19 - dd) / 5.5) * sm((dd - 1.4) / 1.7); if (al < 0.01) continue;
      if (it.o.drive) { var away = Math.max(-1, Math.min(1, p - it.sc)), go2 = -away * 8 * it.o.drive - (calm ? 0 : 0.28 * Math.sin(time * 0.45)); X += go2; roll = -go2; }
      if (STEP[it.id] && !calm) { // step, hop, step, hop: each beat swaps the drawing at the top of the hop
        var bt = time * 1.9 + it.ph * 0.5, bf = bt - Math.floor(bt); if (Math.floor(bt + 0.5) % 2 && IMG[it.id + 'b']) im = IMG[it.id + 'b'];
        up += Math.sin(bf * 3.1416) * 0.1; tall = 1 - Math.pow(1 - Math.sin(bf * 3.1416), 6) * 0.035;
      } else if ((BLINK[it.id] || it.o.sway) && !calm) { // breathe, sway a little, and close the eyes softly now and then
        tall = 1 + Math.sin(time * 1.5 + it.ph) * 0.005; rot = Math.sin(time * 0.8 + it.ph) * 0.007;
        var bk = (time + it.ph * 1.3) % 4.3 / 0.26; if (bk < 1 && IMG[it.id + '_blink']) { shut = IMG[it.id + '_blink']; sha = Math.min(1, Math.sin(bk * 3.1416) * 1.5); }
      }
      if (it.id === 'float') { up = Math.sin(time * 0.9 + it.ph) * 0.02; rot = Math.sin(time * 0.7 + it.ph) * 0.012; }
      if (it.id === 'parasol') rot = Math.sin(time * 0.8) * 0.02;
      if (it.id === 'swag') rot = Math.sin(time * 0.7 + it.ph) * 0.006;
      if (it.id === 'peacock' || it.id === 'cow') tall = 1 + Math.sin(time * 1.2 + it.ph) * 0.006;
      var S = U / dd, wd = it.o.w, H, WW;
      if (wd) { WW = (wd.length ? wd[0] + (wd[1] - wd[0]) * wide : wd) * S; H = WW * im.height / im.width; } else { H = it.h * S; WW = H * im.width / im.height; if (it.id === 'lights') WW = 20 * S; }
      var sxx = cx + X * S; if (sxx + WW / 2 < 0 || sxx - WW / 2 > w) continue;
      L.push({ im: im, shut: shut, sha: sha, id: it.id, z: z, x: sxx, y: hy + 2 * S, W: WW, H: H, al: al, fx: fx, rot: rot, up: up * S, a: it.o.a == null ? 1 : it.o.a, S: S, ph: it.ph, flat: !!wd, tall: tall, roll: roll, air: up > 0.6 || it.id === 'float' || it.id === 'lights', foot: FOOT[it.id] || 0 });
    }
    L.sort(function (m, n) { return n.z - m.z; });

    // reflections, painted once then rippled in strips
    rg.setTransform(1, 0, 0, 1, 0, 0); rg.clearRect(0, 0, rc.width, rc.height); rg.setTransform(res / 2, 0, 0, res / 2, 0, 0);
    for (i = 0; i < L.length; i++) { it = L[i]; if (it.flat || it.id === 'lights') continue; rg.globalAlpha = it.al * 0.62; rg.save(); rg.translate(it.x, it.y + it.up); rg.scale(it.fx, -0.8); rg.rotate(-it.rot); rg.drawImage(it.im, -it.W / 2, -it.H * (1 - it.foot), it.W, it.H); rg.restore(); }
    // whole pixels only, so no lines show between the strips
    var top = Math.floor(hy * res / 2), st = Math.max(1, Math.round(rc.height / 300)); wg.setTransform(1, 0, 0, 1, 0, 0); wg.clearRect(0, 0, wc.width, wc.height);
    for (y = top; y < rc.height; y += st) { var dp = (y - top) / (rc.height - top), yy0 = y * 2 / res, off = (Math.sin(yy0 * 0.11 + time * 1.7) + 0.6 * Math.sin(yy0 * 0.043 - time * 1.1)) * (0.6 + dp * 4.2) * res / 2; wg.drawImage(rc, 0, y, rc.width, st, off, y, rc.width, st); }
    a = wg.createLinearGradient(0, top, 0, rc.height); a.addColorStop(0, 'rgba(0,0,0,.28)'); a.addColorStop(1, 'rgba(0,0,0,.6)'); wg.globalCompositeOperation = 'destination-out'; wg.fillStyle = a; wg.fillRect(0, top, rc.width, rc.height); wg.globalCompositeOperation = 'source-over';
    g.globalAlpha = 1; g.drawImage(wc, 0, 0, w, h);
    // glints
    g.fillStyle = '#fff8e0'; for (i = 0; i < 46; i++) { a = stars[i]; var yy = hy + (h - hy) * Math.pow(a[0], 1.6), tw = Math.sin(time * 1.6 + a[3] * 3); if (tw < 0.2) continue; g.globalAlpha = (tw - 0.2) * 0.42; var gw = 6 + 44 * (yy - hy) / (h - hy); g.fillRect(((a[1] * 1.9 + a[0] * 3.7) % 1) * w, yy, gw, 1.2); }

    for (i = 0; i < L.length; i++) {
      it = L[i];
      if (it.id === 'lights') { g.globalAlpha = it.al; g.save(); g.translate(it.x, it.y); lamps(g, it.S, time); g.restore(); continue; }
      if (!it.flat && !it.air) { var sw = it.W * (it.id === 'gate' || it.id === 'truss' ? 0 : 0.86), sh = Math.min(it.S * 0.34, sw * 0.2); g.globalAlpha = it.al * (1 - Math.min(0.5, it.up / it.S * 3)); if (sw) g.drawImage(shade, it.x - sw / 2, it.y - sh * 0.55, sw, sh); }
      g.globalAlpha = it.al; g.save(); g.translate(it.x, it.y - it.up); if (it.rot && it.up > it.S * 0.6) { g.translate(0, -it.H); g.rotate(it.rot); g.translate(0, it.H); } else if (it.rot) g.rotate(it.rot); g.scale(it.fx, it.tall); g.drawImage(it.im, -it.W / 2, -it.H * (it.a - it.foot), it.W, it.H); if (it.shut) { g.globalAlpha = it.al * it.sha; g.drawImage(it.shut, -it.W / 2, -it.H * (it.a - it.foot), it.W, it.H); g.globalAlpha = it.al; }
      if (it.id === 'car' && IMG.wheel) for (n = 0; n < 2; n++) { var wr = it.H * 0.0868; g.save(); g.translate(((n ? 1062 : 230) / 1300 - 0.5) * it.W, (946 / 1060 - 1 + it.foot) * it.H); g.rotate(it.roll * it.S / wr); g.drawImage(IMG.wheel, -wr * 1.196, -wr * 1.196, wr * 2.392, wr * 2.392); g.restore(); }
      var fl = FL[it.id]; if (fl) for (var n = 0; n < fl.length; n++) flame(g, (fl[n][0] - 0.5) * it.W, -it.H + fl[n][1] * it.H, (it.id === 'randal' ? it.S * 0.13 : it.id === 'diya' ? it.H * 0.42 : it.id === 'float' ? it.H * 0.3 : it.S * 0.11) * fl[n][2], time, it.ph, night);
      g.restore();
    }
    // garland across the top at the start and the end
    var tor = Math.max(1 - p * 2.2, 0), im2 = IMG.toran; if (im2 && tor > 0) { var tw2 = Math.max(w, h * 0.95), th2 = tw2 * im2.height / im2.width; g.globalAlpha = 1; g.save(); if (w > h * 0.7) { g.beginPath(); g.rect(0, 0, w / 2 - tw2 * 0.06, h); g.rect(w / 2 + tw2 * 0.06, 0, w, h); g.clip(); } // on wide screens the middle strand would hang behind the names
      g.drawImage(im2, w / 2 - tw2 / 2, -th2 * (0.42 + (1 - tor)) , tw2, th2); g.restore(); }
    // falling petals
    var pt = DROP[SCN[Math.round(p)].art] ? yellowPetal() : IMG.petal; if (!calm && pt) for (i = 0; i < petals.length * (0.5 + wide * 0.5); i++) { a = petals[i]; var py = ((a[1] + time * 0.035 * a[4]) % 1.1) * h - 20, px = ((a[0] + Math.sin(time * 0.5 + a[3]) * 0.05 + time * 0.008) % 1.05) * w, ps = h * 0.016 * a[2]; g.globalAlpha = 0.85; g.save(); g.translate(px, py); g.rotate(time * a[4] + a[3]); g.scale(1, 0.55 + 0.45 * Math.sin(time * 2 * a[4] + a[3])); g.drawImage(pt, -ps / 2, -ps * 0.6, ps, ps * 1.2); g.restore(); }
    g.globalAlpha = 1;
  }

  /* ---------- moving through the invitation ---------- */
  var pos = 0, from = 0, to = 0, t0 = 0, dur = 1, opened = false, auto = false, restAt = 0, dirty = true, quality = 1, slow = 0, frames = 0, last = 0, drag = 0;
  function go(i, byHand) {
    i = Math.max(0, Math.min(N - 1, i)); if (byHand) { auto = false; hint(false); }
    if (i === to) return;
    from = pos; to = i; t0 = -1; dur = calm ? 1 : Math.min(4200, 1700 + 1800 * Math.abs(i - pos)); drag = 0; paintNav();
  }
  function hint(on) { $('hint').hidden = !on; }
  function paintNav() {
    $('steps').hidden = !opened; $('back').disabled = to === 0; $('next').disabled = to === N - 1; $('where').textContent = (to + 1) + '/' + N;
    cards.forEach(function (c, i) { c.setAttribute('aria-hidden', i === to ? 'false' : 'true'); c.inert = i !== to; });
  }
  function begin() {
    if (opened) return; opened = true; auto = !calm; openBtn.style.display = 'none'; $('sound').hidden = false;
    play(); go(1); hint(true); setTimeout(function () { hint(false); }, 9000);
  }
  function showCards() {
    for (var i = 0; i < N; i++) { var c = cards[i], d = pos - i, a = sm(1 - (Math.abs(d) - 0.1) / 0.3); c.classList.toggle('on', a > 0.01); c.classList.toggle('live', a > 0.9); c.style.opacity = a; c.style.transform = calm ? '' : 'translateY(' + (-d * 60).toFixed(1) + 'px) scale(' + (1 + d * 0.12).toFixed(3) + ')'; }
  }
  function frame(now) {
    requestAnimationFrame(frame); if (!ready) return;
    var dt = now - last; last = now;
    if (dt < 200 && !document.hidden) { frames++; slow += dt; if (frames === 50) { if (slow / frames > 34 && quality > 0.5) { quality *= 0.75; layout(); } frames = slow = 0; } }
    if (pos !== to) { if (t0 < 0) t0 = now; var k = Math.max(0, Math.min(1, (now - t0) / dur)); // the clock starts on the first drawn frame, so a slow phone never jumps
      pos = from + (to - from) * (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2); if (k === 1) { pos = to; restAt = now; } dirty = true; }
    else if (auto && to < N - 1 && now - restAt > 9000 && !document.hidden) go(to + 1);
    if (dirty) showCards();
    if (dirty || !calm) draw(Math.max(0, Math.min(N - 1, pos + drag)), calm ? 0 : now / 1000);
    dirty = false;
  }

  var sx0 = 0, sy0 = 0, held = false, wheelAt = 0;
  addEventListener('wheel', function (e) { if (!opened) return; var n = performance.now(); if (Math.abs(e.deltaY) < 8 || n - wheelAt < 900) return; wheelAt = n; go(to + (e.deltaY > 0 ? 1 : -1), true); }, { passive: true });
  addEventListener('pointerdown', function (e) { if (e.target.closest('button,a,input')) return; held = opened; sx0 = e.clientX; sy0 = e.clientY; });
  addEventListener('pointermove', function (e) { if (!held) return; drag = pos === to ? Math.max(-0.12, Math.min(0.12, (sy0 - e.clientY) / h * 0.35)) : 0; dirty = true; });
  addEventListener('pointerup', function (e) { if (!held) return; held = false; var dy = sy0 - e.clientY, dx = sx0 - e.clientX, m = Math.abs(dy) > Math.abs(dx) ? dy : dx; drag = 0; dirty = true; if (Math.abs(m) > 34) go(to + (m > 0 ? 1 : -1), true); });
  addEventListener('pointercancel', function () { held = false; drag = 0; dirty = true; });
  addEventListener('keydown', function (e) {
    if (/input/i.test(e.target.tagName)) return;
    var f = { ArrowDown: 1, ArrowRight: 1, PageDown: 1, ArrowUp: -1, ArrowLeft: -1, PageUp: -1 }[e.key]; if (f && opened) { e.preventDefault(); go(to + f, true); }
  });
  $('next').onclick = function () { go(to + 1, true); }; $('back').onclick = function () { go(to - 1, true); };
  addEventListener('resize', function () { layout(); });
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
  var start = function () { if (ready) return; ready = true; last = performance.now(); layout(true); showCards(); document.body.classList.remove('loading'); $('loader').classList.add('done'); setTimeout(function () { $('loader').style.display = 'none'; }, 800); setTimeout(function () { nudge(true); }, 3500); };
  Promise.all(now0.map(show).concat(fonts)).then(function () { later.forEach(one); setTimeout(start, 500); }); // the later scenes load while the first ones play
  setTimeout(start, 20000); // very slow line: begin with whatever has arrived
  requestAnimationFrame(frame);
})();
