import assert from "node:assert/strict";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, resolve } from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
const siteUrl = "https://www.penalva.me";
const metadata = JSON.parse(await readFile(resolve(root, "src/i18n/routeMetadata.json"), "utf8"));
const locales = Object.keys(metadata.locales);
const sourceHtml = await readFile(resolve(root, "docs/index.html"), "utf8");

const escaped = (value) => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll('"', "&quot;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;");

// The i18n modules are ESM written as .js; Node treats .js as CommonJS here,
// so each locale is copied to a temporary .mjs and imported.
const loadDict = async (locale) => {
  const raw = await readFile(resolve(root, `src/i18n/${locale}.js`), "utf8");
  // Inline the JSON metadata import so the module can be loaded standalone.
  const source = raw.replace(
    'import routeMetadata from "./routeMetadata.json";',
    `const routeMetadata = ${JSON.stringify(metadata)};`
  );
  const tmp = resolve(root, `.i18n-${locale.replace("-", "")}.mjs`);
  await writeFile(tmp, source);
  try {
    const mod = await import(`${pathToFileURL(tmp).href}?v=${Date.now()}`);
    return mod.default;
  } finally {
    await rm(tmp, { force: true });
  }
};

const dicts = Object.fromEntries(await Promise.all(locales.map(async (l) => [l, await loadDict(l)])));

const NAV = [
  { path: "/about", key: "about" },
  { path: "/projects", key: "projects" },
  { path: "/business-projects", key: "business" },
  { path: "/contact", key: "contact" },
];

// Static above-the-fold markup written into #app, so the first paint already
// carries the nav and the hero instead of an empty canvas. Vue replaces it on
// mount; keep these classes in sync with AppHeader/AppBanner.
const shellFor = (locale, route) => {
  const dict = dicts[locale];
  const home = pathFor("/", locale);
  const other = locale === "pt-BR" ? "en-US" : "pt-BR";
  const linkClass =
    "block border-b border-border py-3 font-sans text-sm font-medium text-muted sm:border-b-0 sm:py-1";
  const links = NAV.map(
    (item) =>
      `<a href="${pathFor(item.path, locale)}" class="${linkClass}">${escaped(dict.nav[item.key])}</a>`
  ).join("");

  const header = `<header class="border-b border-border"><nav class="mx-auto flex w-full max-w-[1160px] flex-wrap items-center justify-between gap-x-6 px-4 py-4 sm:flex-nowrap sm:px-6 lg:px-6"><a href="${home}" class="shrink-0 font-sans text-lg font-semibold tracking-tight text-text">Yan Penalva</a><div id="primary-navigation" class="order-3 w-full pt-2 sm:order-2 sm:block sm:w-auto sm:flex-1 sm:border-t-0 sm:pt-0"><div class="flex flex-col sm:flex-row sm:items-center sm:justify-center sm:gap-6">${links}</div></div><div class="order-2 flex shrink-0 items-center gap-1 sm:order-3 sm:gap-2"><a href="${pathFor(route.path, other)}" class="p-2 font-mono text-xs uppercase tracking-wide text-muted">${other === "pt-BR" ? "PT" : "EN"}</a></div></nav></header>`;

  if (route.key !== "home") {
    const heading = route.key === "contact" ? dict.hireTitle : dict.nav[route.key];
    return `${header}<main class="mx-auto w-full max-w-6xl px-6 py-16"><h1 class="text-4xl font-semibold tracking-tight text-text sm:text-5xl">${escaped(heading)}</h1></main>`;
  }

  return `${header}<main id="main-content" class="mx-auto w-full max-w-[1160px] px-4 py-8 sm:px-6 sm:py-12"><div class="grid items-start gap-8 lg:grid-cols-2 lg:gap-12"><section class="py-10 sm:py-14 lg:py-20"><p class="font-mono text-sm uppercase tracking-[0.16em] text-muted">${escaped(dict.home.role)}</p><h1 class="mt-5 block text-[clamp(64px,9vw,120px)] font-semibold leading-[.92] tracking-[-.045em] text-text"><span class="block">Yan</span><span class="block">Penalva</span></h1><p class="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">${escaped(dict.home.heroStatement)}</p><p class="mt-4 max-w-2xl font-mono text-xs uppercase tracking-[0.12em] text-muted">${escaped(dict.home.availability)}</p><div class="mt-8 flex flex-wrap items-center gap-3 sm:mt-10"><a href="${pathFor("/contact", locale)}" class="rounded-md bg-accent px-5 py-3 font-sans text-sm font-medium text-on-accent">${escaped(dict.home.contactButton)}</a></div></section></div></main>`;
};

