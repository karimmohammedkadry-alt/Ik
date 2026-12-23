const projects = window.PORTFOLIO_PROJECTS;
const caseStudyDetails = window.PORTFOLIO_CASE_STUDY_DETAILS;
const projectGalleries = window.PORTFOLIO_PROJECT_GALLERIES || {};
const projectOrder = Object.keys(projects);

const params=new URLSearchParams(location.search);const id=params.get("id")||"";
const p=projects[id];
if(!p){
 document.title="Project not found — Karim Mohammed";
 document.querySelector("#case-kicker").textContent="PORTFOLIO / 404";
 document.querySelector("#case-title-text").textContent="Project not found";
 document.querySelector("#case-summary").textContent="This project link is not available. Use the All projects link above to return to the full collection.";
 document.querySelector(".case-actions").hidden=true;
 document.querySelectorAll(".case-cover, #case-gallery, #case-demo, .case-overview, .case-facts, .case-details, .case-pagination, .case-next").forEach((section)=>{section.hidden=true;});
}else{
document.title=p.name+" — Case Study | Karim Mohammed";
document.querySelector('meta[name="description"]').content=p.summary;
document.querySelector("#case-kicker").textContent="CASE STUDY / "+p.type.toUpperCase();
document.querySelector("#case-title-text").textContent=p.name;
for(const [id,key] of [["case-summary","summary"],["case-overview","overview"],["case-purpose","purpose"],["case-type","type"],["case-frontend","frontend"],["case-backend","backend"],["case-status","status"],["case-notes","notes"]])document.getElementById(id).textContent=p[key]||"Not documented";
const liveLink=document.querySelector("#case-live");
const repoLink=document.querySelector("#case-repo");
const safeExternalUrl=(value)=>{try{const url=new URL(value);return ["https:","http:"].includes(url.protocol)?url.href:""}catch{return ""}};
const liveUrl=safeExternalUrl(p.live);
const isRepositoryUrl=(value)=>{try{return new URL(value).hostname==="github.com"}catch{return false}};
if(liveUrl){liveLink.href=liveUrl;liveLink.rel="noopener noreferrer";}else liveLink.hidden=true;
liveLink.querySelector("span").textContent="↗";
const demoSection=document.querySelector("#case-demo");
const demoButton=document.querySelector("#load-demo");
const demoFrame=document.querySelector("#case-demo-frame");
const demoIframe=document.querySelector("#case-demo-iframe");
if(liveUrl&&!isRepositoryUrl(liveUrl)){
 demoSection.hidden=false;
 demoButton.addEventListener("click",()=>{
  demoIframe.src=liveUrl;
  demoFrame.hidden=false;
  demoButton.textContent="Reload interactive preview";
 });
}
liveLink.firstChild.textContent=isRepositoryUrl(liveUrl)?"View project repository ":"View live project ";
const repoUrl=safeExternalUrl(p.repo);
repoLink.hidden=!repoUrl||repoUrl===liveUrl;
if(repoUrl){repoLink.href=repoUrl;repoLink.rel="noopener noreferrer";}
const image=document.querySelector("#case-image");
const imageFrame=image.closest(".case-cover");
const imageLabel=document.querySelector("#case-image-label");
const markImageUnavailable=()=>{image.hidden=true;imageFrame.classList.add("image-unavailable");imageLabel.textContent="PREVIEW UNAVAILABLE";expandButton.disabled=true;};
const expandButton=document.querySelector("#preview-expand");
const previewDialog=document.querySelector("#preview-dialog");
const dialogImage=document.querySelector("#preview-dialog-image");
const closePreview=()=>{if(previewDialog.open)previewDialog.close();};
previewDialog.addEventListener("close",()=>{if(!expandButton.disabled)expandButton.focus({preventScroll:true});});
let coverImageRequest=0;
const markImageAvailable=(src)=>{
 image.hidden=false;
 imageFrame.classList.remove("image-unavailable");
 imageLabel.textContent=src===p.image?"PROJECT PREVIEW":"SELECTED PROJECT ASSET";
 expandButton.disabled=false;
 dialogImage.src=src;
 dialogImage.alt=p.name+" expanded project preview";
 document.querySelector("#preview-dialog-title").textContent=p.name.toUpperCase()+" / PREVIEW";
};
const setCoverImage=(src,alt)=>{
 const request=++coverImageRequest;
 image.hidden=false;
 image.alt=alt;
 image.onload=()=>{if(request===coverImageRequest)markImageAvailable(src);};
 image.onerror=()=>{
  if(request!==coverImageRequest)return;
  if(src!==p.image){setCoverImage(p.image,p.name+" project preview");return;}
  markImageUnavailable();
 };
 image.src=src;
 if(image.complete){
  if(image.naturalWidth>0)markImageAvailable(src);
  else if(src!==p.image)setCoverImage(p.image,p.name+" project preview");
  else markImageUnavailable();
 }
};
document.querySelector("#preview-dialog-close").addEventListener("click",closePreview);
previewDialog.addEventListener("click",(event)=>{if(event.target===previewDialog)closePreview();});
expandButton.addEventListener("click",()=>{if(!expandButton.disabled)previewDialog.showModal();});
setCoverImage(p.image,p.name+" project preview");
const galleryItems=projectGalleries[id]||[];
const gallerySection=document.querySelector("#case-gallery");
const galleryStage=document.querySelector("#case-gallery-image");
const galleryCaption=document.querySelector("#case-gallery-caption");
const galleryThumbs=document.querySelector("#case-gallery-thumbs");
if(galleryItems.length){
 gallerySection.hidden=false;
 const failedGallerySources=new Set();
 const galleryButtons=new Map();
 let galleryRequest=0;
 const selectGalleryItem=(item,index)=>{
  if(failedGallerySources.has(item.src))return;
  const request=++galleryRequest;
  const button=galleryButtons.get(item.src);
  setCoverImage(item.src,p.name+" — "+item.label);
  galleryStage.alt=p.name+" — "+item.label;
  galleryCaption.textContent=item.label;
  dialogImage.src=item.src;
  dialogImage.alt=p.name+" — "+item.label;
  imageFrame.classList.remove("image-unavailable");
  image.hidden=false;
  imageLabel.textContent="SELECTED PROJECT ASSET";
  expandButton.disabled=false;
  galleryThumbs.querySelectorAll("button").forEach((other)=>other.setAttribute("aria-pressed",String(other===button)));
  galleryStage.onerror=()=>{
   if(request!==galleryRequest||galleryStage.src!==item.src)return;
   failedGallerySources.add(item.src);
   if(button)button.hidden=true;
   const next=galleryItems.find((candidate)=>!failedGallerySources.has(candidate.src));
   if(next)selectGalleryItem(next,galleryItems.indexOf(next));
   else gallerySection.hidden=true;
  };
  galleryStage.src=item.src;
 };
 const galleryThumbTemplate=document.querySelector("#case-gallery-thumb-template");
 galleryItems.forEach((item,index)=>{
  if(!galleryThumbTemplate)return;
  const button=galleryThumbTemplate.content.firstElementChild.cloneNode(true);
  const thumb=button.querySelector("img");
  const label=button.querySelector("span");
  button.setAttribute("aria-pressed",String(index===0));
  button.setAttribute("aria-label","Show "+item.label);
  thumb.src=item.src;
  label.textContent=item.label;
  button.addEventListener("click",()=>selectGalleryItem(item,index));
  thumb.addEventListener("error",()=>{button.hidden=true;});
  galleryButtons.set(item.src,button);
  galleryThumbs.append(button);
 });
 selectGalleryItem(galleryItems[0],0);
}
const isVerifiedLabel=(value)=>value&&!/^(not verified|not documented|source repository needed)$/i.test(String(value).trim());
const tagTemplate=document.querySelector("#case-tag-template");
for(const [nodeId,key] of [["case-languages","languages"],["case-frameworks","frameworks"],["case-tools","tools"]]){
 const target=document.getElementById(nodeId);
 (p[key]||[]).filter(isVerifiedLabel).forEach(item=>{
  if(!tagTemplate)return;
  const tag=tagTemplate.content.firstElementChild.cloneNode(true);
  tag.textContent=item;
  target.append(tag);
 });
}
const featureTemplate=document.querySelector("#case-feature-template");
const features=document.querySelector("#case-features");
(p.features||[]).forEach(item=>{
 if(!featureTemplate)return;
 const li=featureTemplate.content.firstElementChild.cloneNode(true);
 li.textContent=item;
 features.append(li);
});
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
