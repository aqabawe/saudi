"use strict";
const icons = {
  grid: '<rect x="3" y="3" width="7" height="7" rx=".6"/><rect x="14" y="3" width="7" height="7" rx=".6"/><rect x="3" y="14" width="7" height="7" rx=".6"/><rect x="14" y="14" width="7" height="7" rx=".6"/>',
  play: '<circle cx="12" cy="12" r="9.1"/><path fill="currentColor" stroke="none" d="M10 7.9v8.2l6-4.1z"/>',
  photo:
    '<rect x="3" y="4" width="18" height="16" rx="1.2"/><circle cx="9" cy="9" r="1.4"/><path d="m4 17 5-4 3 2 3.7-4 4.3 5"/>',
  recording:
    '<path d="M4 17v-5a8 8 0 0 1 16 0v5"/><rect x="3" y="13" width="4.5" height="7" rx="1.5"/><rect x="16.5" y="13" width="4.5" height="7" rx="1.5"/>',
  document: '<path d="M5 3h9l5 5v13H5z"/><path d="M14 3v6h5M8 13h8M8 17h6"/>',
  globe:
    '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18M5 7h14M5 17h14"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13"/><path d="M3 6h1M3 12h1M3 18h1"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  book: '<path d="M12 6C8 3 5 4 2 4v14c3-1 7-1 10 2 3-3 7-3 10-2V4c-3 0-6-1-10 2Zm0 0v14"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  search: '<circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/>',
  film: '<rect x="2.5" y="5" width="19" height="14" rx="1"/><path d="M6 5v14M18 5v14M3 9h3M18 9h3M3 14h3M18 14h3"/>',
  down: '<path d="m5 9 7 7 7-7"/>',
  expand: '<path d="M4 9V4h5m6 0h5v5M4 15v5h5m11-5v5h-5"/>',
  link: '<path d="m10 14 4-4m-5 6-1 1a3.5 3.5 0 0 1-5-5l4-4a3.5 3.5 0 0 1 5 0m0 8a3.5 3.5 0 0 0 5 0l4-4a3.5 3.5 0 0 0-5-5l-1 1"/>',
};
function icon(name) {
  return (
    '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    (icons[name] || icons.document) +
    "</svg>"
  );
}
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const pagePaths = {
  home: "",
  collection: "collection/",
  press: "collection/press/",
  life: "biography/",
  works: "repertoire/",
  sources: "sources/",
};
const names = {
  home: ["Overview", "الرئيسية"],
  collection: ["Collection", "المقتنيات"],
  life: ["Biography", "السيرة"],
  works: ["Repertoire", "الأعمال"],
  sources: ["Sources", "المصادر"],
};
const kindNames = {
  photo: ["Photograph", "صورة"],
  recording: ["Recording", "تسجيل"],
  document: ["Document", "وثيقة"],
  film: ["Video", "فيديو"],
};
const filters = {
  all: ["All materials", "الكل"],
  photo: ["Photographs", "صور"],
  recording: ["Recordings", "تسجيلات"],
  document: ["Documents", "وثائق"],
  film: ["Videos", "فيديو"],
};
let language = "en";
let siteRoot = "/";
const tr = (en, ar) => (language === "ar" ? ar : en);
const t = (pair) => (pair ? pair[language === "ar" ? 1 : 0] : "");
const number = (n) =>
  Number(n).toLocaleString(language === "ar" ? "ar-EG" : "en");
const asset = (...parts) => siteRoot + "assets/" + parts.map(encodeURIComponent).join("/");
const external = (url, label, cls = "") =>
  '<a href="' +
  esc(url) +
  '" class="' +
  cls +
  '" target="_blank" rel="noopener noreferrer">' +
  esc(label) +
  "</a>";
const videos = window.mediaData || [],
  core = window.baseItems || [];
const order = [
  "radio-ensemble",
  "dawam-al-hal",
  "zalimi-score",
  "taraddud",
  "jundi-portrait",
  "ya-fuadi",
  "sallam-score",
  "oud-studio",
  "filastin",
  "nina-hati",
  "huna",
  "cairo",
  "nazek",
  "amar-portrait",
  "radio-opening",
];
const all = [...core, ...videos].sort(
  (a, b) =>
    (order.includes(a.id) ? order.indexOf(a.id) : 200) -
    (order.includes(b.id) ? order.indexOf(b.id) : 200),
);
const itemBy = (id) => all.find((x) => x.id === id);
let state = { page: "home", cat: "all", item: null },
  lastTrigger = null;
