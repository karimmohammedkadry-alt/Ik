/* Compare up to three recommended projects. Table structure lives in index.html templates. */
(() => {
  const results = document.querySelector("#project-finder-results");
  const panel = document.querySelector("#project-comparison");
  const status = document.querySelector("#project-comparison-status");
  const finderStatus = document.querySelector("#project-finder-status");
  const tableHost = document.querySelector("#project-comparison-table");
  const tableTemplate = document.querySelector("#comparison-table-template");
  const headingTemplate = document.querySelector("#comparison-project-heading-template");
  const rowTemplate = document.querySelector("#comparison-row-template");
  const cellTemplate = document.querySelector("#comparison-cell-template");
  const registry = window.PORTFOLIO_PROJECTS || {};
  if (!results || !panel || !status || !tableHost || !tableTemplate || !headingTemplate || !rowTemplate || !cellTemplate) return;

  const selected = new Set();
  const initialParams = new URLSearchParams(window.location.search);
  const requestedIds = (initialParams.get("compare") || "").split(",").filter(Boolean);
  const allowedIds = new Set(Array.from(results.querySelectorAll("[data-compare-id]")).map((button) => button.dataset.compareId));
  requestedIds.forEach((id) => { if (allowedIds.has(id) && registry[id] && selected.size < 3) selected.add(id); });

  const syncShareUrl = () => {
    const url = new URL(window.location.href);
    if (selected.size) url.searchParams.set("compare", Array.from(selected).join(","));
    else url.searchParams.delete("compare");
    history.replaceState(null, "", url);
  };
  const fields = [["Project type", "type"], ["Frontend", "frontend"], ["Backend", "backend"], ["Documented status", "status"]];

  const renderComparison = () => {
    panel.hidden = selected.size === 0;
    if (!selected.size) {
      status.textContent = "Choose up to three projects from the recommendations above.";
      tableHost.replaceChildren();
      return;
    }
    status.textContent = selected.size + " of 3 projects selected.";
    const table = tableTemplate.content.firstElementChild.cloneNode(true);
    const headingRow = table.querySelector("thead tr");
    const body = table.querySelector("tbody");
    const projects = Array.from(selected).map((id) => [id, registry[id]]).filter((entry) => entry[1]);

    projects.forEach(([id, project]) => {
      const heading = headingTemplate.content.firstElementChild.cloneNode(true);
      heading.querySelector("[data-project-name]").textContent = project.name;
      const remove = heading.querySelector("[data-remove-compare-id]");
      remove.dataset.removeCompareId = id;
      remove.setAttribute("aria-label", "Remove " + project.name + " from comparison");
      headingRow.append(heading);
    });

    fields.forEach(([label, key]) => {
      const row = rowTemplate.content.firstElementChild.cloneNode(true);
      row.querySelector("th").textContent = label;
      projects.forEach(([, project]) => {
        const cell = cellTemplate.content.firstElementChild.cloneNode(true);
        cell.textContent = project[key] || "Not documented";
        row.append(cell);
      });
      body.append(row);
    });
    tableHost.replaceChildren(table);
  };

  const syncButtons = () => {
    results.querySelectorAll("[data-compare-id]").forEach((button) => {
      const isSelected = selected.has(button.dataset.compareId);
      button.setAttribute("aria-pressed", String(isSelected));
      const nextLabel = isSelected ? "Remove from comparison" : "Add to comparison";
      if (button.textContent !== nextLabel) button.textContent = nextLabel;
      button.setAttribute("aria-label", (isSelected ? "Remove " : "Add ") + (registry[button.dataset.compareId]?.name || "project") + " " + (isSelected ? "from" : "to") + " comparison");
      button.disabled = !isSelected && selected.size >= 3;
    });
  };

  results.addEventListener("click", (event) => {
    const button = event.target.closest("[data-compare-id]");
    if (!button || !results.contains(button)) return;
    const id = button.dataset.compareId;
    if (!registry[id]) return;
    const projectName = registry[id].name || "Project";
    let announcement = "";
    if (selected.has(id)) {
      selected.delete(id);
      announcement = projectName + " removed from comparison.";
    } else if (selected.size < 3) {
      selected.add(id);
      announcement = projectName + " added to comparison. " + selected.size + " of 3 selected.";
    } else {
      status.textContent = "You can compare up to three projects at a time. Remove one to add another.";
      panel.hidden = false;
      if (finderStatus) finderStatus.textContent = "Comparison limit reached. Remove a project before adding another.";
      return;
    }
    if (finderStatus) finderStatus.textContent = announcement;
    renderComparison();
    syncButtons();
    syncShareUrl();
  });

  tableHost.addEventListener("click", (event) => {
    const button = event.target.closest("[data-remove-compare-id]");
    if (!button || !tableHost.contains(button)) return;
    const id = button.dataset.removeCompareId;
    if (!selected.has(id)) return;
    selected.delete(id);
    renderComparison();
    syncButtons();
    syncShareUrl();
    const resultButton = results.querySelector('[data-compare-id="' + id + '"]');
    if (resultButton) resultButton.focus();
    else results.querySelector("[data-compare-id]")?.focus();
    if (finderStatus) finderStatus.textContent = "Project removed from comparison.";
  });

  document.querySelector("#project-comparison-clear")?.addEventListener("click", () => {
    selected.clear();
    renderComparison();
    syncButtons();
    syncShareUrl();
    if (finderStatus) finderStatus.textContent = "Comparison cleared. Choose projects above to start a new comparison.";
    results.querySelector("[data-compare-id]")?.focus();
  });

  document.querySelector("#project-comparison-share")?.addEventListener("click", async () => {
    const url = new URL(window.location.href);
    url.searchParams.set("compare", Array.from(selected).join(","));
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(url.toString());
      status.textContent = "Share link copied. Anyone with the link can open this comparison.";
    } catch (_) {
      status.textContent = "Copy is unavailable in this browser. Copy this page address to share the comparison: " + url.toString();
    }
  });

  const observer = new MutationObserver(() => {
    const visibleIds = new Set(Array.from(results.querySelectorAll("[data-compare-id]")).map((button) => button.dataset.compareId));
    let removedCount = 0;
    Array.from(selected).forEach((id) => {
      if (!visibleIds.has(id)) { selected.delete(id); removedCount += 1; }
    });
    if (removedCount) {
      renderComparison();
      syncShareUrl();
      if (finderStatus) finderStatus.textContent = removedCount + (removedCount === 1
        ? " comparison selection was removed because it isn't in the current results."
        : " comparison selections were removed because they aren't in the current results.");
    }
    syncButtons();
  });
  observer.observe(results, { childList: true, subtree: true });
  renderComparison();
  syncButtons();
  syncShareUrl();
})();
