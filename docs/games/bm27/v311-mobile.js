/* BM27 v3.1.1 — phone layout helper: keeps the main-menu tile grid exactly under the top bar,
   and keeps the active hub tab scrolled into view on narrow screens. */
(()=>{'use strict';if(window.__BM27_V311__)return;window.__BM27_V311__=true;
const fit=()=>{const top=document.getElementById('k2MenuTop');if(top){const r=top.getBoundingClientRect();document.documentElement.style.setProperty('--k2TopH',Math.ceil(r.bottom)+'px')}
  for(const id of['k2HubGroups','k2HubSub']){const box=document.getElementById(id);const on=box?.querySelector('.on');if(box&&on&&box.scrollWidth>box.clientWidth){const l=on.offsetLeft-box.clientWidth/2+on.offsetWidth/2;if(Math.abs(box.scrollLeft-l)>40&&!box.matches(':hover'))box.scrollTo({left:l,behavior:'smooth'})}}};
let t=0;const q=()=>{if(t)return;t=requestAnimationFrame(()=>{t=0;fit()})};
addEventListener('resize',q);addEventListener('orientationchange',()=>setTimeout(fit,250));
new MutationObserver(q).observe(document.documentElement,{subtree:true,attributes:true,attributeFilter:['class']});
setInterval(fit,1500);document.addEventListener('DOMContentLoaded',fit);fit();
})();
