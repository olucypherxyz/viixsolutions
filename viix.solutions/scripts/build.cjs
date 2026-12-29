// Writes the public HTML pages and sitemap from site-src. No dependencies.
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const { layout, ORIGIN } = require("../site-src/layout.cjs");
const { schools, manufacturing, services, about, contact, notFound } = require("../site-src/pages.cjs");
const pages = [require("../site-src/home.cjs"), schools, manufacturing, services, about, contact, notFound, ...require("../site-src/work.cjs")];
for (const page of pages) {
  const out = path.join(root, page.file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, layout(page));
}
const urls = pages.filter((p) => !p.noindex).map((p) => `  <url><loc>${ORIGIN}${p.path}</loc></url>`);
fs.writeFileSync(
  path.join(root, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
);
console.log(`Built ${pages.length} pages and sitemap.xml`);
