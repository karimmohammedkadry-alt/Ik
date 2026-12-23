/* Shared scroll orchestration: progress, restrained hero depth, and active-section state. */
(() => {
  const year = document.querySelector("#year");
  if (year) year.textContent = String(new Date().getFullYear());

  const root = document.documentElement;
  const progress = document.querySelector(".progress");
  const hero = document.querySelector(".hero");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(pointer: fine)");
  let scheduled = false;

  const updateScrollState = () => {
    scheduled = false;
    const maxScroll = Math.max(0, root.scrollHeight - window.innerHeight);
    const percentage = maxScroll
      ? Math.min(1, Math.max(0, window.scrollY / maxScroll))
      : 0;

    if (progress) progress.style.transform = `scaleX(${percentage})`;

    // Keep pointer/touch devices free from scroll-linked hero work.
    if (hero) {
      if (!reducedMotion.matches && finePointer.matches) {
        const distance = Math.max(0, Math.min(window.scrollY, hero.offsetHeight));
        hero.style.setProperty("--hero-scroll-offset", `${(distance * 0.075).toFixed(1)}px`);
      } else {
        hero.style.removeProperty("--hero-scroll-offset");
      }
    }
  };

  const requestScrollUpdate = () => {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(updateScrollState);
  };

  if (progress || hero) {
    window.addEventListener("scroll", requestScrollUpdate, { passive: true });
    window.addEventListener("resize", requestScrollUpdate, { passive: true });
    const watchMediaQuery = (query) => {
      if (query.addEventListener) query.addEventListener("change", requestScrollUpdate);
      else if (query.addListener) query.addListener(requestScrollUpdate);
    };
    watchMediaQuery(reducedMotion);
    watchMediaQuery(finePointer);
    updateScrollState();
  }

  const sectionLinks = [...document.querySelectorAll('.nav a[href^="#"]')];
  const linkedSections = sectionLinks
    .map((link) => ({ link, section: document.querySelector(link.getAttribute("href")) }))
    .filter((item) => item.section);

  if ("IntersectionObserver" in window && linkedSections.length) {
    const activeSectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeItem = linkedSections.find((item) => item.section === entry.target);
        if (!activeItem) return;

        linkedSections.forEach(({ link, section }) => {
          const active = section === entry.target;
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
          section.classList.toggle("is-current-section", active);
        });
      });
    }, { rootMargin: "-28% 0px -58% 0px", threshold: 0 });

    linkedSections.forEach(({ section }) => activeSectionObserver.observe(section));
  }
})();
