const { icon, crumbs, contactBand } = require("./layout.cjs");

const hero = (crumb, h1, intro, actions, art = "") => `
<section class="page-hero${art ? " page-hero-art" : ""}">
  <div class="page-hero-copy">
    ${crumbs(crumb)}
    <h1>${h1}</h1>
    <p class="hero-intro">${intro}</p>
    ${actions ? `<div class="actions">${actions}</div>` : ""}
  </div>
  ${art ? `<div class="page-hero-image"><img src="/img/brand/${art}.svg" alt="" width="1200" height="900"></div>` : ""}
</section>`;

const features = (items) =>
  `<ul class="features">${items
    .map(([i, h, p]) => `<li>${icon(i, 36)}<h3>${h}</h3><p>${p}</p></li>`)
    .join("")}</ul>`;

const steps = (items) =>
  `<ol class="steps">${items.map(([h, p]) => `<li><h3>${h}</h3><p>${p}</p></li>`).join("")}</ol>`;

const schools = {
  file: "schools.html",
  path: "/schools",
  brand: "schools",
  crumbs: [["/schools", "VIIX Schools"]],
  title: "VIIX Schools | One connected system for your entire school",
  description:
    "VIIX Schools brings administration, academics, fees, staff, students and parents together in one system designed around the everyday running of a school. Request a demonstration.",
  body: `
${hero([["/schools", "VIIX Schools"]], "More time to teach.", "One connected system for your entire school: administration, academics, fees, staff, students and parents in one place.", '<a class="button" href="/contact?about=schools-demo">Request a demonstration</a><a class="text-link" href="#inside">See what is inside</a>', "viix_classroom_schools")}
<section class="section split">
  <h2>We begin with the school day.</h2>
  <div class="split-body">
    <p class="lead">Registers, marks, fees, messages and reports take hours that could go to learners.</p>
    <p>In many schools the same name is written in the admissions file, the fees ledger, the register and the report card. VIIX Schools keeps one record of each student and lets every department work from it.</p>
  </div>
</section>
<section class="section section-pale" id="inside">
  <div class="section-heading"><h2>What VIIX Schools brings together</h2></div>
  ${features([
    ["learner", "Students and families", "One record for each student, linked to the parents and guardians responsible."],
    ["payment", "Fees and finance", "See what is paid, what is due and which families to speak to."],
    ["marks", "Academic records and results", "Teachers enter marks. The school checks, approves and issues results."],
    ["people", "Departments", "Each department gets its own space, with access set by role."],
    ["chart", "Reports and insights", "Follow classes, subjects and payments, and see where help is needed."],
    ["message", "Communication", "Keep parents and staff informed from the same place the work happens."],
  ])}
</section>
<section class="section">
  <div class="section-heading"><h2>What it means for each person</h2></div>
  <dl class="roles">
    <div><dt>Head of school</dt><dd>See the whole school without chasing five people for five reports.</dd></div>
    <div><dt>Bursar</dt><dd>Record fees once, and know the position of every family.</dd></div>
    <div><dt>Teacher</dt><dd>Take the register and enter marks for your own classes, without the paperwork that follows.</dd></div>
    <div><dt>Administrator</dt><dd>Set up accounts and decide who can see what.</dd></div>
    <div><dt>Parent</dt><dd>See results, fees and announcements for your own children.</dd></div>
  </dl>
</section>
<section class="section section-ink split">
  <div class="split-aside"><h2>How we design it</h2><p>A school should not need a specialist to run its own software.</p></div>
  <ul class="principles">
    <li><h3>Short paths</h3><p>We design everyday tasks to take three clicks or fewer wherever we can.</p></li>
    <li><h3>A clear history</h3><p>Changes are recorded with who made them and when, so questions have answers.</p></li>
    <li><h3>Access by role</h3><p>People see what their work requires. One person can hold more than one role.</p></li>
    <li><h3>Help, not judgement</h3><p>VIIX Schools does not rank teachers. It shows where classes and students need support.</p></li>
  </ul>
</section>
<section class="section">
  <div class="section-heading"><h2>From first look to first day</h2></div>
  ${steps([
    ["See it", "We demonstrate VIIX Schools to your team and answer their questions."],
    ["Shape it", "We go through your classes, fees and departments, and agree what your school needs."],
    ["Move in", "We help bring your existing records across, then check them with you."],
    ["Run it", "We train your staff. After that your people run it, and we are there when you need help."],
  ])}
</section>
<section class="section section-pale split">
  <h2>Questions schools ask</h2>
  <div class="accordion accordion-light">
    <details><summary><h3>What does it cost?</h3></summary><div><p>We quote after the demonstration, once we know your school's size and what you need. You can subscribe or license the software.</p></div></details>
    <details><summary><h3>Does artificial intelligence make decisions about students?</h3></summary><div><p>No. Where the VIIX assistant suggests something, a person decides. A teacher always has the final say on a mark.</p></div></details>
    <details><summary><h3>We already have software. Can we keep some of it?</h3></summary><div><p>Often, yes. Tell us what you use and we will say plainly whether it can be connected. See <a href="/services#integration">systems integration</a>.</p></div></details>
  </div>
</section>
${contactBand("See it with your own team.", "Bring your head, your bursar and a teacher. We will walk through a school week and take your questions.", "Request a demonstration", "schools-demo")}`,
};

