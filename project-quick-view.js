/* Accessible quick view. Dialog, cards, facts, tags, and links are authored in index.html. */
(() => {
  const projects = window.PORTFOLIO_PROJECTS || {};
  const cards = [...document.querySelectorAll(".project[data-category]")];
  const dialog = document.querySelector("#project-quick-dialog");
  const title = dialog?.querySelector("#quick-dialog-title");
  const summary = dialog?.querySelector("#quick-dialog-summary");
  const facts = dialog?.querySelector(".quick-dialog-facts");
  const tags = dialog?.querySelector(".quick-dialog-tags");
  const actions = dialog?.querySelector(".quick-dialog-actions");
  const close = dialog?.querySelector(".quick-dialog-close");
  const factTemplate = document.querySelector("#quick-view-fact-template");
  const tagTemplate = document.querySelector("#quick-view-tag-template");
  const actionTemplate = document.querySelector("#quick-view-action-template");
  const buttonTemplate = document.querySelector("#quick-view-button-template");
  if (!cards.length || !dialog || !title || !summary || !facts || !tags || !actions || !close || !factTemplate || !tagTemplate || !actionTemplate || !buttonTemplate) return;

  let lastInvoker = null;
  let focusAfterClose = null;

  const addFact = (label, value) => {
    const item = factTemplate.content.firstElementChild.cloneNode(true);
    item.querySelector("[data-fact-label]").textContent = label;
    item.querySelector("[data-fact-value]").textContent = value || "Not documented";
    facts.append(item);
  };
  const safeExternalUrl = (value) => {
    try {
      const url = new URL(value);
      return ["https:", "http:"].includes(url.protocol) ? url.href : "";
    } catch { return ""; }
  };
  const isRepositoryUrl = (value) => {
    try { return new URL(value).hostname === "github.com"; } catch { return false; }
  };
  const openDialog = (project, trigger) => {
    lastInvoker = trigger;
    focusAfterClose = null;
    title.textContent = project.name;
    summary.textContent = project.summary || "Project overview is not documented.";
    facts.replaceChildren();
    addFact("FRONTEND", project.frontend);
    addFact("BACKEND / DATA", project.backend);
    addFact("PROJECT STATUS", project.status);
    tags.replaceChildren();
    [...(project.languages || []), ...(project.frameworks || [])]
      .filter((item, index, list) => item && !/^(not verified|not documented|source repository needed)$/i.test(String(item).trim()) && list.indexOf(item) === index)
      .slice(0, 12)
      .forEach((item) => {
        const tag = tagTemplate.content.firstElementChild.cloneNode(true);
        tag.textContent = item;
        tag.setAttribute("aria-label", "Find other projects using " + item);
        tag.addEventListener("click", () => {
          const search = document.querySelector("#project-search");
          if (search) {
            search.value = item;
            search.dispatchEvent(new Event("input", { bubbles: true }));
            document.querySelector("#work")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
            focusAfterClose = search;
          }
          dialog.close();
        });
        tags.append(tag);
      });
    actions.replaceChildren();
    const addLink = (label, url) => {
      if (!url) return;
      const link = actionTemplate.content.firstElementChild.cloneNode(true);
      link.href = url;
      link.textContent = label + " ↗";
      actions.append(link);
    };
    const liveUrl = safeExternalUrl(project.live);
    const repoUrl = safeExternalUrl(project.repo);
    addLink(isRepositoryUrl(liveUrl) ? "Open source repository" : "Open live project", liveUrl);
    if (repoUrl && repoUrl !== liveUrl) addLink("Source code", repoUrl);
    dialog.showModal();
    close.focus();
  };

  cards.forEach((card) => {
    const caseLink = card.querySelector('a[href*="project.html?id="]');
    const id = caseLink ? new URL(caseLink.href, location.href).searchParams.get("id") : "";
    const project = projects[id];
    if (!project) return;
    const button = buttonTemplate.content.firstElementChild.cloneNode(true);
    button.setAttribute("aria-label", "Quick view: " + project.name);
    button.addEventListener("click", () => openDialog(project, button));
    card.querySelector(".project-meta")?.append(button);
  });

  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => {
    const target = focusAfterClose || lastInvoker;
    focusAfterClose = null;
    lastInvoker = null;
    target?.focus({ preventScroll: true });
  });
})();
