/* Interactive skill explorer. Markup is authored in index.html templates. */
(() => {
  const registry = window.PORTFOLIO_PROJECTS || {};
  const records = Object.values(registry);
  const groups = [
    ["HTML", "CSS", "JavaScript", "Responsive UI"],
    ["React", "Vite", "Node.js", "SQL", "Supabase", "GitHub"],
    ["Figma", "Canva", "Photoshop", "Premiere Pro", "Excel", "PowerPoint"],
    ["AI", "Prompting", "Research", "Debugging"]
  ];
  const search = document.querySelector("#project-search");
  const work = document.querySelector("#work");
  const explorerTemplate = document.querySelector("#skill-explorer-template");
  const tagTemplate = document.querySelector("#skill-project-tag-template");
  if (!search || !work || !explorerTemplate || !tagTemplate) return;

  const searchableText = records.map((project) => [
    project.name, project.summary, project.type, project.frontend,
    project.backend, project.status, ...(project.languages || []),
    ...(project.frameworks || []), ...(project.tools || []),
    ...(project.features || [])
  ].filter(Boolean).join(" ").toLocaleLowerCase()).join(" ");
  const searchableTokens = new Set(searchableText.split(/[^a-z0-9+#.]+/).filter(Boolean));
  const matchesSkill = (skill) => {
    const normalized = skill.toLocaleLowerCase().trim();
    return normalized.includes(" ") ? searchableText.includes(normalized) : searchableTokens.has(normalized);
  };

  document.querySelectorAll("#skills .skill").forEach((card, index) => {
    const matching = (groups[index] || []).filter(matchesSkill);
    if (!matching.length) return;
    const explorer = explorerTemplate.content.firstElementChild.cloneNode(true);
    const buttons = explorer.querySelector(".skill-project-tags");
    matching.forEach((skill) => {
      const button = tagTemplate.content.firstElementChild.cloneNode(true);
      button.textContent = skill;
      button.addEventListener("click", () => {
        search.value = skill;
        search.dispatchEvent(new Event("input", { bubbles: true }));
        work.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
        search.focus({ preventScroll: true });
      });
      buttons.append(button);
    });
    card.append(explorer);
  });
})();
