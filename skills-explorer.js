/* Interactive skill explorer — links verified skill keywords to relevant project discovery. */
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
  if (!search || !work) return;

  const searchableText = records.map((project) => [
    project.name, project.summary, project.type, project.frontend,
    project.backend, project.status, ...(project.languages || []),
    ...(project.frameworks || []), ...(project.tools || []),
    ...(project.features || [])
  ].filter(Boolean).join(" ").toLocaleLowerCase()).join(" ");

  const matchesSkill = (skill) => {
    const escaped = skill.toLocaleLowerCase().replace(/[.*+?^${}()|[\\]\\\\]/g, "\\\\  const skills = [...document.querySelectorAll("#skills .skill")];
  skills.forEach((card, index) => {
    const matching = groups[index].filter((skill) =>
      searchableText.includes(skill.toLocaleLowerCase())
    );");
    return new RegExp("(^|[^a-z0-9])" + escaped + "($|[^a-z0-9])", "i").test(searchableText);
  };

  const skills = [...document.querySelectorAll("#skills .skill")];
  skills.forEach((card, index) => {
    const matching = groups[index].filter(matchesSkill);
    if (!matching.length) return;
    const explorer = document.createElement("div");
    explorer.className = "skill-project-links";
    const label = document.createElement("span");
    label.textContent = "EXPLORE RELATED PROJECTS";
    const buttons = document.createElement("div");
    buttons.className = "skill-project-tags";
    matching.forEach((skill) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "skill-project-tag";
      button.textContent = skill;
      button.addEventListener("click", () => {
        search.value = skill;
        search.dispatchEvent(new Event("input", { bubbles: true }));
        work.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
        });
        search.focus({ preventScroll: true });
      });
      buttons.append(button);
    });
    explorer.append(label, buttons);
    card.append(explorer);
  });
})();
