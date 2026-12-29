const { contactBand } = require("./layout.cjs");
const { hero } = require("./pages.cjs");

// Facts come from the case studies published before December 2026.
const CASES = [
  { slug: "sunshine-macaroni", name: "Sunshine Macaroni", place: "Johannesburg, South Africa", line: "Technology projects since 2019",
    title: "Sunshine Macaroni | Technology and IT projects | VIIX Solutions",
    context: "Sunshine Macaroni is a food manufacturer in Johannesburg. It depends on technology in its offices, in production support and for site security.",
    did: "Since 2019 we have worked with them on a series of separate projects, each with its own scope.",
    list: ["Microsoft 365 administration", "Networking and CCTV", "IT support and hardware", "Infrastructure management"],
    quote: ["Working with the VIIX Solutions team was a pleasure. They were professional, communicated well and offered several options to address our needs. I would definitely work with them again on future projects.", "Ebraheem Abdoola"] },
  { slug: "cdr-technical", name: "CDR Technical", place: "South Africa", line: "A brand and website, from design to launch",
    title: "CDR Technical | Brand and website development | VIIX Solutions",
    context: "CDR Technical needed an online presence that reflected its engineering work and kept it distinct from CDR Electrical.",
    did: "We planned, designed, built and launched the website, along with the brand.",
    list: ["Brand", "Website strategy and design", "Development", "Deployment"],
    image: ["/img/portfolio/cdr-technical.jpg", "The CDR Technical website, showing its construction services"] },
  { slug: "cdr-electrical", name: "CDR Electrical", place: "South Africa", line: "Brand, website and technology setup",
    title: "CDR Electrical | Brand, website and technology | VIIX Solutions",
    context: "CDR Electrical works in engineering. It needed a brand, a website and a practical technology setup, delivered over several phases.",
    did: "We created the brand identity, built the website and handled the IT purchasing, setup and support.",
    list: ["Brand identity", "Website development", "IT support", "Procurement and setup"],
    quote: ["We especially like their team's approach which helps us decide what features to add.", "Davison Makoni"] },
  { slug: "sisonke-africa", name: "Sisonke Africa", place: "South Africa", line: "A brand and website",
    title: "Sisonke Africa | Brand and website development | VIIX Solutions",
    context: "Sisonke Africa needed a brand and a website that matched the position it wanted to take.",
    did: "We designed the brand, then designed, built and launched the website.",
    list: ["Brand", "Website design", "Development", "Deployment"],
    image: ["/img/portfolio/sisonke-africa.jpg", "The Sisonke Africa Energy website homepage"] },
  { slug: "pjs-foods", name: "PJS Foods", place: "South Africa", line: "Computers brought back into daily use",
    title: "PJS Foods | Technology upgrades and support | VIIX Solutions",
    context: "Hardware and operating system problems were getting in the way of everyday work at PJS Foods.",
    did: "We upgraded and set up the computers it already had, and bought what was missing. The machines became usable again and the team found them easier to work with.",
    list: ["Hardware upgrades", "Operating system improvements", "Procurement", "Configuration"],
    quote: ["They are very knowledgeable and have a vast amount of experience in IT infrastructure, security and business continuity services.", "Peter James-Smith"] },
  { slug: "living-vine-ministries", name: "Living Vine Ministries", place: "Johannesburg, South Africa", line: "Equipment, infrastructure and support",
    title: "Living Vine Ministries | Technology setup and support | VIIX Solutions",
    context: "Living Vine Ministries needed dependable technology for communication and administration at its base in Johannesburg.",
    did: "We bought, installed and set up the equipment and infrastructure, and continued to support it.",
    list: ["IT procurement", "Deployment", "Infrastructure setup", "Continuing support"],
    quote: ["VIIX worked with us to achieve our unique requirements. They were responsive, flexible and always willing to go the extra mile.", "Clifton Wagner"] },
];

const panel = (c) =>
  c.image
    ? `<img src="${c.image[0]}" alt="${c.image[1]}" width="900" height="600" loading="lazy">`
    : `<span class="work-panel">${c.list.map((x) => `<span>${x}</span>`).join("")}</span>`;

const index = {
  file: "portfolio/index.html",
  path: "/portfolio",
  crumbs: [["/portfolio", "Our work"]],
  title: "Our work | VIIX Solutions",
  description:
    "Selected client work by VIIX Solutions in food manufacturing, engineering, energy and faith organisations, including websites, technology setup and long-term support.",
  body: `
${hero([["/portfolio", "Our work"]], "Work we have delivered.", "Before we built products for whole industries, we solved problems for one organisation at a time. That is where we learned how the work really gets done.", "")}
<section class="section"><div class="case-grid">
${CASES.map((c) => `<a class="work-card" href="/portfolio/${c.slug}">${panel(c)}<h2>${c.name}</h2><span>${c.line}</span></a>`).join("\n")}
</div></section>
<section class="section section-pale" id="words">
  <div class="section-heading"><h2>What clients have said</h2></div>
  <div class="quotes">${CASES.filter((c) => c.quote).map((c) => `<figure class="quote"><blockquote><p>${c.quote[0]}</p></blockquote><figcaption><strong>${c.quote[1]}</strong><a href="/portfolio/${c.slug}">${c.name}</a></figcaption></figure>`).join("")}</div>
</section>
${contactBand("What would you like to change?", "Tell us about the work and what is making it harder than it should be.", "Talk to our team")}`,
};

const cases = CASES.map((c, i) => {
  const next = CASES[(i + 1) % CASES.length];
  return {
    file: `portfolio/${c.slug}.html`,
    path: `/portfolio/${c.slug}`,
    crumbs: [["/portfolio", "Our work"], [`/portfolio/${c.slug}`, c.name]],
    title: c.title,
    description: `${c.line}. ${c.context}`,
    body: `
${hero([["/portfolio", "Our work"], [`/portfolio/${c.slug}`, c.name]], c.name, `${c.line}. ${c.place}.`, "")}
${c.image ? `<div class="case-image"><img src="${c.image[0]}" alt="${c.image[1]}" width="900" height="600"></div>` : ""}
<section class="section split"><h2>What they needed</h2><div class="split-body"><p class="lead">${c.context}</p></div></section>
<section class="section section-pale split"><h2>What we did</h2><div class="split-body"><p class="lead">${c.did}</p><ul class="plain-list">${c.list.map((x) => `<li>${x}</li>`).join("")}</ul></div></section>
${c.quote ? `<section class="section"><figure class="quote quote-large"><blockquote><p>${c.quote[0]}</p></blockquote><figcaption><strong>${c.quote[1]}</strong><span>${c.name}</span></figcaption></figure></section>` : ""}
<nav class="case-next section" aria-label="More work"><a class="text-link" href="/portfolio">All our work</a><a class="text-link" href="/portfolio/${next.slug}">Next: ${next.name}</a></nav>`,
  };
});

module.exports = [index, ...cases];
