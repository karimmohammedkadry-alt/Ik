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
const projectOrder = Object.keys(projects);||{};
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
