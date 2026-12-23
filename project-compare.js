/* Phase 4 — compare up to three projects using documented registry fields. */
(() => {
  const results = document.querySelector("#project-finder-results");
  const panel = document.querySelector("#project-comparison");
  const status = document.querySelector("#project-comparison-status");
  const tableHost = document.querySelector("#project-comparison-table");
  const registry = window.PORTFOLIO_PROJECTS || {};
  if (!results || !panel || !status || !tableHost) return;

  const selected = new Set();
  const fields = [
    ["Project type", "type"],
    ["Frontend", "frontend"],
    ["Backend", "backend"],
    ["Documented status", "status"]
  ];

  const renderComparison = () => {
    panel.hidden = selected.size === 0;
    if (!selected.size) {
      status.textContent = "Choose up to three projects from the recommendations above.";
      tableHost.replaceChildren();
      return;
    }

    status.textContent = selected.size + " of 3 projects selected.";
    const table = document.createElement("table");
    table.className = "finder-comparison-grid";
    const head = document.createElement("thead");
    const headRow = document.createElement("tr");
    const corner = document.createElement("th");
    corner.scope = "col";
    corner.textContent = "Compare";
    headRow.append(corner);

    const projects = Array.from(selected).map((id) => [id, registry[id]]).filter((entry) => entry[1]);
    projects.forEach(([, project]) => {
      const th = document.createElement("th");
      th.scope = "col";
      th.textContent = project.name;
      headRow.append(th);
    });
    head.append(headRow);
    table.append(head);

    const body = document.createElement("tbody");
    fields.forEach(([label, key]) => {
      const row = document.createElement("tr");
      const heading = document.createElement("th");
      heading.scope = "row";
      heading.textContent = label;
      row.append(heading);
      projects.forEach(([, project]) => {
        const cell = document.createElement("td");
        cell.textContent = project[key] || "Not documented";
        row.append(cell);
      });
      body.append(row);
    });
    table.append(body);
    tableHost.replaceChildren(table);
  };

  const syncButtons = () => {
    results.querySelectorAll("[data-compare-id]").forEach((button) => {
      const isSelected = selected.has(button.dataset.compareId);
      button.setAttribute("aria-pressed", String(isSelected));
      const nextLabel = isSelected ? "Remove from comparison" : "Add to comparison";
      if (button.textContent !== nextLabel) button.textContent = nextLabel;
      button.disabled = !isSelected && selected.size >= 3;
    });
  };

  results.addEventListener("click", (event) => {
    const button = event.target.closest("[data-compare-id]");
    if (!button || !results.contains(button)) return;
    const id = button.dataset.compareId;
    if (!registry[id]) return;

    if (selected.has(id)) {
      selected.delete(id);
    } else if (selected.size < 3) {
      selected.add(id);
    } else {
      status.textContent = "You can compare up to three projects at a time. Remove one to add another.";
      panel.hidden = false;
      return;
    }
    renderComparison();
    syncButtons();
  });

  const observer = new MutationObserver(syncButtons);
  observer.observe(results, { childList: true, subtree: true });
  renderComparison();
})();
