
const menuButton=document.querySelector(".menu-toggle");const nav=document.querySelector(".nav");
if(menuButton&&nav){menuButton.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));menuButton.setAttribute("aria-label",open?"Close menu":"Open menu")});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menuButton.setAttribute("aria-expanded","false")}))}
const year=document.querySelector("#year");if(year)year.textContent=new Date().getFullYear();
const pageLoader=document.querySelector(".site-loader");let loaderDismissed=false;
const dismissLoader=()=>{if(loaderDismissed||!pageLoader)return;loaderDismissed=true;pageLoader.classList.add("is-hidden");window.setTimeout(()=>pageLoader.remove(),650)};
if(pageLoader){if(document.readyState==="complete")window.setTimeout(dismissLoader,180);else window.addEventListener("load",()=>window.setTimeout(dismissLoader,180),{once:true});window.setTimeout(dismissLoader,5000)}
const reveals=document.querySelectorAll(".reveal");
if("IntersectionObserver"in window){const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");revealObserver.unobserve(entry.target)}}),{threshold:.08,rootMargin:"0px 0px 100px 0px"});reveals.forEach((el,index)=>{if(el.classList.contains("project"))el.style.transitionDelay=(index%2)*70+"ms";revealObserver.observe(el)})}else reveals.forEach(el=>el.classList.add("visible"));
const projectImages=document.querySelectorAll(".project-image img");
const prepareImage=img=>{const markLoaded=()=>img.classList.add("is-loaded");const markFailed=()=>img.classList.add("image-failed");if(img.complete){if(img.naturalWidth>0)markLoaded();else markFailed();return}img.addEventListener("load",async()=>{try{if(img.decode)await img.decode()}catch{}markLoaded()},{once:true});img.addEventListener("error",markFailed,{once:true})};
if("IntersectionObserver"in window){const imageObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){const img=entry.target;img.loading="eager";prepareImage(img);imageObserver.unobserve(img)}}),{rootMargin:"220px 0px"});projectImages.forEach(img=>imageObserver.observe(img))}else projectImages.forEach(prepareImage);
const progress=document.querySelector(".progress");const updateProgress=()=>{if(!progress)return;const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+"%"};addEventListener("scroll",updateProgress,{passive:true});addEventListener("resize",updateProgress);updateProgress();
/* Project discovery: combine category filters, text search and sorting */
const filterButtons=[...document.querySelectorAll(".filter-btn")];
const projectGrid=document.querySelector("#project-grid");
const projectSearch=document.querySelector("#project-search");
const projectSort=document.querySelector("#project-sort");
const resultCount=document.querySelector("#project-result-count");
const projectCards=[...document.querySelectorAll(".project[data-category]")];
const originalOrder=new Map(projectCards.map((card,index)=>[card,index]));
let activeFilter="all";
let emptyState=null;
const normalizeSearch=value=>value.toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim();
const updateProjects=()=>{
 const query=normalizeSearch(projectSearch?.value||"");
 const visible=projectCards.filter(card=>{
  const matchesCategory=activeFilter==="all"||card.dataset.category===activeFilter;
  const matchesText=!query||normalizeSearch(card.textContent).includes(query);
  card.hidden=!(matchesCategory&&matchesText);
  return !card.hidden;
 });
 const sort=projectSort?.value||"featured";
 const ordered=[...projectCards].sort((a,b)=>{
  if(sort==="az")return a.querySelector("h3").textContent.localeCompare(b.querySelector("h3").textContent);
  if(sort==="za")return b.querySelector("h3").textContent.localeCompare(a.querySelector("h3").textContent);
  return originalOrder.get(a)-originalOrder.get(b);
 });
 ordered.forEach(card=>projectGrid?.append(card));
 if(resultCount)resultCount.textContent="Showing "+visible.length+" of "+projectCards.length+" projects";
 if(!visible.length&&projectGrid){
  if(!emptyState){emptyState=document.createElement("div");emptyState.className="project-empty";emptyState.innerHTML="<strong>No projects found</strong><span>Try another search or reset the filters.</span><br><button type='button'>Clear search & filters</button>";emptyState.querySelector("button").addEventListener("click",()=>{if(projectSearch)projectSearch.value="";activeFilter="all";filterButtons.forEach(item=>{const active=item.dataset.filter==="all";item.classList.toggle("active",active);item.setAttribute("aria-pressed",String(active))});updateProjects()})}
  projectGrid.append(emptyState);
 }else if(emptyState){emptyState.remove();emptyState=null}
};
filterButtons.forEach(button=>button.addEventListener("click",()=>{
 activeFilter=button.dataset.filter;
 filterButtons.forEach(item=>{const active=item===button;item.classList.toggle("active",active);item.setAttribute("aria-pressed",String(active))});
 updateProjects();
}));
projectSearch?.addEventListener("input",updateProjects);
projectSort?.addEventListener("change",updateProjects);
updateProjects();
document.addEventListener("keydown",event=>{if(event.key==="Escape"&&nav?.classList.contains("open")){nav.classList.remove("open");menuButton?.setAttribute("aria-expanded","false")}});

/* Navigation resilience and current-section feedback */
if(menuButton&&nav){
  document.addEventListener("click",event=>{
    if(nav.classList.contains("open")&&!nav.contains(event.target)&&!menuButton.contains(event.target)){
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded","false");
      menuButton.setAttribute("aria-label","Open menu");
    }
  });
  document.addEventListener("keydown",event=>{
    if(event.key==="Escape"&&nav.classList.contains("open")){
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded","false");
      menuButton.setAttribute("aria-label","Open menu");
      menuButton.focus();
    }
  });
}
const sectionLinks=[...document.querySelectorAll('.nav a[href^="#"]')];
const pageSections=sectionLinks.map(link=>document.querySelector(link.getAttribute("href"))).filter(Boolean);
if("IntersectionObserver"in window&&pageSections.length){
  const activeSectionObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        sectionLinks.forEach(link=>{
          const active=link.getAttribute("href")==="#"+entry.target.id;
          if(active)link.setAttribute("aria-current","location");
          else link.removeAttribute("aria-current");
        });
      }
    });
  },{rootMargin:"-25% 0px -60% 0px",threshold:0});
  pageSections.forEach(section=>activeSectionObserver.observe(section));
}

/* Contact form: compose an email locally; no backend or message storage. */
const contactForm=document.querySelector("#contact-form");
if(contactForm){
 contactForm.addEventListener("submit",event=>{
  event.preventDefault();
  if(!contactForm.reportValidity())return;
  const values=new FormData(contactForm);
  const name=String(values.get("name")||"").trim();
  const email=String(values.get("email")||"").trim();
  const topic=String(values.get("topic")||"").trim();
  const message=String(values.get("message")||"").trim();
  const subject=encodeURIComponent("Portfolio enquiry — "+topic);
  const body=encodeURIComponent("Hello Karim,\n\n"+message+"\n\nFrom: "+name+"\nReply email: "+email+"\nTopic: "+topic);
  const note=document.querySelector("#contact-form-note");
  if(note)note.textContent="Your email app should open with the message prepared. Review it and press Send there.";
  window.location.href="mailto:karimmohammedkadry@gmail.com?subject="+subject+"&body="+body;
 });
}
