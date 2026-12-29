const { icon, logo, contactBand } = require("./layout.cjs");

const lever = `<svg class="lever" viewBox="-86 -92 146 130" aria-hidden="true" focusable="false">
  <path class="lever-fixed" d="M-20 38L34 38L20 -8L7.285 -8L-7.091 -4.416Z"/>
  <g class="lever-beam">
    <path class="lever-fixed" d="M-19.3 -18L-19.3 -14L-37.041 -14A19.3 19.3 0 0 1 -62.959 -14L-70 -14L-70 0L43 0L43 -14L-9.8 -14L-9.8 -18Z"/>
    <path class="lever-load" d="M42 -65.8L42 -18.8L-5 -18.8L-5 -65.8Z"/>
    <circle class="lever-fixed" cx="-50" cy="-28.3" r="14.5"/>
  </g>
</svg>`;

const status = (kind, name, text) => `<span class="status status-${kind}">${icon(name, 20)}${text}</span>`;

module.exports = {
  file: "index.html",
  path: "/",
  title: "VIIX Solutions | Software built around how your industry works",
  description:
    "VIIX Solutions develops business software made for particular industries, starting with schools and manufacturing. Available by subscription, under licence or built to order.",
  body: `
<section class="hero" aria-labelledby="hero-title">
  <div class="hero-copy">
    <h1 id="hero-title">Software built around how your industry works.</h1>
    <p class="hero-intro">Every industry has its own words, routines and pressures. We build software for one industry at a time, so it fits the way your people already work.</p>
    <div class="actions">
      <a class="button" href="/contact?about=schools-demo">Book a demonstration</a>
      <a class="text-link" href="/schools">See VIIX Schools</a>
    </div>
  </div>
  <div class="hero-lever" data-lever data-load="solutions">
    ${lever}
    <div class="lever-panel">
      <div class="lever-choices" role="group" aria-label="Choose an industry" hidden>
        <button type="button" data-choice="solutions" aria-pressed="true">Any industry</button>
        <button type="button" data-choice="schools" aria-pressed="false">Schools</button>
        <button type="button" data-choice="manufacturing" aria-pressed="false">Manufacturing</button>
      </div>
      <p class="lever-caption" aria-live="polite">The records, approvals, payments and reports that every organisation has to carry.</p>
    </div>
  </div>
  <div class="hero-bottom">
    <span>By subscription, under licence, or built to order</span>
    <a class="text-link" href="/services#ways">Compare the three ways to buy</a>
  </div>
</section>

<section class="section split">
  <h2>The heavy work, lifted.</h2>
  <div class="split-body">
    <p class="lead">Every organisation carries the weight of countless responsibilities, decisions, payments and promises.</p>
    <p>A lever does not replace the person. It lets one person move something they could not move alone. That is what we want software to do: take the weight of the administration, and leave the judgement with the people who run the place.</p>
    <a class="text-link" href="/about">Read the thinking behind VIIX</a>
  </div>
</section>

<section class="section section-pale" id="products">
  <div class="section-heading"><h2>Made for one industry at a time</h2></div>
  <div class="product-grid">
    <a class="product-card" data-brand="schools" href="/schools">
      ${logo("viix_schools_horizontal_deep_ink", "VIIX Schools", 245, 45, "product-logo")}
      <span class="product-line">More time to teach.</span>
      <span>Students, fees, results, staff and parents in one connected system.</span>
      <span class="product-foot">See VIIX Schools ${icon("next", 24)}</span>
    </a>
    <a class="product-card" data-brand="manufacturing" href="/manufacturing">
      ${logo("viix_manufacturing_horizontal_deep_ink", "VIIX Manufacturing", 304, 45, "product-logo")}
      <span class="product-line">Know what the line is doing.</span>
      <span>Materials, production, quality and delivery. In development now.</span>
      <span class="product-foot">Follow its progress ${icon("next", 24)}</span>
    </a>
  </div>
</section>

<section class="section">
  <div class="section-heading">
    <h2>Every task has an owner, a date and proof.</h2>
    <p>Work goes missing between people. VIIX keeps a record of who is responsible, when it is due and what shows it was done.</p>
  </div>
  <table class="ledger">
    <caption>An invented example from one week in a school</caption>
    <thead><tr><th scope="col">The task</th><th scope="col">Who is responsible</th><th scope="col">Due</th><th scope="col">What shows it is done</th><th scope="col">Now</th></tr></thead>
    <tbody>
      <tr><th scope="row">Second-term fees, one family</th><td data-label="Who is responsible">The parent</td><td data-label="Due">Monday</td><td data-label="What shows it is done">Payment recorded and receipt sent</td><td data-label="Now">${status("good", "good", "Finished")}</td></tr>
      <tr><th scope="row">Mathematics marks, Grade 8</th><td data-label="Who is responsible">The class teacher</td><td data-label="Due">Wednesday</td><td data-label="What shows it is done">Marks entered, then approved</td><td data-label="Now">${status("warning", "warning", "Two marks missing")}</td></tr>
      <tr><th scope="row">New projector for Room 4</th><td data-label="Who is responsible">The bursar</td><td data-label="Due">Friday</td><td data-label="What shows it is done">Purchase approved and item logged</td><td data-label="Now">${status("information", "information", "Waiting for approval")}</td></tr>
    </tbody>
  </table>
</section>

<section class="section section-ink" id="services">
  <div class="split">
    <div class="split-aside">
      <h2>When your work needs something of its own</h2>
      <p>Not every operation fits a ready-made product. We also design, connect and automate systems for a single organisation.</p>
      <a class="text-link" href="/services">See all services</a>
    </div>
    <div class="accordion">
      <details open><summary><h3>Custom software</h3></summary><div><p>From one department's application to a system for the whole organisation, designed with the people who will use it.</p><a href="/services#custom">More on custom software</a></div></details>
      <details><summary><h3>Process automation</h3></summary><div><p>Repetitive steps handled the same way every time, with a person still approving what matters.</p><a href="/services#automation">More on process automation</a></div></details>
      <details><summary><h3>Systems integration</h3></summary><div><p>The applications and databases you already have, connected so that nobody types the same thing twice.</p><a href="/services#integration">More on systems integration</a></div></details>
      <details><summary><h3>Implementation and support</h3></summary><div><p>Setting up, moving your data, training your staff and looking after the system once it is running.</p><a href="/services#support">More on implementation and support</a></div></details>
    </div>
  </div>
</section>

<section class="section">
  <div class="section-heading"><h2>Work we have delivered</h2><a class="text-link" href="/portfolio">See all our work</a></div>
  <div class="work-grid">
    <figure class="quote">
      <blockquote><p>They were professional, communicated well and offered several options to address our needs.</p></blockquote>
      <figcaption><strong>Ebraheem Abdoola</strong><a href="/portfolio/sunshine-macaroni">Sunshine Macaroni, a food manufacturer in Johannesburg</a></figcaption>
    </figure>
    <a class="work-card" href="/portfolio/cdr-technical">
      <img src="/img/portfolio/cdr-technical.jpg" alt="The CDR Technical website, showing its construction services" width="900" height="600" loading="lazy">
      <h3>CDR Technical</h3><span>A brand and website, from design to launch</span>
    </a>
  </div>
</section>
${contactBand("Give your people greater leverage.", "Tell us how your organisation works today and where it gets heavy. We will show you what we have, or talk through what it would take to build.", "Talk to our team")}
`,
};
