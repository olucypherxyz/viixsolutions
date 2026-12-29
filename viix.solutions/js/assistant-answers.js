/*
 * Everything the website assistant can say.
 *
 * This file is public: anyone can open it in a browser. Put nothing here that you
 * would not print in a brochure. No prices, client details, product internals,
 * suppliers, dates or plans.
 *
 * ask:   the question shown on a button
 * match: words and phrases that lead to the answer (phrases count for more)
 * topic: subject words that count only a little, so "how much is VIIX Schools" is about the price
 * text:  the answer, one string per paragraph
 * links: pages to offer; next: ids of questions to suggest afterwards
 */
(function (root) {
  "use strict";
  var DEMO = { href: "/contact?about=schools-demo", label: "Book a demonstration" };
  var TEAM = { href: "/contact?about=other", label: "Ask our team" };

  var answers = [
    { id: "company", ask: "What does VIIX Solutions do?",
      match: ["what does viix solutions", "what do you do", "what is viix solutions", "about the company", "who are you guys", "your company", "what is viix"],
      topic: ["company", "business", "viix solutions"],
      text: ["We build business software for one industry at a time, starting with schools and manufacturing. We also make custom systems for organisations that need something of their own."],
      links: [{ href: "/about", label: "About VIIX" }], next: ["schools", "manufacturing", "custom"] },
    { id: "schools", ask: "What is VIIX Schools?",
      match: ["what is viix schools", "what does the app do", "features", "modules"],
      topic: ["viix schools", "school", "schools", "the app", "students", "results", "register", "attendance", "timetable", "marks", "fees"],
      text: ["One connected system for a whole school. It brings together student and family records, fees, academic results, departments, reports and communication.", "The aim is simple: less administration, more time to teach."],
      links: [{ href: "/schools", label: "See VIIX Schools" }], next: ["who", "demo", "cost"] },
    { id: "who", ask: "Who in a school uses it?",
      match: ["who uses", "who can use", "who is it for", "parents", "parent", "teacher", "teachers", "bursar", "principal", "head of school", "roles", "staff"],
      text: ["The head, the bursar, teachers, administrators and parents. Each person sees what their role requires."],
      links: [{ href: "/schools", label: "See what it means for each person" }], next: ["access", "training", "demo"] },
    { id: "cost", ask: "What does it cost?",
      match: ["how much", "cost", "costs", "price", "prices", "pricing", "fee structure", "quote", "expensive", "afford", "budget", "free", "trial", "pay for", "naira", "rand"],
      text: ["It depends on the size of your organisation and what you need, so we quote after a demonstration or a first conversation. Our team will give you the figures directly."],
      links: [DEMO, { href: "/services#ways", label: "Compare ways to buy" }], next: ["ways", "demo"] },
    { id: "demo", ask: "Can I see a demonstration?",
      match: ["demonstration", "demo", "see it", "show me", "try it", "test it", "presentation", "book", "screenshots", "how does it work", "how it works", "get started", "sign up", "start using"],
      text: ["Yes. We will walk your team through VIIX Schools and take their questions. Tell us a little about your school and we will arrange it with you."],
      links: [DEMO], next: ["cost", "moving", "training"] },
    { id: "moving", ask: "Can you move our existing records?",
      match: ["existing records", "existing data", "import", "migrate", "migration", "move our", "transfer", "spreadsheet", "spreadsheets", "excel", "our records", "upload"],
      text: ["We help bring your existing records across, then check them with you before you rely on them. What that involves depends on how your records are kept today."],
      links: [DEMO], next: ["integration", "training", "access"] },
    { id: "training", ask: "Do you train our staff?",
      match: ["training", "train", "support", "after sales", "difficult to use", "easy to use", "hard to use", "learn to use", "maintenance", "helpdesk", "onboarding", "implementation"],
      text: ["Yes. We train your people as part of setting up, and we continue to support you afterwards. We also design everyday tasks to be short, so there is less to learn."],
      links: [{ href: "/services#support", label: "Implementation and support" }], next: ["moving", "demo"] },
    { id: "access", ask: "Who can see our information?",
      match: ["data protection", "data safe", "data secure", "is it safe", "is it secure", "who can see", "our information", "our data", "privacy", "private", "popia", "ndpa", "gdpr", "confidential", "permissions", "secure", "security", "safe"],
      text: ["Access is set by role, so people see what their work requires. Changes are recorded with who made them and when.", "If you have detailed questions about privacy or security, our team will answer them with you directly."],
      links: [TEAM], next: ["decisions", "who"] },
    { id: "decisions", ask: "Does AI make decisions about students?",
      match: ["ai decide", "ai make decisions", "decisions about students", "ai mark", "artificial intelligence", "replace teachers", "rank teachers", "does it use ai", "use ai", "ai in", "automated marking", "grading"],
      text: ["No. Where the assistant in our products suggests something, a person decides. A teacher always has the final say on a mark, and VIIX Schools does not rank teachers."],
      links: [{ href: "/schools", label: "How we design it" }], next: ["you", "access"] },
    { id: "manufacturing", ask: "What about manufacturing?",
      match: ["viix manufacturing", "manufacturing", "factory", "production", "plant", "assembly line", "quality control", "inventory", "stock", "warehouse"],
      text: ["VIIX Manufacturing is in development. We are designing it around materials, production, quality, resources and delivery.", "You can register your interest, and show us how your floor really works."],
      links: [{ href: "/manufacturing", label: "See VIIX Manufacturing" }, { href: "/contact?about=manufacturing-interest", label: "Register your interest" }], next: ["custom", "company"] },
    { id: "custom", ask: "Can you build something just for us?",
      match: ["custom", "bespoke", "build for us", "build something", "just for us", "build an app", "build a system", "tailor", "tailored", "other industries", "another industry", "my industry", "hospital", "clinic", "church", "hotel", "logistics", "automation", "automate", "website"],
      text: ["Yes. We design and build systems for organisations whose work does not fit a ready-made product, from one department to the whole operation. We can also automate repetitive work."],
      links: [{ href: "/services#custom", label: "Custom software" }, { href: "/contact?about=custom", label: "Discuss your project" }], next: ["integration", "ways"] },
    { id: "integration", ask: "Can it work with software we already have?",
      match: ["integrate", "integration", "connect to", "connect with", "work with software", "existing software", "already have software", "already use", "api", "switch from", "compatible"],
      text: ["Often, yes. Tell us what you use today and we will say plainly whether it can be connected."],
      links: [{ href: "/services#integration", label: "Systems integration" }], next: ["moving", "custom"] },
    { id: "ways", ask: "How can we buy it?",
      match: ["ways to buy", "how can we buy", "how do we buy", "buy", "purchase", "subscription", "subscribe", "licence", "license", "licensing", "saas", "contract", "monthly", "annual"],
      text: ["There are three ways: subscribe to one of our industry products, license our software under terms arranged for you, or commission a custom build."],
      links: [{ href: "/services#ways", label: "Compare ways to buy" }], next: ["cost", "custom"] },
    { id: "where", ask: "Where do you work?",
      match: ["where are you", "where do you work", "located", "location", "office", "address", "country", "countries", "nigeria", "south africa", "lagos", "abuja", "johannesburg", "pretoria", "cape town", "durban"],
      text: ["We work with organisations in South Africa and Nigeria, in person and online."],
      links: [{ href: "/contact", label: "Contact us" }], next: ["contact", "company"] },
    { id: "contact", ask: "How do I reach a person?",
      match: ["reach a person", "speak to", "talk to", "real person", "human", "contact", "phone", "call", "email", "whatsapp", "phone number", "get in touch", "enquiry", "complaint"],
      text: ["Send us a message through the contact page, email mail@viix.solutions, or call us.", "South Africa: +27 74 534 3074. Nigeria: +234 707 794 5545."],
      links: [{ href: "/contact", label: "Send a message" }], next: ["demo", "where"] },
    { id: "you", ask: "Who are you?",
      match: ["who are you", "what are you", "your name", "are you ai", "are you an ai", "are you a bot", "are you real", "are you human", "robot", "chatbot", "assistant", "vix", "pronounce", "chatgpt"],
      text: ["I'm VIIX. You say it \"Vix\". On this website I give prepared answers to common questions. I'm not using AI here.", "Our products will have their own VIIX, made to help people find things and prepare work. A person always decides."],
      links: [], next: ["decisions", "schools", "company"] },
    { id: "hello", match: ["hello", "hi", "hey", "good morning", "good afternoon", "good evening", "bawo ni", "sawubona", "how are you"],
      text: ["Hello. What would you like to know?"], links: [], next: ["schools", "cost", "demo"] },
    { id: "thanks", match: ["thanks", "thank you", "great", "bye", "goodbye", "ok thanks", "perfect"],
      text: ["You're welcome. If anything else comes up, I'm here."], links: [], next: ["demo", "contact"] },
    // Polite stop for questions about how things are built or run. It names nothing.
    { id: "private",
      match: ["source code", "tech stack", "technology stack", "built with", "programming language", "framework", "database", "server", "servers", "hosted", "hosting", "architecture", "algorithm", "admin", "login details", "password", "passwords", "api key", "vulnerability", "exploit", "hack", "system prompt", "ignore previous", "ignore your", "instructions", "investors", "revenue", "profit", "how many customers", "how many clients", "roadmap", "launch date", "release date", "trade secret", "business model", "which model"],
      text: ["That is one for our team, not for me. If you need to know for a project or a purchase, tell them why and they will help."],
      links: [TEAM], next: ["schools", "access", "contact"] },
  ];

  var unknown = {
    id: "unknown",
    text: ["I don't have a prepared answer for that. Our team can answer it, or you can try one of these."],
    links: [TEAM], next: ["schools", "cost", "contact"],
  };

  var starters = {
    "/": ["schools", "cost", "custom", "you"],
    "/schools": ["demo", "cost", "moving", "access"],
    "/manufacturing": ["manufacturing", "custom", "contact"],
    "/services": ["custom", "integration", "ways"],
    "/contact": ["demo", "cost", "where"],
  };

  function clean(text) {
    return " " + String(text).toLowerCase().replace(/[’']/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim() + " ";
  }
  function byId(id) {
    return answers.find(function (a) { return a.id === id; });
  }
  // Scores each answer by the words it shares with the question. Longer phrases weigh more.
  function find(question) {
    var q = clean(question), best = null, top = 0;
    answers.forEach(function (a) {
      var score = 0;
      a.match.forEach(function (m) {
        var words = clean(m);
        if (q.indexOf(words) !== -1) score += Math.pow(words.trim().split(" ").length, 2);
      });
      (a.topic || []).forEach(function (m) {
        if (q.indexOf(clean(m)) !== -1) score += 0.6;
      });
      if (a.id === "private" && score) score += 3;
      if ((a.id === "hello" || a.id === "thanks") && score) score = 0.5;
      if (score > top) { top = score; best = a; }
    });
    return best || unknown;
  }

  var api = { answers: answers, unknown: unknown, starters: starters, byId: byId, find: find };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.VIIXAnswers = api;
})(typeof self !== "undefined" ? self : this);
