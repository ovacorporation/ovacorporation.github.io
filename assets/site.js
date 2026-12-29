/* Ova Corporation – shared site script
   1) Auto-update: every open tab reloads itself when a new site version is published.
   2) Automatic translation into the visitor's device language (phone, tablet, computer, TV, headset…),
      with a language picker in the menu. Translation is done by Google Translate.
   3) Speed: a service worker keeps pages on the device and the next pages are prepared in advance. */
(function () {
  'use strict';
  // Older browsers
  if (window.NodeList && !NodeList.prototype.forEach) NodeList.prototype.forEach = Array.prototype.forEach;

  /* ---------- 1. Auto-update ---------- */
  var meta = document.querySelector('meta[name="site-version"]');
  var V = meta ? meta.content : '';
  function busy() {
    var f = document.querySelectorAll('form input:not([type=hidden]):not([type=checkbox]):not([type=radio]), form textarea');
    for (var i = 0; i < f.length; i++) { if (f[i].value && f[i].name !== '_honey') return true; }
    return false;
  }
  function checkVersion() {
    if (!V || !window.fetch || document.hidden || document.prerendering) return;
    fetch('/version.json?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (!j || !j.v || j.v === V || busy()) return;
        var k = 'ova-reload-' + j.v;
        try { if (sessionStorage.getItem(k)) return; sessionStorage.setItem(k, '1'); } catch (e) {}
        var u = new URL(location.href); u.searchParams.set('v', j.v); location.replace(u.toString());
      }).catch(function () {});
  }
  checkVersion();
  document.addEventListener('prerenderingchange', checkVersion);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) checkVersion(); });
  window.addEventListener('focus', checkVersion);
  setInterval(checkVersion, 30000);

  /* ---------- 2. Languages ---------- */
  // Real pages exist in these languages; everything else is translated automatically by Google Translate.
  var REAL = ['en', 'ro', 'es', 'de', 'fr', 'pt'];
  var RTL = ' ar iw fa fa-AF ur ps sd ug ckb yi dv bal pa-Arab ms-Arab bm-Nkoo ';
  var TR = {"ro":1,"es":1,"de":1,"fr":1,"pt":1}; // filled by the build: addresses of the real pages per language, 1 = every page
  var CODES = {}; ('en af sq am ar hy as ay az bm eu be bn bho bs bg ca ceb ny zh-CN zh-TW co hr cs da dv doi nl eo et ee tl fi fr fy gl ka de el gn gu ht ha haw iw hi hmn hu is ig ilo id ga it ja jw kn kk km rw gom ko kri ku ckb ky lo la lv ln lt lg lb mk mai mg ms ml mt mi mr mni-Mtei lus mn my ne no or om ps fa pl pt pa qu ro ru sm sa gd nso sr st sn sd si sk sl so es su sw sv tg ta tt te th ti ts tr tk ak uk ur ug uz vi cy xh yi yo zu ab ace ach aa alz av awa ban bal bci ba btx bts bbc bem bew bik br bua yue ch ce chk cv crh crh-Latn fa-AF din dov dyu dz fo fj fon fr-CA fur ff gaa cnh hil hrx iba iu-Latn iu jam kac kl kr pam kha cgg kg ktu trp kv ltg lij li lmo luo mad mak ms-Arab mam gv mh mwr mfe chm min nhe ndc-ZW nr new bm-Nkoo nus oc os pag pap pt-PT pa-Arab kek rom rn se sg sat-Latn sat crs shn scn szl sus ss ty ber-Latn ber tet bo tiv tpi to lua tn tcy tum tyv udm ve vec war wo sah yua zap').split(' ').forEach(function (c) { CODES[c.toLowerCase()] = c; });
  var PAGE = document.documentElement.lang || 'en';
  var UI = {
    en: { see: 'View this page in English', close: 'Close', title: 'Choose a language', find: 'Search for a language', ph: 'Type a language…', clear: 'Clear search', none: 'No language found', device: 'Your device', recent: 'Recently chosen', main: 'Main languages', all: 'All languages', count: 'languages found', btn: 'Language' },
    ro: { see: 'Vezi pagina în română', close: 'Închide', title: 'Alege limba', find: 'Caută o limbă', ph: 'Scrie o limbă…', clear: 'Șterge căutarea', none: 'Nicio limbă găsită', device: 'Limba dispozitivului', recent: 'Alese recent', main: 'Limbi principale', all: 'Toate limbile', count: 'limbi găsite', btn: 'Limba' },
    es: { see: 'Ver la página en español', close: 'Cerrar', title: 'Elige un idioma', find: 'Buscar un idioma', ph: 'Escribe un idioma…', clear: 'Borrar la búsqueda', none: 'No se ha encontrado ningún idioma', device: 'Tu dispositivo', recent: 'Elegidos hace poco', main: 'Idiomas principales', all: 'Todos los idiomas', count: 'idiomas encontrados', btn: 'Idioma' },
    de: { see: 'Seite auf Deutsch ansehen', close: 'Schließen', title: 'Sprache wählen', find: 'Sprache suchen', ph: 'Sprache eingeben…', clear: 'Suche löschen', none: 'Keine Sprache gefunden', device: 'Dein Gerät', recent: 'Zuletzt gewählt', main: 'Hauptsprachen', all: 'Alle Sprachen', count: 'Sprachen gefunden', btn: 'Sprache' },
    fr: { see: 'Voir la page en français', close: 'Fermer', title: 'Choisir une langue', find: 'Rechercher une langue', ph: 'Saisis une langue…', clear: 'Effacer la recherche', none: 'Aucune langue trouvée', device: 'Ton appareil', recent: 'Choisies récemment', main: 'Langues principales', all: 'Toutes les langues', count: 'langues trouvées', btn: 'Langue' },
    pt: { see: 'Ver a página em português', close: 'Fechar', title: 'Escolher idioma', find: 'Procurar um idioma', ph: 'Escreve um idioma…', clear: 'Limpar a pesquisa', none: 'Nenhum idioma encontrado', device: 'O teu dispositivo', recent: 'Escolhidos recentemente', main: 'Idiomas principais', all: 'Todos os idiomas', count: 'idiomas encontrados', btn: 'Idioma' }
  };

  // Map a device/browser language tag (e.g. "pt-BR", "zh-Hant-TW", "he", "nb") to a supported code.
  function mapLang(tag) {
    if (!tag) return null;
    var t = String(tag).toLowerCase();
    if (t.indexOf('zh') === 0) return (/hant|tw|hk|mo/.test(t)) ? 'zh-TW' : 'zh-CN';
    if (t.indexOf('mni') === 0) return 'mni-Mtei';
    var base = t.split(/[-_]/)[0];
    var alias = { he: 'iw', jv: 'jw', nb: 'no', nn: 'no', fil: 'tl', ji: 'yi', 'in': 'id', iw: 'iw', mo: 'ro', kok: 'gom', prs: 'fa-AF', tw: 'ak', nqo: 'bm-Nkoo' };
    if (alias.hasOwnProperty(base)) base = alias[base];
    if (!base) return null;
    return CODES[base] || null;
  }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; }
  function visit(v) { try { if (v === undefined) return sessionStorage.getItem('ova-visit-lang'); sessionStorage.setItem('ova-visit-lang', v); } catch (e) {} return null; }
  function setCookieLang(code) {
    var host = location.hostname, parts = host.split('.');
    var root = parts.length > 1 ? '.' + parts.slice(-2).join('.') : host;
    var exp = code ? '' : '; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    var val = code ? '/en/' + code : '';
    document.cookie = 'googtrans=' + val + '; path=/' + exp;
    document.cookie = 'googtrans=' + val + '; path=/; domain=' + root + exp;
    document.cookie = 'googtrans=' + val + '; path=/; domain=' + host + exp;
  }
  // Address of this page in a language that has a real page, taken from the hreflang links.
  function realUrl(code) {
    var l = document.querySelector('link[rel="alternate"][hreflang="' + code + '"]');
    if (l) return new URL(l.href).pathname;
    return code === PAGE ? location.pathname : null;
  }

  var prefs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || navigator.userLanguage || 'en'];
  var device = mapLang(prefs[0]);
  var chosen = store('ova-lang'); if (chosen && !CODES[chosen.toLowerCase()]) chosen = null;
  if (PAGE !== 'en') visit(PAGE);                      // reading real pages in this language
  var wanted = chosen || visit() || device || 'en';
  // Real pages are never translated or redirected. English pages without a real version use Google Translate.
  var auto = (PAGE === 'en' && wanted !== 'en' && !realUrl(wanted)) ? wanted : null;
  var shown = auto || PAGE;                            // language the visitor sees now
  var T = UI[shown] || UI[PAGE] || UI.en;
  setCookieLang(auto);
  // The browser's own translator (Chrome, Edge) must not translate a page that exists in the visitor's language
  // (never while our own translation is on: Google Translate obeys the same mark)
  var guard = null;
  if (PAGE === 'en' && !auto && ((wanted !== 'en' && realUrl(wanted)) || (device && device !== 'en' && realUrl(device)))) {
    document.documentElement.setAttribute('translate', 'no');
    guard = document.createElement('meta'); guard.name = 'google'; guard.content = 'notranslate'; document.head.appendChild(guard);
  }
  function unguard() {
    if (!guard) return;
    guard.parentNode.removeChild(guard); guard = null; document.documentElement.removeAttribute('translate');
  }
  // Names stay as they are in every language, with a space on each side where the translation dropped it
  var NAMES = /Hopaboo 3D: Bunny Runner|Hopaboo: Bunny Runner|Lampo: Cozy Block Puzzle|Kittoodle: Cat Puzzle|Kittoodle|Hopaboo 3D|Hopaboo|Lampo|Ova Corporation/g;
  var namesSafe = false;
  function protectNames() {
    if (namesSafe) return; namesSafe = true;
    var walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), found = [], n;
    while ((n = walk.nextNode())) {
      NAMES.lastIndex = 0;
      if (NAMES.test(n.data) && !n.parentElement.closest('.notranslate,[translate=no],script,style,svg,option,textarea,title')) found.push(n);
    }
    found.forEach(function (t) {
      var frag = document.createDocumentFragment(), at = 0;
      t.data.replace(NAMES, function (m, i) {
        frag.appendChild(document.createTextNode(t.data.slice(at, i)));
        var e = document.createElement('span'); e.className = 'notranslate'; e.setAttribute('translate', 'no'); e.textContent = m;
        frag.appendChild(e); at = i + m.length;
      });
      frag.appendChild(document.createTextNode(t.data.slice(at))); t.parentNode.replaceChild(frag, t);
    });
    // The translator drops a full stop or comma right after a protected name, so it travels inside the protected part
    document.querySelectorAll('span.notranslate').forEach(function (e) {
      var n = e.nextSibling, m = !e.children.length && n && n.nodeType === 3 && n.data.match(/^[.,;:!?)\]”»…]+/);
      if (m) { e.textContent += m[0]; n.data = n.data.slice(m[0].length); }
    });
  }
  function beside(e, dir) { // character next to the name, inside the same block
    var block = e.closest('p,li,h1,h2,h3,h4,td,th,summary,figcaption,small,a.tile,div'), n = e;
    while (n && n !== block) {
      var s = dir < 0 ? n.previousSibling : n.nextSibling;
      if (!s) { n = n.parentNode; continue; }
      n = s; if (/^(BR|IMG|SVG|B|SPAN|A)$/i.test(n.nodeName) && getComputedStyle(n).display === 'block') return '';
      var t = n.textContent; if (t) return dir < 0 ? t.slice(-1) : t.charAt(0);
    }
    return '';
  }
  var BEFORE, AFTER;
  try { BEFORE = new RegExp('[\\p{L}\\p{N}.,;:!?)\\]”»%]', 'u'); AFTER = new RegExp('[\\p{L}\\p{N}(\\[“„«–—]', 'u'); }
  catch (e) { BEFORE = /[^\s(\[“„«]/; AFTER = /[^\s.,;:!?)\]”»%]/; }
  function spaceNames() {
    document.querySelectorAll('span.notranslate,a.mail.notranslate').forEach(function (e) {
      if (e.children.length || e.closest('.nav,.fab,.lang-panel,.lang-hint')) return;
      var name = e.textContent.trim(), a = BEFORE.test(beside(e, -1)) ? ' ' : '', b = AFTER.test(beside(e, 1)) ? ' ' : '';
      if (e.textContent !== a + name + b) e.textContent = a + name + b;
    });
  }
  function watchNames() {
    if (PAGE !== 'en' || !window.MutationObserver) return;
    var timer = 0;
    new MutationObserver(function () {
      if (timer || !/translated-/.test(document.documentElement.className)) return;
      timer = setTimeout(function () { timer = 0; spaceNames(); }, 60);
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  function loadTranslator() {
    if (window.__ovaGT) return; window.__ovaGT = true;
    var holder = document.createElement('div'); holder.id = 'google_translate_element'; holder.style.display = 'none';
    document.body.appendChild(holder);
    window.ovaTranslateInit = function () {
      setCookieLang(auto);
      try { new google.translate.TranslateElement({ pageLanguage: 'en', autoDisplay: false }, 'google_translate_element'); } catch (e) {}
    };
    var tries = 0;
    (function add() {
      var s = document.createElement('script');
      s.src = 'https://' + (tries % 2 ? 'translate.googleapis.com' : 'translate.google.com') + '/translate_a/element.js?cb=ovaTranslateInit';
      s.async = true; s.onerror = function () { s.parentNode.removeChild(s); if (++tries < 10) setTimeout(add, 250 * tries * tries); };
      document.body.appendChild(s);
    })();
  }
  // Is the page now shown in the language the visitor picked?
  function translated(code) { return /translated-/.test(document.documentElement.className) && document.documentElement.lang === code; }
  var turn = 0, onShown = null;
  // Translate the open page at once, without loading it again
  function switchTo(code) {
    var mine = ++turn, root = document.documentElement, fired = 0, began = Date.now(), hint = document.querySelector('.lang-hint');
    auto = shown = wanted = code; T = UI[code] || UI.en;
    setCookieLang(code); unguard(); protectNames();
    root.setAttribute('data-translated', code); root.dir = RTL.indexOf(' ' + code + ' ') >= 0 ? 'rtl' : 'ltr';
    if (hint) hint.parentNode.removeChild(hint);
    if (onShown) onShown(true);
    loadTranslator();
    (function push() {
      if (mine !== turn) return;
      if (translated(code)) { if (onShown) onShown(false); return; }
      var c = document.querySelector('.goog-te-combo'), now = Date.now();
      if (c && c.options.length > 1 && now - fired > 2500) {
        fired = now; c.value = code;
        var ev; try { ev = new Event('change', { bubbles: true }); } catch (e) { ev = document.createEvent('HTMLEvents'); ev.initEvent('change', true, true); }
        c.dispatchEvent(ev);
      }
      if (now - began < 45000) setTimeout(push, 60); else if (onShown) onShown(false);
    })();
  }
  function remember(code) {
    store('ova-lang', code);
    var row = window.OvaLangs && OvaLangs.by[code]; store('ova-lang-name', code + '|' + (row ? row.native : ''));  // name for the button on the next pages
    var r = (store('ova-lang-recent') || '').split(',').filter(function (c) { return c && c !== code; });
    store('ova-lang-recent', [code].concat(r).slice(0, 4).join(','));
  }
  function choose(code) {
    remember(code);
    var url = realUrl(code) || (PAGE !== 'en' ? realUrl('en') : null);
    if (url && url !== location.pathname) location.href = url;
    else if (PAGE === 'en' && code !== 'en' && !realUrl(code) && !TR[code] && !TR[auto]) switchTo(code);
    else location.reload();
  }
  // Small message, never a redirect
  function buildHint() {
    var want = wanted, url = want && want !== shown && REAL.indexOf(want) >= 0 && realUrl(want);
    if (!url || store('ova-hint-off') === want) return;
    var d = document.createElement('div'); d.className = 'lang-hint notranslate'; d.lang = want; d.setAttribute('translate', 'no');
    var a = document.createElement('a'); a.href = url; a.hreflang = want; a.textContent = UI[want].see;
    a.addEventListener('click', function () { remember(want); });
    var x = document.createElement('button'); x.type = 'button'; x.setAttribute('aria-label', UI[want].close); x.textContent = '✕';
    x.addEventListener('click', function () { store('ova-hint-off', want); d.remove(); });
    d.appendChild(a); d.appendChild(x);
    var nav = document.querySelector('.nav'); if (nav) nav.insertAdjacentElement('afterend', d);
  }

  // The panel opens only when a person presses the button (mouse, finger or keyboard)
  function buildPicker() {
    var slot = document.querySelector('.lang-slot'); if (!slot) return;
    slot.classList.add('notranslate'); slot.setAttribute('translate', 'no');
    var OWN = { en: 'English', ro: 'Română', es: 'Español', de: 'Deutsch', fr: 'Français', pt: 'Português' };
    function ownName(c) {
      if (OWN[c]) return OWN[c];
      var kept = (store('ova-lang-name') || '').split('|'); if (kept[0] === c && kept[1]) return kept[1];
      try { var t = { iw: 'he', jw: 'jv', tl: 'fil', 'zh-CN': 'zh-Hans', 'zh-TW': 'zh-Hant' }[c] || c; return new Intl.DisplayNames([t], { type: 'language', fallback: 'none' }).of(t) || c; } catch (e) { return c; }
    }
    var btn = document.createElement('button'), panel = null, input, list, status, empty, clear, opts = [], active = -1, L = null;
    btn.type = 'button'; btn.className = 'lang-btn'; btn.setAttribute('aria-haspopup', 'dialog'); btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 2.6 4.2 5.7 4.2 9s-1.2 6.4-4.2 9c-3-2.6-4.2-5.7-4.2-9S9 5.6 12 3z"/></svg><span class="lb-n"></span><span class="lb-v" aria-hidden="true">▾</span>';
    var nm = ownName(shown); btn.querySelector(".lb-n").textContent = nm; btn.setAttribute('aria-label', T.btn + ': ' + nm);
    slot.appendChild(btn);
    onShown = function (busy) {
      var n = ownName(shown); btn.querySelector('.lb-n').textContent = n; btn.setAttribute('aria-label', T.btn + ': ' + n);
      btn.setAttribute('aria-busy', busy ? 'true' : 'false');
      if (busy && panel) { close(); slot.removeChild(panel); panel = null; ready = false; L = null; }
    };

    function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
    function build() {
      panel = el('div', 'lang-panel notranslate'); panel.id = 'lang-panel'; panel.hidden = true; panel.lang = UI[shown] ? shown : 'en';
      panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-modal', 'true'); panel.setAttribute('aria-label', T.title); panel.setAttribute('translate', 'no');
      var head = el('div', 'lp-head'), box = el('div', 'lp-box'), shut = el('button', 'lp-shut', '✕');
      input = el('input'); input.type = 'text'; input.id = 'lang-q'; input.dir = 'auto'; input.placeholder = T.ph; input.autocomplete = 'off'; input.spellcheck = false;
      [['role', 'combobox'], ['aria-label', T.find], ['aria-controls', 'lang-list'], ['aria-expanded', 'true'], ['aria-autocomplete', 'list'], ['autocapitalize', 'off'], ['autocorrect', 'off'], ['enterkeyhint', 'go']].forEach(function (p) { input.setAttribute(p[0], p[1]); });
      clear = el('button', 'lp-clear', '✕'); clear.type = shut.type = 'button'; clear.hidden = true; clear.setAttribute('aria-label', T.clear); shut.setAttribute('aria-label', T.close);
      box.appendChild(input); box.appendChild(clear); head.appendChild(box); head.appendChild(shut);
      list = el('div', 'lp-list'); list.id = 'lang-list'; list.setAttribute('role', 'listbox'); list.setAttribute('aria-label', T.title);
      empty = el('div', 'lp-empty'); empty.hidden = true; empty.appendChild(el('p', '', T.none));
      var eb = el('button', '', T.clear); eb.type = 'button'; empty.appendChild(eb);
      status = el('div', 'lp-status'); status.setAttribute('role', 'status');
      [head, list, empty, status].forEach(function (e) { panel.appendChild(e); });
      slot.appendChild(panel);
      function reset() { input.value = ''; render(); input.focus(); }
      clear.addEventListener('click', reset); eb.addEventListener('click', reset); shut.addEventListener('click', close);
      input.addEventListener('input', render);
      list.addEventListener('click', function (e) { var o = e.target.closest('[role=option]'); if (o) choose(o.getAttribute('data-code')); });
      panel.addEventListener('keydown', onKey);
    }
    function row(l) {
      var o = el('div', 'lp-row'); o.id = 'lang-o' + opts.length; o.setAttribute('role', 'option'); o.setAttribute('data-code', l.code);
      o.setAttribute('aria-selected', l.code === shown ? 'true' : 'false');
      o.appendChild(el('span', 'a', l.label));
      if (l.label.toLowerCase() !== l.native.toLowerCase()) { var b = el('span', 'b', l.native); b.lang = l.code; b.dir = l.rtl ? 'rtl' : 'ltr'; o.appendChild(b); }
      opts.push(o); return o;
    }
    function group(title, items) {
      if (!items.length) return;
      var g = el('div', 'lp-group'), h = el('div', 'lp-title', title); h.id = 'lang-g' + list.children.length; g.setAttribute('role', 'group'); g.setAttribute('aria-labelledby', h.id);
      g.appendChild(h); items.forEach(function (l) { g.appendChild(row(l)); }); list.appendChild(g);
    }
    function mark(n, scroll) {
      if (opts[active]) opts[active].classList.remove('on');
      active = n; var o = opts[n];
      if (o) { o.classList.add('on'); input.setAttribute('aria-activedescendant', o.id); if (scroll) o.scrollIntoView({ block: 'nearest' }); } else input.removeAttribute('aria-activedescendant');
    }
    function render(keep) {
      if (!L) return;
      var q = input.value.trim(), had = keep === true && opts[active] ? opts[active].getAttribute('data-code') : null, top = list.scrollTop;
      list.textContent = ''; opts = []; active = -1; clear.hidden = !input.value;
      if (!q) {
        var seen = {}, take = function (codes) { return codes.filter(function (c) { return c && L.by[c] && !seen[c] && (seen[c] = 1); }).map(function (c) { return L.by[c]; }); };
        group(T.device, take([device]));
        group(T.all, take(['en']).concat(L.all.filter(function (l) { return !seen[l.code]; }).sort(function (a, b) { return a.label.localeCompare(b.label, UI[shown] ? shown : 'en'); })));
        status.textContent = '';
      } else {
        L.search(q).forEach(function (l) { list.appendChild(row(l)); });
        status.textContent = opts.length ? opts.length + ' ' + T.count : (ready ? T.none : '');
      }
      var none = !!q && !opts.length;
      list.hidden = none; empty.hidden = !(none && ready); input.setAttribute('aria-expanded', none ? 'false' : 'true');
      var at = q && opts.length ? 0 : -1;
      if (had) opts.forEach(function (o, n) { if (o.getAttribute('data-code') === had) at = n; });
      mark(at); list.scrollTop = keep === true ? top : 0;
    }
    var ready = false;
    function index() { // other-language names arrive in small steps, typing stays smooth
      if (ready) return; ready = L.step(12);
      if (input.value.trim() && (ready || !opts.length)) render(true);
      if (!ready) setTimeout(index, 8);
    }
    function onKey(e) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); return; }
      if (e.key === 'Tab') {
        var f = [].slice.call(panel.querySelectorAll('input,button')).filter(function (x) { return x.offsetParent; }), n = f.indexOf(document.activeElement);
        if (e.shiftKey && n <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && n === f.length - 1) { e.preventDefault(); f[0].focus(); }
        return;
      }
      if (e.target !== input || e.isComposing) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault(); if (!opts.length) return;
        mark(e.key === 'ArrowDown' ? (active + 1) % opts.length : (active <= 0 ? opts.length : active) - 1, true);
      } else if (e.key === 'Enter') { e.preventDefault(); if (opts[active]) choose(opts[active].getAttribute('data-code')); }
    }
    // On phones the panel follows the visible area, so the on-screen keyboard never covers the list
    function fit() {
      var v = window.visualViewport; if (!panel || panel.hidden || !v) return;
      panel.style.setProperty('--vh', v.height + 'px'); panel.style.setProperty('--vt', v.offsetTop + 'px');
    }
    function outside(e) { if (!slot.contains(e.target)) close(); }
    function open() {
      if (!panel) build();
      panel.hidden = false; btn.setAttribute('aria-expanded', 'true'); document.documentElement.classList.add('lang-open');
      fit(); if (window.visualViewport) { visualViewport.addEventListener('resize', fit); visualViewport.addEventListener('scroll', fit); }
      document.addEventListener('pointerdown', outside);
      if (window.matchMedia && matchMedia('(hover:hover) and (pointer:fine)').matches) input.focus(); else panel.querySelector('.lp-shut').focus();
      if (PAGE === 'en') { unguard(); loadTranslator(); }  // ready before a language is picked
      else warm([realUrl('en')]);
      if (L) { render(); return; }
      if (window.OvaLangs) { L = window.OvaLangs; L.init(shown, prefs[0]); render(); setTimeout(index, 30); return; }
      var s = document.createElement('script'); s.src = '/assets/langs.js?v=' + V;
      s.onload = function () { L = window.OvaLangs; L.init(shown, prefs[0]); render(); setTimeout(index, 30); };
      s.onerror = function () { s.remove(); close(); };
      document.head.appendChild(s);
    }
    function close() {
      if (!panel || panel.hidden) return;
      panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); document.documentElement.classList.remove('lang-open');
      document.removeEventListener('pointerdown', outside);
      if (window.visualViewport) { visualViewport.removeEventListener('resize', fit); visualViewport.removeEventListener('scroll', fit); }
      input.value = ''; btn.focus();
    }
    window.addEventListener('pagehide', function () { if (panel) { panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); document.documentElement.classList.remove('lang-open'); } });
    btn.addEventListener('click', function (e) { if (!e.isTrusted) return; if (panel && !panel.hidden) close(); else open(); });
  }

  /* ---------- 3. Navigation, floating contact, back to top ---------- */
  var W = window.OVA_UI || { menu: '☰ Menu', shut: '✕ Close', fab: 'Contact us', fabAria: 'Contact us', help: 'How can we help?', send: 'Send a message', sendS: 'Short form, reply in 1–2 days', start: 'Start a project', startS: 'Game, app, website or design', mail: 'Email us', idea: 'Get an idea', ideaS: 'Free idea generator', top: 'Back to top', sending: 'Sending…', sent: 'Message sent ✓', sentS: 'Thank you! We’ll reply by email, usually within 1–2 working days.', fail: 'Your message was not sent. Your text is still here: try again in a minute, or write to us at' };
  // Links lead to the real page in the visitor's language, when there is one
  function real(path) { var l = PAGE !== 'en' ? PAGE : wanted; return TR[l] && (TR[l] === 1 || TR[l].indexOf(path) >= 0) ? '/' + l + path : path; }
  function fixLinks() {
    if (PAGE !== 'en' || !auto || !TR[auto]) return;
    document.querySelectorAll('a[href^="/"]').forEach(function (a) { var m = a.getAttribute('href').match(/^([^?#]*)(.*)$/), r = real(m[1]); if (r !== m[1]) a.setAttribute('href', r + m[2]); });
  }
  function buildUI() {
    var nav = document.querySelector('.nav'), links = nav && nav.querySelector('.links');
    if (nav && links && !nav.querySelector('.menu-btn')) {
      var mb = document.createElement('button');
      mb.type = 'button'; mb.className = 'menu-btn'; mb.setAttribute('aria-expanded', 'false'); mb.textContent = W.menu;
      mb.addEventListener('click', function () {
        var o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o ? 'true' : 'false'); mb.textContent = o ? W.shut : W.menu;
      });
      nav.insertBefore(mb, links);
      links.addEventListener('click', function (e) { if (e.target.tagName === 'A') { nav.classList.remove('open'); mb.textContent = W.menu; } });
      var here = location.pathname.replace(/index\.html$/, '');
      links.querySelectorAll('a').forEach(function (a) {
        var p = a.getAttribute('href'); if (p && p.indexOf('#') === -1 && (p === here || (p !== '/' && p !== '/' + PAGE + '/' && here.indexOf(p.replace(/index\.html$/, '')) === 0))) a.setAttribute('aria-current', 'page');
      });
    }
    if (!document.querySelector('.fab')) {
      var fab = document.createElement('div'); fab.className = 'fab';
      fab.innerHTML =
        '<div class="fab-panel" id="fab-panel" role="dialog" aria-label="' + W.fabAria + '">' +
          '<p>' + W.help + '</p>' +
          '<a href="' + real('/contact.html') + '#form"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 2.8h8.5L19 7.3v13.9H6z"/><path d="M9.3 11h6.4M9.3 14.3h6.4M9.3 17.6h3.6"/><path class="d" d="M14.2 3v4.6h4.6z"/></svg><span>' + W.send + '<small>' + W.sendS + '</small></span></a>' +
          '<a href="' + real('/start-project.html') + '#request"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9 15c-.4-5.2 2.6-10 10.5-11.5C19 11.5 14.2 14.6 9 15z"/><path d="M9.6 10.2L5.8 11l-2 2.7 4.2.5M13.8 14.4L13 18.2l-2.7 2-.5-4.2"/><circle class="d" cx="14.3" cy="8.7" r="1.5"/><path d="M6.8 17.2L4 20"/></svg><span>' + W.start + '<small>' + W.startS + '</small></span></a>' +
          '<a class="notranslate-wrap" href="mailto:contact@ovacorporation.com"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="2.8" y="5" width="18.4" height="14" rx="2.6"/><path d="M3.5 7l8.5 6.2L20.5 7"/></svg><span>' + W.mail + '<small class="notranslate" translate="no">contact@ovacorporation.com</small></span></a>' +
          '<a href="/ideas/generator.html"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8.7 16.3C6.9 15 5.7 13 5.7 10.5a6.3 6.3 0 1 1 12.6 0c0 2.5-1.2 4.5-3 5.8v1.9H8.7z"/><path d="M9.7 21.2h4.6"/><circle class="d" cx="12" cy="10.5" r="1.5"/></svg><span>' + W.idea + '<small>' + W.ideaS + '</small></span></a>' +
        '</div>' +
        '<button type="button" class="fab-btn" aria-label="' + W.fabAria + '" aria-expanded="false" aria-controls="fab-panel"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5.5 4.2h13a2.7 2.7 0 0 1 2.7 2.7v7a2.7 2.7 0 0 1-2.7 2.7H11l-4.6 3.7v-3.7h-.9a2.7 2.7 0 0 1-2.7-2.7v-7a2.7 2.7 0 0 1 2.7-2.7z"/><circle class="d" cx="8.2" cy="10.4" r="1.150"/><circle class="d" cx="12" cy="10.4" r="1.150"/><circle class="d" cx="15.8" cy="10.4" r="1.150"/></svg><span class="t">' + W.fab + '</span></button>';
      document.body.appendChild(fab);
      var fb = fab.querySelector('.fab-btn');
      fb.addEventListener('click', function (e) {
        e.stopPropagation(); var o = fab.classList.toggle('open'); fb.setAttribute('aria-expanded', o ? 'true' : 'false');
      });
      document.addEventListener('click', function (e) { if (!fab.contains(e.target)) { fab.classList.remove('open'); fb.setAttribute('aria-expanded', 'false'); } });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fab.classList.remove('open'); });
    }
    if (!document.querySelector('.to-top')) {
      var tt = document.createElement('button'); tt.type = 'button'; tt.className = 'to-top'; tt.setAttribute('aria-label', W.top); tt.textContent = '↑';
      tt.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
      document.body.appendChild(tt);
      var onScroll = function () { tt.classList.toggle('show', window.scrollY > 600); };
      window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    }
  }

  // Forms are sent without leaving the page: the visitor sees the result at once and never loses the text
  function forms() {
    if (!window.fetch || !window.FormData) return; // very old browsers send the form the classic way
    document.querySelectorAll('.cform').forEach(function (f) {
      var btn = f.querySelector('[type=submit]'), label, busy = false, note;
      f.addEventListener('submit', function (e) {
        e.preventDefault(); if (busy) return;
        var data = new FormData(f), ctl = window.AbortController ? new AbortController() : null;
        data.append('_page', location.pathname);
        busy = true; label = btn.textContent; btn.textContent = W.sending; btn.setAttribute('aria-disabled', 'true'); f.setAttribute('aria-busy', 'true');
        if (note) { note.remove(); note = null; }
        var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 20000);
        fetch(f.action, { method: 'POST', body: data, headers: { Accept: 'application/json' }, signal: ctl ? ctl.signal : undefined })
          .then(function (r) { return r.json(); })
          .then(function (j) { if (!j.ok) throw new Error(j.code); })
          .then(function () {
            var done = document.createElement('div'); done.className = 'form-ok'; done.tabIndex = -1; done.setAttribute('role', 'status');
            var h = document.createElement('h3'), p = document.createElement('p'); h.textContent = W.sent; p.textContent = W.sentS; done.appendChild(h); done.appendChild(p);
            f.replaceWith(done); done.focus({ preventScroll: true }); done.scrollIntoView({ block: 'center' });
          }, function () {
            count('fail');
            note = document.createElement('p'); note.className = 'form-err'; note.setAttribute('role', 'alert');
            var a = document.createElement('a'); a.className = 'notranslate'; a.setAttribute('translate', 'no'); a.textContent = 'contact@ovacorporation.com'; a.href = 'mailto:' + a.textContent;
            note.appendChild(document.createTextNode(W.fail + ' ')); note.appendChild(a); btn.parentNode.insertBefore(note, btn);
          })
          .then(function () { clearTimeout(timer); busy = false; btn.textContent = label; btn.removeAttribute('aria-disabled'); f.removeAttribute('aria-busy'); });
      });
    });
  }

  // Totals only (how many times a contact button was pressed): no cookies, no visitor data
  function count(what) {
    if (!/(^|\.)ovacorporation\.com$/.test(location.hostname) || !navigator.sendBeacon) return;
    try { navigator.sendBeacon('https://forms.ovacorporation.com/count', what); } catch (e) {}
  }
  function counting() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href],#copy,.fab-btn'); if (!a) return;
      var h = a.getAttribute('href') || '';
      if (a.id === 'copy') count('copy');
      else if (a.className === 'fab-btn') { if (a.getAttribute('aria-expanded') === 'false') count('bubble'); }
      else if (/^mailto:/.test(h)) count('mail');
      else if (a.closest('#prices')) count('offer');
      else if (/\/(contact|start-project)\.html/.test(h)) count('contact');
      else if (/play\.google\.com/.test(h)) count('play');
    }, true); // before the other handlers
  }

  /* ---------- 4. Speed ---------- */
  // Pages are kept on the device by /sw.js, so a click opens them from there, also on a very slow connection.
  var net = navigator.connection || {}, SW = 'serviceWorker' in navigator && location.protocol === 'https:' || 'serviceWorker' in navigator && /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  function warm(urls) {
    if (!SW) return;
    navigator.serviceWorker.ready.then(function (r) { if (r.active) r.active.postMessage({ warm: urls.filter(Boolean) }); }).catch(function () {});
  }
  function pageOf(a) { // address worth preparing, or null
    if (!a || !a.href || a.host !== location.host || a.search || a.target === '_blank' || /nofollow/.test(a.rel)) return null;
    return /(\/|\.html)$/.test(a.pathname) && a.pathname !== location.pathname ? a.pathname : null;
  }
  function speed() {
    if (SW) navigator.serviceWorker.register('/sw.js').catch(function () {});
    // Chrome, Edge, Opera, Samsung: the page under the finger or mouse is drawn before the click ends
    try {
      if (HTMLScriptElement.supports && HTMLScriptElement.supports('speculationrules')) {
        var r = document.createElement('script'); r.type = 'speculationrules';
        r.textContent = JSON.stringify({ prerender: [{ where: { and: [{ href_matches: '/*' }, { not: { href_matches: '/*\\?*' } }, { not: { selector_matches: '[rel~=nofollow]' } }, { not: { selector_matches: '[target=_blank]' } }] }, eagerness: 'moderate' }] });
        document.head.appendChild(r);
      }
    } catch (e) {}
    ['mouseover', 'touchstart', 'focusin'].forEach(function (n) {
      document.addEventListener(n, function (e) { var a = e.target.closest && e.target.closest('a'), p = pageOf(a); if (p) warm([p]); }, { passive: true });
    });
    if (net.saveData) return;
    function links() {
      var seen = {}, out = [];
      document.querySelectorAll('.nav a,.fab a,main a,a').forEach(function (a) { var p = pageOf(a); if (p && !seen[p]) { seen[p] = 1; out.push(p); } });
      warm(out.slice(0, /2g/.test(net.effectiveType || '') ? 12 : 40));
    }
    function later() { setTimeout(links, 1200); }
    if (document.readyState === 'complete') later(); else window.addEventListener('load', later);
  }

  function start() {
    fixLinks();
    buildUI();
    forms();
    counting();
    buildPicker();
    buildHint();
    watchNames();
    speed();
    if (auto) {
      protectNames();
      document.documentElement.setAttribute('data-translated', auto);
      if (RTL.indexOf(' ' + auto + ' ') >= 0) document.documentElement.dir = 'rtl';
      loadTranslator();
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
