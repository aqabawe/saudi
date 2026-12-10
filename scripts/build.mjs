import { createHash } from "node:crypto";
import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createContext, runInContext } from "node:vm";

const root = fileURLToPath(new URL("../", import.meta.url));
const origin = `https://${(await readFile(join(root, "CNAME"), "utf8")).trim()}`;
const stylesheetVersion = createHash("sha256")
  .update(await readFile(join(root, "style.css")))
  .digest("hex")
  .slice(0, 12);
const languages = ["en", "ar"];
const siteName = ["Yahya Saudi Archive", "أرشيف يحيى السعودي"];
const personName = ["Yahya As‘ad Saudi", "يحيى أسعد السعودي"];
const portraitAlt = ["Studio portrait of Yahya Saudi", "صورة شخصية ليحيى السعودي"];
const portrait = `${origin}/assets/portrait.jpg`;

const pages = {
  home: {
    title: ["Yahya As‘ad Saudi Archive · Palestinian Music", "أرشيف يحيى أسعد السعودي · الموسيقى الفلسطينية"],
    description: [
      "Explore the recordings, scores, photographs and life of Yahya As‘ad Saudi (1905–1965), a Palestinian singer, oud player and composer from Jerusalem.",
      "تعرّف إلى سيرة يحيى أسعد السعودي (١٩٠٥–١٩٦٥)، المطرب وعازف العود والملحّن الفلسطيني من القدس، واستمع إلى تسجيلاته وتصفّح صوره ونوتاته.",
    ],
  },
  collection: {
    title: ["Yahya Saudi Collection · Recordings, Scores & Photos", "مقتنيات يحيى السعودي · تسجيلات ونوتات وصور"],
    description: [
      "Browse Yahya Saudi’s recordings, musical scores, photographs and radio listings from Jerusalem and Damascus, with credits and links to original sources.",
      "تصفّح تسجيلات يحيى السعودي ونوتاته وصوره وبرامج الإذاعة في القدس ودمشق، مع توثيق المقتنيات وروابط مصادرها الأصلية.",
    ],
  },
  press: {
    title: ["Yahya Saudi in the Newspapers, 1930–1948", "يحيى السعودي في الصحافة، ١٩٣٠–١٩٤٨"],
    description: [
      "Browse dated Palestinian newspaper sources for Yahya Saudi’s early concerts, Jerusalem Radio broadcasts and composition credits.",
      "تصفّح المصادر الصحفية الفلسطينية عن حفلات يحيى السعودي الأولى، وبرامجه في إذاعة القدس، والأعمال التي لحّنها.",
    ],
  },
  life: {
    title: ["Yahya Saudi Biography · From Jerusalem to Damascus", "سيرة يحيى أسعد السعودي · من القدس إلى دمشق"],
    description: [
      "Follow Yahya As‘ad Saudi (Yehya Saoudi) from his childhood and oud studies in Jerusalem to his work at Jerusalem Radio and his years teaching in Damascus.",
      "اقرأ سيرة يحيى أسعد السعودي من طفولته وتعلّمه العود في القدس إلى عمله في إذاعة القدس وتعليمه الموسيقى في دمشق.",
    ],
  },
  works: {
    title: ["Yahya Saudi Repertoire · Songs, Muwashshahat & Dawr", "أعمال يحيى السعودي الموسيقية · أغانٍ وموشحات وأدوار"],
    description: [
      "Find the muwashshahat Yahya Saudi composed, the songs and dawr he sang, and works with disputed credits, with links to scores and recordings.",
      "تعرّف إلى الموشحات التي لحّنها يحيى السعودي والأغاني والأدوار التي غنّاها والأعمال المختلف في نسبتها، مع روابط للنوتات والتسجيلات.",
    ],
  },
  sources: {
    title: ["Yahya Saudi Archive · Sources & Credits", "أرشيف يحيى السعودي · المصادر وحقوق الصور"],
    description: [
      "Consult the newspapers, photographs, scores and historical accounts behind the Yahya Saudi Archive, with attribution and links to the original material.",
      "اطّلع على الصحف والصور والنوتات والشهادات التي يستند إليها أرشيف يحيى السعودي، مع توثيق الحقوق وروابط المواد الأصلية.",
    ],
  },
};

const scripts = ["data.js", "media.js", "life.js", "works.js", "sources.js", "app.js"];
const context = createContext({ window: {}, URL, URLSearchParams });
context.window.pressData = JSON.parse(await readFile(join(root, "press-index.json"), "utf8"));
for (const script of scripts) {
  const source = await readFile(join(root, script), "utf8");
  runInContext(source, context, { filename: script });
}
const { esc, pagePath, renderDocument } = runInContext("({ esc, pagePath, renderDocument })", context);

for (const { mediaFile, videoFile } of context.window.mediaData) {
  for (const filename of [mediaFile, videoFile].filter(Boolean)) {
    if (!/^[a-z0-9-]+\.(mp3|mp4)$/.test(filename)) {
      throw new Error(`Invalid media filename: ${filename}`);
    }
    const file = await stat(join(root, "assets", "media", filename));
    if (!file.isFile() || file.size === 0 || file.size > 100 * 1024 * 1024) {
      throw new Error(`Media must be a nonempty file of at most 100 MiB: ${filename}`);
    }
  }
}

