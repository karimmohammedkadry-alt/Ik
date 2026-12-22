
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
const filterButtons=[...document.querySelectorAll(".filter-btn")];const projectCards=[...document.querySelectorAll(".project[data-category]")];
filterButtons.forEach(button=>button.addEventListener("click",()=>{const filter=button.dataset.filter;filterButtons.forEach(item=>{const active=item===button;item.classList.toggle("active",active);item.setAttribute("aria-pressed",String(active))});projectCards.forEach(card=>{card.hidden=filter!=="all"&&card.dataset.category!==filter})}));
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
