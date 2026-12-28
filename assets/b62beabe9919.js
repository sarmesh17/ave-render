/* ExpenseApp: the running example of roadmap-final. A Material 3 Android screen drawn from a state; no clock, no dependencies.
   const app = ExpenseApp.mount(el, {width: 420, radius: 36, hairline: true});  el becomes width x width*892/412 px
   app.set(state)   draws any state in any order.      app.rect(name[, state]) -> {x, y, w, h} in px of the mounted box.
   State keys and rect names: see the KEYS block at the end of this file. */
(function (global) {
  'use strict';
  var W = 412, H = 892, RH = 76, GAP = 2;
  var ITEMS = [
    { name: 'Swiggy', amount: 250, cat: 'Food', day: 'Today' },
    { name: 'Auto', amount: 120, cat: 'Travel', day: 'Today' },
    { name: 'Groceries', amount: 640, cat: 'Food', day: 'Yesterday' },
    { name: 'Mobile recharge', amount: 299, cat: 'Bills', day: 'Yesterday' },
    { name: 'Chai', amount: 40, cat: 'Food', day: 'Monday' },
    { name: 'Metro', amount: 200, cat: 'Travel', day: 'Monday' }
  ];
  var CATS = ['Food', 'Travel', 'Bills'], FILTERS = ['All', 'Food', 'Travel', 'Bills'];

  // colour roles: [light, dark], one scheme from the seed #7F52FF
  var ROLE = {
    bg: ['#F5EFFB', '#141218'], row: ['#FFFBFF', '#211F27'], on: ['#1C1A21', '#E8E1EC'], onv: ['#5A5563', '#BDB6C8'],
    line: ['#837D8C', '#948E9D'], linev: ['#CDC6D6', '#49454F'], p: ['#6442D6', '#CBBAFF'], op: ['#FFFFFF', '#32148A'],
    pc: ['#DDD0FF', '#4A2FA6'], opc: ['#2F1179', '#E8DDFF'], sel: ['#DDD0FF', '#4D3F78'], osel: ['#2F1179', '#E8DDFF'],
    hi: ['#E6DCFF', '#3D3168'], trk: ['#EDE6F4', '#35323C'], kb: ['#E7DFF0', '#1C1A21'], key: ['#FFFBFF', '#3A3742'], key2: ['#D6CBE6', '#2B2931'],
    Food: ['#6442D6', '#B7A1FF'], FoodC: ['#E7DEFF', '#43318A'], FoodO: ['#4A25B8', '#DDD0FF'],
    Travel: ['#3F87DB', '#82B4F2'], TravelC: ['#D6E6FF', '#1B4170'], TravelO: ['#124B8C', '#C3DAFF'],
    Bills: ['#D66A94', '#EE9BB9'], BillsC: ['#FFDCE7', '#672C48'], BillsO: ['#8C2A56', '#FFC9DB']
  };
  function rgb(h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
  Object.keys(ROLE).forEach(function (k) { ROLE[k] = ROLE[k].map(rgb); });

  var P = {
    back: '<path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>',
    add: '<path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>',
    check: '<path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>',
    Food: '<path transform="translate(1 .9) scale(.92)" d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z"/>',
    Travel: '<path class="s" d="M8 3.5h8a3 3 0 0 1 3 3v9.25a1.75 1.75 0 0 1-1.75 1.75H6.75A1.75 1.75 0 0 1 5 15.75V6.5a3 3 0 0 1 3-3zM5 11.25h14M7.5 17.5v2.75M16.5 17.5v2.75"/><circle cx="8.4" cy="14.4" r="1.15"/><circle cx="15.6" cy="14.4" r="1.15"/>',
    Bills: '<path class="s" d="M5.5 3.2 7.1 4.6 8.75 3.2l1.6 1.4L12 3.2l1.65 1.4 1.6-1.4 1.65 1.4 1.6-1.4v17.6l-1.6-1.4-1.65 1.4-1.6-1.4L12 20.8l-1.65-1.4-1.6 1.4-1.65-1.4-1.6 1.4zM9 9h6M9 13h6"/>',
    cal: '<path class="s" d="M6 5h12a2 2 0 0 1 2 2v11.5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM4 9.75h16M8 3v3.5M16 3v3.5"/>',
    chart: '<path class="s" d="M5.5 20v-8M12 20V4M18.5 20v-5.5" style="stroke-width:2.6"/>',
    ask: '<path class="s" d="M6 4h12a2.5 2.5 0 0 1 2.5 2.5v7.75a2.5 2.5 0 0 1-2.5 2.5H8.2L3.5 20.5v-14A2.5 2.5 0 0 1 6 4zM8 8.6h8M8 12.2h5"/>',
    send: '<path d="m4 12 1.41 1.41L11 7.83V20h2V7.83l5.58 5.59L20 12l-8-8-8 8z"/>',
    wifi: '<path d="M12.01 21.49 23.64 7c-.45-.34-4.93-4-11.64-4C5.28 3 .81 6.66.36 7l11.63 14.49.01.01z"/>',
    cell: '<path d="M2 22h20V2z"/>',
    batt: '<path d="M15.67 4H14V2h-4v2H8.33C7.6 4 7 4.6 7 5.33v15.33C7 21.4 7.6 22 8.33 22h7.33c.74 0 1.34-.6 1.34-1.33V5.33C17 4.6 16.4 4 15.67 4z"/>',
    del: '<path class="s" d="M8.5 5.5H19a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H8.5L3 12zM11.5 9.5l5 5M16.5 9.5l-5 5"/>',
    space: '<path class="s" d="M5 10.5v4h14v-4"/>',
    shift: '<path class="s" d="M12 4.5 4.5 12.5h4v6.5h7v-6.5h4z"/>',
    ret: '<path d="M19 7v4H5.83l3.58-3.59L8 6l-6 6 6 6 1.41-1.41L5.83 13H21V7z"/>'
  };
  function ico(n) { return '<svg viewBox="0 0 24 24">' + P[n] + '</svg>'; }

  function c01(x) { return x < 0 ? 0 : x > 1 ? 1 : +x || 0; }
  function lerp(a, b, p) { return a + (b - a) * p; }
  function r3(x) { return Math.round(x * 1000) / 1000; }
  function mix(a, b, p) { p = c01(p); return p <= 0 ? a : p >= 1 ? b : 'color-mix(in srgb, ' + b + ' ' + r3(p * 100) + '%, ' + a + ')'; }
  function v(n) { return 'var(--' + n + ')'; }
  function num(n) { // 154900 -> 1,54,900
    var s = String(Math.abs(Math.round(n))), h = s.slice(-3), t = s.slice(0, -3);
    return (n < 0 ? '-' : '') + (t ? t.replace(/\B(?=(\d\d)+$)/g, ',') + ',' : '') + h;
  }
  function rs(n) { return '\u20B9' + num(n); }

  function mk(cls, parent, html, tag) {
    var e = document.createElement(tag || 'div'); if (cls) e.className = cls; if (html) e.innerHTML = html;
    if (parent) parent.appendChild(e); return e;
  }
  function css(e, k, val) { var c = e._c || (e._c = {}); if (c[k] !== val) { c[k] = val; if (k.charAt(0) === '-') e.style.setProperty(k, val); else e.style[k] = val; } }
  function txt(e, t) { t = String(t); if (e._t !== t) { e._t = t; e.textContent = t; } }
  function put(e, x, y) { e._x = x; e._y = y; css(e, 'transform', 'translate(' + r3(x) + 'px,' + r3(y) + 'px)'); }

  function mount(el, opt) {
    opt = opt || {};
    var width = opt.width || 420, k = width / W, N = {}, press = {}, last = {};
    var box = mk('ea', el);
    box.style.width = width + 'px'; box.style.height = r3(H * k) + 'px';
    box.style.borderRadius = (opt.radius == null ? 36 : opt.radius) + 'px';
    var root = mk('ea-root', box); root.style.transform = 'scale(' + k + ')';
    if (opt.hairline !== false) mk('ea-hair', box);
    if (document.fonts && document.fonts.load) [400, 500, 700].forEach(function (w) { document.fonts.load(w + ' 16px "EA Roboto"', '0\u20B9'); });

    function pressable(e, name) { press[name] = e; e._rp = mk('ea-rp', e); N[name] = e; return e; }
    function bar(scr, title, back) {
      var t = mk('ea-top', scr);
      if (back) pressable(mk('ea-ib', t, ico('back')), 'back-' + back).style.left = '8px';
      var h = mk('', t, '', 'h1'); h.textContent = title; h.style.left = back ? '64px' : '24px';
      return t;
    }
    function rowEl(parent, cls) {
      var e = mk('ea-row ' + (cls || ''), parent), i = mk('in', e);
      e._in = i; e._ic = mk('ic', i); e._nm = mk('nm', i); e._sb = mk('sb', i); e._am = mk('am', i); e._rp = mk('ea-rp', e);
      css(e, 'visibility', 'hidden'); return e;
    }
    function pool(parent, n, cls) { var a = []; while (a.length < n) a.push(rowEl(parent, cls)); return a; }
    // segmented rows: each folds by v; the first and the last visible one carry the large corners
    function drawRows(rows, pl, parent, h, cls) {
      while (pl.length < rows.length) pl.push(rowEl(parent, cls));
      var y = 0, top = 1, i, after = [], acc = 1;
      for (i = rows.length - 1; i >= 0; i--) { after[i] = acc; acc *= 1 - rows[i].v; }
      for (i = 0; i < pl.length; i++) {
        var e = pl[i], r = rows[i], vis = r ? r.v : 0;
        css(e, 'visibility', vis > 0.001 ? 'inherit' : 'hidden');
        if (!r) { e._h = 0; put(e, 0, y); continue; }
        e._h = h * vis; put(e, 0, y); css(e, 'height', r3(h * vis) + 'px');
        var a = r3(4 + 18 * top), b = r3(4 + 18 * after[i]);
        css(e, 'borderRadius', a + 'px ' + a + 'px ' + b + 'px ' + b + 'px');
        css(e, 'background', mix(v('row'), v('hi'), r.hi || 0)); css(e, 'opacity', String(r3(c01(vis * 3))));
        css(e._in, 'opacity', String(r3(c01((vis - 0.35) / 0.5))));
        css(e._in, 'transform', 'translateY(' + r3((h * vis - h) * (r.anchor == null ? 0.5 : r.anchor)) + 'px)');
        txt(e._nm, r.name); txt(e._sb, r.sub || ''); txt(e._am, rs(r.amount));
        if (e._cat !== r.cat) { e._cat = r.cat; e._ic.innerHTML = ico(P[r.cat] ? r.cat : 'Bills'); }
        var cn = ROLE[r.cat] ? r.cat : 'Bills';
        css(e._ic, 'background', v(cn + 'C')); css(e._ic, 'color', v(cn + 'O'));
        y += (h + GAP) * vis; top *= 1 - vis;
      }
      return Math.max(0, y - GAP);
    }

    /* ---- list ---- */
    var S = {}, scr;
    ['list', 'add', 'chart', 'ask'].forEach(function (n) { S[n] = mk('ea-scr', root); });
    scr = S.list;
    N.top = bar(scr, 'Expenses');
    pressable(mk('ea-ib', N.top, ico('ask')), 'act-ask').style.left = '300px';
    pressable(mk('ea-ib', N.top, ico('chart')), 'act-chart').style.left = '348px';
    var sum = mk('ea-sum', scr), lbA = mk('lb', sum), lbB = mk('lb', sum), tot = mk('to', sum), cnt = mk('n', sum);
    lbA.textContent = 'Spent this month'; N.summary = sum; N.total = tot; N.count = cnt;
    var chips = mk('ea-chips', scr), chip = {}; N.chips = chips;
    FILTERS.forEach(function (f) {
      var c = mk('ea-chip', chips); c._ck = mk('ck', c, ico('check')); c._tx = mk('', c); c._tx.textContent = f;
      chip[f] = pressable(c, 'chip-' + f.toLowerCase());
    });
    var list = mk('ea-rows', scr); list.style.top = '276px'; N.list = list;
    var rowsL = pool(list, 7);
    var empty = mk('ea-empty', scr); empty.textContent = 'No expenses yet'; N.empty = empty;
    var fab = mk('ea-fab', scr, ico('add') + '<span>Add expense</span>'); pressable(fab, 'fab');

    function drawList(s) {
      var f = s.filter || 'All', fp = f === 'All' ? 0 : c01(s.filterP == null ? 1 : s.filterP), hi = s.hi || [];
      var its = s.items || ITEMS, ad = c01(s.add), rows = [], total = 0, n = 0, all = 0;
      if (ad > 0) {
        var ni = s.newItem || { name: 'Lunch', amount: 180, cat: 'Food', day: 'Today' };
        rows.push({ it: ni, v: ad, hi: c01((1 - ad) / 0.3), anchor: 1 });
      }
      its.forEach(function (it, i) { rows.push({ it: it, v: c01(it.v == null ? 1 : it.v), hi: c01(hi[i]) }); });
      rows.forEach(function (r) {
        all += r.v;
        if (f !== 'All' && r.it.cat !== f) r.v *= 1 - fp;
        r.name = r.it.name; r.amount = r.it.amount; r.cat = r.it.cat; r.sub = r.it.cat + (r.it.day ? ' \u00B7 ' + r.it.day : '');
        total += r.amount * r.v; if (r.v > 0.5) n++;
      });
      list._hh = drawRows(rows, rowsL, list, RH); list._n = ad > 0 ? 1 : 0;
      txt(tot, rs(s.count == null ? total : s.count)); txt(cnt, n + (n === 1 ? ' expense' : ' expenses'));
      if (f !== 'All') txt(lbB, f + ' this month');
      css(lbA, 'opacity', String(r3(c01(1 - fp * 4)))); css(lbB, 'opacity', String(r3(c01(fp * 4 - 1))));
      css(empty, 'opacity', String(r3(c01(1 - all * 2))));
      var sp = c01(fp * 3);
      FILTERS.forEach(function (x) {
        var on = x === 'All' ? 1 - sp : x === f ? sp : 0, c = chip[x];
        css(c._ck, 'width', r3(26 * on) + 'px'); css(c._ck, 'opacity', String(r3(c01(on * 2 - 1))));
        css(c, 'paddingLeft', r3(16 - 4 * on) + 'px');
        css(c, 'background', mix(v('bg'), v('sel'), on)); css(c, 'color', mix(v('onv'), v('osel'), on));
        css(c, 'boxShadow', 'inset 0 0 0 1px ' + mix(v('lineC'), v('sel'), on));
      });
    }

    /* ---- add ---- */
    scr = S.add; N['top-add'] = bar(scr, 'Add expense', 'add');
    function field(name, label, y, h, cls, trail) {
      var e = mk('ea-f ' + (cls || ''), scr); e.style.top = y + 'px'; e.style.height = h + 'px';
      e._bd = mk('bd', e); e._la = mk('la', e); e._la.textContent = label; e._vl = mk('vl', e);
      if (cls === 'big') mk('rs', e._vl, '\u20B9', 'span');
      e._tx = mk('', e._vl, '', 'span'); e._ca = mk('ea-car', e._vl, '', 'i');
      if (trail) mk('tr', e, ico(trail));
      return pressable(e, 'field-' + name);
    }
    var fA = field('amount', 'Amount', 124, 108, 'big');
    var laC = mk('ea-lab', scr); laC.textContent = 'Category'; laC.style.top = '254px';
    var cats = mk('ea-cats', scr), cat = {}; cats.style.top = '282px'; N['field-category'] = cats;
    CATS.forEach(function (c, i) { var e = mk('ea-cat', cats, ico(c)); mk('', e, '', 'span').textContent = c; e._i = i; cat[c] = pressable(e, 'cat-' + c.toLowerCase()); });
    var fD = field('date', 'Date', 376, 68, '', 'cal'), fN = field('note', 'Note', 472, 68);
    var save = mk('ea-save', scr); mk('', save, '', 'span').textContent = 'Save'; pressable(save, 'save');
    function drawField(e, val, ph, focus, caret) {
      var has = val !== '' && val != null;
      txt(e._tx, has ? val : ph); css(e._tx, 'color', has ? v('on') : v('ph'));
      css(e._tx, 'order', has || !focus ? '0' : '2');
      css(e._bd, 'borderWidth', r3(1 + focus) + 'px'); css(e._bd, 'borderColor', mix(v('line'), v('p'), focus));
      css(e._la, 'color', mix(v('onv'), v('p'), focus)); css(e._ca, 'opacity', focus && caret ? '1' : '0');
    }
    function drawAdd(s) {
      var f = s.form || {}, fo = f.focus, fp = c01(f.focusP == null ? 1 : f.focusP), ca = f.caret !== false;
      var am = f.amount == null ? '' : String(f.amount), cp = f.category ? c01(f.cat == null ? 1 : f.cat) : 0;
      if (/^\d+$/.test(am)) am = num(+am);
      drawField(fA, am, '0', fo === 'amount' ? fp : 0, ca);
      drawField(fD, f.date, 'Select date', fo === 'date' ? fp : 0, false);
      drawField(fN, f.note, 'What was it for?', fo === 'note' ? fp : 0, ca);
      css(laC, 'color', mix(v('onv'), v('p'), fo === 'category' ? fp : 0));
      CATS.forEach(function (c, i) {
        var e = cat[c], on = c === f.category ? cp : 0, o = 30, q = lerp(10, 30, on), l = i === 0 ? o : q, r = i === 2 ? o : q;
        css(e, 'borderRadius', r3(l) + 'px ' + r3(r) + 'px ' + r3(r) + 'px ' + r3(l) + 'px');
        css(e, 'background', mix(v('row'), v('p'), on)); css(e, 'color', mix(v('onv'), v('op'), on));
      });
      var ok = am !== '';
      css(save, 'background', ok ? v('p') : v('off')); css(save, 'color', ok ? v('op') : v('ph'));
      keys(kbN, f.keys, f.key);
    }

    /* ---- chart ---- */
    scr = S.chart; N['top-chart'] = bar(scr, 'By category', 'chart');
    var card = mk('ea-card', scr); card.style.top = '116px'; card.style.height = '312px'; N.chart = card;
    var NS = 'http://www.w3.org/2000/svg', don = document.createElementNS(NS, 'svg'), seg = {};
    don.setAttribute('viewBox', '-132 -132 264 264'); don.setAttribute('class', 'ea-donut'); card.appendChild(don);
    var trk = document.createElementNS(NS, 'circle'); trk.setAttribute('r', '113'); trk.style.cssText = 'fill:none;stroke:var(--trk);stroke-width:34'; don.appendChild(trk);
    CATS.forEach(function (c) { var p = document.createElementNS(NS, 'path'); p.style.cssText = 'fill:var(--' + c + ');stroke:var(--' + c + ');stroke-width:10;stroke-linejoin:round'; don.appendChild(p); seg[c] = p; });
    var dl = mk('ea-dc', card, 'Total'); dl.style.cssText = 'top:112px;font-size:17px;line-height:24px;color:var(--onv)';
    var dt = mk('ea-dc', card); dt.style.cssText = 'top:136px;font-size:46px;line-height:54px;font-weight:500;letter-spacing:-1px'; N['chart-total'] = dt;
    var leg = mk('ea-rows', scr); leg.style.top = '436px'; N.legend = leg;
    var rowsC = pool(leg, 3, 'ea-leg');
    rowsC.forEach(function (e) { mk('tk', e._in); e._br = mk('br', e._in); e._pc = mk('pc', e._in); });
    CATS.forEach(function (c, i) { N['legend-' + c.toLowerCase()] = rowsC[i]; });
    function sector(a0, a1, ro, ri) { // angles in turns, from the top, clockwise
      function pt(r, a) { a = a * 2 * Math.PI; return r3(Math.sin(a) * r) + ' ' + r3(-Math.cos(a) * r); }
      var L = a1 - a0 > 0.5 ? 1 : 0;
      return 'M' + pt(ro, a0) + 'A' + ro + ' ' + ro + ' 0 ' + L + ' 1 ' + pt(ro, a1) + 'L' + pt(ri, a1) + 'A' + ri + ' ' + ri + ' 0 ' + L + ' 0 ' + pt(ri, a0) + 'Z';
    }
    function drawChart(s) {
      var p = c01(s.chart == null ? 1 : s.chart), its = (s.items || ITEMS).slice(), by = {}, total = 0;
      if (c01(s.add) > 0.5 && s.newItem) its.unshift(s.newItem);
      CATS.forEach(function (c) { by[c] = 0; });
      its.forEach(function (it) { var a = it.amount * c01(it.v == null ? 1 : it.v), c = by[it.cat] == null ? 'Bills' : it.cat; by[c] += a; total += a; });
      var a0 = 0, rows = [], hi = s.hiCat;
      CATS.forEach(function (c) {
        var sh = total ? by[c] / total : 0, a1 = Math.min(a0 + sh, p), g = sh >= 0.999 ? 0 : 0.0125;
        seg[c].setAttribute('d', a1 - a0 > g * 2 + 0.002 ? sector(a0 + g, a1 - g, 125, 101) : '');
        css(seg[c], 'opacity', hi && hi !== c ? '.28' : '1');
        rows.push({ name: c, amount: Math.round(by[c]), cat: c, v: 1, hi: hi === c ? 1 : 0, share: sh, g: c01((p - a0 * 0.6) / Math.max(0.001, 1 - a0 * 0.6)) });
        a0 += sh;
      });
      drawRows(rows, rowsC, leg, 92, 'ea-leg');
      rows.forEach(function (r, i) {
        var e = rowsC[i], w = 236 * r.share * r.g; css(e._br, 'width', r3(w) + 'px'); css(e._br, 'background', v(r.cat));
        txt(e._pc, Math.round(r.share * 100) + '%');
      });
      txt(dt, rs(s.count == null ? total : s.count));
    }

    /* ---- ask ---- */
    scr = S.ask; N['top-ask'] = bar(scr, 'Ask', 'ask');
    var aq = mk('ea-ask', scr); N['ask-q'] = aq;
    var qv = mk('q', aq), qt = mk('', qv, '', 'span'), qc = mk('ea-car', qv, '', 'i');
    var send = pressable(mk('ea-send', aq, ico('send')), 'send');
    var ans = mk('ea-ans', scr), at = mk('tx', ans), ato = mk('to', ans), arw = mk('ea-rows', ans); N['ask-a'] = ans; N['ask-total'] = ato; N['ask-rows'] = arw;
    var rowsA = pool(arw, 3);
    function drawAsk(s) {
      var a = s.ask || {}, q = a.q || '', t = a.a || '', lines = a.lines == null ? 2 : a.lines, c = a.cat === undefined ? 'Food' : a.cat;
      txt(qt, q || 'Ask about your expenses'); css(qt, 'color', q ? v('on') : v('onv')); css(qc, 'opacity', a.caret === false || t ? '0' : '1');
      css(send, 'background', q ? v('p') : v('off')); css(send, 'color', q ? v('op') : v('ph'));
      txt(at, t);
      var tp = a.total == null ? 0 : c01(a.totalP == null ? 1 : a.totalP), y = lines * 30 + 6;
      txt(ato, rs(a.total || 0)); css(ato, 'top', y + 'px'); css(ato, 'opacity', String(r3(c01(tp * 2.5)))); put(ato, 0, r3(14 * (1 - tp)));
      css(arw, 'top', y + 84 + 'px');
      var src = (s.items || ITEMS).filter(function (it) { return c && (c === 'All' || it.cat === c); });
      var hh = drawRows(src.map(function (it, i) {
        return { name: it.name, amount: it.amount, cat: it.cat, sub: it.cat + (it.day ? ' \u00B7 ' + it.day : ''), v: a.rowsP == null ? (tp >= 1 ? 1 : 0) : c01(a.rowsP * (src.length + 1) / 2 - i / 2), anchor: 1 };
      }), rowsA, arw, RH);
      ans._hh = tp > 0 ? y + (hh ? 84 + hh : 66) : lines * 30; ans._ww = 1; arw._hh = hh;
      keys(kbQ, a.keys, a.key);
    }

    /* ---- keyboards (Gboard layout) ---- */
    function kb(rows, parent) {
      var e = mk('ea-kb', parent); e._k = {};
      rows.forEach(function (r, j) {
        var x = r.x || 0; r.k.forEach(function (d) {
          var name = d[0], w = d[1], i = mk(d[2] || '', e, P[name] ? ico(name) : '', 'i'); if (!P[name]) i.textContent = d[3] == null ? name : d[3];
          i.style.cssText = 'left:' + x + 'px;top:' + (10 + j * r.h) + 'px;width:' + w + 'px;height:' + (r.h - 8) + 'px;line-height:' + (r.h - 8) + 'px'; x += w + r.g; e._k[name] = i;
        });
      });
      return e;
    }
    function keys(e, p, key) {
      p = c01(p); css(e, 'visibility', p > 0 ? 'inherit' : 'hidden'); css(e, 'transform', 'translateY(' + r3(304 * (1 - p)) + 'px)');
      Object.keys(e._k).forEach(function (n) { css(e._k[n], 'boxShadow', key != null && n === String(key) ? 'inset 0 0 0 60px ' + v('sel') : 'none'); });
    }
    function qr(s) { return s.split('').map(function (c) { return [c, 34.4]; }); }
    var kbN = kb([['1', '2', '3', ['-', 58, 'fn']], ['4', '5', '6', ['space', 58, 'fn']], ['7', '8', '9', ['del', 58, 'fn']], [[',', 105, 'fn'], '0', ['.', 105, 'fn'], ['check', 58, 'go']]]
      .map(function (r) { return { x: 8, g: 7, h: 64, k: r.map(function (d) { return typeof d === 'string' ? [d, 105] : d; }) }; }), S.add);
    var kbQ = kb([{ x: 6, g: 6.2, h: 60, k: qr('qwertyuiop') }, { x: 26, g: 6.2, h: 60, k: qr('asdfghjkl') },
      { x: 6, g: 6.2, h: 60, k: [['shift', 54.6, 'fn']].concat(qr('zxcvbnm'), [['del', 54.6, 'fn']]) },
      { x: 6, g: 6.2, h: 60, k: [['?123', 54.6, 'fn sm'], [',', 34.4, 'fn'], [' ', 196, '', ''], ['.', 34.4, 'fn'], ['ret', 55.8, 'go']] }], S.ask);
    N['keys-num'] = kbN; N['keys-abc'] = kbQ;

    var stat = mk('ea-stat', root, '<span>9:41</span>' + ico('wifi') + ico('cell') + ico('batt')), ic = stat.querySelectorAll('svg');
    ic[0].style.left = '332px'; ic[1].style.left = '352px'; ic[2].style.left = '370px'; N.status = stat;
    mk('ea-gest', root);
    var touch = mk('ea-touch', root); N.screen = root;

    function paint(d) {
      if (root._d === d) return; root._d = d;
      function at(a, b, p) { return 'rgb(' + [0, 1, 2].map(function (i) { return Math.round(lerp(a[i], b[i], p)); }).join(',') + ')'; }
      var t = c01((d - 0.47) / 0.06);   // type and icons turn over quickly in the middle, so the screen stays readable while the surfaces cross
      Object.keys(ROLE).forEach(function (n) { css(root, '--' + n, at(ROLE[n][0], ROLE[n][1], /^(on|onv|op|opc|osel|.*O)$/.test(n) ? t : d)); });
      css(root, '--lineC', at(ROLE.lineC0[0], ROLE.lineC0[1], d)); css(root, '--ph', at(ROLE.ph0[0], ROLE.ph0[1], t)); css(root, '--off', at(ROLE.off0[0], ROLE.off0[1], d));
    }

    function set(s) {
      s = s || {}; last = s;
      paint(r3(c01(s.dark)));
      var sc = s.screen || 'list', from = sc, to = sc, p = 1;
      if (typeof sc === 'object') { from = sc.from; to = sc.to; p = c01(sc.p); }
      var back = to === 'list' && from !== 'list' ? -1 : 1;
      Object.keys(S).forEach(function (n) {
        var o = 0, x = 0;
        if (n === to && (p >= 1 || from !== to)) { o = c01((p - 0.22) / 0.5); x = 30 * back * (1 - p); }
        if (n === from && p < 1) { o = from === to ? 1 : c01(1 - p / 0.38); x = from === to ? 0 : -30 * back * p; }
        css(S[n], 'visibility', o > 0 ? 'visible' : 'hidden'); css(S[n], 'opacity', String(r3(o)));
        css(S[n], 'transform', x ? 'translateX(' + r3(x) + 'px)' : 'none');
      });
      drawList(s); drawAdd(s); drawChart(s); drawAsk(s);
      var cur = p < 0.5 ? from : to, name = s.press === 'back' ? 'back-' + cur : s.press, pp = s.pressP == null ? 0.5 : c01(s.pressP);
      var hit = name && (press[name] || N[name]) || null;
      if (name && /^row\d$/.test(name)) hit = rowsL[+name.slice(3) + list._n];
      Object.keys(press).forEach(function (n) { ripple(press[n], press[n] === hit ? pp : -1); });
      rowsL.forEach(function (e) { ripple(e, e === hit ? pp : -1); });
      var th = s.touch === true ? 1 : c01(s.touch);
      if (th && hit) { var b = box0(hit); put(touch, b.x + b.w * (b.w > 250 ? 0.76 : 0.5), b.y + b.h * (b.w > 100 && b.w < 250 ? 0.7 : 0.5)); }
      css(touch, 'opacity', hit ? String(r3(th)) : '0');
      return api;
    }
    function ripple(e, p) {
      var o = p < 0 ? 0 : 0.17 * c01(p / 0.12) * c01((1 - p) / 0.35), r = 30 + 90 * c01(p / 0.55);
      css(e._rp, 'opacity', String(r3(o))); if (o) css(e._rp, 'background', 'radial-gradient(farthest-corner at 50% 50%, currentColor ' + r3(r) + '%, transparent ' + r3(r + 1) + '%)');
    }
    function box0(e) { // dp in the root, without the screen's own slide
      var x = 0, y = 0, w = e.offsetWidth, h = e._hh != null ? e._hh : e._h != null ? e._h : e.offsetHeight, n = e;
      while (n && n !== root) { x += n.offsetLeft + (n._x || 0); y += n.offsetTop + (n._y || 0); n = n.offsetParent; }
      if (e === ans) { x += 16; w = 380; }
      return { x: x, y: y, w: w, h: h };
    }
    function rect(name, state) {
      var keep = last, e, m; if (state) set(state);
      if (name === 'back') name = 'back-' + (typeof last.screen === 'object' ? last.screen.to : last.screen || 'add');
      if ((m = /^row(\d+)$/.exec(name))) e = rowsL[+m[1] + list._n]; else if (name === 'row-new') e = rowsL[0]; else e = N[name];
      var b = e ? box0(e) : null; if (state) set(keep);
      if (!b) throw new Error('ExpenseApp.rect: no "' + name + '" (' + names().join(', ') + ')');
      return { x: b.x * k, y: b.y * k, w: b.w * k, h: b.h * k };
    }
    function names() { return Object.keys(N).concat(['back', 'row0..row' + (rowsL.length - 1 - list._n), 'row-new']); }
    var api = { el: box, width: width, height: H * k, scale: k, set: set, rect: rect, names: names };
    return set({});
  }
  ROLE.lineC0 = ['#BDB5C9', '#5A5563'].map(rgb); ROLE.ph0 = ['#A29BAC', '#7C7587'].map(rgb); ROLE.off0 = ['#E2DAEB', '#2E2B34'].map(rgb);

  global.ExpenseApp = { mount: mount, ITEMS: ITEMS, WIDTH: W, HEIGHT: H, money: rs, sum: function (cat, items) { return (items || ITEMS).reduce(function (a, it) { return a + (!cat || cat === 'All' || it.cat === cat ? it.amount : 0); }, 0); } };
  /* KEYS (all optional; every 0..1 value is driven and eased by the caller)
     screen 'list'|'add'|'chart'|'ask' or {from, to, p}     dark 0..1     press name     pressP 0..1 (ripple, default .5)     touch 0..1 (Android "show taps" dot on the pressed part)
     list:  (row0.. = the items, row-new = the row that add slides in)
            filter 'All'|'Food'|'Travel'|'Bills', filterP 0..1 (default 1), items [{name, amount, cat, day, v: 0..1 own fold}], hi [0..1 per item] (row tint),
            add 0..1 + newItem {name, amount, cat, day}, count n (overrides the number on top)
     form:  {amount, category, cat 0..1, date, note, focus 'amount'|'category'|'date'|'note', focusP 0..1, caret bool, keys 0..1 (number keyboard), key '5'}
     chart: 0..1 (default 1), hiCat 'Food'
     ask:   {q, a, total, totalP 0..1, cat 'Food'|'All'|null (rows under the answer), rowsP 0..1, lines 2 (reserved for a), caret bool, keys 0..1 (keyboard), key 'h'} */
})(window);
