/* Project discovery: category filtering, text search, and stable sorting. */
(() => {
  const filterButtons = [...document.querySelectorAll(".filter-btn")];
  const projectGrid = document.querySelector("#project-grid");
  const projectSearch = document.querySelector("#project-search");
  const projectSort = document.querySelector("#project-sort");
  const resultCount = document.querySelector("#project-result-count");
  const projectCards = [...document.querySelectorAll(".project[data-category]")];
  if (!projectGrid || !projectCards.length) return;

  const originalOrder = new Map(projectCards.map((card, index) => [card, index]));
  let activeFilter = "all";
  let emptyState = null;
  const urlParams = new URLSearchParams(location.search);
  const requestedFilter = urlParams.get("category");
  if (requestedFilter && filterButtons.some((button) => button.dataset.filter === requestedFilter)) {
    activeFilter = requestedFilter;
  }
  if (projectSearch) projectSearch.value = urlParams.get("q") || "";
  if (projectSort && ["featured", "az", "za"].includes(urlParams.get("sort"))) {
    projectSort.value = urlParams.get("sort");
  }

  const normalizeSearch = (value) =>
    String(value)
      .toLocaleLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();

  const projectRegistry = window.PORTFOLIO_PROJECTS || {};
  const searchIndex = new Map(projectCards.map((card) => {
    const caseLink = card.querySelector('a[href*="project.html?id="]');
    const projectId = caseLink
      ? new URL(caseLink.href, location.href).searchParams.get("id")
      : "";
    const project = projectRegistry[projectId] || {};
    const searchableDetails = [
      project.name, project.summary, project.type, project.frontend,
      project.backend, project.status, ...(project.languages || []),
      ...(project.frameworks || []), ...(project.tools || []),
      ...(project.features || [])
    ].filter((value)=>value&&!/^(not verified|not documented|source repository needed)$/i.test(String(value).trim())).join(" ");
    return [card, normalizeSearch(card.textContent + " " + searchableDetails)];
  }));

  const syncFilterButtons = () => {
    filterButtons.forEach((button) => {
      const active = button.dataset.filter === activeFilter;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  };

  const clearDiscovery = () => {
    if (projectSearch) projectSearch.value = "";
    activeFilter = "all";
    if (projectSort) projectSort.value = "featured";
    syncFilterButtons();
    updateProjects();
    projectSearch?.focus();
  };

  const updateProjects = () => {
    const query = normalizeSearch(projectSearch?.value || "");
    const searchTerms = query.split(/\s+/).filter(Boolean);
    const visibleCards = projectCards.filter((card) => {
      const matchesCategory =
        activeFilter === "all" || card.dataset.category === activeFilter;
      const indexedText = searchIndex.get(card) || normalizeSearch(card.textContent);
      const matchesText =
        !searchTerms.length || searchTerms.every((term) => indexedText.includes(term));

      card.hidden = !(matchesCategory && matchesText);
      return !card.hidden;
    });

    const sort = projectSort?.value || "featured";
    const shareableUrl = new URL(location.href);
    if (query) shareableUrl.searchParams.set("q", projectSearch.value.trim());
    else shareableUrl.searchParams.delete("q");
    if (activeFilter !== "all") shareableUrl.searchParams.set("category", activeFilter);
    else shareableUrl.searchParams.delete("category");
    if (sort !== "featured") shareableUrl.searchParams.set("sort", sort);
    else shareableUrl.searchParams.delete("sort");
    history.replaceState(null, "", shareableUrl);
    const orderedCards = [...projectCards].sort((a, b) => {
      const nameA = a.querySelector("h3")?.textContent.trim() || "";
      const nameB = b.querySelector("h3")?.textContent.trim() || "";

      if (sort === "az") return nameA.localeCompare(nameB);
      if (sort === "za") return nameB.localeCompare(nameA);
      return originalOrder.get(a) - originalOrder.get(b);
    });

    orderedCards.forEach((card) => projectGrid.append(card));

    if (resultCount) {
      resultCount.textContent =
        "Showing " + visibleCards.length + " of " + projectCards.length + " projects";
    }

    if (visibleCards.length === 0) {
      if (!emptyState) {
        emptyState = document.createElement("div");
        emptyState.className = "project-empty";
        const title = document.createElement("strong");
        title.textContent = "No projects found";
        const message = document.createElement("span");
        message.textContent = "Try another search or reset the filters.";
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = "Clear search & filters";
        button.addEventListener("click", clearDiscovery);
        emptyState.append(title, message, button);
      }
      projectGrid.append(emptyState);
    } else if (emptyState) {
      emptyState.remove();
      emptyState = null;
    }
  };

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter || "all";
      syncFilterButtons();
      updateProjects();
    });
  });

  projectSearch?.addEventListener("input", updateProjects);
  projectSort?.addEventListener("change", updateProjects);
  updateProjects();
})();
