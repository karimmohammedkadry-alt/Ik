/* Shared accessible navigation for the main page and case-study pages. */
(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (!menuButton || !nav) return;

  const setMenu = (open, { restoreFocus = false } = {}) => {
    nav.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");

    if (open) {
      const firstLink = nav.querySelector("a, button");
      if (firstLink && window.matchMedia("(max-width: 820px)").matches) {
        firstLink.focus();
      }
    } else if (restoreFocus) {
      menuButton.focus();
    }
  };

  menuButton.addEventListener("click", () => {
    setMenu(menuButton.getAttribute("aria-expanded") !== "true");
  });

  nav.querySelectorAll("a, button").forEach((control) => {
    control.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("click", (event) => {
    if (
      nav.classList.contains("open") &&
      !nav.contains(event.target) &&
      !menuButton.contains(event.target)
    ) {
      setMenu(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      setMenu(false, { restoreFocus: true });
    }
  });
})();
