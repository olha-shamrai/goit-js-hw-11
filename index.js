import{a as p,S as g,i as a}from"./assets/vendor-BclIaOog.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))n(e);new MutationObserver(e=>{for(const r of e)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&n(s)}).observe(document,{childList:!0,subtree:!0});function o(e){const r={};return e.integrity&&(r.integrity=e.integrity),e.referrerPolicy&&(r.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?r.credentials="include":e.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(e){if(e.ep)return;e.ep=!0;const r=o(e);fetch(e.href,r)}})();const y="https://pixabay.com/api/",h="52629848-261c53034f3f85396bd8026ef";function b(i){return p.get(y,{params:{key:h,q:i,image_type:"photo",orientation:"horizontal",safesearch:!0}}).then(t=>t.data).catch(t=>{throw console.error("Pixabay API error:",t),t})}const l=document.querySelector(".gallery"),f=document.querySelector(".loader"),v=new g(".gallery a",{captionsData:"alt",captionDelay:250,captionPosition:"bottom"});function S(i){const t=i.map(({webformatURL:o,largeImageURL:n,tags:e,likes:r,views:s,comments:u,downloads:d})=>`
      <li class="list-item">
        <a href="${n}" class="item-img-link">
          <img class="gallery-img" src="${o}" alt="${e}" />
        </a>
        <div class="img-info-wrap">
          <div class="img-info">
            <p class="img-info-title">Likes</p>
            <p class="img-info-content">${r}</p>
          </div>
          <div class="img-info">
            <p class="img-info-title">Views</p>
            <p class="img-info-content">${s}</p>
          </div>
          <div class="img-info">
            <p class="img-info-title">Comments</p>
            <p class="img-info-content">${u}</p>
          </div>
          <div class="img-info">
            <p class="img-info-title">Downloads</p>
            <p class="img-info-content">${d}</p>
          </div>
        </div>
      </li>`).join("");l.insertAdjacentHTML("beforeend",t),v.refresh()}function L(){l.innerHTML=""}function w(){f.classList.add("visible")}function P(){f.classList.remove("visible")}const m=document.querySelector(".form"),c=document.querySelector('button[type="submit"]'),q=document.querySelector('input[name="search-text"]');async function $(i){i.preventDefault();const t=q.value.trim();if(!t){a.error({message:"❌ Search field cannot be empty!",color:"red",position:"topRight",messageSize:"18",icon:!1,progressBar:!1});return}L(),w(),c.disabled=!0;try{const o=await b(t);if(!o.hits||o.hits.length===0){a.error({message:"❌ Sorry, there are no images matching your search query. Please try again!",color:"red",position:"topRight",messageSize:"18",icon:!1,progressBar:!1});return}S(o.hits)}catch(o){console.error("Network or API error:",o),a.error({message:"❌ Sorry, Network Error",color:"red",position:"topRight",messageSize:"18",icon:!1,progressBar:!1})}finally{m.reset(),P(),c.disabled=!1}}m.addEventListener("submit",$);
//# sourceMappingURL=index.js.map