function pagePath(page, locale) {
  return (locale === "ar" ? "ar/" : "") + pagePaths[page];
}
function route(page, opts = {}, locale = language) {
  const p = new URLSearchParams();
  if (opts.cat && opts.cat !== "all") p.set("type", opts.cat);
  if (opts.item) p.set("item", opts.item);
  return siteRoot + pagePath(page, locale) + (p.size ? "#" + page + "?" + p : "");
}
function brand() {
  return (
    '<a class="brandlink" href="' + route("home") + '"><img src="' +
    asset("rosette.svg") + '" alt=""><span><span class="brand">' +
    tr("Yahya Saudi Archive", "أرشيف يحيى السعودي") +
    '</span><span class="brand-ar" lang="' +
    tr("ar", "en") +
    '">' +
    tr("أرشيف يحيى السعودي", "Yahya Saudi Archive") +
    "</span></span></a>"
  );
}
function header() {
  return (
    '<div class="wrap head">' +
    brand() +
    '<nav id="nav" class="nav" aria-label="' +
    tr("Main navigation", "التنقل الرئيسي") +
    '">' +
    Object.entries(names)
      .map(
        ([k, v]) =>
          '<a href="' +
          route(k) +
          '" ' +
          (state.page === k ? 'aria-current="page"' : "") +
          ">" +
          esc(t(v)) +
          "</a>",
      )
      .join("") +
    '</nav><a class="lang" id="language" href="' +
    route(state.page, state, tr("ar", "en")) +
    '" lang="' +
    tr("ar", "en") +
    '">' +
    icon("globe") +
    tr("العربية", "English") +
    '</a><button class="menubtn" aria-controls="nav" aria-expanded="false" aria-label="' +
    tr("Navigation menu", "قائمة التنقل") +
    '" id="menubtn">' +
    icon("menu") +
    "</button></div>"
  );
}
function footer() {
  return (
    '<div class="wrap foot">' +
    brand() +
    "<small>" +
    tr(
      "Palestinian music history · Jerusalem & Damascus",
      "من تاريخ الموسيقى الفلسطينية · القدس ودمشق",
    ) +
    '</small><a href="' + route("sources") + '" class="link">' +
    tr("Sources & credits", "المصادر وحقوق الصور") +
    "</a></div>"
  );
}
function stamp() {
  return '<div class="seal" aria-hidden="true"><svg viewBox="0 0 100 100"><defs><path id="stampArc" d="M12,50a38,38 0 1,1 76,0a38,38 0 1,1 -76,0"/></defs><g fill="none" stroke="currentColor"><circle cx="50" cy="50" r="47" stroke-width="1.4"/><circle cx="50" cy="50" r="43.5" stroke-width=".7"/><circle cx="50" cy="50" r="28" stroke-width=".8"/></g><g fill="currentColor"><text font-size="8" font-family="DM,sans-serif" letter-spacing="2.2"><textPath href="#stampArc" startOffset="3%">YAHYA SAUDI • MUSIC ARCHIVE • </textPath></text><text text-anchor="middle" x="50" y="49" font-size="20" font-family="Amiri,serif">القدس</text><text text-anchor="middle" x="50" y="64" font-size="7" letter-spacing="1.1" font-family="DM,sans-serif">JERUSALEM</text></g></svg></div>';
}
function showLink(id) {
  return route(state.page, { cat: state.cat, item: id });
}
function disc() {
  return (
    '<span class="sleeve-type">' +
    tr("Sound archive", "الأرشيف الصوتي") +
    '</span><span class="disc"><span class="disc-label" lang="ar">تسجيل إذاعي<i></i></span></span>'
  );
}
function cover(x, full = false) {
  if (x.art === "shellac" && !full)
    return '<span class="sleeve-type" aria-hidden="true">Baidaphon · 78 RPM</span><span class="disc" aria-hidden="true"><span class="original-label"></span></span>';
  if (x.image)
    return (
      '<img src="' +
      asset(x.image) +
      '" alt="' +
      (full ? esc(t(x.imageAlt ?? x.title)) : "") +
      '" loading="' +
      (full ? "eager" : "lazy") +
      '">'
    );
  if (x.kind === "recording" || x.kind === "film") return disc();
  return (
    '<span lang="ar">' +
    esc(x.cover?.[1] || "سجلّ الأرشيف") +
    '</span><small lang="en">' +
    esc(x.cover?.[0] || "Archive record") +
    "</small>"
  );
}
function artClass(x) {
  if (x.art === "shellac") return "record-art shellac";
  return x.image
    ? x.art === "score"
      ? "score"
      : "photo-" + x.id
    : x.kind === "recording" || x.kind === "film"
      ? "record-art"
      : "type-art";
}
function card(x) {
  const v =
    x.kind === "recording" || x.kind === "film"
      ? "play"
      : x.kind === "photo"
        ? "expand"
        : "document";
  return (
    '<a href="' +
    showLink(x.id) +
    '" class="entry" data-item="' +
    x.id +
    '"><div class="thumb ' +
    artClass(x) +
    '">' +
    cover(x) +
    '<span class="media-tag">' +
    icon(v) +
    '</span></div><div class="metadata">' +
    icon(x.kind) +
    esc(t(kindNames[x.kind])) +
    (x.role === "voice"
      ? " · " + tr("His voice", "بصوته")
      : x.role === "composition"
        ? " · " + tr("Later performance", "أداء لاحق")
        : "") +
    "</div><h3>" +
    esc(t(x.title)) +
    '</h3><div class="date">' +
    esc(t(x.date)) +
    "</div></a>"
  );
}
function home() {
  return (
    '<div class="home"><section class="hero"><div class="wrap hero-inner"><div class="herocopy"><div class="eyebrow">' +
    tr(
      "Jerusalem, Palestine &nbsp;·&nbsp; 1905–1965",
      "القدس، فلسطين &nbsp;·&nbsp; ١٩٠٥–١٩٦٥",
    ) +
    "</div><h1>" +
    tr("Yahya Saudi", "يحيى أسعد السعودي") +
    '</h1><div class="hero-name-ar" lang="' +
    tr("ar", "en") +
    '">' +
    tr("يحيى أسعد السعودي", "Yahya As‘ad Saudi") +
    '</div><p class="intro">' +
    tr(
      "Singer, oud player and composer. From the radio studios of Jerusalem to the choirs of Damascus, a life in Palestinian music.",
      "مطرب وعازف عود وملحّن فلسطيني. من استوديوهات إذاعة القدس إلى الجوقات الغنائية في دمشق، سيرة موسيقيّ بقي صوته في التسجيلات وألحانه في دفاتر الموسيقى.",
    ) +
    '</p><div class="actions"><a class="btn" href="' + route("collection") + '">' +
    icon("grid") +
    tr("Explore the collection", "تصفّح المقتنيات") +
    '</a><a class="btn ghost" href="' +
    showLink("taraddud") +
    '" data-item="taraddud">' +
    icon("play") +
    tr("Listen to his voice", "استمع إلى صوته") +
    '</a></div></div><div class="visual"><div class="score-back" aria-hidden="true"></div><a class="hero-photo" href="' +
    showLink("jundi-portrait") +
    '" data-item="jundi-portrait" aria-label="' +
    tr("View the portrait published in 1954", "اعرض الصورة المنشورة عام ١٩٥٤") +
    '"><img src="' + asset("portrait.jpg") + '" alt="' +
    tr(
      "Studio portrait of Yahya Saudi, his chin resting on his hand",
      "صورة ليحيى السعودي مسنداً ذقنه إلى يده",
    ) +
    '" fetchpriority="high"><span class="tape"></span><span class="photo-caption">' +
    tr("Yahya Saudi · published 1954", "يحيى السعودي · نُشرت عام ١٩٥٤") +
    "</span></a>" +
    stamp() +
    '</div></div></section><section class="wrap section"><div class="eyebrow">' +
    tr("The collection", "المقتنيات") +
    '</div><div class="section-top"><h2>' +
    tr("From the archive", "من الأرشيف") +
    '</h2><a href="' + route("collection") + '" class="link">' +
    tr("View full collection", "عرض جميع المقتنيات") +
    " " +
    icon("grid") +
    '</a></div><div class="highlight-grid">' +
    ["radio-ensemble", "dawam-al-hal", "zalimi-score"]
      .map((id) => card(itemBy(id)))
      .join("") +
    '</div></section><section class="secondaryband"><div class="wrap section featurepair"><article><div class="eyebrow">' +
    tr("Biography", "السيرة") +
    "</div><h2>" +
    tr("A life on the air", "حياة على الأثير") +
    "</h2><p>" +
    tr(
      "At 7:10 on a January evening in 1940, listeners could tune in to Yahya and the Jerusalem radio ensemble. Follow his story through the people, places and papers that remember him.",
      "في سهرة من كانون الثاني ١٩٤٠، كان موعد المستمعين مع يحيى وفرقة إذاعة القدس عند السابعة وعشر دقائق. تروي سيرته شهادات من عرفوه والوثائق التي حفظت اسمه.",
    ) +
    '</p><a href="' + route("life") + '" class="link">' +
    tr("Read his biography", "اقرأ سيرته") +
    '</a></article><article><div class="eyebrow">' +
    tr("Repertoire", "الأعمال") +
    "</div><h2>" +
    tr("Music on the page", "الموسيقى على الورق") +
    "</h2><p>" +
    tr(
      "Explore the muwashshahat he composed, the dawr he sang for Damascus Radio, and the songs other voices carried forward. Follow each title to a score, recording or written account.",
      "تتبّع الموشحات التي لحّنها، والأدوار التي غنّاها في إذاعة دمشق، والأغاني التي حملتها أصوات من بعده. ولكلّ عمل ما يسند نسبته في المصادر.",
    ) +
    '</p><a href="' + route("works") + '" class="link">' +
    tr("Browse the repertoire", "تصفّح الأعمال") +
    "</a></article></div></section></div>"
  );
}
function pageTop(label, title, desc) {
  return (
    '<div class="subhead"><div class="eyebrow">' +
    esc(label) +
    "</div><h1>" +
    esc(title) +
    "</h1><p>" +
    esc(desc) +
    "</p></div>"
  );
}
function searchBox(id, hint) {
  return (
    '<label class="search">' +
    icon("search") +
    '<span class="sr-only">' +
    esc(hint) +
    '</span><input type="search" id="' +
    id +
    '" placeholder="' +
    esc(hint) +
    '" autocomplete="off"></label>'
  );
}
function normalize(s) {
  return String(s)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f\u064b-\u065f\u0670]/g, "")
    .replace(/[’‘ʿʻʼ'ʾ\-ـ]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي");
}
function matches(text, query) {
  return query
    .trim()
    .split(/\s+/)
    .every((q) => normalize(text).includes(normalize(q)));
}
function collectionResults(q) {
  const list = all.filter(
    (x) =>
      (state.cat === "all" || x.kind === state.cat) &&
      matches(
        [
          x.title,
          x.text,
          x.date,
          x.credit,
          x.kind,
          kindNames[x.kind],
          x.ref,
          "Yahya Yehya Yahia Yahia El Saoudi Asad Asaad Saudi Saoudi يحيى أسعد السعودي",
        ]
          .flat()
          .join(" "),
        q,
      ),
  );
  return {
    tally: tr(number(list.length) + " items", "عدد المواد: " + number(list.length)),
    html: list.length
      ? list.map(card).join("")
      : '<p class="empty">' +
        tr("No materials match this search.", "لا توجد مواد مطابقة لهذا البحث.") +
        "</p>",
  };
}
function collection() {
  const { tally, html } = collectionResults("");
  return (
    '<div class="wrap collection-space">' +
    pageTop(
      tr("Catalogue", "الفهرس"),
      tr("The collection", "المقتنيات"),
      tr(
        "Photographs, scores, broadcast listings and listening copies. Open an item to see who preserved it and where to find the original.",
        "صور ونوتات وبرامج إذاعية وتسجيلات للاستماع. افتح أي مادة لقراءة وصفها ومعرفة مصدرها والاطّلاع على أصلها.",
      ),
    ) +
    '<p class="refrow"><a href="' + route("press") + '">' +
    tr("Browse the historical newspaper index", "تصفّح فهرس الصحافة التاريخية") +
    '</a></p>' +
    '<div class="toolbar"><div class="filters" aria-label="' +
    tr("Material type", "نوع المادة") +
    '">' +
    Object.entries(filters)
      .map(
        ([k, v]) =>
          '<button data-type="' +
          k +
          '" class="filter" aria-pressed="' +
          (state.cat === k) +
          '">' +
          t(v) +
          "</button>",
      )
      .join("") +
    "</div>" +
    searchBox(
      "collection-search",
      tr("Search the collection", "ابحث في المقتنيات"),
    ) +
    '</div><p class="tally" id="tally" aria-live="polite">' + tally +
    '</p><div class="grid" id="results">' + html + '</div></div>'
  );
}
const pressPapers = {
  falastin: ["Filastin", "فلسطين"],
  difaa: ["Al-Difa‘", "الدفاع"],
  meraatalsherk: ["Mir’at al-Sharq", "مرآة الشرق"],
};
const pressUnspecified = [
  ["difaa", "1938-11-22", "36"],
  ["difaa", "1938-12-01", "57"],
  ["difaa", "1947-11-06", "28"],
  ["difaa", "1947-12-05", "32"],
  ["difaa", "1948-02-26", "37"],
  ["difaa", "1948-03-11", "44"],
  ["difaa", "1948-04-14", "39"],
  ["falastin", "1948-04-22", "33"],
];
function pressSource(paper, date, section) {
  return "https://www.nli.org.il/ar/newspapers/" + paper + "/" +
    date.replaceAll("-", "/") + "/01/article/" + section + "/";
}
function press() {
  const records = window.pressData;
  const years = new Map();
  for (const record of records) {
    const year = record[0].slice(0, 4);
    if (!years.has(year)) years.set(year, []);
    years.get(year).push(record);
  }
  const dateFormat = new Intl.DateTimeFormat(tr("en-GB", "ar-PS"), {
    dateStyle: "long", timeZone: "UTC",
  });
  const unspecified = new Set(pressUnspecified.map(([paper, date, section]) => pressSource(paper, date, section)));
  const index = [...years].map(([year, entries], yearIndex) =>
    '<details class="works-group press-year"' + (yearIndex === 0 ? ' open' : '') +
    '><summary><span>' + number(year).replace(/[٬,]/g, "") +
    ' <small>(' + number(entries.length) + ')</small></span>' + icon("down") +
    '</summary>' + entries.map(([date, paper, section, kind, title, excerpt]) => {
      const source = pressSource(paper, date, section);
      const label = t(pressPapers[paper]);
      const heading = title
        ? '<span lang="ar" dir="rtl">' + esc(title) + '</span>'
        : tr("Radio programme listing", "إعلان عن برنامج إذاعي");
      return '<article class="work-row press-row"' +
        ' data-press-entry="' + esc(date + " " + pressPapers[paper].join(" ") + " " + kind) + '">' +
        '<p class="metadata"><time datetime="' + date + '">' +
        esc(dateFormat.format(new Date(date))) + '</time> · ' + esc(label) +
        (unspecified.has(source) ? tr(" · Role unclear", " · الدور غير واضح") : '') +
        '</p>' +
        '<h3><a href="' + source + '" target="_blank" rel="noopener noreferrer">' + heading + '</a></h3>' +
        '<p class="annotation press-excerpt" lang="ar" dir="rtl">' + esc(excerpt) + '</p></article>';
    }).join("") + '</details>'
  ).join("");
  return '<div class="wrap collection-space">' +
    pageTop(
      tr("Catalogue", "الفهرس"),
      tr("Yahya Saudi in the newspapers", "يحيى السعودي في الصحافة"),
      tr(
        "Newspaper notices from 1930 to 1948 document concerts, theatre appearances, and radio programmes. Dates refer to the newspaper issue. Programme listings show what was scheduled.",
        "توثّق الصحف بين ١٩٣٠ و١٩٤٨ حفلات يحيى السعودي ومشاركاته المسرحية وبرامجه الإذاعية. التواريخ هي تواريخ صدور الصحف، وتبيّن جداول الإذاعة ما كان مقرراً بثّه.",
      ),
    ) +
    '<p class="refrow"><a href="' + route("collection") + '">' +
    tr("Back to the collection", "العودة إلى المقتنيات") + '</a></p>' +
    '<div class="toolbar">' + searchBox("press-search", tr("Search by date, newspaper or Arabic title", "ابحث بالتاريخ أو الصحيفة أو العنوان")) + '</div>' +
    '<p class="tally" id="press-tally" aria-live="polite">' + pressCount(records.length) + '</p>' +
    '<p class="annotation">' + tr(
      "The Arabic excerpts come from the archive’s search text and can contain transcription errors. Open the linked entry to consult the scan.",
      "ترد المقتطفات العربية كما تظهر في نصّ البحث وقد تتضمن أخطاء في القراءة الآلية. افتح الرابط للاطّلاع على صورة الصحيفة.",
    ) + '</p><div class="press-notes">' +
    '<h2>' + tr("Details still unclear", "تفاصيل ما زالت غير واضحة") + '</h2>' +
    '<ul><li>' + tr(
      "These schedule entries give Yahya’s name and time slot. The programme and his role remain unclear.",
      "تذكر هذه الجداول اسم يحيى وموعد ظهوره. ويظلّ البرنامج ودوره فيه غير واضحين.",
    ) + ' ' + pressUnspecified.map(([paper, date, section]) => external(
      pressSource(paper, date, section),
      dateFormat.format(new Date(date)),
    )).join(' · ') +
    '</li><li>' + tr(
      "The Saudi family and Hussein Nazek’s catalogue credit Ashwaq al-Hijaz to Yahya Saudi. The printed 1939 Jaffa programme credits Saudi as singer and Yahya al-Lababidi as composer. An April 1936 correction shows that Mer’aat al-Sharq had mixed up the two names in an earlier singing credit.",
      "تنسب عائلة السعودي وفهرس حسين نازك تلحين «أشواق الحجاز» إلى يحيى السعودي. ويذكر برنامج حفلة يافا المطبوع سنة ١٩٣٩ السعودي مغنّياً ويحيى اللبابيدي ملحّناً. ويُظهر تصويب نشرته «مرآة الشرق» في نيسان ١٩٣٦ أن الصحيفة خلطت بين الاسمين في خبر سابق عن الغناء.",
    ) + ' ' + external(pressSource("difaa", "1939-12-29", "14"), tr("Jaffa programme", "برنامج حفلة يافا")) +
    ' · <a href="' + route("collection", { item: "meraat-1936" }) + '">' + tr("1936 correction", "تصويب ١٩٣٦") + '</a>' +
    '</li></ul></div><div id="press-index">' + index + '</div>' +
    '<p class="annotation">' + external(
      "https://jrayed.org/en/newspapers/terms-of-use",
      tr(
        "Jrayed: Arabic Newspapers of Ottoman and Mandatory Palestine, jrayed.nli.org.il, founded by the National Library of Israel",
        "جرايد: الصحف العربية من فلسطين العثمانية والانتدابية، jrayed.nli.org.il، من تأسيس المكتبة الوطنية الإسرائيلية",
      ),
    ) + '</p></div>';
}
function pressCount(count) {
  return tr(count === 1 ? "1 newspaper entry" : number(count) + " newspaper entries", "عدد المواد الصحفية: " + number(count));
}
function life() {
  return (
    '<div class="wrap">' +
    pageTop(
      tr("Biography", "السيرة"),
      tr("A life in music", "سيرة في الموسيقى"),
      tr(
        "Yahya As‘ad Saudi appears as Yehya Saoudi in audio catalogues and as Yahia El Saoudi on a Baidaphon record. He learned the oud in Jerusalem, led a radio ensemble and went on to teach in Damascus.",
        "تعلّم يحيى أسعد السعودي العود في القدس، وقاد فرقة الإذاعة فيها، ثم علّم الموسيقى في دمشق. ويرد اسمه في الفهارس الإنجليزية بصيغ منها Yahya Saudi وYehya Saoudi، وعلى أسطوانة بيضافون بصيغة Yahia El Saoudi.",
      ),
    ) +
    '<div class="life-grid"><aside class="life-aside"><figure><a href="' +
    showLink("jundi-portrait") +
    '" data-item="jundi-portrait"><img src="' + asset("biography-page.jpg") + '" alt="' +
    tr(
      "Page 290 of Adham al-Jundi’s biography",
      "صفحة ٢٩٠ من كتاب أدهم آل الجندي",
    ) +
    '"></a><figcaption>' +
    tr(
      "The entry published in Damascus in 1954. Adham al-Jundi, vol. I, p. 290.",
      "ترجمة السعودي في كتاب أدهم آل الجندي المنشور في دمشق سنة ١٩٥٤، الجزء الأوّل، ص ٢٩٠.",
    ) +
    '</figcaption></figure></aside><div class="chronicle">' +
    window.lifeData
      .map(
        (x) =>
          '<article class="moment"><div class="metadata">' +
          esc(t(x.date)) +
          "</div><h2>" +
          esc(t(x.title)) +
          "</h2><p>" +
          esc(t(x.body)) +
          '</p><div class="refrow">' +
          x.sources.map((s) => external(s.url, t(s.name))).join("") +
          "</div></article>",
      )
      .join("") +
    "</div></div></div>"
  );
}
function workLinks(x) {
  const aliases = {
    "tarajm.com": ["Al-Jundi", "آل الجندي"],
    "arabicmusicallibrary.com": ["Nazek’s article", "مقالة نازك"],
    "arab-ency.com.sy": ["Arab Encyclopedia", "الموسوعة العربية"],
    "youtube.com": ["Watch or listen", "شاهد أو استمع"],
    "www.youtube.com": ["Watch or listen", "شاهد أو استمع"],
    "www.maqamworld.com": ["MaqamWorld", "عالم المقامات"],
    "www.al-fann.net": ["Al-Fann", "الفنّ"],
    "www.nli.org.il": ["Jrayed newspaper archive", "أرشيف جرايد للصحف"],
  };
  return x.sources
    .map((url) => {
      const domain = new URL(url).hostname;
      const recording = all.find((item) => item.source === url && item.mediaFile);
      const label = aliases[domain] ||
        aliases[domain.replace(/^www\./, "")] || [
          domain.replace(/^www\./, ""),
          domain.replace(/^www\./, ""),
        ];
      const playHere = recording
        ? archiveLink(recording.id, tr("Play in the archive", "استمع في الأرشيف"))
        : "";
      return playHere + external(url, t(label));
    })
    .join("");
}
function workResults(q = "") {
  let count = 0;
  const html = window.worksData
    .map((group, i) => {
      const rows = group.entries.filter((x) =>
        matches([x.title, x.detail, group.group].flat().join(" "), q),
      );
      count += rows.length;
      if (!rows.length) return "";
      return (
        '<details class="works-group" ' +
        (q || i === 0 ? "open" : "") +
        "><summary><span>" +
        esc(t(group.group)) +
        ' <small class="date">(' +
        number(rows.length) +
        ")</small></span>" +
        icon("down") +
        "</summary>" +
        rows
          .map(
            (x) =>
              '<article class="work-row"><h3>' +
              esc(t(x.title)) +
              '</h3><p class="annotation">' +
              esc(t(x.detail)) +
              '</p><div class="refrow">' +
              workLinks(x) +
              "</div></article>",
          )
          .join("") +
        "</details>"
      );
    })
    .join("");
  return {
    html: html || '<p class="empty">' + tr("No matching works.", "لا توجد أعمال مطابقة.") + "</p>",
    tally: tr(number(count) + " documented titles", "عدد العناوين الموثّقة: " + number(count)),
  };
}
function works() {
  const { tally, html } = workResults();
  return (
    '<div class="wrap">' +
    pageTop(
      tr("Music catalogue", "فهرس الموسيقى"),
      tr("The repertoire", "الأعمال الموسيقية"),
      tr(
        "A guide to pieces he composed, repertoire he sang, and titles for which sources give different credits. Open a group to read about the works and consult their sources.",
        "دليل إلى ما لحّنه وما غنّاه من أعمال سواه، وإلى عناوين اختلفت المصادر في نسبتها. افتح إحدى المجموعات لقراءة التعليقات والرجوع إلى الشواهد.",
      ),
    ) +
    '<div class="toolbar"><span class="tally" id="work-tally" aria-live="polite">' + tally + '</span>' +
    searchBox(
      "work-search",
      tr("Find a title or composer", "ابحث عن عنوان أو ملحّن"),
    ) +
    '</div><div class="groups" id="work-content">' + html + '</div></div>'
  );
}
function archiveLink(item, label) {
  return '<a href="' + route("collection", { item }) + '">' + esc(label) + "</a>";
}
function sources() {
  return (
    '<div class="wrap">' +
    pageTop(
      tr("Research notes", "هوامش البحث"),
      tr("Sources & credits", "المصادر وحقوق الصور"),
      tr(
        "Yahya’s grandson began this archive to bring the surviving material about his grandfather together. These newspapers, photographs, musical scores and recollections are the sources behind the collection.",
        "بدأ حفيد يحيى هذا الأرشيف ليجمع ما بقي من آثار جدّه. وهذه الصحف والصور والمدوّنات الموسيقية والشهادات هي المصادر التي تستند إليها المجموعة.",
      ),
    ) +
    '<div class="source-list">' +
    window.sourceData
      .map(
        (x) =>
          '<article class="source-row"><div class="metadata">' +
          esc(t(x.kind)) +
          '</div><div><div class="date">' +
          esc(t(x.publisher)) +
          "</div><h2>" +
          esc(t(x.title)) +
          '</h2><p class="annotation">' +
          esc(t(x.note)) +
          '</p><div class="refrow">' +
          (x.archiveItem ? archiveLink(x.archiveItem, tr("Open in the archive", "افتح في الأرشيف")) : "") +
          external(x.url, tr("Consult source", "اطّلع على المصدر")) +
          "</div></div></article>",
      )
      .join("") +
    "</div></div>"
  );
}
const renderers = { home, collection, press, life, works, sources };
function renderDocument(page, locale, root) {
  state = { page, cat: "all", item: null };
  language = locale;
  siteRoot = root;
  return {
    header: header(),
    main: renderers[page](),
    footer: footer(),
    skip: tr("Skip to content", "انتقل إلى المحتوى"),
  };
}
function renderItem(dlg, x) {
  const label =
    x.kind === "film"
      ? tr("Video recording", "تسجيل مصوّر")
      : t(kindNames[x.kind]);
  const el = document.getElementById("dialog-content");
  const mediaURL = x.mediaFile ? asset("media", x.mediaFile) : "";
  const isVideo = x.mediaFile?.endsWith(".mp4");
  const scanLabel = x.download?.endsWith(".pdf")
    ? tr("Download scan (PDF)", "نزّل النسخة المرقمنة (PDF)")
    : tr("Download full scan", "نزّل النسخة المرقمنة كاملة");
  const mediaTitle = esc(t(x.title));
  let media = x.image ? '<div class="viewer">' + cover(x, true) + "</div>" : "";
  if (isVideo) {
    media = '<div class="player"><video controls playsinline preload="none" aria-label="' +
      mediaTitle + '" src="' + mediaURL + '"' +
      (x.image ? ' poster="' + asset(x.image) + '"' : "") + '></video></div>';
  } else if (mediaURL) {
    media += '<audio class="archive-audio" controls preload="none" aria-label="' +
      mediaTitle + '" src="' + mediaURL + '"></audio>';
  } else if (x.video) {
    media =
      '<div class="player" id="player">' +
      (x.image
        ? '<img src="' + asset(x.image) + '" alt="">'
        : '<div class="record-art">' + disc() + "</div>") +
      '<button class="play-on-site" id="play-media">' +
      icon("play") +
      tr("Play recording", "شغّل التسجيل") +
      "</button></div>";
  }
  if (x.imageViews)
    media +=
      '<div class="zoom-switch" role="group" aria-label="' +
      tr("Image views", "خيارات عرض الصورة") + '">' +
      x.imageViews.map(([file, caption]) =>
        '<button type="button" data-zoom="' + esc(file) + '" aria-pressed="' +
        String(file === x.image) + '">' + esc(t(caption)) + "</button>",
      ).join("") + "</div>";
  const sourceLabel = x.video
    ? tr("Open on YouTube", "افتح في يوتيوب")
    : x.kind === "recording" || x.kind === "film"
      ? tr("Open listening source", "افتح مصدر التسجيل")
      : tr("View original source", "اطّلع على المصدر الأصلي");
  el.innerHTML =
    '<article class="dialog-shell"><div class="dialog-head"><div class="metadata">' +
    icon(x.kind) +
    esc(label) +
    " · " +
    esc(t(x.date)) +
    '</div><button class="iconbtn" data-close aria-label="' +
    tr("Close item", "أغلق المادة") +
    '">' +
    icon("close") +
    "</button></div>" +
    media +
    '<h2 id="item-title">' +
    mediaTitle +
    '</h2><p class="credit">' +
    esc(t(x.credit)) +
    '</p><p class="annotation">' +
    esc(t(x.text)) +
    '</p><div class="buttons">' +
    (mediaURL
      ? '<a class="btn" href="' + mediaURL + '" download>' +
        icon("down") + tr("Download recording", "نزّل التسجيل") + "</a>"
      : "") +
    (x.download
      ? '<a class="btn" href="' + asset(x.download) + '" download>' +
        icon("down") +
        scanLabel +
        "</a>"
      : "") +
    external(x.source, sourceLabel, "btn ghost") +
    "</div>" +
    (x.sourceCredit
      ? '<p class="tally extra">' + tr("Source upload by ", "الرفع الأصلي بواسطة ") + esc(x.sourceCredit) + "</p>"
      : "") +
    (x.more
      ? '<div class="refrow extra">' +
        x.more.map((s) => {
          const recording = all.find((item) => item.source === s[2] && item.mediaFile && item.id !== x.id);
          return (recording ? archiveLink(recording.id, tr("Play in the archive", "استمع في الأرشيف")) : "") +
            external(s[2], t(s));
        }).join("") +
        "</div>"
      : "") +
    (x.ref ? '<div class="tally extra">' + esc(x.ref) + "</div>" : "") +
    "</article>";
  if (!dlg.open) dlg.showModal();
  dlg.scrollTop = 0;
}
function startBrowser() {
  const { documentElement } = document;
  const main = document.querySelector("main");
  const dlg = document.querySelector("dialog");
  const languageLink = document.getElementById("language");
  siteRoot = new URL(".", document.currentScript.src).pathname;
  language = documentElement.lang;
  state.page = documentElement.dataset.page;

  function updateResults(render, tallyId, resultsId, query) {
    const { tally, html } = render(query);
    document.getElementById(tallyId).textContent = tally;
    document.getElementById(resultsId).innerHTML = html;
  }

  function updateCollection() {
    const query = document.getElementById("collection-search").value;
    document.querySelectorAll("[data-type]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.type === state.cat));
    });
    updateResults(collectionResults, "tally", "results", query);
  }

  function refresh() {
    const [hashPage, raw] = location.hash.slice(1).split("?");
    const params = new URLSearchParams(raw);
    const url = new URL(location.href);
    const queryLang = url.searchParams.get("lang");
    const locale = ["en", "ar"].includes(queryLang) ? queryLang : language;
    const page = Object.hasOwn(pagePaths, hashPage) ? hashPage : state.page;
    const type = params.get("type");
    const cat = page === "collection" && Object.hasOwn(filters, type) ? type : "all";
    const item = itemBy(params.get("item"));

    if (page !== state.page || locale !== language || url.searchParams.has("lang")) {
      const target = new URL(route(page, { cat, item: item?.id }, locale), url);
      url.searchParams.delete("lang");
      target.search = url.search;
      if (target.pathname !== url.pathname) {
        location.replace(target);
        return;
      }
      history.replaceState(null, "", target);
    }

    const changedCategory = cat !== state.cat;
    state.cat = cat;
    state.item = item?.id ?? null;
    languageLink.href = route(page, state, tr("ar", "en"));
    if (changedCategory) updateCollection();
    if (item) renderItem(dlg, item);
    else if (dlg.open) {
      dlg.close();
      document.getElementById("dialog-content").replaceChildren();
      if (lastTrigger?.isConnected) lastTrigger.focus({ preventScroll: true });
    }
  }

  function closeItem() {
    history.replaceState(null, "", route(state.page, { cat: state.cat }));
    refresh();
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("button,a");
    if (e.target === dlg) {
      const r = dlg.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
        closeItem();
      return;
    }
    if (!btn) return;
    if (btn.dataset.item) lastTrigger = btn;
    if (btn.id === "menubtn") {
      const open = document.getElementById("nav").classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    }
    if (btn.matches(".nav a")) {
      document.getElementById("nav").classList.remove("open");
      document.getElementById("menubtn").setAttribute("aria-expanded", "false");
    }
    if (btn.dataset.type) {
      history.replaceState(null, "", route("collection", { cat: btn.dataset.type }));
      refresh();
    }
    if (btn.hasAttribute("data-close")) closeItem();
    if (btn.dataset.zoom) {
      const image = dlg.querySelector(".viewer img");
      image.src = asset(btn.dataset.zoom);
      image.alt = btn.textContent;
      dlg.querySelectorAll("[data-zoom]").forEach((b) => {
        b.setAttribute("aria-pressed", String(b === btn));
      });
    }
    if (btn.id === "play-media") {
      const x = itemBy(state.item);
      const f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(x.video) + "?autoplay=1";
      f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      f.allowFullscreen = true;
      f.referrerPolicy = "strict-origin-when-cross-origin";
      f.title = t(x.title);
      document.getElementById("player").replaceChildren(f);
    }
    if (btn.id === "skip") {
      e.preventDefault();
      main.focus();
      main.scrollIntoView();
    }
  });
  document.addEventListener("input", (e) => {
    if (e.target.id === "collection-search") updateCollection();
    if (e.target.id === "work-search") {
      updateResults(workResults, "work-tally", "work-content", e.target.value);
    }
    if (e.target.id === "press-search") {
      const query = e.target.value.trim();
      let total = 0;
      document.querySelectorAll(".press-year").forEach((year, index) => {
        let count = 0;
        year.querySelectorAll("[data-press-entry]").forEach((entry) => {
          entry.hidden = !matches(entry.dataset.pressEntry + " " + entry.textContent, query);
          if (!entry.hidden) count++;
        });
        year.hidden = count === 0;
        year.open = query ? count > 0 : index === 0;
        year.querySelector("summary small").textContent = "(" + number(count) + ")";
        total += count;
      });
      document.getElementById("press-tally").textContent = pressCount(total);
    }
  });
  dlg.addEventListener("cancel", (e) => {
    e.preventDefault();
    closeItem();
  });
  window.addEventListener("hashchange", refresh);
  refresh();
}

if (typeof document !== "undefined") startBrowser();
