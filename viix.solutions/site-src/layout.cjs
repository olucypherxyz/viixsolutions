// Shared page shell: head, header, footer and small helpers.
const ORIGIN = "https://www.viix.solutions";
const esc = (s) =>
  String(s).replace(/&(?!\w+;)/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const icon = (name, size = 28) =>
  `<svg class="icon" width="${size}" height="${size}" aria-hidden="true" focusable="false"><use href="/img/brand/viix_icon_sprite.svg#vx-${name}"></use></svg>`;
const logo = (file, alt, w, h, cls = "") =>
  `<img class="${cls}" src="/img/brand/${file}.svg" alt="${alt}" width="${w}" height="${h}">`;

const NAV = [
  ["/schools", "VIIX Schools"],
  ["/manufacturing", "VIIX Manufacturing"],
  ["/services", "Services"],
  ["/#clients", "Clients"],
  ["/about", "About"],
];

function layout(page) {
  const url = ORIGIN + (page.path === "/" ? "/" : page.path);
  const current = (href) =>
    page.path === href || (href !== "/" && page.path.startsWith(href + "/"));
  const title = esc(page.title);
  const description = esc(page.description);
  const image = `${ORIGIN}/img/brand/viix_solutions_link_preview.png`;
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${ORIGIN}/#organization`,
      name: "VIIX Solutions",
      url: `${ORIGIN}/`,
      logo: `${ORIGIN}/img/brand/viix_solutions_logo_deep_ink_1024.png`,
      description:
        "VIIX Solutions develops business software made for particular industries, starting with schools and manufacturing.",
      email: "mail@viix.solutions",
      telephone: ["+27-74-534-3074", "+234-707-794-5545"],
    },
  ];
  if (page.crumbs)
    data.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [["/", "Home"], ...page.crumbs].map(([href, name], i) => ({
        "@type": "ListItem",
        position: i + 1,
        name,
        item: ORIGIN + href,
      })),
    });
  return `<!doctype html>
<!-- Built by scripts/build.cjs from site-src. Edit the source, then run: node scripts/build.cjs -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
${page.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta name="theme-color" content="#06212C">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/img/brand/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/img/brand/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta property="og:type" content="website">
<meta property="og:site_name" content="VIIX Solutions">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${image}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(data)}</script>
<link rel="preload" href="/fonts/Archivo-Bold.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/site.css">
<script defer src="/js/site.js"></script>
<script defer src="/js/assistant-answers.js"></script>
<script defer src="/js/assistant.js"></script>
</head>
<body data-brand="${page.brand || "solutions"}">
<a class="skip-link" href="#main-content">Skip to content</a>
<header class="site-header">
  <a class="brand" href="/" aria-label="VIIX Solutions, home">${logo("viix_solutions_logo_reversed", "", 218, 40)}</a>
  <button class="menu-toggle" type="button" aria-controls="site-nav" aria-expanded="false" hidden>Menu</button>
  <nav id="site-nav" aria-label="Main">
    ${NAV.map(([h, t]) => `<a href="${h}"${current(h) ? ' aria-current="page"' : ""}>${t}</a>`).join("\n    ")}
    <a class="button button-small" href="/contact?about=${page.file === "manufacturing.html" ? "manufacturing-interest" : "schools-demo"}">Request a demonstration</a>
  </nav>
</header>
<main id="main-content">
${page.body.trim()}
</main>
<footer class="site-footer">
  <div class="footer-top">
    <a href="/" aria-label="VIIX Solutions, home">${logo("viix_solutions_logo_reversed", "", 272, 50)}</a>
    <p class="footer-line">Greater leverage.</p>
  </div>
  <div class="footer-columns">
    <div><h2>Products</h2><a href="/schools">VIIX Schools</a><a href="/manufacturing">VIIX Manufacturing</a><a href="/services#custom">Custom software</a></div>
    <div><h2>Services</h2><a href="/services#automation">Process automation</a><a href="/services#integration">Systems integration</a><a href="/services#support">Implementation and support</a><a href="/services#ways">Ways to buy</a></div>
    <div><h2>Company</h2><a href="/about">About VIIX</a><a href="/about#team">Team</a><a href="/#clients">Clients</a><a href="/contact">Contact</a></div>
    <div><h2>Talk to us</h2><a href="mailto:mail@viix.solutions">mail@viix.solutions</a><a href="tel:+27745343074">South Africa<br>+27 74 534 3074</a><a href="tel:+2347077945545">Nigeria<br>+234 707 794 5545</a></div>
  </div>
  <div class="footer-bottom"><span>© VIIX Solutions. All rights reserved.</span><a href="#main-content">Back to top</a></div>
</footer>
</body>
</html>
`;
}

const crumbs = (items) =>
  `<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a>${items
    .map(([h, t], i) =>
      i === items.length - 1 ? `<span aria-current="page">${t}</span>` : `<a href="${h}">${t}</a>`,
    )
    .join("")}</nav>`;

const contactBand = (heading, text, label, about) => `
<section class="contact-band section">
  <h2>${heading}</h2>
  <div><p>${text}</p><a class="button button-ink" href="/contact${about ? `?about=${about}` : ""}">${label}</a></div>
</section>`;

module.exports = { layout, icon, logo, crumbs, contactBand, ORIGIN };