const manufacturing = {
  file: "manufacturing.html",
  path: "/manufacturing",
  brand: "manufacturing",
  crumbs: [["/manufacturing", "VIIX Manufacturing"]],
  title: "VIIX Manufacturing | Greater visibility across the production floor",
  description:
    "VIIX Manufacturing is in development: software to coordinate materials, production, quality, resources and delivery. Request a demonstration and help shape it.",
  body: `
${hero([["/manufacturing", "VIIX Manufacturing"]], "Know what the line is doing.", "VIIX Manufacturing is in development. It will bring materials, production, quality, resources and delivery into one view of the factory.", '<a class="button" href="/contact?about=manufacturing-interest">Request a demonstration</a>', "viix_line_manufacturing")}
<section class="section split">
  <h2>We begin on the factory floor.</h2>
  <div class="split-body">
    <p class="lead">Counts, stops, checks, orders and handovers often live on paper.</p>
    <p>By the time the paper reaches the office, the moment to act has passed. We are designing software around the people who keep the line moving, so that a problem on the floor is seen while it can still be fixed.</p>
  </div>
</section>
<section class="section section-pale">
  <div class="section-heading"><h2>What we are designing for</h2><p>These are our areas of focus. The final product will follow what manufacturers tell us.</p></div>
  ${features([
    ["stock", "Materials", "Know what is in the store and what is running low."],
    ["line", "Production", "Follow each line, its count and its target."],
    ["quality", "Quality", "Record a check at the machine, when it happens."],
    ["machine", "Machines and resources", "Plan people, equipment and service time together."],
    ["delivery", "Delivery", "Match what left the gate to what was ordered."],
    ["chart", "Performance", "See where time and material are being lost."],
  ])}
</section>
<section class="section split">
  <h2>Help us get it right.</h2>
  <div class="split-body">
    <p class="lead">We want to spend time with manufacturers before the product is finished.</p>
    <p>If you run a plant, a line or a store, show us how a shift really goes. We will keep you informed as VIIX Manufacturing takes shape. If you need something sooner, we can talk about <a href="/services#custom">custom software</a>.</p>
  </div>
</section>
${contactBand("Show us your factory floor.", "Tell us what you make and where the day gets heavy.", "Request a demonstration", "manufacturing-interest")}`,
};

const service = (id, h, lead, p, list) => `
<section class="service split" id="${id}">
  <h2>${h}</h2>
  <div class="split-body"><p class="lead">${lead}</p><p>${p}</p><ul class="ticks">${list.map((x) => `<li>${icon("check", 22)}<span>${x}</span></li>`).join("")}</ul></div>
</section>`;

