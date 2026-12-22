/* Shared page loader, reveal-on-scroll, and project image states. */
(() => {
  // Progressive enhancement: content remains visible if scripts or observers are unavailable.
  document.documentElement.classList.add("has-js");
  const loader = document.querySelector(".site-loader");
  let loaderDismissed = false;

  const dismissLoader = () => {
    if (loaderDismissed || !loader) return;
    loaderDismissed = true;
    loader.classList.add("is-hidden");
    window.setTimeout(() => loader.remove(), 650);
  };

  if (loader) {
    if (document.readyState === "complete") {
      window.setTimeout(dismissLoader, 450);
    } else {
      window.addEventListener(
        "load",
        () => window.setTimeout(dismissLoader, 450),
        { once: true }
      );
    }
    window.setTimeout(dismissLoader, 2400);
  }

  const revealNodes = document.querySelectorAll(
    ".reveal, .case-hero, .case-cover, .case-overview, .case-facts, .case-details, .case-next"
  );

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px 100px 0px" }
    );

    revealNodes.forEach((element, index) => {
      if (element.classList.contains("project")) {
        element.style.transitionDelay = (index % 2) * 70 + "ms";
      }
      if (element.matches(".case-hero, .case-cover, .case-overview, .case-facts, .case-details, .case-next")) {
        element.classList.add("case-reveal");
      }
      revealObserver.observe(element);
    });
  } else {
    revealNodes.forEach((element) => element.classList.add("visible"));
  }

  const projectImages = document.querySelectorAll(".project-image img");
  const prepareImage = (image) => {
    const markLoaded = () => {
      image.classList.add("is-loaded");
      image.closest(".project-image")?.classList.add("has-image-loaded");
    };
    const markFailed = () => {
      image.classList.add("image-failed");
      const frame = image.closest(".project-image");
      if (!frame) return;
      frame.classList.add("has-image-failed");
      if (!frame.querySelector(".image-fallback")) {
        const fallback = document.createElement("span");
        fallback.className = "image-fallback";
        fallback.setAttribute("aria-hidden", "true");
        fallback.textContent = "PREVIEW UNAVAILABLE";
        frame.append(fallback);
      }
    };

    if (image.complete) {
      if (image.naturalWidth > 0) markLoaded();
      else markFailed();
      return;
    }

    image.addEventListener("load", async () => {
      try {
        if (image.decode) await image.decode();
      } catch {
        // A decoded image is preferred, but a successful load is still usable.
      }
      markLoaded();
    }, { once: true });
    image.addEventListener("error", markFailed, { once: true });
  };

  if ("IntersectionObserver" in window) {
    const imageObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const image = entry.target;
          prepareImage(image);
          observer.unobserve(image);
        });
      },
      { rootMargin: "220px 0px" }
    );
    projectImages.forEach((image) => imageObserver.observe(image));
  } else {
    projectImages.forEach(prepareImage);
  }

  const caseImage = document.querySelector("#case-image");
  if (caseImage) {
    caseImage.addEventListener("error", () => {
      caseImage.hidden = true;
      const label = document.querySelector("#case-image-label");
      if (label) label.textContent = "PROJECT PREVIEW UNAVAILABLE";
    }, { once: true });
  }
})();
