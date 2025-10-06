import{a as y,S as h,i as a}from"./assets/vendor-BclIaOog.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))n(e);new MutationObserver(e=>{for(const i of e)if(i.type==="childList")for(const s of i.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&n(s)}).observe(document,{childList:!0,subtree:!0});function r(e){const i={};return e.integrity&&(i.integrity=e.integrity),e.referrerPolicy&&(i.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?i.credentials="include":e.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(e){if(e.ep)return;e.ep=!0;const i=r(e);fetch(e.href,i)}})();function b(o){return y.get(baseUrl,{params:{key:myApiKey,q:o,image_type:"photo",orientation:"horizontal",safesearch:!0}}).then(t=>t.data).catch(t=>{throw console.log(t),new Error(t)})}const m=document.querySelector(".gallery"),f=document.querySelector(".loader");function v(o){const t=o.map(n=>{const{webformatURL:e,largeImageURL:i,tags:s,likes:u,views:d,comments:p,downloads:g}=n;return`<li class="list-item">
      <a href="${i}" class="item-img-link">
        <img class="gallery-img" src="${e}" alt="${s}" />
      </a>
      <div class="img-info-wrap">
        <div class="img-info">
          <p class="img-info-title">Likes</p>
          <p class="img-info-content">${u}</p>
        </div>
        <div class="img-info">
          <p class="img-info-title">Views</p>
          <p class="img-info-content">${d}</p>
        </div>
        <div class="img-info">
          <p class="img-info-title">Comments</p>
          <p class="img-info-content">${p}</p>
        </div>
        <div class="img-info">
          <p class="img-info-title">Downloads</p>
          <p class="img-info-content">${g}</p>
        </div>
      </div>
    </li>`}).join("");m.insertAdjacentHTML("beforeend",t),new h(".item-img-link",{captionsData:"alt",captionDelay:250,captionPosition:"bottom"}).refresh()}function S(){m.innerHTML=""}function L(){f.style.display="block"}function w(){f.style.display="none"}const l=document.querySelector(".form"),c=document.querySelector('button[type="submit"]'),q=document.querySelector('input[name="search-text"]');async function x(o){o.preventDefault();const t=q.value.trim();if(t===""){a.error({title:"",color:"red",message:"❌ Search field cannot be empty!",position:"topRight",messageSize:"18",icon:!1,progressBar:!1}),l.reset();return}else S(),L(),c.disabled=!0;try{const r=await b(t);if(!r.hits.length){a.error({title:"",color:"red",messageSize:"18",icon:!1,maxWidth:"432px",minHeight:"88px",progressBar:!1,message:"❌ Sorry, there are no images matching your search query. Please try again!",position:"topRight"});return}v(r.hits)}catch{a.error({title:"",color:"red",messageSize:"18",icon:!1,progressBar:!1,message:"❌ Sorry, network Error",position:"topRight"})}finally{setTimeout(()=>{l.reset()},1e3),c.disabled=!1,w()}}l.addEventListener("submit",x);
//# sourceMappingURL=index.js.map