const services = {
  file: "services.html",
  path: "/services",
  crumbs: [["/services", "Services"]],
  title: "Custom software, automation and integration | VIIX Solutions",
  description:
    "Custom software development, process automation, systems integration, implementation and support. Subscribe, license, or commission a system built for your organisation.",
  body: `
${hero([["/services", "Services"]], "Your operations. Your requirements. Your software.", "When a ready-made product does not fit, we work with you to design one that does, and to connect it with what you already have.", '<a class="button" href="/contact?about=custom">Discuss your project</a><a class="text-link" href="#ways">Ways to buy</a>', "viix_report_solutions")}
<div class="section service-list">
${service("custom", "Custom software", "Software for organisations whose work does not match anything on the shelf.", "We study how the work is done today, then design and build around it. That can be a single application for one department or a system for the whole organisation.", ["Departmental applications", "Systems for a whole organisation", "Portals for customers, suppliers or members"])}
${service("automation", "Process automation", "The same steps, done the same way, every time.", "We take repetitive tasks and long approval chains and make them run on their own up to the point where a person should decide.", ["Approvals and reminders", "Routine documents and reports", "Handovers between departments"])}
${service("integration", "Systems integration", "Type it once. Use it everywhere.", "We connect your existing applications, databases and operational systems, so information moves between departments without being copied by hand.", ["Connections between existing applications", "Shared records across departments", "Fewer duplicates to correct"])}
${service("support", "Implementation and support", "New software only helps if people use it.", "We stay with you from the first requirements to daily use, and carry on improving the system afterwards.", ["Requirements and planning", "Setup and data migration", "Staff training", "Maintenance and improvement"])}
</div>
<section class="section section-ink" id="how">
  <div class="section-heading"><h2>How a project runs</h2></div>
  ${steps([
    ["Learn", "We watch how the work is done today and agree what needs to change."],
    ["Design", "You see and try the design before we build it."],
    ["Build", "We build in stages, so you can use and correct each part early."],
    ["Hand over", "We train your people. They run it, and they decide what comes next."],
  ])}
</section>
<section class="section" id="ways">
  <div class="section-heading"><h2>Three ways to buy</h2><p>We quote once we understand what you need, so the price reflects your organisation and not a list.</p></div>
  <div class="table-wrap" tabindex="0" role="region" aria-label="Ways to buy compared">
  <table class="compare">
    <thead><tr><td></td><th scope="col">Subscription</th><th scope="col">Licence</th><th scope="col">Custom build</th></tr></thead>
    <tbody>
      <tr><th scope="row">What you get</th><td>One of our industry products, with improvements and support</td><td>Our software under terms arranged for your organisation</td><td>An application or system made for you</td></tr>
      <tr><th scope="row">Suits</th><td>Teams that want to start soon with little to manage</td><td>Organisations with their own infrastructure or deployment rules</td><td>Work that no existing product covers</td></tr>
      <tr><th scope="row">How you pay</th><td>A recurring fee</td><td>As agreed in the licence</td><td>As agreed for the project</td></tr>
      <tr><th scope="row">First step</th><td><a href="/contact?about=schools-demo">Request a demonstration</a></td><td><a href="/contact?about=licence">Ask about licensing</a></td><td><a href="/contact?about=custom">Discuss your project</a></td></tr>
    </tbody>
  </table></div>
</section>
${contactBand("Tell us where it gets heavy.", "A few lines about the work are enough to start. We will reply with questions or a clear next step.", "Discuss your project", "custom")}`,
};

const about = {
  file: "about.html",
  path: "/about",
  crumbs: [["/about", "About"]],
  title: "About VIIX Solutions | Greater leverage",
  description:
    "VIIX Solutions studies how organisations work and builds the software that makes that work simpler, more efficient and more accountable. Meet the team and the idea behind it.",
  body: `
${hero([["/about", "About"]], "Give people greater leverage.", "We study how organisations work, find where complexity slows them down, and build software that makes the work simpler and more accountable.", "", "viix_lift_solutions")}
<section class="section split">
  <h2>Our logo is a lever.</h2>
  <div class="split-body">
    <p class="lead">Some work is too heavy for one person. A lever lets them move it anyway.</p>
    <dl class="lever-key">
      <div><dt><span class="key-circle"></span>The circle</dt><dd>The person, who decides</dd></div>
      <div><dt><span class="key-beam"></span>The beam and base</dt><dd>VIIX</dd></div>
      <div><dt><span class="key-square"></span>The square</dt><dd>The heavy work of an industry</dd></div>
      <div><dt><span class="key-bump"></span>The small bump</dt><dd>The safeguard that keeps the load in place</dd></div>
    </dl>
  </div>
</section>
<section class="section section-pale">
  <div class="section-heading"><h2>What we hold ourselves to</h2></div>
  <ul class="principles principles-light">
    <li><h3>Start with the industry</h3><p>The words on the screen should be the words your people already use.</p></li>
    <li><h3>Keep it simple to use</h3><p>However much a system manages, using it should feel easy.</p></li>
    <li><h3>Connect the departments</h3><p>People work from shared information, with clear responsibilities.</p></li>
    <li><h3>Make work accountable</h3><p>Permissions, approvals and history show what happened and what needs attention.</p></li>
    <li><h3>Keep people in control</h3><p>Our assistant can suggest and prepare. A person decides.</p></li>
    <li><h3>Turn records into insight</h3><p>Everyday information should help you see problems early.</p></li>
  </ul>
</section>
<section class="section section-ink vision">
  <div><h2>Our vision</h2><p>To become a leading provider of industry-specific software, transforming how industries and institutions operate, collaborate and grow.</p></div>
  <div><h2>Our mission</h2><p>To simplify complex operations through purposeful software, intelligent technology and exceptional user experiences.</p></div>
</section>
<section class="section" id="team">
  <div class="section-heading"><h2>The founding team</h2><p>We work with organisations in Nigeria and South Africa, in person and online.</p></div>
  <ul class="team">
    <li><img src="/img/team/ola.jpg" alt="Portrait of Ola" width="640" height="720" loading="lazy"><h3>Ola</h3><p>Chief Technology Officer and Managing Director</p></li>
    <li><img src="/img/team/olu.jpg" alt="Portrait of Olu" width="640" height="720" loading="lazy"><h3>Olu</h3><p>Chief Product Officer and Creative Lead</p></li>
    <li><img src="/img/team/sola.jpg" alt="Portrait of Sola" width="640" height="720" loading="lazy"><h3>Sola</h3><p>Chief Operating Officer and Head of Sales</p></li>
  </ul>
</section>
${contactBand("Let's build a better way to work.", "Whether you want software for your industry or a system of your own, start with a conversation.", "Talk to our team")}`,
};

