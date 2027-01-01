/* Menu, homepage lever and enquiry form. Pages work without this file. */
(() => {
  "use strict";
  document.documentElement.classList.add("js");

  // Menu
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#site-nav");
  const narrow = window.matchMedia("(max-width: 1120px)");
  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Close" : "Menu";
    nav.classList.toggle("is-open", open);
  }
  function syncMenu() {
    toggle.hidden = !narrow.matches;
    setMenu(false);
  }
  toggle.addEventListener("click", () =>
    setMenu(toggle.getAttribute("aria-expanded") !== "true"),
  );
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      toggle.focus();
    }
  });
  narrow.addEventListener("change", syncMenu);
  syncMenu();

  // Lever: choosing an industry changes the load, and VIIX lifts it.
  const lever = document.querySelector("[data-lever]");
  if (lever) {
    const captions = {
      solutions: "The records, approvals, payments and reports that every organisation has to carry.",
      schools: "Fees, registers, marks, reports and messages home. The work around the teaching.",
      manufacturing: "Materials, counts, stops, quality checks and deliveries. The work around the line.",
    };
    const beam = lever.querySelector(".lever-beam");
    const caption = lever.querySelector(".lever-caption");
    const choices = lever.querySelector(".lever-choices");
    const lift = () => {
      beam.classList.remove("lifting");
      beam.getBoundingClientRect(); // restart the animation
      beam.classList.add("lifting");
    };
    choices.hidden = false;
    choices.addEventListener("click", (event) => {
      const button = event.target.closest("button");
      if (!button) return;
      choices
        .querySelectorAll("button")
        .forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
      lever.dataset.load = button.dataset.choice;
      caption.textContent = captions[button.dataset.choice];
      lift();
    });
    lift();
  }

  // Contact page: links such as /contact?about=custom choose the subject.
  const about = new URLSearchParams(location.search).get("about");
  const subject = document.querySelector("#enquiry-service");
  if (about && subject) {
    const match = [...subject.options].find((option) => option.dataset.key === about);
    if (match) match.selected = true;
  }

  function syncDemo() {
    if (!subject) return;
    const demo = ['A demonstration of VIIX Schools','A demonstration of VIIX Manufacturing'].includes(subject.value);
    const field = document.querySelector('#enquiry-message');
    field.required = !demo;
    field.closest('.field').hidden = demo;
    field.disabled = demo;
    subject.form.querySelector('[type="submit"]').textContent = demo ? 'Request a demonstration' : 'Send enquiry';
  }
  subject?.addEventListener('change',syncDemo);
  syncDemo();
  function ensureStatus(form) {
    let status = form.querySelector(".enquiry-status");
    if (!status) {
      status = document.createElement("div");
      status.className = "enquiry-status";
      status.setAttribute("role", "status");
      status.setAttribute("aria-live", "polite");
      status.hidden = true;
      form.appendChild(status);
    }
    return status;
  }

  function setStatus(form, type, message) {
    const status = ensureStatus(form);
    status.hidden = !message;
    status.className = `enquiry-status${type ? ` enquiry-status--${type}` : ""}`;
    status.textContent = message || "";
  }

  function fieldValue(form, name) {
    const field = form.elements.namedItem(name);
    if (!field) return "";
    return String(field.value || "").trim();
  }

  function markInvalid(form, fields) {
    form.querySelectorAll("[aria-invalid]").forEach((el) => {
      el.removeAttribute("aria-invalid");
    });
    (fields || []).forEach((name) => {
      const field = form.elements.namedItem(name);
      if (field && "setAttribute" in field) {
        field.setAttribute("aria-invalid", "true");
      }
    });
  }

  document.querySelectorAll("form[data-enquiry-form]").forEach((form) => {
    const openedAt = Date.now();
    let inFlight = false;
    let lastPayloadKey = "";
    let lastPayloadAt = 0;

    form.setAttribute("novalidate", "");
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (inFlight) return;

      const submitButton = form.querySelector('[type="submit"]');
      const region = fieldValue(form, "region") || "global";
      const payload = {
        name: fieldValue(form, "name"),
        email: fieldValue(form, "email"),
        phone: fieldValue(form, "phone"),
        company: fieldValue(form, "company"),
        service: fieldValue(form, "service"),
        message: subject?.form?.querySelector("#enquiry-message")?.disabled ? "" : fieldValue(form, "message"),
        website: fieldValue(form, "website"),
        region,
        elapsedMs: Date.now() - openedAt,
        submissionId:
          (typeof crypto !== "undefined" && crypto.randomUUID
            ? crypto.randomUUID()
            : `sub-${Date.now()}-${Math.random().toString(16).slice(2)}`),
      };

      if (!form.checkValidity()) {
        form.reportValidity();
        setStatus(form, "error", "Please complete the highlighted fields.");
        return;
      }

      const payloadKey = `${payload.email}|${payload.service}|${payload.message}|${payload.region}`;
      if (
        payloadKey === lastPayloadKey &&
        Date.now() - lastPayloadAt < 60_000
      ) {
        setStatus(
          form,
          "error",
          "This enquiry was already submitted. Please wait before sending again.",
        );
        return;
      }

      inFlight = true;
      markInvalid(form, []);
      setStatus(form, "pending", "Sending your enquiry…");
      if (submitButton) {
        submitButton.disabled = true;
        submitButton.setAttribute("aria-busy", "true");
      }

      try {
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const result = await response.json().catch(() => ({}));

        if (!response.ok || !result.ok) {
          markInvalid(form, result.fields);
          setStatus(
            form,
            "error",
            result.error ||
              "We could not send your enquiry. Please try again or email mail@viix.solutions.",
          );
          return;
        }

        lastPayloadKey = payloadKey;
        lastPayloadAt = Date.now();
        form.reset(); syncDemo();
        setStatus(
          form,
          "success",
          result.message || "Thank you. Your enquiry has been sent.",
        );
      } catch {
        setStatus(
          form,
          "error",
          "Network error. Please try again or email mail@viix.solutions.",
        );
      } finally {
        inFlight = false;
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.removeAttribute("aria-busy");
        }
      }
    });
  });
})();
