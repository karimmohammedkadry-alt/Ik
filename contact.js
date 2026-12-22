/* Contact form: prepare an email locally; no backend or message storage. */
(() => {
  const contactForm = document.querySelector("#contact-form");
  if (!contactForm) return;

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const values = new FormData(contactForm);
    const name = String(values.get("name") || "").trim();
    const email = String(values.get("email") || "").trim();
    const topic = String(values.get("topic") || "").trim();
    const message = String(values.get("message") || "").trim();

    const subject = encodeURIComponent("Portfolio enquiry — " + topic);
    const body = encodeURIComponent(
      "Hello Karim,\n\n" +
      message +
      "\n\nFrom: " + name +
      "\nReply email: " + email +
      "\nTopic: " + topic
    );

    const note = document.querySelector("#contact-form-note");
    if (note) {
      note.textContent =
        "If an email app is configured, it should open with your message prepared. Review it and press Send there.";
    }

    window.location.href =
      "mailto:karimmohammedkadry@gmail.com?subject=" + subject + "&body=" + body;
  });
})();