const OPTIONS = [
  ["schools-demo", "A demonstration of VIIX Schools"],
  ["manufacturing-interest", "A demonstration of VIIX Manufacturing"],
  ["custom", "Custom software, automation or integration"],
  ["licence", "Licensing"],
  ["support", "Support for an existing service"],
  ["other", "Something else"],
];

const contact = {
  file: "contact.html",
  path: "/contact",
  crumbs: [["/contact", "Contact"]],
  title: "Contact VIIX Solutions | Request a demonstration or discuss a project",
  description:
    "Request a demonstration of VIIX Schools or VIIX Manufacturing or discuss a custom project. Reach us in South Africa and Nigeria by phone or email.",
  body: `
${hero([["/contact", "Contact"]], "Talk to our team.", "Explore Schools or Manufacturing, or tell us about a project.", "")}
<section class="section contact-grid">
  <form action="/api/contact" method="post" id="enquiry" class="enquiry-form" data-enquiry-form>
    <div class="enquiry-honeypot" aria-hidden="true"><label for="enquiry-website">Website</label><input id="enquiry-website" name="website" type="text" tabindex="-1" autocomplete="off"></div>
    <div class="field"><label for="enquiry-service">What would you like to talk about?</label>
      <select id="enquiry-service" name="service"><option value="">Choose a subject</option>${OPTIONS.map(([k, t]) => `<option value="${t}" data-key="${k}">${t}</option>`).join("")}</select></div>
    <div class="field-row">
      <div class="field"><label for="enquiry-name">Your name</label><input id="enquiry-name" name="name" type="text" autocomplete="name" required></div>
      <div class="field"><label for="enquiry-email">Your email</label><input id="enquiry-email" name="email" type="email" autocomplete="email" required></div>
    </div>
    <div class="field-row">
      <div class="field"><label for="enquiry-company">School or organisation <span>(optional)</span></label><input id="enquiry-company" name="company" type="text" autocomplete="organization"></div>
      <div class="field"><label for="enquiry-phone">Phone <span>(optional)</span></label><input id="enquiry-phone" name="phone" type="tel" autocomplete="tel"></div>
    </div>
    <div class="field"><label for="enquiry-region">Where are you?</label>
      <select id="enquiry-region" name="region"><option value="global">Choose a region</option><option value="en-ng">Nigeria and West Africa</option><option value="en-za">South Africa and Southern Africa</option><option value="global">Somewhere else</option></select></div>
    <div class="field"><label for="enquiry-message">Your message</label><textarea id="enquiry-message" name="message" rows="5" minlength="10" required aria-describedby="message-hint"></textarea><span class="hint" id="message-hint">Tell us how the work is done today and what you would like to change.</span></div>
    <button class="button button-ink" type="submit">Send enquiry</button>
    <div class="enquiry-status" role="status" aria-live="polite" hidden></div>
    <p class="hint">Demo requests create a VIIX account and send a private access link. Other enquiries do not create an account.</p>
  </form>
  <aside class="contact-details" aria-label="Other ways to reach us">
    <div>${icon("mail", 32)}<h2>Email</h2><a href="mailto:mail@viix.solutions">mail@viix.solutions</a></div>
    <div>${icon("phone", 32)}<h2>South Africa</h2><a href="tel:+27745343074">+27 74 534 3074</a></div>
    <div>${icon("phone", 32)}<h2>Nigeria</h2><a href="tel:+2347077945545">+234 707 794 5545</a></div>
  </aside>
</section>`,
};

const notFound = {
  file: "404.html",
  path: "/404",
  noindex: true,
  title: "Page not found | VIIX Solutions",
  description: "This page does not exist or has moved.",
  body: `
<section class="page-hero"><div class="page-hero-copy"><h1>This page has moved, or never existed.</h1>
<p class="hero-intro">Our website changed when we became a software company. These are good places to start again.</p>
<div class="actions"><a class="button" href="/">Go to the homepage</a><a class="text-link" href="/schools">VIIX Schools</a><a class="text-link" href="/contact">Contact us</a></div></div></section>`,
};

module.exports = { schools, manufacturing, services, about, contact, notFound, hero };
