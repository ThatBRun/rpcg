/* BM27 v3.8.0 — Console & controller support (Xbox / PlayStation / Switch Pro / any standard gamepad, and the
   browsers on Xbox and other consoles). One controller system for every screen:
     D-pad / left stick  move between buttons, fields and tabs (spatial — goes where you push)
     A / Cross           select · on a slider or dropdown, left/right changes it · on a text box, opens a keyboard prompt
     B / Circle          back · closes the open window
     X / Square          save game          Y / Triangle   advance day
     LB / RB             switch main tabs   LT / RT        switch sub-tabs
     Right stick         scroll             Start          advance day       View / Select   show or hide this help
   PlayNow games keep their own in-game controls. The old menu-only controller code is switched off so presses
   don't happen twice. */
(()=>{'use strict';
if(window.__BM27_V380C__)return;window.__BM27_V380C__=true;
const $=id=>document.getElementById(id);
// Xbox Edge: stop the controller from driving a mouse cursor so the page gets real gamepad input
try{navigator.gamepadInputEmulation='gamepad'}catch{}
// old menu controller loops would double-press: hand them an empty list (PlayNow's in-game controls are untouched)
const orig=navigator.getGamepads?.bind(navigator);
let PN=false;   // true while a PlayNow game is on screen — then its own controls get the controller
if(orig){try{navigator.getGamepads=function(){if(PN)return orig();const st=String(new Error().stack||'').split('\n').slice(2).join('\n');if(/v380-controller/.test(st))return orig();return[]}}catch{}}
const FOC='button,a[href],input:not([type=hidden]),select,textarea,[tabindex]:not([tabindex="-1"]),[role=button],summary';
let on=false,cur=null,prev={},rep={},hintsOn=true,lastPad=0;
function visible(el){if(!el||el.disabled||el.closest('[inert],.hidden,[hidden]'))return false;const r=el.getBoundingClientRect();if(r.width<4||r.height<4)return false;const cs=getComputedStyle(el);return cs.visibility!=='hidden'&&cs.display!=='none'&&Number(cs.opacity)>0.05&&!el.closest('[aria-hidden="true"]')}
function layer(){const dl=[...document.querySelectorAll('dialog[open]')].pop();if(dl)return dl;
  for(const sel of ['.d6-modal','#ssOverlay','.ss-overlay','.modal.open','.modal:not(.hidden)','.overlay:not(.hidden)'])for(const el of document.querySelectorAll(sel))if(visible(el)||el.getBoundingClientRect().height>40)return el;
  const dyn=$('dyn360');if(dyn&&!dyn.classList.contains('hidden'))return dyn;return document.body}
function items(){const root=layer();return[...root.querySelectorAll(FOC)].filter(e=>visible(e)&&!e.closest('#v380Help'))}
function center(r){return{x:r.left+r.width/2,y:r.top+r.height/2}}
function setFocus(el){if(!el)return;document.querySelectorAll('.gp-focus').forEach(x=>x.classList.remove('gp-focus'));cur=el;el.classList.add('gp-focus');try{el.focus({preventScroll:true})}catch{}try{el.scrollIntoView({block:'nearest',inline:'nearest',behavior:'smooth'})}catch{}}
function ensure(){const list=items();if(cur&&list.includes(cur)&&document.contains(cur))return list;const pref=list.find(e=>e.matches('.primary,.d6-go,[autofocus]'))||list.find(e=>{const r=e.getBoundingClientRect();return r.top>=0&&r.top<innerHeight})||list[0];setFocus(pref);return list}
function move(dx,dy){const list=ensure();if(!cur)return;const a=center(cur.getBoundingClientRect());let best=null,bs=1e9;
  for(const el of list){if(el===cur)continue;const r=el.getBoundingClientRect(),b=center(r);const ddx=b.x-a.x,ddy=b.y-a.y;const prim=dx?ddx*dx:ddy*dy;if(prim<=4)continue;
    const sec=dx?Math.max(0,Math.abs(ddy)-Math.min(r.height,cur.offsetHeight)/2):Math.max(0,Math.abs(ddx)-Math.min(r.width,cur.offsetWidth)/2);const score=prim+sec*2.6;if(score<bs){bs=score;best=el}}
  if(best)setFocus(best);else if(dy){window.scrollBy({top:dy*240,behavior:'smooth'})}}
function fire(el,type){el.dispatchEvent(new Event(type,{bubbles:true}))}
function adjust(dir){const el=cur;if(!el)return false;
  if(el.matches('input[type=range]')){const st=Number(el.step)||1;el.value=String(Math.max(Number(el.min||0),Math.min(Number(el.max||100),Number(el.value)+dir*st)));fire(el,'input');fire(el,'change');return true}
  if(el.matches('select')){const n=el.options.length;if(!n)return true;el.selectedIndex=Math.max(0,Math.min(n-1,el.selectedIndex+dir));fire(el,'input');fire(el,'change');return true}
  if(el.matches('input[type=number]')){el.value=String((Number(el.value)||0)+dir);fire(el,'input');fire(el,'change');return true}
  return false}
function press(){const el=cur;if(!el)return;
  if(el.matches('input[type=text],input[type=search],input[type=email],input:not([type]),input[type=number],input[type=date],textarea')){const lab=el.placeholder||el.closest('label')?.textContent?.trim()||el.getAttribute('aria-label')||'Enter a value';
    const v=prompt(lab+(el.type==='date'?' (YYYY-MM-DD)':''),el.value);if(v!=null){el.value=v;fire(el,'input');fire(el,'change')}return}
  if(el.matches('select')){adjust(1);return}
  if(el.matches('input[type=checkbox],input[type=radio]')){el.click();return}
  el.click()}
function back(){const dl=[...document.querySelectorAll('dialog[open]')].pop();if(dl){const c=dl.querySelector('[value=cancel],.secondary,[data-close],.icon-btn');if(c)c.click();else{try{dl.close()}catch{}}return}
  const ex=document.querySelector('#dyn360:not(.hidden) #d6Exit');if(ex&&!document.querySelector('.d6-modal'))return ex.click();
  document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}))}
