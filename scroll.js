/* Shared page-level scroll motion, active navigation, and footer year. */
(() => {
  const year = document.querySelector("#year");
  if (year) year.textContent = String(new Date().getFullYear());

  const root = document.documentElement;
  const progress = document.querySelector(".progress");
  const hero = document.querySelector(".hero");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let scheduled = false;

  const updateScrollState = () => {
    scheduled = false;
    const maxScroll = root.scrollHeight - window.innerHeight;
    const percentage = maxScroll > 0
      ? Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100))
      : 0;

    if (progress) {
      progress.style.transform = `scaleX(${percentage / 100})`;
      progress.setAttribute("aria-valuenow", String(Math.round(percentage)));
    }

    if (hero && !reducedMotion.matches) {
      const heroDistance = Math.max(0, Math.min(window.scrollY, hero.offsetHeight));
      hero.style.setProperty("--hero-scroll-offset", `${(heroDistance * 0.1).toFixed(1)}px`);
    }
  };

  const requestScrollUpdate = () => {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(updateScrollState);
  };

  if (progress || hero) {
    window.addEventListener("scroll", requestScrollUpdate, { passive: true });
    window.addEventListener("resize", requestScrollUpdate);
    updateScrollState();
  }

  const sectionLinks = [...document.querySelectorAll('.nav a[href^="#"]')];
  const pageSections = sectionLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && pageSections.length) {
    const activeSectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          sectionLinks.forEach((link) => {
            const active = link.getAttribute("href") === "#" + entry.target.id;
            if (active) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 }
    );
    pageSections.forEach((section) => activeSectionObserver.observe(section));
  }
})();
