/* VIIX on the website: prepared answers, matched in the browser. Nothing typed here is sent or saved. */
(() => {
  "use strict";
  const data = window.VIIXAnswers;
  if (!data) return;

  const MARK = `<svg class="vix-mark" viewBox="-92 -90 156 142" aria-hidden="true" focusable="false">
    <path d="M-20 38L34 38L20 -8L7.285 -8L-7.091 -4.416Z"/>
    <g class="vix-beam"><path d="M-19.3 -18L-19.3 -14L-37.041 -14A19.3 19.3 0 0 1 -62.959 -14L-70 -14L-70 0L43 0L43 -14L-9.8 -14L-9.8 -18Z"/><path d="M42 -65.8L42 -18.8L-5 -18.8L-5 -65.8Z"/><circle cx="-50" cy="-28.3" r="14.5"/></g></svg>`;

  const root = document.createElement("div");
  root.className = "vix";
  root.innerHTML = `
    <section class="vix-panel" id="vix-panel" role="dialog" aria-labelledby="vix-title" hidden>
      <div class="vix-head"><span class="vix-tile">${MARK}</span><div><h2 id="vix-title">VIIX</h2><p>Prepared answers, not AI</p></div>
        <button type="button" class="vix-close">Close</button></div>
      <div class="vix-talk" role="log" aria-live="polite" tabindex="0" aria-label="Conversation with VIIX"></div>
      <form class="vix-form"><label for="vix-input">Ask a question</label>
        <div><input id="vix-input" type="text" maxlength="200" autocomplete="off" enterkeyhint="send"><button type="submit">Ask</button></div>
        <p>Your questions stay in this browser. Please don't type personal details.</p></form>
    </section>
    <button type="button" class="vix-launch" aria-expanded="false" aria-controls="vix-panel"><span class="vix-tile">${MARK}</span><span>Ask VIIX</span></button>`;
  document.body.append(root);

  const panel = root.querySelector(".vix-panel");
  const talk = root.querySelector(".vix-talk");
  const input = root.querySelector("#vix-input");
  const launch = root.querySelector(".vix-launch");
  const beam = panel.querySelector(".vix-beam");

  // The one VIIX movement: it lifts the load when it answers.
  function lift() {
    beam.classList.remove("lifting");
    beam.getBoundingClientRect();
    beam.classList.add("lifting");
  }

  function questions(ids) {
    const list = document.createElement("div");
    list.className = "vix-questions";
    ids.map(data.byId).forEach((answer) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = answer.ask;
      button.addEventListener("click", () => {
        reply(answer.ask, answer);
        input.focus({ preventScroll: true });
      });
      list.append(button);
    });
    return list;
  }

  function say(answer) {
    const bubble = document.createElement("div");
    bubble.className = "vix-bubble";
    answer.text.forEach((line) => {
      const p = document.createElement("p");
      p.textContent = line;
      bubble.append(p);
    });
    answer.links.forEach((link) => {
      const a = document.createElement("a");
      a.href = link.href;
      a.textContent = link.label;
      a.addEventListener("click", () => {
        if (new URL(a.href).pathname === location.pathname) setOpen(false);
      });
      bubble.append(a);
    });
    talk.append(bubble, questions(answer.next));
    lift();
    return bubble;
  }

  function reply(question, answer) {
    talk.querySelectorAll(".vix-questions").forEach((old) => old.remove());
    const mine = document.createElement("p");
    mine.className = "vix-bubble vix-mine";
    mine.textContent = question; // text only, so typed markup is never run
    talk.append(mine);
    say(answer);
    talk.scrollTop = mine.offsetTop - 16;
  }

  function setOpen(open) {
    panel.hidden = !open;
    root.classList.toggle("is-open", open);
    launch.setAttribute("aria-expanded", String(open));
    if (open) {
      if (!talk.childElementCount)
        say({
          text: ["What would you like lifted? Ask me about our software, or pick a question."],
          links: [],
          next: data.starters[location.pathname.replace(/(.)\/$/, "$1")] || data.starters["/"],
        });
      input.focus({ preventScroll: true });
    }
  }

  launch.addEventListener("click", () => setOpen(true));
  panel.querySelector(".vix-close").addEventListener("click", () => {
    setOpen(false);
    launch.focus();
  });
  panel.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    event.stopPropagation();
    setOpen(false);
    launch.focus();
  });
  root.querySelector("form").addEventListener("submit", (event) => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question) return;
    input.value = "";
    reply(question, data.find(question));
  });
})();
