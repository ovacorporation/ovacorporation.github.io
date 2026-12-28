/* Ova Corporation – language names and search. Loaded only when the language panel is opened.
   Rows: code|ISO 639-3|English name|own name|other names and Latin spellings */
(function (root) {
  'use strict';
  var RAW = [
'en|eng|English|English|anglais',
'af|afr|Afrikaans|Afrikaans|',
'sq|sqi|Albanian|Shqip|alb,shqipe,arnaut',
'am|amh|Amharic|አማርኛ|amarinya,amarigna,amharinya',
'ar|ara|Arabic|العربية|arabiya,al arabiyya,alarabiya,arabi,عربي',
'hy|hye|Armenian|Հայերեն|arm,hayeren',
'as|asm|Assamese|অসমীয়া|asamiya,oxomiya',
'ay|aym|Aymara|Aymar aru|aimara',
'az|aze|Azerbaijani|Azərbaycan|azeri,azerbaycan dili,azerbaycanca',
'bm|bam|Bambara|Bamanankan|',
'eu|eus|Basque|Euskara|baq,vasco,euskera',
'be|bel|Belarusian|Беларуская|belaruskaya,belarusian,byelorussian,bielaruskaja',
'bn|ben|Bengali|বাংলা|bangla,bengalese',
'bho|bho|Bhojpuri|भोजपुरी|',
'bs|bos|Bosnian|Bosanski|',
'bg|bul|Bulgarian|Български|balgarski,bulgarski,bylgarski',
'ca|cat|Catalan|Català|valencian,valenciano,valencia',
'ceb|ceb|Cebuano|Cebuano|bisaya,binisaya,visayan',
'ny|nya|Chichewa|Chichewa|nyanja,chewa,chinyanja',
'zh-CN|zho|Chinese (Simplified)|中文（简体）|zh,chi,cmn,chinese,mandarin,zhongwen,putonghua,hanyu,jianti,简体中文,简体,中文,汉语,普通话,zh-hans,simplified chinese,chinese simplified',
'zh-TW|zht|Chinese (Traditional)|中文（繁體）|zh,chinese,mandarin,taiwanese mandarin,zhongwen,guoyu,fanti,繁體中文,繁體,中文,國語,漢語,zh-hant,zh-hk,traditional chinese,chinese traditional,cantonese',
'co|cos|Corsican|Corsu|',
'hr|hrv|Croatian|Hrvatski|',
'cs|ces|Czech|Čeština|cze,cesky,bohemian',
'da|dan|Danish|Dansk|',
'dv|div|Dhivehi|ދިވެހި|divehi,maldivian,dhivehi',
'doi|doi|Dogri|डोगरी|',
'nl|nld|Dutch|Nederlands|dut,flemish,vlaams,hollands,holland',
'eo|epo|Esperanto|Esperanto|',
'et|est|Estonian|Eesti|eesti keel',
'ee|ewe|Ewe|Eʋegbe|evegbe,ewegbe',
'tl|fil|Filipino|Filipino|tagalog,tgl,pilipino',
'fi|fin|Finnish|Suomi|suomen kieli',
'fr|fra|French|Français|fre,francais,frantuzeste',
'fy|fry|Frisian|Frysk|western frisian,west frisian',
'gl|glg|Galician|Galego|gallego',
'ka|kat|Georgian|ქართული|geo,kartuli,gruzin',
'de|deu|German|Deutsch|ger,allemand,aleman,nemteste,nemetskiy',
'el|ell|Greek|Ελληνικά|gre,ellinika,elinika,hellenic,modern greek',
'gn|grn|Guarani|Avañe\'ẽ|avanee',
'gu|guj|Gujarati|ગુજરાતી|',
'ht|hat|Haitian Creole|Kreyòl ayisyen|creole,kreyol,haitian',
'ha|hau|Hausa|Hausa|',
'haw|haw|Hawaiian|ʻŌlelo Hawaiʻi|olelo hawaii',
'iw|heb|Hebrew|עברית|he,ivrit,ibrit',
'hi|hin|Hindi|हिन्दी|hindi,हिंदी',
'hmn|hmn|Hmong|Hmoob|',
'hu|hun|Hungarian|Magyar|magyar nyelv',
'is|isl|Icelandic|Íslenska|ice',
'ig|ibo|Igbo|Igbo|',
'ilo|ilo|Ilocano|Ilokano|',
'id|ind|Indonesian|Bahasa Indonesia|in,bahasa',
'ga|gle|Irish|Gaeilge|irish gaelic,gaelic',
'it|ita|Italian|Italiano|',
'ja|jpn|Japanese|日本語|nihongo,nippongo,にほんご,jp',
'jw|jav|Javanese|Basa Jawa|jv,jawa',
'kn|kan|Kannada|ಕನ್ನಡ|',
'kk|kaz|Kazakh|Қазақ|qazaq,qazaqsha,kazak,қазақ тілі',
'km|khm|Khmer|ខ្មែរ|cambodian,khmae',
'rw|kin|Kinyarwanda|Kinyarwanda|rwanda',
'gom|gom|Konkani|कोंकणी|kok',
'ko|kor|Korean|한국어|hangugeo,hangukeo,hanguk,hangul,kr,조선말',
'kri|kri|Krio|Krio|sierra leone creole',
'ku|kur|Kurdish (Kurmanji)|Kurdî|kurmanji,kmr,kurdish',
'ckb|ckb|Kurdish (Sorani)|کوردی|sorani,central kurdish,kurdish,kurdi',
'ky|kir|Kyrgyz|Кыргызча|kyrgyzcha,kirghiz,kirgiz',
'lo|lao|Lao|ລາວ|laotian,phasa lao',
'la|lat|Latin|Latina|lingua latina',
'lv|lav|Latvian|Latviešu|lettish',
'ln|lin|Lingala|Lingála|',
'lt|lit|Lithuanian|Lietuvių|lietuviu',
'lg|lug|Luganda|Luganda|ganda',
'lb|ltz|Luxembourgish|Lëtzebuergesch|letzeburgesch',
'mk|mkd|Macedonian|Македонски|mac,makedonski',
'mai|mai|Maithili|मैथिली|',
'mg|mlg|Malagasy|Malagasy|madagascar',
'ms|msa|Malay|Bahasa Melayu|may,malaysian,melayu,zsm',
'ml|mal|Malayalam|മലയാളം|',
'mt|mlt|Maltese|Malti|',
'mi|mri|Maori|Māori|mao,te reo',
'mr|mar|Marathi|मराठी|',
'mni-Mtei|mni|Meiteilon (Manipuri)|ꯃꯤꯇꯩꯂꯣꯟ|manipuri,meitei,meiteilon',
'lus|lus|Mizo|Mizo|mizo tawng,lushai',
'mn|mon|Mongolian|Монгол|mongol,mongol khel',
'my|mya|Myanmar (Burmese)|မြန်မာ|bur,burmese,myanma,bama',
'ne|nep|Nepali|नेपाली|',
'no|nor|Norwegian|Norsk|nb,nn,bokmal,nynorsk,nob,nno',
'or|ori|Odia (Oriya)|ଓଡ଼ିଆ|oriya,odia,ory',
'om|orm|Oromo|Oromoo|afaan oromoo',
'ps|pus|Pashto|پښتو|pashtu,pushto,pakhto',
'fa|fas|Persian|فارسی|per,farsi,parsi,dari,iranian',
'pl|pol|Polish|Polski|',
'pt|por|Portuguese|Português|brazilian,brasileiro,portugues do brasil',
'pa|pan|Punjabi|ਪੰਜਾਬੀ|panjabi,gurmukhi',
'qu|que|Quechua|Runa simi|kichwa,runasimi',
'ro|ron|Romanian|Română|rou,rum,romana,romaneste,limba romana,moldoveneasca,moldovan,moldavian,mo',
'ru|rus|Russian|Русский|russkiy,russkij,russki,rusky',
'sm|smo|Samoan|Gagana Samoa|',
'sa|san|Sanskrit|संस्कृतम्|samskritam,samskrtam',
'gd|gla|Scots Gaelic|Gàidhlig|scottish gaelic,gaelic',
'nso|nso|Sepedi|Sepedi|northern sotho,sesotho sa leboa',
'sr|srp|Serbian|Српски|srpski',
'st|sot|Sesotho|Sesotho|southern sotho',
'sn|sna|Shona|chiShona|',
'sd|snd|Sindhi|سنڌي|',
'si|sin|Sinhala|සිංහල|sinhalese,singhalese',
'sk|slk|Slovak|Slovenčina|slo,slovensky',
'sl|slv|Slovenian|Slovenščina|slovene',
'so|som|Somali|Soomaali|',
'es|spa|Spanish|Español|castellano,castilian,espanol,latino',
'su|sun|Sundanese|Basa Sunda|',
'sw|swa|Swahili|Kiswahili|',
'sv|swe|Swedish|Svenska|',
'tg|tgk|Tajik|Тоҷикӣ|tojiki,tadjik',
'ta|tam|Tamil|தமிழ்|tamizh',
'tt|tat|Tatar|Татар|tatarcha',
'te|tel|Telugu|తెలుగు|',
'th|tha|Thai|ไทย|phasa thai,ภาษาไทย',
'ti|tir|Tigrinya|ትግርኛ|tigrigna',
'ts|tso|Tsonga|Xitsonga|shangaan',
'tr|tur|Turkish|Türkçe|turkce',
'tk|tuk|Turkmen|Türkmen|turkmence',
'ak|aka|Twi|Twi|akan,tw,asante',
'uk|ukr|Ukrainian|Українська|ukrainska,ukrayinska,ukrainska mova,ua',
'ur|urd|Urdu|اردو|',
'ug|uig|Uyghur|ئۇيغۇرچە|uyghurche,uighur',
'uz|uzb|Uzbek|Oʻzbek|ozbekcha,uzbekcha,o zbek',
'vi|vie|Vietnamese|Tiếng Việt|tieng viet,viet',
'cy|cym|Welsh|Cymraeg|wel',
'xh|xho|Xhosa|isiXhosa|',
'yi|yid|Yiddish|ייִדיש|ji',
'yo|yor|Yoruba|Yorùbá|',
'zu|zul|Zulu|isiZulu|',
'ab|abk|Abkhaz|Аԥсуа|abkhazian,apsua',
'ace|ace|Acehnese|Bahsa Acèh|aceh,achinese',
'ach|ach|Acholi|Lwo|acoli',
'aa|aar|Afar|Qafar af|',
'alz|alz|Alur|Dho-Alur|',
'av|ava|Avar|Авар мацӀ|avaric',
'awa|awa|Awadhi|अवधी|',
'ban|ban|Balinese|Basa Bali|',
'bal|bal|Baluchi|بلوچی|balochi',
'bci|bci|Baoulé|Wawle|baule',
'ba|bak|Bashkir|Башҡортса|bashkort',
'btx|btx|Batak Karo|Cakap Karo|',
'bts|bts|Batak Simalungun|Sahap Simalungun|',
'bbc|bbc|Batak Toba|Hata Batak Toba|',
'bem|bem|Bemba|Ichibemba|',
'bew|bew|Betawi|Basa Betawi|',
'bik|bik|Bikol|Bikol|bicolano',
'br|bre|Breton|Brezhoneg|',
'bua|bua|Buryat|Буряад хэлэн|buriat',
'yue|yue|Cantonese|粵語|guangdonghua,gwongdungwaa,广东话,廣東話,粤语',
'ch|cha|Chamorro|Chamoru|',
'ce|che|Chechen|Нохчийн мотт|',
'chk|chk|Chuukese|Chuuk|trukese',
'cv|chv|Chuvash|Чӑвашла|',
'crh|crh|Crimean Tatar (Cyrillic)|Къырымтатарджа|qirimtatar',
'crh-Latn|crh|Crimean Tatar (Latin)|Qırımtatarca|qirimtatar',
'fa-AF|prs|Dari|دری|afghan persian',
'din|din|Dinka|Thuɔŋjäŋ|',
'dov|dov|Dombe|chiDombe|',
'dyu|dyu|Dyula|Julakan|jula,dioula',
'dz|dzo|Dzongkha|རྫོང་ཁ|bhutanese',
'fo|fao|Faroese|Føroyskt|faeroese',
'fj|fij|Fijian|Na vosa Vakaviti|',
'fon|fon|Fon|Fɔngbè|',
'fr-CA|fra|French (Canada)|Français (Canada)|quebec,quebecois,canadian french',
'fur|fur|Friulian|Furlan|',
'ff|ful|Fulani|Fulfulde|fula,pulaar,peul',
'gaa|gaa|Ga|Gã|',
'cnh|cnh|Hakha Chin|Laiholh|lai',
'hil|hil|Hiligaynon|Ilonggo|',
'hrx|hrx|Hunsrik|Hunsrik|hunsruckisch',
'iba|iba|Iban|Jaku Iban|',
'iu-Latn|iku|Inuktut (Latin)|Inuktut|inuktitut',
'iu|iku|Inuktut (Syllabics)|ᐃᓄᒃᑎᑐᑦ|inuktitut',
'jam|jam|Jamaican Patois|Patwa|patois,jamaican creole',
'kac|kac|Jingpo|Jinghpaw|kachin',
'kl|kal|Kalaallisut|Kalaallisut|greenlandic',
'kr|kau|Kanuri|Kanuri|',
'pam|pam|Kapampangan|Kapampangan|pampanga',
'kha|kha|Khasi|Ka Ktien Khasi|',
'cgg|cgg|Kiga|Rukiga|chiga',
'kg|kon|Kikongo|Kikongo|kongo',
'ktu|ktu|Kituba|Kituba|',
'trp|trp|Kokborok|Kokborok|tripuri',
'kv|kom|Komi|Коми кыв|',
'ltg|ltg|Latgalian|Latgalīšu|',
'lij|lij|Ligurian|Ligure|zeneize,genoese',
'li|lim|Limburgish|Limburgs|limburgan',
'lmo|lmo|Lombard|Lombard|',
'luo|luo|Luo|Dholuo|',
'mad|mad|Madurese|Basa Madhura|',
'mak|mak|Makassar|Basa Mangkasara|makasar',
'ms-Arab|msa|Malay (Jawi)|بهاس ملايو|jawi',
'mam|mam|Mam|Qyol Mam|',
'gv|glv|Manx|Gaelg|',
'mh|mah|Marshallese|Kajin M̧ajeļ|',
'mwr|mwr|Marwadi|मारवाड़ी|marwari',
'mfe|mfe|Mauritian Creole|Kreol morisien|morisyen',
'chm|chm|Meadow Mari|Олык марий|mari',
'min|min|Minang|Baso Minangkabau|minangkabau',
'nhe|nhe|Nahuatl (Eastern Huasteca)|Nauatl|nahuatl,aztec',
'ndc-ZW|ndc|Ndau|chiNdau|',
'nr|nbl|Ndebele (South)|isiNdebele|',
'new|new|Nepalbhasa (Newari)|नेपाल भाषा|newar',
'bm-Nkoo|nqo|NKo|ߒߞߏ|n ko,nko',
'nus|nus|Nuer|Thok Nath|',
'oc|oci|Occitan|Occitan|lenga d oc',
'os|oss|Ossetian|Ирон|ossetic',
'pag|pag|Pangasinan|Pangasinan|',
'pap|pap|Papiamento|Papiamentu|',
'pt-PT|por|Portuguese (Portugal)|Português (Portugal)|european portuguese',
'pa-Arab|pnb|Punjabi (Shahmukhi)|پنجابی|panjabi',
'kek|kek|Qʼeqchiʼ|Qʼeqchiʼ|kekchi',
'rom|rom|Romani|Romani čhib|romany,gypsy,tiganeasca',
'rn|run|Rundi|Ikirundi|kirundi',
'se|sme|Sami (North)|Davvisámegiella|northern sami',
'sg|sag|Sango|Sängö|',
'sat-Latn|sat|Santali (Latin)|Santali|',
'sat|sat|Santali (Ol Chiki)|ᱥᱟᱱᱛᱟᱲᱤ|',
'crs|crs|Seychellois Creole|Kreol Seselwa|seselwa',
'shn|shn|Shan|လိၵ်ႈတႆး|',
'scn|scn|Sicilian|Sicilianu|',
'szl|szl|Silesian|Ślōnski|slaski',
'sus|sus|Susu|Sosoxui|',
'ss|ssw|Swati|siSwati|swazi',
'ty|tah|Tahitian|Reo Tahiti|',
'ber-Latn|ber|Tamazight|Tamaziɣt|berber,amazigh',
'ber|ber|Tamazight (Tifinagh)|ⵜⴰⵎⴰⵣⵉⵖⵜ|berber,amazigh',
'tet|tet|Tetum|Tetun|',
'bo|bod|Tibetan|བོད་ཡིག|bod skad',
'tiv|tiv|Tiv|Tiv|',
'tpi|tpi|Tok Pisin|Tok Pisin|',
'to|ton|Tongan|Lea faka-Tonga|',
'lua|lua|Tshiluba|Tshiluba|luba',
'tn|tsn|Tswana|Setswana|',
'tcy|tcy|Tulu|ತುಳು|',
'tum|tum|Tumbuka|chiTumbuka|',
'tyv|tyv|Tuvan|Тыва дыл|tuvinian',
'udm|udm|Udmurt|Удмурт кыл|',
've|ven|Venda|Tshivenḓa|',
'vec|vec|Venetian|Vèneto|',
'war|war|Waray|Winaray|',
'wo|wol|Wolof|Wolof|',
'sah|sah|Yakut|Саха тыла|sakha',
'yua|yua|Yucatec Maya|Màaya tʼàan|mayan',
'zap|zap|Zapotec|Diidxazá|zapoteco'
  ];
  var MAIN = ['en', 'ro', 'es', 'de', 'fr', 'pt'];
  var RTL = { ar: 1, iw: 1, fa: 1, ur: 1, ps: 1, sd: 1, ug: 1, ckb: 1, yi: 1, dv: 1, bal: 1, 'fa-AF': 1, 'pa-Arab': 1, 'ms-Arab': 1, 'bm-Nkoo': 1 };
  // Codes that Intl knows under another tag
  var TAG = { 'zh-CN': 'zh-Hans', 'zh-TW': 'zh-Hant', iw: 'he', jw: 'jv', tl: 'fil', 'mni-Mtei': 'mni', gom: 'kok' };
  var tag = function (c) { return TAG[c] || c; };

  /* ---------- text normalisation ---------- */
  var FOLD = { 'ı': 'i', 'ł': 'l', 'ø': 'o', 'đ': 'd', 'ð': 'd', 'þ': 'th', 'ß': 'ss', 'æ': 'ae', 'œ': 'oe', 'ŋ': 'n', 'ə': 'e', 'ǝ': 'e', 'ɛ': 'e', 'ɔ': 'o', 'ʋ': 'v', 'ɓ': 'b', 'ɗ': 'd', 'ƙ': 'k', 'ς': 'σ',
    'أ': 'ا', 'إ': 'ا', 'آ': 'ا', 'ٱ': 'ا', 'ى': 'ي', 'ی': 'ي', 'ې': 'ي', 'ک': 'ك', 'ة': 'ه', 'ە': 'ه', 'ہ': 'ه', 'ھ': 'ه' };
  function norm(s) {
    s = String(s).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f\u0591-\u05c7\u064b-\u065f\u0670\u0640\u200b-\u200f\u2066-\u2069]/g, '');
    s = s.replace(/[\u0080-\uffff]/g, function (c) { return FOLD[c] || c; });
    s = s.replace(/[\u30a1-\u30f6]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 96); });
    s = s.replace(/['’‘`´ʻʼʹ״׳"]/g, '');
    return s.replace(/[\s\-_.,;:()\[\]{}\/\\،؛·|!?+*]+/g, ' ').trim();
  }
  // Cyrillic and Greek to Latin letters, so "nemetskiy" also works
  var LAT = {}, i, ru = 'абвгдежзийклмнопрстуфхцчшщъыьэюяіїєґўјљњћџқғңөүұһәҷӣ', la = 'a b v g d e zh z i y k l m n o p r s t u f kh ts ch sh shch _ y _ e yu ya i yi ye g u j lj nj c dz q g n o u u h a j i'.split(' ');
  for (i = 0; i < ru.length; i++) LAT[ru[i]] = la[i] === '_' ? '' : la[i];
  var gr = 'αβγδεζηθικλμνξοπρσςτυφχψω', gl = 'a v g d e z i th i k l m n x o p r s s t y f ch ps o'.split(' ');
  for (i = 0; i < gr.length; i++) LAT[gr[i]] = gl[i];
  function toLatin(s) {
    if (!/[\u0370-\u03ff\u0400-\u04ff]/.test(s)) return null;
    return norm(String(s).toLowerCase().replace(/ό|ο/g, 'ο').replace(/./g, function (c) {
      if (LAT.hasOwnProperty(c)) return LAT[c]; var b = c.normalize('NFD')[0]; return LAT.hasOwnProperty(b) ? LAT[b] : c;
    }));
  }

  /* ---------- wrong keyboard layout ---------- */
  var KEYS = "qwertyuiop[]asdfghjkl;'zxcvbnm,.";
  var LAYOUTS = ['йцукенгшщзхъфывапролджэячсмитьбю', 'йцукенгшщзхїфівапролджєячсмитьбю', ";ςερτυθιοπ[]ασδφγηξκλ΄'ζχψωβνμ,.", 'ضصثقفغعهخحجدشسيبلاتنمكطئءؤر\u0001ىةوز', "/'קראטוןםפ[]שדגכעיחלךף,זסבהנמצתץ"];
  var ALT = ["azertyuiop[]qsdfghjklm'wxcvbn;,.", "qwertzuiop[]asdfghjkl;'yxcvbnm,."];
  function conv(s, from, to) { return s.replace(/[\s\S]/g, function (c) { var k = from.indexOf(c); return k < 0 ? c : to[k]; }); }
  function layoutVariants(q) {
    q = q.toLowerCase(); var out = [], latin = /^[\u0000-\u007f]*$/.test(q);
    LAYOUTS.forEach(function (l) { out.push(latin ? conv(q, KEYS, l).replace(/\u0001/g, 'لا') : conv(q.replace(/لا/g, '\u0001'), l, KEYS)); });
    if (latin) ALT.forEach(function (l) { out.push(conv(q, KEYS, l)); out.push(conv(q, l, KEYS)); });
    return out.filter(function (v, n) { return v !== q && (latin || /^[\u0000-\u007f]*$/.test(v)) && out.indexOf(v) === n; }).map(norm).filter(Boolean);
  }

  /* ---------- index ---------- */
  var ALL = RAW.map(function (r) {
    var p = r.split('|');
    return { code: p[0], iso: p[1], en: p[2], native: p[3], alias: p[4] ? p[4].split(',') : [], rtl: !!RTL[p[0]], main: MAIN.indexOf(p[0]) >= 0, own: [], other: [] };
  });
  var BY = {}; ALL.forEach(function (l) { BY[l.code] = l; });
  function add(list, s) { if (!s) return; [norm(s), toLatin(s)].forEach(function (n) { if (n && list.indexOf(n) < 0) list.push(n); }); }
  function names(loc) {
    try {
      if (!root.Intl || !Intl.DisplayNames || !Intl.DisplayNames.supportedLocalesOf([loc]).length) return null;
      return new Intl.DisplayNames([loc], { type: 'language', fallback: 'none' });
    } catch (e) { return null; }
  }
  function nameOf(dn, code) { try { return (dn && dn.of(tag(code))) || ''; } catch (e) { return ''; } }
  var queue = [];
  function init(page, device) {
    var pn = names(tag(page || 'en')), dn = device ? names(device) : null;
    ALL.forEach(function (l) {
      l.own = []; l.other = [];
      l.label = nameOf(pn, l.code) || l.en;
      l.label = l.label.charAt(0).toLocaleUpperCase() + l.label.slice(1);
      [l.native, l.en, l.label, nameOf(dn, l.code), l.code, tag(l.code), l.iso].concat(l.alias).forEach(function (s) { add(l.own, s); });
    });
    var first = ['en', 'ru', 'ro', 'es', 'de', 'fr', 'pt', 'uk', 'ar', 'zh-CN', 'ja', 'it', 'tr', 'el', 'iw', 'hi', 'ko'];
    queue = first.concat(ALL.map(function (l) { return l.code; }).filter(function (c) { return first.indexOf(c) < 0; }));
  }
  // Names in all the other languages, a few at a time so typing never waits. Returns true when finished.
  function step(ms) {
    var t = Date.now();
    while (queue.length) {
      var dn = names(tag(queue.shift()));
      if (dn) ALL.forEach(function (l) { add(l.other, nameOf(dn, l.code)); });
      if (Date.now() - t >= ms) break;
    }
    return !queue.length;
  }

  /* ---------- search ---------- */
  function rank(k, q) { // 0 exact, 1 starts, 2 word starts, 3 contains
    if (k === q) return 0;
    var p = k.indexOf(q); if (p === 0) return 1; if (p < 0) return 9;
    return k.indexOf(' ' + q) >= 0 ? 2 : 3;
  }
  function dist(a, b, max) { // Damerau-Levenshtein, swapped letters count as one mistake
    if (Math.abs(a.length - b.length) > max) return 99;
    var p2 = null, p = [], c, x, y; for (y = 0; y <= b.length; y++) p[y] = y;
    for (x = 1; x <= a.length; x++) {
      c = [x]; var low = x;
      for (y = 1; y <= b.length; y++) {
        c[y] = Math.min(p[y] + 1, c[y - 1] + 1, p[y - 1] + (a[x - 1] === b[y - 1] ? 0 : 1));
        if (x > 1 && y > 1 && a[x - 1] === b[y - 2] && a[x - 2] === b[y - 1]) c[y] = Math.min(c[y], p2[y - 2] + 1);
        if (c[y] < low) low = c[y];
      }
      if (low > max) return 99; p2 = p; p = c;
    }
    return p[b.length];
  }
  function direct(q) {
    var long = q.length > 1, nonLatin = /[^\u0000-\u024f]/.test(q), out = [];
    ALL.forEach(function (l) {
      var best = 9, r;
      l.own.forEach(function (k) { r = rank(k, q); if (r === 3 && !long && !nonLatin) r = 9; if (r < best) best = r; });
      var score = best < 9 ? best * 10 : 99;
      if (long || nonLatin) l.other.forEach(function (k) { r = rank(k, q); if (r === 3 && q.length < 3 && !nonLatin) r = 9; if (r < 9 && r * 10 + 5 < score) score = r * 10 + 5; });
      if (score < 99) out.push({ l: l, s: score });
    });
    return out;
  }
  function fuzzy(q, field) {
    var max = q.length > 6 ? 2 : 1, out = [];
    ALL.forEach(function (l) {
      var b = 99; l[field].forEach(function (k) { if (k.length > 3) { var d = dist(q, k, max); if (d < b) b = d; } });
      if (b <= max) out.push({ l: l, s: 40 + b + (field === 'other' ? 5 : 0) });
    });
    return out;
  }
  function search(text) {
    var q = norm(text); if (!q && !String(text).trim()) return ALL.slice();
    var res = q ? direct(q) : [];
    if (!res.length) { layoutVariants(String(text).trim()).forEach(function (v) { if (v.length > 1) direct(v).forEach(function (r) { r.s += 1; res.push(r); }); }); }
    if (q.length > 4 && !res.some(function (r) { return r.s < 10; })) {
      var f = fuzzy(q, 'own'); if (!f.length && !res.length) f = fuzzy(q, 'other'); res = res.concat(f);
    }
    var seen = {};
    return res.sort(function (a, b) { return a.s - b.s || (b.l.main - a.l.main) || a.l.label.localeCompare(b.l.label); })
      .filter(function (r) { return seen[r.l.code] ? false : (seen[r.l.code] = true); }).map(function (r) { return r.l; });
  }
  var api = { all: ALL, by: BY, main: MAIN, init: init, step: step, search: search, norm: norm };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.OvaLangs = api;
})(typeof window !== 'undefined' ? window : globalThis);