function pageURL(page, language) {
  return `${origin}/${pagePath(page, language)}`;
}

function structuredData(page, language, title, description) {
  const website = {
    "@type": "WebSite",
    "@id": `${origin}/#website`,
    url: `${origin}/`,
    name: siteName[0],
    alternateName: siteName[1],
    inLanguage: languages,
  };
  const person = {
    "@type": "Person",
    "@id": `${origin}/#yahya-saudi`,
    name: personName[language === "ar" ? 1 : 0],
    alternateName: [language === "ar" ? personName[0] : personName[1], "Yehya Saoudi", "Yahia El Saoudi", "Yahia El Sououdi", "يحي السعودي"],
    url: pageURL("life", language),
    image: portrait,
  };
  const url = pageURL(page, language);
  const webPage = {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: language,
    isPartOf: { "@id": website["@id"] },
    about: { "@id": person["@id"] },
  };
  if (page === "home" || page === "life") webPage.mainEntity = { "@id": person["@id"] };
  return JSON.stringify({ "@context": "https://schema.org", "@graph": [website, webPage, person] })
    .replace(/</g, "\\u003c");
}

async function publish(path, content) {
  const file = join(root, path);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, content);
}

for (const [page, meta] of Object.entries(pages)) {
  for (const [index, language] of languages.entries()) {
    const path = pagePath(page, language);
    const relative = "../".repeat(path.split("/").filter(Boolean).length) || "./";
    const canonical = pageURL(page, language);
    const { header, main, footer, skip } = renderDocument(page, language, relative);
    const title = meta.title[index];
    const description = meta.description[index];
    const sharingLocale = language === "ar" ? "ar_PS" : "en_US";
    const alternateLocale = language === "ar" ? "en_US" : "ar_PS";
    const alternateLinks = languages.map((locale) =>
      `    <link rel="alternate" hreflang="${locale}" href="${pageURL(page, locale)}">`);

    await publish(`${path}index.html`, `<!doctype html>
<!-- Generated by node scripts/build.mjs. -->
<html lang="${language}" dir="${language === "ar" ? "rtl" : "ltr"}" data-page="${page}">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#f5f0e6">
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}">
    <link rel="canonical" href="${canonical}">
${alternateLinks.join("\n")}
    <link rel="alternate" hreflang="x-default" href="${pageURL(page, "en")}">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="${siteName[index]}">
    <meta property="og:title" content="${esc(title)}">
    <meta property="og:description" content="${esc(description)}">
    <meta property="og:url" content="${canonical}">
    <meta property="og:locale" content="${sharingLocale}">
    <meta property="og:locale:alternate" content="${alternateLocale}">
    <meta property="og:image" content="${portrait}">
    <meta property="og:image:alt" content="${portraitAlt[index]}">
    <meta name="twitter:card" content="summary_large_image">
    <link rel="icon" href="${relative}assets/rosette.svg" type="image/svg+xml">
    <link rel="preload" href="${relative}assets/${language === "ar" ? "amiri" : "serif"}.woff" as="font" type="font/woff" crossorigin>
    <link rel="stylesheet" href="${relative}style.css?v=${stylesheetVersion}">
    <noscript><style>
      @media (max-width: 780px) {
        .head { flex-wrap: wrap; }
        .nav { display: flex; position: static; order: 1; width: 100%; }
        .menubtn { display: none; }
      }
    </style></noscript>
    <script type="application/ld+json">${structuredData(page, language, title, description)}</script>
  </head>
  <body>
    <a class="skip" href="#main" id="skip">${skip}</a>
    <header id="header">${header}</header>
    <main id="main" tabindex="-1">${main}</main>
    <footer id="footer">${footer}</footer>
    <dialog id="item-dialog" aria-labelledby="item-title">
      <div id="dialog-content"></div>
    </dialog>
${scripts.map((script) => `    <script defer src="${relative}${script}"></script>`).join("\n")}
  </body>
</html>
`);
  }
}

for (const [index, language] of languages.entries()) {
  const legacyPressPath = pagePath("collection", language) + "press/";
  const target = "../../press/";
  const title = esc(pages.press.title[index]);
  await publish(`${legacyPressPath}index.html`, `<!doctype html>
<!-- Generated by node scripts/build.mjs. -->
<html lang="${language}" dir="${language === "ar" ? "rtl" : "ltr"}">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${title}</title>
    <link rel="canonical" href="${pageURL("press", language)}">
    <script>location.replace(${JSON.stringify(target)} + location.search + location.hash);</script>
    <noscript><meta http-equiv="refresh" content="0; url=${target}"></noscript>
  </head>
  <body><main><a href="${target}">${title}</a></main></body>
</html>
`);
}

const urls = Object.keys(pages).flatMap((page) => languages.map((language) => pageURL(page, language)));
await publish("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join("\n")}
</urlset>
`);
await publish("robots.txt", `User-agent: *\nDisallow:\n\nSitemap: ${origin}/sitemap.xml\n`);
