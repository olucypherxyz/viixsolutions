// Clients shown on the homepage, in this order. To use a real logo, put the file
// in img/clients/ and add: logo: "file-name.svg"
const CLIENTS = [
  { name: "Sunshine Macaroni", industry: "Food manufacturing", country: "ZA" },
  { name: "CDR Technical Services", industry: "Electrical engineering and construction", country: "ZA" },
  { name: "DotDot Enterprise", industry: "E-commerce", country: "ZA" },
  { name: "Sisonke Africa", industry: "EPC consulting and electrical project management", country: "ZA" },
  { name: "PJS Foods", industry: "Meat processing", country: "ZA" },
  { name: "Living Vine World Ministries", industry: "Church", country: "ZA" },
  { name: "Besek College", industry: "School", country: "ZA" },
];
const COUNTRIES = { ZA: "South Africa", NG: "Nigeria" };

const clientWall = () => `<ul class="clients">
${CLIENTS.map(
  (c) => `    <li>${
    c.logo
      ? `<img class="client-logo" src="/img/clients/${c.logo}" alt="${c.name}" height="56" loading="lazy">`
      : `<h3 class="client-name">${c.name}</h3>`
  }<p>${c.industry}</p><abbr title="${COUNTRIES[c.country]}">${c.country}</abbr></li>`,
).join("\n")}
  </ul>`;

module.exports = { CLIENTS, clientWall };
