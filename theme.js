(() => {
  const root = document.documentElement;
  const key = "karim-portfolio-theme";
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  let saved = null;
  try { saved = localStorage.getItem(key); } catch (_) {}
  const hasChoice = saved === "dark" || saved === "light";
  const apply = (theme) => {
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    document.querySelectorAll(".theme-toggle").forEach((button) => {
      const dark = theme === "dark";
      button.setAttribute("aria-pressed", String(dark));
      button.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
      const icon = button.querySelector(".theme-icon");
      const label = button.querySelector(".theme-label");
      if (icon) icon.textContent = dark ? "☀" : "◐";
      if (label) label.textContent = dark ? "Light mode" : "Dark mode";
    });
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === "dark" ? "#111318" : "#ffffff";
  };
  apply(hasChoice ? saved : (media.matches ? "dark" : "light"));
  document.querySelectorAll(".theme-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      try { localStorage.setItem(key, next); } catch (_) {}
      apply(next);
    });
  });
  if (!hasChoice) {
    const updateFromSystem = (event) => apply(event.matches ? "dark" : "light");
    if (media.addEventListener) media.addEventListener("change", updateFromSystem);
    else if (media.addListener) media.addListener(updateFromSystem);
  }
})();