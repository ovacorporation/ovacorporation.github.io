/* Ova Corporation – shared site script
   1) Auto-update: every open tab reloads itself when a new site version is published.
   2) Automatic translation into the visitor's device language (phone, tablet, computer, TV, headset…),
      with a language picker in the menu. Translation is done by Google Translate. */
(function () {
  'use strict';

  /* ---------- 1. Auto-update ---------- */
  var meta = document.querySelector('meta[name="site-version"]');
  var V = meta ? meta.content : '';
  function busy() {
    var f = document.querySelectorAll('form input:not([type=hidden]):not([type=checkbox]):not([type=radio]), form textarea');
    for (var i = 0; i < f.length; i++) { if (f[i].value && f[i].name !== '_honey') return true; }
    return false;
  }
  function checkVersion() {
    if (!V || !window.fetch) return;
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
  document.addEventListener('visibilitychange', function () { if (!document.hidden) checkVersion(); });
  window.addEventListener('focus', checkVersion);
  setInterval(checkVersion, 30000);

  /* ---------- 2. Languages ---------- */
  // Google Translate language codes with their native names.
  var LANGS = [
    ['en','English'],['af','Afrikaans'],['sq','Shqip'],['am','አማርኛ'],['ar','العربية'],['hy','Հայերեն'],['as','অসমীয়া'],
    ['ay','Aymar aru'],['az','Azərbaycan'],['bm','Bamanankan'],['eu','Euskara'],['be','Беларуская'],['bn','বাংলা'],
    ['bho','भोजपुरी'],['bs','Bosanski'],['bg','Български'],['ca','Català'],['ceb','Cebuano'],['ny','Chichewa'],
    ['zh-CN','中文（简体）'],['zh-TW','中文（繁體）'],['co','Corsu'],['hr','Hrvatski'],['cs','Čeština'],['da','Dansk'],
    ['dv','ދިވެހި'],['doi','डोगरी'],['nl','Nederlands'],['eo','Esperanto'],['et','Eesti'],['ee','Eʋegbe'],
    ['tl','Filipino'],['fi','Suomi'],['fr','Français'],['fy','Frysk'],['gl','Galego'],['ka','ქართული'],['de','Deutsch'],
    ['el','Ελληνικά'],['gn','Avañe\'ẽ'],['gu','ગુજરાતી'],['ht','Kreyòl ayisyen'],['ha','Hausa'],['haw','ʻŌlelo Hawaiʻi'],
    ['iw','עברית'],['hi','हिन्दी'],['hmn','Hmoob'],['hu','Magyar'],['is','Íslenska'],['ig','Igbo'],['ilo','Ilokano'],
    ['id','Bahasa Indonesia'],['ga','Gaeilge'],['it','Italiano'],['ja','日本語'],['jw','Basa Jawa'],['kn','ಕನ್ನಡ'],
    ['kk','Қазақ'],['km','ខ្មែរ'],['rw','Kinyarwanda'],['gom','कोंकणी'],['ko','한국어'],['kri','Krio'],['ku','Kurdî'],
    ['ckb','کوردی'],['ky','Кыргызча'],['lo','ລາວ'],['la','Latina'],['lv','Latviešu'],['ln','Lingála'],['lt','Lietuvių'],
    ['lg','Luganda'],['lb','Lëtzebuergesch'],['mk','Македонски'],['mai','मैथिली'],['mg','Malagasy'],['ms','Bahasa Melayu'],
    ['ml','മലയാളം'],['mt','Malti'],['mi','Māori'],['mr','मराठी'],['mni-Mtei','ꯃꯤꯇꯩꯂꯣꯟ'],['lus','Mizo'],['mn','Монгол'],
    ['my','မြန်မာ'],['ne','नेपाली'],['no','Norsk'],['or','ଓଡ଼ିଆ'],['om','Oromoo'],['ps','پښتو'],['fa','فارسی'],
    ['pl','Polski'],['pt','Português'],['pa','ਪੰਜਾਬੀ'],['qu','Runa simi'],['ro','Română'],['ru','Русский'],['sm','Gagana Samoa'],
    ['sa','संस्कृतम्'],['gd','Gàidhlig'],['nso','Sepedi'],['sr','Српски'],['st','Sesotho'],['sn','chiShona'],['sd','سنڌي'],
    ['si','සිංහල'],['sk','Slovenčina'],['sl','Slovenščina'],['so','Soomaali'],['es','Español'],['su','Basa Sunda'],
    ['sw','Kiswahili'],['sv','Svenska'],['tg','Тоҷикӣ'],['ta','தமிழ்'],['tt','Татар'],['te','తెలుగు'],['th','ไทย'],
    ['ti','ትግርኛ'],['ts','Xitsonga'],['tr','Türkçe'],['tk','Türkmen'],['ak','Twi'],['uk','Українська'],['ur','اردو'],
    ['ug','ئۇيغۇرچە'],['uz','Oʻzbek'],['vi','Tiếng Việt'],['cy','Cymraeg'],['xh','isiXhosa'],['yi','ייִדיש'],
    ['yo','Yorùbá'],['zu','isiZulu']
  ];
  var CODES = {}; LANGS.forEach(function (l) { CODES[l[0].toLowerCase()] = l[0]; });

  // Map a device/browser language tag (e.g. "pt-BR", "zh-Hant-TW", "he", "nb") to a supported code.
  function mapLang(tag) {
    if (!tag) return null;
    var t = String(tag).toLowerCase();
    if (t.indexOf('zh') === 0) return (/hant|tw|hk|mo/.test(t)) ? 'zh-TW' : 'zh-CN';
    if (t.indexOf('mni') === 0) return 'mni-Mtei';
    var base = t.split(/[-_]/)[0];
    var alias = { he: 'iw', jv: 'jw', nb: 'no', nn: 'no', fil: 'tl', ji: 'yi', 'in': 'id', iw: 'iw', mo: 'ro', ber: null };
    if (alias.hasOwnProperty(base)) base = alias[base];
    if (!base) return null;
    return CODES[base] || null;
  }

  function getCookieLang() {
    var m = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/]*\/([^;]+)/);
    return m ? decodeURIComponent(m[1]) : null;
  }
  function setCookieLang(code) {
    var host = location.hostname, parts = host.split('.');
    var root = parts.length > 1 ? '.' + parts.slice(-2).join('.') : host;
    var exp = code ? '' : '; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    var val = code ? '/en/' + code : '';
    document.cookie = 'googtrans=' + val + '; path=/' + exp;
    document.cookie = 'googtrans=' + val + '; path=/; domain=' + root + exp;
    document.cookie = 'googtrans=' + val + '; path=/; domain=' + host + exp;
  }

  var chosen = null; try { chosen = localStorage.getItem('ova-lang'); } catch (e) {}
  var current = getCookieLang();
  if (!chosen && !current) {
    // First visit: follow the device language (any device that reports a language to its browser).
    var prefs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || navigator.userLanguage || 'en'];
    var auto = mapLang(prefs[0]);
    if (auto && auto !== 'en') { setCookieLang(auto); current = auto; }
  } else if (chosen && chosen !== 'en' && current !== chosen) {
    setCookieLang(chosen); current = chosen;
  } else if (chosen === 'en' && current) {
    setCookieLang(null); current = null;
  }

  function loadTranslator() {
    if (window.__ovaGT) return; window.__ovaGT = true;
    var holder = document.createElement('div'); holder.id = 'google_translate_element'; holder.style.display = 'none';
    document.body.appendChild(holder);
    window.ovaTranslateInit = function () {
      try { new google.translate.TranslateElement({ pageLanguage: 'en', autoDisplay: false }, 'google_translate_element'); } catch (e) {}
    };
    var s = document.createElement('script');
    s.src = 'https://translate.google.com/translate_a/element.js?cb=ovaTranslateInit';
    s.async = true; document.body.appendChild(s);
  }

  function buildPicker() {
    var slot = document.querySelector('.lang-slot'); if (!slot) return;
    var sel = document.createElement('select');
    sel.className = 'lang-pick notranslate'; sel.setAttribute('translate', 'no'); sel.setAttribute('aria-label', 'Language');
    var active = current || 'en';
    LANGS.slice().sort(function (a, b) { return a[0] === 'en' ? -1 : b[0] === 'en' ? 1 : a[1].localeCompare(b[1]); })
      .forEach(function (l) {
        var o = document.createElement('option'); o.value = l[0]; o.textContent = '🌐 ' + l[1];
        if (l[0] === active) o.selected = true; sel.appendChild(o);
      });
    sel.addEventListener('change', function () {
      var v = sel.value; try { localStorage.setItem('ova-lang', v); } catch (e) {}
      setCookieLang(v === 'en' ? null : v);
      location.reload();
    });
    slot.appendChild(sel);
  }

  /* ---------- 3. Navigation, floating contact, back to top ---------- */
  function buildUI() {
    var nav = document.querySelector('.nav'), links = nav && nav.querySelector('.links');
    if (nav && links && !nav.querySelector('.menu-btn')) {
      var mb = document.createElement('button');
      mb.type = 'button'; mb.className = 'menu-btn'; mb.setAttribute('aria-expanded', 'false'); mb.textContent = '☰ Menu';
      mb.addEventListener('click', function () {
        var o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o ? 'true' : 'false'); mb.textContent = o ? '✕ Close' : '☰ Menu';
      });
      nav.insertBefore(mb, links);
      links.addEventListener('click', function (e) { if (e.target.tagName === 'A') { nav.classList.remove('open'); mb.textContent = '☰ Menu'; } });
      var here = location.pathname.replace(/index\.html$/, '');
      links.querySelectorAll('a').forEach(function (a) {
        var p = a.getAttribute('href'); if (p && p.indexOf('#') === -1 && (p === here || (p !== '/' && here.indexOf(p.replace(/index\.html$/, '')) === 0))) a.setAttribute('aria-current', 'page');
      });
    }
    if (!document.querySelector('.fab')) {
      var fab = document.createElement('div'); fab.className = 'fab';
      fab.innerHTML =
        '<div class="fab-panel" id="fab-panel" role="dialog" aria-label="Contact us">' +
          '<p>How can we help?</p>' +
          '<a href="/contact.html#form"><span aria-hidden="true">📝</span><span>Send a message<small>Short form, reply in 1–2 days</small></span></a>' +
          '<a href="/start-project.html#request"><span aria-hidden="true">🚀</span><span>Start a project<small>Game, app, website or design</small></span></a>' +
          '<a class="notranslate-wrap" href="mailto:ova.corporation1@gmail.com"><span aria-hidden="true">✉️</span><span>Email us<small class="notranslate" translate="no">ova.corporation1@gmail.com</small></span></a>' +
          '<a href="/ideas/generator.html"><span aria-hidden="true">💡</span><span>Get an idea<small>Free idea generator</small></span></a>' +
        '</div>' +
        '<button type="button" class="fab-btn" aria-expanded="false" aria-controls="fab-panel"><span aria-hidden="true">💬</span><span class="t">Contact us</span></button>';
      document.body.appendChild(fab);
      var fb = fab.querySelector('.fab-btn');
      fb.addEventListener('click', function (e) {
        e.stopPropagation(); var o = fab.classList.toggle('open'); fb.setAttribute('aria-expanded', o ? 'true' : 'false');
      });
      document.addEventListener('click', function (e) { if (!fab.contains(e.target)) { fab.classList.remove('open'); fb.setAttribute('aria-expanded', 'false'); } });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fab.classList.remove('open'); });
    }
    if (!document.querySelector('.to-top')) {
      var tt = document.createElement('button'); tt.type = 'button'; tt.className = 'to-top'; tt.setAttribute('aria-label', 'Back to top'); tt.textContent = '↑';
      tt.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
      document.body.appendChild(tt);
      var onScroll = function () { tt.classList.toggle('show', window.scrollY > 600); };
      window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    }
  }

  function start() {
    buildUI();
    buildPicker();
    if (current && current !== 'en') {
      document.documentElement.setAttribute('data-translated', current);
      loadTranslator();
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
