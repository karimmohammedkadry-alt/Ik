const projects = window.PORTFOLIO_PROJECTS;
const caseStudyDetails = window.PORTFOLIO_CASE_STUDY_DETAILS;
const projectOrder = Object.keys(projects);

const params=new URLSearchParams(location.search);const id=params.get("id")||"";
const p=projects[id];
if(!p){document.querySelector("#case-title").textContent="Project not found";document.querySelector("#case-summary").textContent="This project link is not available. Return to the portfolio to explore the full collection.";document.querySelector("#case-overview").textContent="No case study data was found for this address.";document.querySelector("#case-live").hidden=true;document.querySelector("#case-repo").hidden=true;}else{
document.title=p.name+" — Case Study | Karim Mohammed";
document.querySelector('meta[name="description"]').content=p.summary;
document.querySelector("#case-kicker").textContent="CASE STUDY / "+p.type.toUpperCase();
const caseTitle=document.querySelector("#case-title");caseTitle.replaceChildren(document.createTextNode(p.name));const titleDot=document.createElement("span");titleDot.className="blue";titleDot.textContent=".";caseTitle.append(titleDot);
for(const [id,key] of [["case-summary","summary"],["case-overview","overview"],["case-purpose","purpose"],["case-type","type"],["case-frontend","frontend"],["case-backend","backend"],["case-status","status"],["case-notes","notes"]])document.getElementById(id).textContent=p[key]||"Not documented";
document.querySelector("#case-live").href=p.live;document.querySelector("#case-repo").hidden=!p.repo;if(p.repo)document.querySelector("#case-repo").href=p.repo;
const image=document.querySelector("#case-image");
const imageFrame=image.closest(".case-cover");
const imageLabel=document.querySelector("#case-image-label");
const markImageUnavailable=()=>{image.hidden=true;imageFrame.classList.add("image-unavailable");imageLabel.textContent="PREVIEW UNAVAILABLE";};
const markImageAvailable=()=>{image.hidden=false;imageFrame.classList.remove("image-unavailable");imageLabel.textContent="PROJECT PREVIEW";};
image.addEventListener("error",markImageUnavailable,{once:true});
image.addEventListener("load",markImageAvailable,{once:true});
image.alt=p.name+" project preview";
image.src=p.image;
if(image.complete){if(image.naturalWidth>0)markImageAvailable();else markImageUnavailable();}
for(const [id,key] of [["case-languages","languages"],["case-frameworks","frameworks"],["case-tools","tools"]]){const target=document.getElementById(id);(p[key]||[]).forEach(item=>{const tag=document.createElement("span");tag.textContent=item;target.append(tag)})}
const features=document.querySelector("#case-features");(p.features||[]).forEach(item=>{const li=document.createElement("li");li.textContent=item;features.append(li)});
}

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