const pathFor = (path, locale) => {
  const normalized = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}/`;
  return locale === "pt-BR" ? `/pt${normalized}` : normalized;
};

const urlFor = (path, locale) => new URL(pathFor(path, locale), siteUrl).href;

const replaceRequired = (html, pattern, replacement, label) => {
  assert.match(html, pattern, `index.html is missing ${label}`);
  return html.replace(pattern, replacement);
};

const renderPage = (route, locale) => {
  const page = metadata.locales[locale][route.key];
  assert.ok(page?.title && page?.description, `Missing ${locale} SEO metadata for ${route.key}`);

  const canonical = urlFor(route.path, locale);
  const alternates = locales.map((language) =>
    `<link rel="alternate" hreflang="${language}" href="${urlFor(route.path, language)}" />`
  );
  alternates.push(`<link rel="alternate" hreflang="x-default" href="${urlFor(route.path, "en-US")}" />`);

  let html = replaceRequired(sourceHtml, /<html lang="[^"]*">/, `<html lang="${locale}">`, "html language");
  html = replaceRequired(html, /<title>[\s\S]*?<\/title>/, `<title>${escaped(page.title)}</title>`, "title");
  html = replaceRequired(html, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${escaped(page.description)}" />`, "description");

  for (const [pattern, replacement, label] of [
    [/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${escaped(page.title)}" />`, "Open Graph title"],
    [/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${escaped(page.description)}" />`, "Open Graph description"],
    [/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${canonical}" />`, "Open Graph URL"],
    [/<meta property="og:locale" content="[^"]*" \/>/, `<meta property="og:locale" content="${locale.replace("-", "_")}" />`, "Open Graph locale"],
    [/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${escaped(page.title)}" />`, "Twitter title"],
    [/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${escaped(page.description)}" />`, "Twitter description"],
  ]) {
    html = replaceRequired(html, pattern, replacement, label);
  }

  html = html.replace(/\s*<link rel="alternate" hreflang="[^"]+" href="[^"]*" \/>/g, "");
  html = replaceRequired(
    html,
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="${canonical}" />\n    ${alternates.join("\n    ")}`,
    "canonical link"
  );

  assert.ok(html.includes(`<link rel="alternate" hreflang="pt-BR" href="${urlFor(route.path, "pt-BR")}" />`));

  return replaceRequired(
    html,
    /<div id="app"><\/div>/,
    `<div id="app">${shellFor(locale, route)}</div>`,
    "app shell"
  );
};

for (const route of metadata.pages) {
  for (const locale of locales) {
    const routePath = pathFor(route.path, locale).replace(/^\/+|\/+$/g, "");
    const outputPath = resolve(root, "docs", routePath, "index.html");
    const html = renderPage(route, locale);
    await mkdir(dirname(outputPath), { recursive: true });
    await writeFile(outputPath, html);
    assert.equal(await readFile(outputPath, "utf8"), html);
  }
}

// Legacy `/pt-br/…` URLs keep resolving: every page is rewritten as a
// redirect stub that points at its `/pt/…` canonical and stays out of the index.
const legacyPrefix = "pt-br";
for (const route of metadata.pages) {
  const routePath = pathFor(route.path, "pt-BR").replace(/^\/+|\/+$/g, "");
  const legacyPath = routePath.replace(/^pt/, legacyPrefix);
  const canonical = urlFor(route.path, "pt-BR");
  const outputPath = resolve(root, "docs", legacyPath, "index.html");
  const stub = `<!doctype html>\n<html lang="pt-BR">\n<head>\n<meta charset="utf-8" />\n<title>${escaped(metadata.locales["pt-BR"][route.key].title)}</title>\n<link rel="canonical" href="${canonical}" />\n<meta name="robots" content="noindex, follow" />\n<meta http-equiv="refresh" content="0; url=${canonical}" />\n</head>\n<body>\n<a href="${canonical}">${escaped(canonical)}</a>\n</body>\n</html>\n`;
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, stub);
}

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ...metadata.pages.flatMap((route) => locales.map((locale) => {
    const alternates = locales.map((language) =>
      `<xhtml:link rel="alternate" hreflang="${language}" href="${urlFor(route.path, language)}" />`
    );
    alternates.push(`<xhtml:link rel="alternate" hreflang="x-default" href="${urlFor(route.path, "en-US")}" />`);
    return `  <url><loc>${urlFor(route.path, locale)}</loc>${alternates.join("")}</url>`;
  })),
  "</urlset>",
  "",
].join("\n");

await writeFile(resolve(root, "public/sitemap.xml"), sitemap);
await writeFile(resolve(root, "docs/sitemap.xml"), sitemap);
console.log(`Generated ${metadata.pages.length * locales.length} localized SEO pages and sitemap.`);
