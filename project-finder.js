/* Phase 4 — evidence-led project finder. Matching is local and rule-based; no visitor data leaves the browser. */
(() => {
  const form = document.querySelector("#project-finder-form");
  const select = document.querySelector("#project-finder-goal");
  const results = document.querySelector("#project-finder-results");
  const status = document.querySelector("#project-finder-status");
  const registry = window.PORTFOLIO_PROJECTS || {};
  if (!form || !select || !results || !status) return;

  const recommendations = {
    commerce: {
      title: "E-commerce & shopping",
      ids: ["flora-fashion", "shopflow", "lumora", "water", "velora"],
      reason: "These projects document storefront, catalogue, cart, or commerce-management work. Their production capabilities differ, so check each case study."
    },
    webapp: {
      title: "Web apps & dashboards",
      ids: ["codex-app-store", "shopflow", "lumora", "velora"],
      reason: "These repositories document application, account, administration, or workspace foundations. Some workflows are demos or need production configuration."
    },
    business: {
      title: "Brand & presentation websites",
      ids: ["arkan-real-estate", "doco", "flora-fashion", "water", "athar"],
      reason: "These examples present a property, restaurant, fashion, streetwear, or architecture concept. Athar's technical implementation is not yet verified."
    },
    visual: {
      title: "Visual & interactive experiences",
      ids: ["roua", "arkan-real-estate", "athar"],
      reason: "These projects are presented as visual web experiences. Library dependencies do not prove every animation or 3D feature is active in the live site."
    },
    rtl: {
      title: "Arabic & RTL interfaces",
      ids: ["shopflow"],
      reason: "ShopFlow's repository documentation explicitly identifies an Arabic right-to-left interface."
    }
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

  // Normalize malformed or unsupported shared goal values on first load.
  updateGoalUrl(select.value);

  const render = (goal) => {
    const group = recommendations[goal];
    if (!group) {
      results.replaceChildren();
      status.textContent = "Choose a goal to see relevant projects.";
      return;
    }

    const fragment = document.createDocumentFragment();
    const heading = document.createElement("p");
    heading.className = "finder-match-heading";
    heading.textContent = group.title;
    fragment.append(heading);

    let matchedCount = 0;
    group.ids.forEach((id) => {
      const project = registry[id];
      if (!project) return;
      matchedCount += 1;
      const card = document.createElement("article");
      card.className = "finder-result";
      const title = document.createElement("h4");
      title.textContent = project.name;
      const summary = document.createElement("p");
      summary.textContent = project.summary || "Open the case study for verified project details.";
      const link = document.createElement("a");
      link.href = "project.html?id=" + encodeURIComponent(id);
      link.textContent = "Read case study ↗";
      link.setAttribute("aria-label", "Read the " + project.name + " case study");
      const compare = document.createElement("button");
      compare.type = "button";
      compare.className = "finder-compare-toggle";
      compare.dataset.compareId = id;
      compare.setAttribute("aria-pressed", "false");
      compare.textContent = "Add to comparison";
      card.append(title, summary, link, compare);
      fragment.append(card);
    });

    const note = document.createElement("p");
    note.className = "finder-evidence-note";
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
