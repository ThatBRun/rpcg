/* BM27 v3.4.4 — Selection Sunday show. After the state tournaments the 68-team national field (best teams from
   every state + at-large picks) is locked in but kept secret. On the day the state tournaments start the show
   opens — whether you made the field or not — and announces the teams one at a time, 5 seconds apart, from the
   last team in up to the No. 1 overall seed. The bracket is built once the show is over. */
(()=>{'use strict';
if(window.__BM27_V344__)return;window.__BM27_V344__=true;
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const save=()=>{try{return typeof current!=='undefined'&&current&&current.teams?current:null}catch{return null}};
const V=()=>window.BM27V22;
const STEP=5000;
const STN=()=>window.BM27NationalField?.names||{};
function info(s,n,id){const t=V()?.nationalTeam?.(s,id)||{};const m=n.meta?.[id]||{};const st=m.st||(String(t.state||'').length===2?String(t.state).toUpperCase():'MO');
  return{name:id==='national-user'?(myTeam()?.name||t.name):(t.name||m.name||'TBD'),city:t.city||'',st,stName:m.stName||STN()[st]||st,rec:m.rec||`${t.wins||0}-${t.losses||0}`,bid:m.bid||(id===n.automaticBidId?'auto':'at-large'),nrank:m.nrank}}
function ensureNationals(s){if(s.v22?.nationals)return;if(!(V()?.nationalsReady?V().nationalsReady(s):(s.tournaments||[]).some(t=>(t.type==='State Tournament'||t.kind==='State Tournament')&&t.championId)))return;try{V()?.createNationals?.(s)}catch(e){console.warn('BM27 nationals create',e)}}
function due(s){const n=s?.v22?.nationals;return !!(n&&n.pending&&new Date(s.day)>=new Date(n.selectionDate))}

let timer=null;
function open(){const s=save(),n=s?.v22?.nationals;if(!n||!n.pending||$('ssShow'))return;
  const f=n.field,me=myTeam();const order=f.map((id,i)=>({id,seed:i+1})).reverse();   // announce from seed 68 up to the No. 1 overall seed
  const d=document.createElement('div');d.id='ssShow';d.className='ss-wrap';
  d.innerHTML=`<div class="ss-box"><p class="ss-eyebrow">VARSITY MARCH MADNESS · ${esc(n.season)}-${String(+n.season+1).slice(2)}</p><h1>SELECTION SUNDAY</h1>
   <p class="ss-sub">${n.autoCount||51} automatic bids — the best team in every state — plus ${68-(n.autoCount||51)} at-large picks. ${n.statesRepresented?`${n.statesRepresented} states represented.`:''}</p>
   <div class="ss-now" id="ssNow"><p class="ss-q">The committee has made its picks.<br>Is <b>${esc(me.name)}</b> dancing?</p></div>
   <div class="ss-prog"><div id="ssBar"></div></div><p class="ss-count" id="ssCount">Starting the show…</p>
   <div class="ss-board" id="ssBoard"></div>
   <div id="ssEnd" class="hidden"></div>
   <div class="ss-ctrl"><button type="button" class="secondary" id="ssSkip">SKIP TO THE FULL FIELD</button></div></div>`;
  document.body.appendChild(d);
  let i=0;const board=$('ssBoard');
  const card=(o,big)=>{const t=info(s,n,o.id);const mine=o.id==='national-user';return`<div class="ss-card ${big?'big':''} ${mine?'me':''} ${t.bid==='auto'?'auto':''}"><b class="ss-seed">${o.seed}</b><div><span class="ss-name">${esc(t.name)}</span><span class="ss-meta">${esc(t.city?t.city+', ':'')}${esc(t.stName)} · ${esc(t.rec)}</span></div><em>${t.bid==='auto'?`AUTO · ${esc(t.st)}`:'AT-LARGE'}</em></div>`};
  const step=()=>{if(i>=order.length)return finish();const o=order[i++];const t=info(s,n,o.id);const mine=o.id==='national-user';
    $('ssNow').innerHTML=`<p class="ss-label">${o.seed===1?'THE NO. 1 OVERALL SEED':o.seed>60?'FIRST FOUR':`NO. ${o.seed} OVERALL SEED`}</p>${card(o,true)}<p class="ss-why">${t.bid==='auto'?`Automatic bid — best team in ${esc(t.stName)}${o.id===n.automaticBidId?(n.autoByRank?' (Missouri\'s top-ranked team)':` (Class ${n.automaticBidClass} state champion)`):''}`:`At-large selection — No. ${t.nrank||'?'} in the national rankings`}</p>${mine?'<p class="ss-yes">🎉 YOU\'RE IN!</p>':''}`;
    board.insertAdjacentHTML('afterbegin',card(o,false));$('ssBar').style.width=`${i/order.length*100}%`;$('ssCount').textContent=`Team ${i} of ${order.length} selected`;
    $('ssNow').classList.toggle('mine',mine);
    timer=setTimeout(step,STEP)};
  const finish=()=>{clearTimeout(timer);timer=null;$('ssSkip').classList.add('hidden');$('ssBar').style.width='100%';$('ssCount').textContent=`All ${order.length} teams selected`;
    if(board.children.length<order.length){board.innerHTML=order.map(o=>card(o,false)).reverse().join('')}
    const out=(n.lastFourOut||[]).map(id=>info(s,n,id));$('ssNow').classList.remove('mine');
    $('ssNow').innerHTML=n.userSelected?`<div class="ss-me in"><p>🎉 YOU'RE IN!</p><b>${esc(me.name)} — No. ${n.userSeed} overall seed</b><span>${n.automaticBidId==='national-user'?(n.autoByRank?'Automatic bid as Missouri\'s top-ranked team':'Automatic bid as Missouri\'s top-class state champion'):'At-large bid · national rank #'+n.userRank}${n.userSeed>60?' · First Four play-in':''}</span></div>`
      :`<div class="ss-me out"><p>NOT THIS YEAR</p><b>${esc(me.name)} finished No. ${n.userRank} nationally</b><span>You can still follow the whole tournament.</span></div>`;
    $('ssEnd').classList.remove('hidden');$('ssEnd').innerHTML=`${out.length?`<h4>LAST FOUR OUT</h4><div class="ss-out">${out.map(t=>`<span>${esc(t.name)} <i>${esc(t.st)} · ${esc(t.rec)}</i></span>`).join('')}</div>`:''}
      <p class="ss-note">Full placement bracket: every team plays every round — win and keep climbing, lose and play for the next place down. All 68 teams finish with a final place.</p>
      <button type="button" class="primary ss-go" id="ssGo">REVEAL THE BRACKET</button>`;
    $('ssGo').onclick=()=>{const s2=save();try{V()?.revealNationals?.(s2)}catch(e){console.warn('BM27 reveal',e)}try{persist()}catch{}d.remove();try{renderAll()}catch{}
      try{document.querySelector('#v22NationalsNav,[data-page="nationals"]')?.click()}catch{}try{toast(s2.v22?.nationals?.userSelected?'Bracket revealed — your first game is on the schedule.':'Bracket revealed.')}catch{}}};
  $('ssSkip').onclick=finish;
  timer=setTimeout(step,3000)}
window.BM27SelectionSunday={open,due:()=>due(save()),stepMs:STEP};

setInterval(()=>{try{const s=save();if(!s||$('game')?.classList.contains('hidden'))return;ensureNationals(s);if(due(s)&&!$('ssShow'))open()}catch(e){console.warn('BM27 v344',e)}},1200);
})();
