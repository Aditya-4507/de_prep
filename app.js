(function () {
  'use strict';
  var KEY = 'dehub.v1';
  var D = window.DATA;
  var S = { done: {}, theme: 'auto', exam: '' };
  try {
    var raw = localStorage.getItem(KEY);
    if (raw) { var p = JSON.parse(raw); S.done = p.done || {}; S.theme = p.theme || 'auto'; S.exam = p.exam || ''; }
  } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fmt(s) { return esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>'); }
  function hash(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }

  /* ---------- Index ---------- */
  var byId = {}, ALL = [];
  D.tracks.forEach(function (t) {
    byId[t.id] = t; t.items = [];
    t.sections.forEach(function (s, si) {
      s.items = s.items.map(function (raw) {
        var high = raw.charAt(0) === '★';
        var text = high ? raw.slice(1).trim() : raw;
        var it = { id: t.id + '-' + hash(text), text: text, high: high, t: t, s: s, si: si };
        ALL.push(it); t.items.push(it); s.items_ = s.items_ || [];
        return it;
      });
    });
  });
  function st(items) { var d = 0; items.forEach(function (i) { if (S.done[i.id]) d++; }); return { d: d, n: items.length }; }
  function pct(x) { return x.n ? x.d / x.n : 0; }
  function statFor(key) {
    var p = key.split(':');
    if (p[0] === 'all') return st(ALL);
    if (p[0] === 't') return st(byId[p[1]].items);
    if (p[0] === 'h') return st(ALL.filter(function (i) { return i.high; }));
    if (p[0] === 's') return st(byId[p[1]].sections[+p[2]].items);
  }

  /* ---------- Small components ---------- */
  var ICONS = {
    home: 'M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z',
    cal: 'M5 5h14v15H5zM5 10h14M9 3v4M15 3v4',
    list: 'M5 7h14M5 12h14M5 17h9',
    link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1-1'
  };
  function svg(d, s) { return '<svg viewBox="0 0 24 24" width="' + (s || 22) + '" height="' + (s || 22) + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>'; }
  function ring(key, size, color) {
    var r = (size - 8) / 2, c = 2 * Math.PI * r, x = statFor(key);
    return '<span class="ringwrap js-live" data-live="' + key + '" style="' + (color ? '--c:' + color : '') + '">' +
      '<svg class="ring" width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '" aria-hidden="true">' +
      '<circle class="rt" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '"/>' +
      '<circle class="rf" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" stroke-dasharray="' + c + '" stroke-dashoffset="' + c * (1 - pct(x)) + '" data-c="' + c + '" transform="rotate(-90 ' + size / 2 + ' ' + size / 2 + ')"/></svg>' +
      '<b class="js-pct">' + Math.round(pct(x) * 100) + '%</b></span>';
  }
  function live() {
    $$('.js-live,[data-live]').forEach(function (el) {
      var x = statFor(el.getAttribute('data-live')); if (!x) return;
      var rf = $('.rf', el); if (rf) rf.style.strokeDashoffset = (+rf.getAttribute('data-c')) * (1 - pct(x));
      var pc = $('.js-pct', el); if (pc) pc.textContent = Math.round(pct(x) * 100) + '%';
      var ct = $('.js-count', el); if (ct) ct.textContent = x.d + ' / ' + x.n;
      var bar = $('.js-bar', el); if (bar) bar.style.width = (pct(x) * 100) + '%';
    });
  }
  function itemHTML(it, showTag) {
    var done = !!S.done[it.id];
    return '<li class="item"' + (it.high ? ' data-high="1"' : '') + (done ? ' data-done="1"' : '') + '><label>' +
      '<input type="checkbox" data-id="' + it.id + '"' + (done ? ' checked' : '') + '>' +
      '<span class="tx">' + (it.high ? '<span class="star" title="High priority" aria-label="High priority">★</span>' : '') + fmt(it.text) +
      (showTag ? '<span class="tag" style="--c:' + it.t.color + '">' + esc(it.t.name) + '</span>' : '') + '</span></label></li>';
  }

  /* ---------- Navigation ---------- */
  function buildNav() {
    var groups = {};
    D.tracks.forEach(function (t) { (groups[t.group] = groups[t.group] || []).push(t); });
    var h = '<a class="nl" href="#/" data-r="">' + svg(ICONS.home, 20) + 'Overview</a>';
    ['Plan', 'Certification', 'Interview prep'].forEach(function (g) {
      h += '<h3>' + g + '</h3>';
      groups[g].forEach(function (t) {
        var r = t.kind === 'plan' ? 'plan' : 't/' + t.id;
        h += '<a class="nl" href="#/' + r + '" data-r="' + r + '" style="--c:' + t.color + '"><i class="dot"></i>' + esc(t.name) +
          '<span class="pc js-live" data-live="t:' + t.id + '"><span class="js-pct"></span></span></a>';
      });
    });
    h += '<h3>Reference</h3><a class="nl" href="#/sources" data-r="sources">' + svg(ICONS.link, 20) + 'Sources</a>';
    $('#nav').innerHTML = h;
    $('#tabbar').innerHTML =
      '<a href="#/" data-r="">' + svg(ICONS.home) + 'Home</a>' +
      '<a href="#/plan" data-r="plan">' + svg(ICONS.cal) + 'Plan</a>' +
      '<button type="button" id="tabs-tracks">' + svg(ICONS.list) + 'Topics</button>' +
      '<a href="#/sources" data-r="sources">' + svg(ICONS.link) + 'Sources</a>';
    $('#tabs-tracks').onclick = function () { openMenu(true); };
  }
  function openMenu(on) {
    $('#side').classList.toggle('open', on); $('#scrim').hidden = !on;
    $('#menu').setAttribute('aria-expanded', String(on));
  }
  function setCurrent(r) {
    $$('[data-r]').forEach(function (a) {
      if (a.getAttribute('data-r') === r) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }

  /* ---------- Views ---------- */
  function homeView() {
    var order = ['sql', 'python', 'spark', 'airflow', 'kafka', 'snowflake', 'model', 'behav', 'dbx'];
    var next = [];
    order.forEach(function (id) {
      var t = byId[id], todo = t.items.filter(function (i) { return !S.done[i.id]; });
      var pick = todo.filter(function (i) { return i.high; })[0] || todo[0];
      if (pick) next.push(pick);
    });
    var tracks = D.tracks.filter(function (t) { return t.kind !== 'plan'; });
    var h = '<div class="hero"><div class="big">' + ring('all', 112) +
      '<div><h1>Your prep progress</h1><p class="lede"><span class="js-live" data-live="all"><b class="js-count"></b></span> topics done · <span class="js-live" data-live="h"><b class="js-count"></b></span> high-priority</p></div></div></div>';
    h += '<div class="grid g2">' + examCard() +
      '<section class="card"><h2>Suggested order</h2><ol class="ordered">' + D.order.map(function (o) { return '<li>' + fmt(o) + '</li>'; }).join('') + '</ol></section></div>';
    h += '<section class="card sec-gap"><h2>Up next</h2><p class="muted small" style="margin:-4px 0 6px">One open topic from each track, high priority first.</p>' +
      (next.length ? '<ul class="items" style="padding:0">' + next.map(function (i) { return itemHTML(i, true); }).join('') + '</ul>' : '<p class="empty">Everything is ticked off. Nice work.</p>') + '</section>';
    h += '<h2 class="sec-gap">All tracks</h2><div class="grid g3">' + tracks.map(function (t) {
      var r = 't/' + t.id;
      return '<a class="card tcard" href="#/' + r + '" style="--c:' + t.color + '">' + ring('t:' + t.id, 62, t.color) +
        '<div><h3>' + esc(t.name) + '</h3><p>' + t.items.length + ' topics · ' + esc(t.group) + '</p></div></a>';
    }).join('') + '</div>';
    return h;
  }

  function examCard() {
    var left = '', banner = '';
    if (S.exam) {
      var days = Math.ceil((new Date(S.exam + 'T00:00:00') - new Date().setHours(0, 0, 0, 0)) / 864e5);
      if (!isNaN(days)) {
        left = days > 0 ? '<b>' + days + '</b> day' + (days === 1 ? '' : 's') + ' to your exam' : days === 0 ? '<b>Exam day.</b> Good luck.' : 'Exam date has passed.';
        if (days > 0 && days <= 14) banner = '<div class="banner">Your exam is within two weeks. Re-read the official exam guide now.</div>';
      }
    }
    return '<section class="card"><h2>Databricks exam date</h2><div class="row" style="margin-top:0"><input type="date" id="exam" value="' + esc(S.exam) + '" aria-label="Exam date"><span>' + left + '</span></div>' + banner +
      '<p class="muted small" style="margin:6px 0 0">Optional. Saved on this device only.</p></section>';
  }

  function trackView(t) {
    var h = '<div class="hero"><div class="big">' + ring('t:' + t.id, 96, t.color) + '<div><h1>' + esc(t.name) + '</h1>' +
      '<p class="lede">' + esc(t.blurb) + '</p></div></div></div>';
    if (t.examBlock) h += examBlock(t);
    h += '<div class="chips" role="group" aria-label="Filter"><button class="chip" data-f="all" aria-pressed="true">All</button>' +
      '<button class="chip" data-f="high" aria-pressed="false">★ High priority</button><button class="chip" data-f="todo" aria-pressed="false">Remaining</button></div>';
    h += '<div id="secs" data-filter="all" style="--c:' + t.color + '">' + t.sections.map(function (s, i) {
      var x = st(s.items), open = x.d < x.n;
      return '<details class="card sect" id="s' + i + '"' + (open ? ' open' : '') + ' data-live="s:' + t.id + ':' + i + '"><summary><span class="st"><b>' + esc(s.title) + (s.weight ? ' <span class="muted">(' + s.weight + '%)</span>' : '') + '</b>' +
        (s.note && !s.weight ? '<small>' + fmt(s.note) + '</small>' : '') + '</span><span class="cnt js-count"></span></summary>' +
        '<div class="bar"><i class="js-bar"></i></div><ul class="items">' + s.items.map(function (it) { return itemHTML(it); }).join('') + '</ul></details>';
    }).join('') + '</div>';
    if (t.footer) h += '<p class="muted sec-gap">' + esc(t.footer) + '</p>';
    return h;
  }

  function examBlock(t) {
    var h = '<section class="card"><h2>Exam at a glance</h2><div class="facts">' + D.exam.facts.map(function (f) { return '<div class="fact"><span>' + f[0] + '</span><b>' + esc(f[1]) + '</b></div>'; }).join('') + '</div>' +
      '<p class="muted" style="margin:0 0 10px">' + esc(D.exam.note) + '</p><h2 style="margin-top:14px">Section weights and where you start</h2>';
    t.sections.forEach(function (s, i) {
      if (!s.weight) return;
      h += '<a class="wrow" href="#/t/dbx" data-jump="s' + i + '" style="--c:' + t.color + '"><span><b>' + esc(s.title) + '</b><small>' + esc(s.note) + '</small></span>' +
        '<span class="bar" aria-hidden="true"><i style="width:' + (s.weight / 22 * 100) + '%"></i></span><span><b>' + s.weight + '%</b> <span class="lvl ' + s.level.split(' ')[0] + '">' + s.level + '</span></span></a>';
    });
    return h + '</section>';
  }

  function sourcesView() {
    return '<h1>Sources</h1><p class="lede">Check these for the latest changes. Links open in a new tab.</p><section class="card sec-gap"><ul style="margin:0;padding-left:20px">' +
      D.sources.map(function (s) { return '<li style="margin:8px 0"><a href="' + s[1] + '" target="_blank" rel="noopener noreferrer">' + esc(s[0]) + '</a></li>'; }).join('') + '</ul></section>';
  }

  function searchView(q) {
    var words = q.toLowerCase().split(/\s+/).filter(Boolean);
    var hits = ALL.filter(function (i) { var s = (i.text + ' ' + i.t.name + ' ' + i.s.title).toLowerCase(); return words.every(function (w) { return s.indexOf(w) > -1; }); });
    return '<h1>Search</h1><p class="lede">' + hits.length + ' result' + (hits.length === 1 ? '' : 's') + ' for “' + esc(q) + '”</p><section class="card sec-gap">' +
      (hits.length ? '<ul class="items" style="padding:0">' + hits.slice(0, 80).map(function (i) { return itemHTML(i, true); }).join('') + '</ul>' : '<p class="empty">No matches. Try a shorter term.</p>') + '</section>';
  }

  /* ---------- Router ---------- */
  var main = $('#main');
  function route() {
    var r = (location.hash || '#/').replace(/^#\/?/, '');
    var q = $('#q').value.trim();
    if (q.length >= 2) { main.innerHTML = searchView(q); live(); return; }
    var t, title = 'DE Prep Hub';
    if (r === '') { main.innerHTML = homeView(); }
    else if (r === 'plan') { t = byId.plan; main.innerHTML = trackView(t); title = t.name; }
    else if (r.indexOf('t/') === 0 && byId[r.slice(2)]) { t = byId[r.slice(2)]; main.innerHTML = trackView(t); title = t.name; }
    else if (r === 'sources') { main.innerHTML = sourcesView(); title = 'Sources'; }
    else { location.hash = '#/'; return; }
    document.title = title === 'DE Prep Hub' ? title : title + ' · DE Prep Hub';
    setCurrent(r); openMenu(false); live();
    if (!window._keepScroll) window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', function () { if (!window._jump) route(); window._jump = false; });

  /* ---------- Events ---------- */
  main.addEventListener('change', function (e) {
    var cb = e.target.closest('input[data-id]'); if (!cb) return;
    var id = cb.getAttribute('data-id'), li = cb.closest('.item');
    if (cb.checked) { S.done[id] = 1; li.setAttribute('data-done', '1'); } else { delete S.done[id]; li.removeAttribute('data-done'); }
    // keep any other copy of the same item (e.g. in search results) in sync
    $$('input[data-id="' + id + '"]').forEach(function (o) { o.checked = cb.checked; });
    save(); live();
  });
  main.addEventListener('click', function (e) {
    var chip = e.target.closest('.chip');
    if (chip) {
      $$('.chip').forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
      $('#secs').setAttribute('data-filter', chip.getAttribute('data-f'));
      if (chip.getAttribute('data-f') !== 'all') $$('#secs details').forEach(function (d) { d.open = true; });
      return;
    }
    var j = e.target.closest('[data-jump]');
    if (j) { e.preventDefault(); var el = document.getElementById(j.getAttribute('data-jump')); if (el) { el.open = true; el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }
  });
  main.addEventListener('input', function (e) {
    if (e.target.id === 'exam') { S.exam = e.target.value; save(); var c = $('#exam').closest('.card'); c.outerHTML = examCard(); $('#exam').focus(); }
  });

  $('#q').addEventListener('input', route);
  document.addEventListener('keydown', function (e) {
    var tag = (document.activeElement || {}).tagName;
    if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA') { e.preventDefault(); $('#q').focus(); }
    if (e.key === 'Escape') { if ($('#q').value) { $('#q').value = ''; route(); } openMenu(false); }
  });
  $('#menu').onclick = function () { openMenu(true); };
  $('#scrim').onclick = function () { openMenu(false); };

  /* Theme */
  function applyTheme() {
    var root = document.documentElement;
    if (S.theme === 'auto') root.removeAttribute('data-theme'); else root.dataset.theme = S.theme;
    var dark = S.theme === 'dark' || (S.theme === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
    $('#theme').innerHTML = dark
      ? '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/></svg>'
      : '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></svg>';
    $('#theme-color').setAttribute('content', dark ? '#0f1115' : '#f6f7f9');
  }
  $('#theme').onclick = function () {
    var dark = document.documentElement.dataset.theme === 'dark' || (S.theme === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
    S.theme = dark ? 'light' : 'dark'; save(); applyTheme();
  };

  /* Settings */
  var dlg = $('#dlg'), msg = $('#dlg-msg');
  $('#settings').onclick = function () { msg.textContent = ''; if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', ''); };
  $('#export').onclick = function () {
    var blob = new Blob([JSON.stringify({ app: 'de-prep-hub', v: 1, done: S.done, exam: S.exam }, null, 2)], { type: 'application/json' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'de-prep-progress.json';
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    msg.textContent = 'Progress exported.';
  };
  $('#import').onchange = function (e) {
    var f = e.target.files[0]; if (!f) return;
    var rd = new FileReader();
    rd.onload = function () {
      try {
        var p = JSON.parse(rd.result);
        if (!p || typeof p.done !== 'object') throw 0;
        S.done = p.done; if (typeof p.exam === 'string') S.exam = p.exam; save(); route(); msg.textContent = 'Progress imported.';
      } catch (x) { msg.textContent = 'That file is not a valid progress export.'; }
    };
    rd.readAsText(f); e.target.value = '';
  };
  $('#reset').onclick = function () {
    if (!confirm('Reset all progress on this device? This cannot be undone.')) return;
    S.done = {}; S.exam = ''; save(); route(); msg.textContent = 'Progress reset.';
  };

  /* Install prompt (Chrome, Edge, Android) */
  var deferred;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; $('#install').hidden = false; });
  $('#install').onclick = function () { if (deferred) { deferred.prompt(); deferred = null; $('#install').hidden = true; } };
  window.addEventListener('appinstalled', function () { $('#install').hidden = true; });

  /* Offline support */
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }

  buildNav(); applyTheme(); route();
})();