function cycle(container,dir){if(!container)return false;const bs=[...container.querySelectorAll('button')].filter(visible).filter(b=>!b.classList.contains('k2-btn-hint'));if(!bs.length)return false;
  let i=bs.findIndex(b=>b.classList.contains('active')||b.classList.contains('on')||b.getAttribute('aria-current'));const n=bs[(i+dir+bs.length)%bs.length];n.click();setTimeout(()=>{cur=null;ensure()},120);return true}
function tabs(dir,sub){const dyn=$('dyn360');if(dyn&&!dyn.classList.contains('hidden'))return cycle(dyn.querySelector('.d6-tabs'),dir);
  if(sub)return cycle($('k2HubSub'),dir);const game=$('game');if(game&&!game.classList.contains('hidden'))return cycle($('k2HubGroups'),dir);
  document.dispatchEvent(new KeyboardEvent('keydown',{key:dir<0?'q':'e',bubbles:true}));return true}
function clickId(id){const b=$(id);if(b&&visible(b)){b.click();return true}return false}
function playNowActive(){for(const c of document.querySelectorAll('canvas')){const r=c.getBoundingClientRect();if(r.width>innerWidth*.45&&r.height>innerHeight*.35&&visible(c))return true}return false}
function help(show){let h=$('v380Help');if(!show){h?.remove();return}if(h)return;h=document.createElement('div');h.id='v380Help';
  h.innerHTML='<span><i>A</i>Select</span><span><i>B</i>Back</span><span><i>Y</i>Advance day</span><span><i>X</i>Save</span><span><i>LB</i><i>RB</i>Tabs</span><span><i>LT</i><i>RT</i>Sub-tabs</span><span><i>R</i>Scroll</span><span><i>⧉</i>Hide</span>';document.body.appendChild(h)}
