/* Evidence-led project finder. All rendered structures are authored in index.html templates. */
(() => {
  const form = document.querySelector("#project-finder-form");
  const select = document.querySelector("#project-finder-goal");
  const results = document.querySelector("#project-finder-results");
  const status = document.querySelector("#project-finder-status");
  const registry = window.PORTFOLIO_PROJECTS || {};
  const headingTemplate = document.querySelector("#finder-heading-template");
  const cardTemplate = document.querySelector("#finder-result-template");
  const noteTemplate = document.querySelector("#finder-evidence-template");
  if (!form || !select || !results || !status || !headingTemplate || !cardTemplate || !noteTemplate) return;

  const recommendations = {
    commerce: { title: "E-commerce & shopping", ids: ["flora-fashion", "shopflow", "lumora", "water", "velora"], reason: "These projects document storefront, catalogue, cart, or commerce-management work. Their production capabilities differ, so check each case study." },
    webapp: { title: "Web apps & dashboards", ids: ["codex-app-store", "shopflow", "lumora", "velora"], reason: "These repositories document application, account, administration, or workspace foundations. Some workflows are demos or need production configuration." },
    business: { title: "Brand & presentation websites", ids: ["arkan-real-estate", "doco", "flora-fashion", "water", "athar"], reason: "These examples present a property, restaurant, fashion, streetwear, or architecture concept. Athar's technical implementation is not yet verified." },
    visual: { title: "Visual & interactive experiences", ids: ["roua", "arkan-real-estate", "athar"], reason: "These projects are presented as visual web experiences. Library dependencies do not prove every animation or 3D feature is active in the live site." },
    rtl: { title: "Arabic & RTL interfaces", ids: ["shopflow"], reason: "ShopFlow's repository documentation explicitly identifies an Arabic right-to-left interface." }
  };

  const validGoal = (goal) => Object.prototype.hasOwnProperty.call(recommendations, goal);
  const paramsOnLoad = new URLSearchParams(window.location.search);
  const initialGoal = paramsOnLoad.get("goal");
  if (validGoal(initialGoal)) select.value = initialGoal;

  const updateGoalUrl = (goal) => {
    const url = new URL(window.location.href);
    if (validGoal(goal)) url.searchParams.set("goal", goal);
    else url.searchParams.delete("goal");
    history.replaceState(null, "", url);
  };
  updateGoalUrl(select.value);

  const render = (goal) => {
    const group = recommendations[goal];
    if (!group) {
      results.replaceChildren();
      status.textContent = "Choose a goal to see relevant projects.";
      return;
    }
    const fragment = document.createDocumentFragment();
    const heading = headingTemplate.content.firstElementChild.cloneNode(true);
    heading.textContent = group.title;
    fragment.append(heading);

    let matchedCount = 0;
    group.ids.forEach((id) => {
      const project = registry[id];
      if (!project) return;
      matchedCount += 1;
      const card = cardTemplate.content.firstElementChild.cloneNode(true);
      card.querySelector("[data-project-name]").textContent = project.name;
      card.querySelector("[data-project-summary]").textContent = project.summary || "Open the case study for verified project details.";
      const link = card.querySelector("[data-case-link]");
      link.href = "project.html?id=" + encodeURIComponent(id);
      link.setAttribute("aria-label", "Read the " + project.name + " case study");
      const compare = card.querySelector("[data-compare-id]");
      compare.dataset.compareId = id;
      compare.setAttribute("aria-label", "Add " + project.name + " to comparison");
      fragment.append(card);
    });

    const note = noteTemplate.content.firstElementChild.cloneNode(true);
    note.textContent = group.reason;
    fragment.append(note);
    results.replaceChildren(fragment);
    status.textContent = matchedCount + (matchedCount === 1 ? " relevant project found." : " relevant projects found.") + " Results are based on documented project information.";
  };

  select.addEventListener("change", () => {
    updateGoalUrl(select.value);
    render(select.value);
  });
  form.addEventListener("reset", () => {
    window.requestAnimationFrame(() => {
      updateGoalUrl("");
      render("");
    });
  });
  render(select.value);
})();
