/* Accessible responsive navigation */
const menuButton=document.querySelector(".menu-toggle");
const nav=document.querySelector(".nav");
if(menuButton&&nav){
 const setMenu=(open,{restoreFocus=false}={})=>{
  nav.classList.toggle("open",open);
  menuButton.setAttribute("aria-expanded",String(open));
  menuButton.setAttribute("aria-label",open?"Close menu":"Open menu");
  if(open){
   const firstLink=nav.querySelector("a,button");
   if(firstLink&&window.matchMedia("(max-width: 700px)").matches)firstLink.focus();
  }else if(restoreFocus)menuButton.focus();
 };
 menuButton.addEventListener("click",()=>setMenu(menuButton.getAttribute("aria-expanded")!=="true"));
 nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>setMenu(false)));
 document.addEventListener("click",event=>{
  if(nav.classList.contains("open")&&!nav.contains(event.target)&&!menuButton.contains(event.target))setMenu(false);
 });
 document.addEventListener("keydown",event=>{
  if(event.key==="Escape"&&nav.classList.contains("open"))setMenu(false,{restoreFocus:true});
 });
}

const projects = window.PORTFOLIO_PROJECTS;
const caseStudyDetails = window.PORTFOLIO_CASE_STUDY_DETAILS;
const projectOrder = Object.keys(projects);

const params=new URLSearchParams(location.search);const id=params.get("id")||"";
const p=projects[id];const loader=document.querySelector(".site-loader");const dismiss=()=>{if(loader){loader.classList.add("is-hidden");setTimeout(()=>loader.remove(),600)}};
if(!p){document.querySelector("#case-title").textContent="Project not found";document.querySelector("#case-summary").textContent="This project link is not available. Return to the portfolio to explore the full collection.";document.querySelector("#case-overview").textContent="No case study data was found for this address.";document.querySelector("#case-live").hidden=true;document.querySelector("#case-repo").hidden=true;}else{
document.title=p.name+" — Case Study | Karim Mohammed";
document.querySelector('meta[name="description"]').content=p.summary;
document.querySelector("#case-kicker").textContent="CASE STUDY / "+p.type.toUpperCase();
document.querySelector("#case-title").innerHTML=p.name.replace(/&/g,"&amp;")+"<span class='blue'>.</span>";
for(const [id,key] of [["case-summary","summary"],["case-overview","overview"],["case-purpose","purpose"],["case-type","type"],["case-frontend","frontend"],["case-backend","backend"],["case-status","status"],["case-notes","notes"]])document.getElementById(id).textContent=p[key]||"Not documented";
document.querySelector("#case-live").href=p.live;document.querySelector("#case-repo").hidden=!p.repo;if(p.repo)document.querySelector("#case-repo").href=p.repo;
const image=document.querySelector("#case-image");image.src=p.image;image.alt=p.name+" project preview";image.addEventListener("error",()=>{image.hidden=true;const label=document.querySelector("#case-image-label");if(label)label.textContent="PROJECT PREVIEW UNAVAILABLE";},{once:true});
for(const [id,key] of [["case-languages","languages"],["case-frameworks","frameworks"],["case-tools","tools"]]){const target=document.getElementById(id);(p[key]||[]).forEach(item=>{const tag=document.createElement("span");tag.textContent=item;target.append(tag)})}
const features=document.querySelector("#case-features");(p.features||[]).forEach(item=>{const li=document.createElement("li");li.textContent=item;features.append(li)});
}
document.querySelector("#year").textContent=new Date().getFullYear();
window.addEventListener("load",()=>setTimeout(dismiss,160),{once:true});setTimeout(dismiss,4500);
const revealNodes=document.querySelectorAll(".case-hero,.case-cover,.case-overview,.case-facts,.case-details,.case-next");if("IntersectionObserver"in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");io.unobserve(e.target)}}),{threshold:.08});revealNodes.forEach(e=>{e.classList.add("case-reveal");io.observe(e)})}
const progress=document.querySelector(".progress");addEventListener("scroll",()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+"%"},{passive:true});

// Evidence-led narrative for each case study. Descriptions avoid claiming unverified production outcomes.

if(p){
 const detail=caseStudyDetails[id]||{};
 for(const [node,key] of [["case-role","role"],["case-challenge","challenge"],["case-approach","approach"],["case-outcome","outcome"]]){
  const el=document.getElementById(node);if(el)el.textContent=detail[key]||"Not documented in the available project source.";
 }
 const index=projectOrder.indexOf(id);
 const setProjectLink=(nodeId,otherId,labelKey)=>{
  const node=document.getElementById(nodeId);if(!node)return;
  if(otherId<0||otherId>=projectOrder.length){node.setAttribute("aria-disabled","true");node.removeAttribute("href");node.setAttribute("tabindex","-1");node.querySelector("span").textContent="End of collection";return;}
  const other=projects[projectOrder[otherId]];
  node.removeAttribute("aria-disabled");node.removeAttribute("tabindex");node.href="project.html?id="+encodeURIComponent(projectOrder[otherId]);
  node.querySelector("span").textContent=other.name;
 };
 setProjectLink("case-previous",index-1,"previous");
 setProjectLink("case-next",index+1,"next");
}