function frame(){const pads=orig?[...orig()].filter(Boolean):[];const gp=pads.find(p=>p&&p.connected);if(!gp){if(on){on=false;document.body.classList.remove('gp-mode');help(false)}requestAnimationFrame(frame);return}
  if(!on){on=true;document.body.classList.add('gp-mode');help(hintsOn);try{toast('🎮 Controller connected — D-pad to move, A to select, B to go back')}catch{}}
  const B=i=>!!gp.buttons[i]?.pressed,ax=i=>gp.axes[i]||0;const now=performance.now();
  PN=playNowActive();if(PN){prev={};requestAnimationFrame(frame);return}
  const L=layer();if(L!==frame.L){frame.L=L;if(L!==document.body||!cur||!document.contains(cur)){cur=null;setTimeout(ensure,60)}}
  const dir={u:B(12)||ax(1)<-.55,d:B(13)||ax(1)>.55,l:B(14)||ax(0)<-.55,r:B(15)||ax(0)>.55};
  for(const k of ['u','d','l','r']){if(dir[k]){const first=!prev[k];if(first||now-(rep[k]||0)>(rep[k+'n']?110:380)){if(!first)rep[k+'n']=1;rep[k]=now;
        if(k==='l'||k==='r'){if(!adjust(k==='l'?-1:1))move(k==='l'?-1:1,0)}else move(0,k==='u'?-1:1)}}else{rep[k+'n']=0}}
  const edge=i=>B(i)&&!prev['b'+i];
  if(edge(0)){ensure();press()}
  if(edge(1))back();
  if(edge(2))clickId('manualSaveBtn');
  if(edge(3)||edge(9))clickId('advanceBtn');
  if(edge(4))tabs(-1,false);if(edge(5))tabs(1,false);
  if(edge(6))tabs(-1,true);if(edge(7))tabs(1,true);
  if(edge(8)){hintsOn=!hintsOn;help(hintsOn)}
  const ry=ax(3),rx=ax(2);if(Math.abs(ry)>.2||Math.abs(rx)>.2){const host=(cur&&(()=>{let e=cur.parentElement;while(e&&e!==document.body){const cs=getComputedStyle(e);if(/(auto|scroll)/.test(cs.overflowY)&&e.scrollHeight>e.clientHeight+4)return e;e=e.parentElement}return null})())||(layer()===document.body?null:layer());
    const dy=ry*18,dx=rx*18;if(host&&host!==document.body)host.scrollBy(dx,dy);else window.scrollBy(dx,dy)}
  for(let i=0;i<gp.buttons.length;i++)prev['b'+i]=B(i);Object.assign(prev,dir);lastPad=now;requestAnimationFrame(frame)}
const css=document.createElement('style');css.textContent=`
.gp-mode .gp-focus{outline:3px solid #f5b400!important;outline-offset:3px!important;box-shadow:0 0 0 6px rgba(245,180,0,.28),0 0 22px rgba(245,180,0,.45)!important;position:relative;z-index:2}
.gp-mode{cursor:none}
#v380Help{position:fixed;left:50%;bottom:10px;transform:translateX(-50%);z-index:30000;display:flex;gap:14px;flex-wrap:wrap;justify-content:center;background:rgba(5,8,14,.88);border:1px solid rgba(255,255,255,.14);border-radius:999px;padding:8px 18px;font:700 13px/1.2 system-ui,sans-serif;color:#e2e8f0;pointer-events:none;max-width:96vw}
#v380Help i{display:inline-grid;place-items:center;min-width:22px;height:22px;padding:0 4px;margin-right:5px;border-radius:999px;background:#f5b400;color:#111;font-style:normal;font-size:11px}
#v380Help i+i{margin-left:-2px}
@media (min-width:1600px){.gp-mode{font-size:110%}}`;document.head.appendChild(css);
window.addEventListener('gamepadconnected',()=>{});requestAnimationFrame(frame);
window.BM27Controller={move,press,back,tabs,focus:setFocus,state:()=>({on,cur})};
})();
