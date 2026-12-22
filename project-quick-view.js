/* Stage 3 — accessible project quick view, populated from verified project registry data. */
(() => {
  const projects=window.PORTFOLIO_PROJECTS||{};
  const cards=[...document.querySelectorAll(".project[data-category]")];
  if(!cards.length)return;

  const dialog=document.createElement("dialog");
  dialog.className="project-quick-dialog";
  dialog.setAttribute("aria-labelledby","quick-dialog-title");
  const head=document.createElement("div");
  head.className="quick-dialog-head";
  const kicker=document.createElement("span");
  kicker.className="quick-dialog-kicker";
  kicker.textContent="PROJECT / QUICK VIEW";
  const close=document.createElement("button");
  close.className="quick-dialog-close";
  close.type="button";
  close.textContent="Close ×";
  head.append(kicker,close);

  const body=document.createElement("div");
  body.className="quick-dialog-body";
  const title=document.createElement("h2");
  title.id="quick-dialog-title";
  const summary=document.createElement("p");
  const facts=document.createElement("div");
  facts.className="quick-dialog-facts";
  const tags=document.createElement("div");
  tags.className="quick-dialog-tags";
  const actions=document.createElement("div");
  actions.className="quick-dialog-actions";
  body.append(title,summary,facts,tags,actions);
  dialog.append(head,body);
  document.body.append(dialog);

  const addFact=(label,value)=>{
    const item=document.createElement("article");
    const caption=document.createElement("small");
    caption.textContent=label;
    const content=document.createElement("strong");
    content.textContent=value||"Not documented";
    item.append(caption,content);
    facts.append(item);
  };
  const openDialog=(project)=>{
    title.textContent=project.name;
    summary.textContent=project.summary||"Project overview is not documented.";
    facts.replaceChildren();
    addFact("FRONTEND",project.frontend);
    addFact("BACKEND / DATA",project.backend);
    addFact("PROJECT STATUS",project.status);
    tags.replaceChildren();
    [...(project.languages||[]),...(project.frameworks||[])].filter((item,index,list)=>item&&!/^(not verified|not documented|source repository needed)$/i.test(String(item).trim())&&list.indexOf(item)===index).slice(0,12).forEach(item=>{
      const tag=document.createElement("button");
      tag.type="button";
      tag.className="quick-dialog-tag-filter";
      tag.textContent=item;
      tag.setAttribute("aria-label","Find other projects using "+item);
      tag.addEventListener("click",()=>{
        dialog.close();
        const search=document.querySelector("#project-search");
        if(search){
          search.value=item;
          search.dispatchEvent(new Event("input",{bubbles:true}));
          document.querySelector("#work")?.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
          search.focus({preventScroll:true});
        }
      });
      tags.append(tag);
    });
    actions.replaceChildren();
    const safeExternalUrl=(value)=>{
      try{
        const url=new URL(value);
        return ["https:","http:"].includes(url.protocol)?url.href:"";
      }catch{return "";}
    };
    const liveUrl=safeExternalUrl(project.live);
    const repoUrl=safeExternalUrl(project.repo);
    const makeLink=(label,url)=>{
      if(!url)return;
      const link=document.createElement("a");
      link.href=url;
      link.target="_blank";
      link.rel="noopener noreferrer";
      link.textContent=label+" ↗";
      actions.append(link);
    };
    const isRepositoryUrl=(value)=>{try{return new URL(value).hostname==="github.com"}catch{return false}};
    makeLink(isRepositoryUrl(liveUrl)?"Open source repository":"Open live project",liveUrl);
    if(repoUrl&&repoUrl!==liveUrl)makeLink("Source code",repoUrl);
    dialog.showModal();
  };

  cards.forEach(card=>{
    const caseLink=card.querySelector('a[href*="project.html?id="]');
    const id=caseLink?new URL(caseLink.href,location.href).searchParams.get("id"):"";
    const project=projects[id];
    if(!project)return;
    const button=document.createElement("button");
    button.type="button";
    button.className="project-quick-view";
    button.textContent="Quick view ↗";
    button.setAttribute("aria-label","Quick view: "+project.name);
    button.addEventListener("click",()=>openDialog(project));
    const meta=card.querySelector(".project-meta");
    if(meta)meta.append(button);
  });

  close.addEventListener("click",()=>dialog.close());
  dialog.addEventListener("click",event=>{if(event.target===dialog)dialog.close();});
})();
