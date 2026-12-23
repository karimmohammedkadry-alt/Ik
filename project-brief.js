/* Phase 4 — local project brief builder. No network, storage, or visitor tracking. */
(() => {
  const form = document.querySelector("#project-brief-form");
  const output = document.querySelector("#project-brief-output");
  const result = document.querySelector("#project-brief-result");
  const status = document.querySelector("#project-brief-status");
  const copyButton = document.querySelector("#project-brief-copy");
  const contactButton = document.querySelector("#project-brief-contact");
  if (!form || !output || !result || !status || !copyButton || !contactButton) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const type = String(values.get("type") || "").trim();
    const audience = String(values.get("audience") || "").trim();
    const needs = String(values.get("needs") || "").trim();
    const timing = String(values.get("timing") || "").trim();
    result.value = [
      "PROJECT BRIEF",
      "Project type: " + type,
      "Audience: " + (audience || "To be defined"),
      "Goals and requirements: " + needs,
      "Preferred timing: " + (timing || "Not decided yet"),
      "",
      "Prepared with Karim Mohammed's portfolio brief builder."
    ].join("\n");
    output.hidden = false;
    status.textContent = "Brief created. Review it, copy it, or add it to the contact form.";
    output.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "nearest" });
  });

  copyButton.addEventListener("click", async () => {
    if (!result.value) return;
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(result.value);
      status.textContent = "Project brief copied to clipboard.";
    } catch (_) {
      result.focus();
      result.select();
      status.textContent = "Clipboard access is unavailable. The brief is selected so you can copy it manually.";
    }
  });

  contactButton.addEventListener("click", () => {
    const message = document.querySelector('#contact-form textarea[name="message"]');
    const topic = document.querySelector('#contact-form select[name="topic"]');
    if (!message) { status.textContent = "The contact form is unavailable on this page."; return; }
    message.value = result.value;
    if (topic) topic.value = "Website / Frontend project";
    message.dispatchEvent(new Event("input", { bubbles: true }));
    status.textContent = "Brief added to the contact form. Add your name and email before preparing the message.";
    document.querySelector("#contact")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    message.focus({ preventScroll: true });
  });
})();
