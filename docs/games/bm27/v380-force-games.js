/* BM27 v3.8.0 — Force-add games. A "⚡ FORCE ADD GAME" button on the Schedule page adds a game against any
   school on any future date, ignoring the 26-game limit and the Feb 25 regular-season cutoff. Forced games are
   never moved or removed by the schedule rules, and they still count in your record. */
(()=>{'use strict';
if(window.__BM27_V380F__)return;window.__BM27_V380F__=true;
const $=id=>document.getElementById(id);const eq=(a,b)=>String(a)===String(b);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const save=()=>{try{return typeof current!=='undefined'&&current&&current.teams?current:null}catch{return null}};
const toast2=m=>{try{toast(m)}catch{}};
const uid2=()=>{try{return uid()}catch{return 'f'+Date.now().toString(36)+Math.random().toString(36).slice(2,7)}};
function options(s){const me=String(s.schoolId);const mo=s.teams.filter(t=>t&&t.name&&!eq(t.id,me)&&!t.outOfState&&!t.nationalOnly).sort((a,b)=>a.name.localeCompare(b.name));
  const oos=s.teams.filter(t=>t&&t.name&&!eq(t.id,me)&&(t.outOfState||t.nationalOnly)).sort((a,b)=>a.name.localeCompare(b.name));
  return`<optgroup label="Missouri">${mo.map(t=>`<option value="${esc(t.id)}">${esc(t.name)} (C${esc(t.class)})</option>`).join('')}</optgroup>${oos.length?`<optgroup label="Out of state">${oos.map(t=>`<option value="${esc(t.id)}">${esc(t.name)}${t.state?' ('+esc(t.state)+')':''}</option>`).join('')}</optgroup>`:''}`}
function openDialog(){const s=save();if(!s)return;const d=document.createElement('dialog');d.className='v340-dialog';const next=new Date(new Date(s.day).getTime()+864e5).toISOString().slice(0,10);
  d.innerHTML=`<form method="dialog" class="v340-form" data-force="1"><h3>⚡ Force Add Game</h3><p class="muted small">Adds the game no matter what — the game limit and the Feb 25 cutoff are ignored, and it won't be moved or removed. You have ${(s.schedule||[]).length} games.</p>
    <label class="v380-lab">Opponent<select id="v380Opp">${options(s)}</select></label>
    <label class="v380-lab">Date<input type="date" id="v380Date" data-force="1" min="${next}" value="${next}"></label>
    <label class="v380-lab">Site<select id="v380Site"><option value="home">Home</option><option value="away">Away</option><option value="neutral">Neutral</option></select></label>
    <label class="v380-lab">Label<select id="v380Type"><option>Regular Season</option><option>Non-Conference</option><option>Showcase</option><option>Rivalry</option><option>Exhibition</option></select></label>
    <div class="v340-row"><button class="primary" value="ok">FORCE ADD</button><button class="secondary" value="cancel" formnovalidate>CANCEL</button></div></form>`;
  document.body.appendChild(d);d.showModal();
  d.addEventListener('close',()=>{if(d.returnValue!=='ok')return d.remove();const date=$('v380Date').value,opp=$('v380Opp').value,site=$('v380Site').value,type=$('v380Type').value;d.remove();
    if(!date||new Date(`${date}T19:00:00`)<=new Date(s.day))return toast2('Pick a date after today.');
    const same=(s.schedule||[]).filter(g=>String(g.date).slice(0,10)===date);if(same.length&&!confirm(`You already play on ${date}. Add a second game that day anyway?`))return;
    const t=s.teams.find(x=>eq(x.id,opp));const g={id:uid2(),opponentId:opp,date:new Date(`${date}T19:00:00`).toISOString(),home:site==='home',neutral:site==='neutral',played:false,type:type==='Exhibition'?'Regular Season':type,label:type,forced:true,v330s:Number(s.season),source:'manual'};
    if(type==='Exhibition')g.exhibitionLabel=true;s.schedule.push(g);s.schedule.sort((a,b)=>new Date(a.date)-new Date(b.date));
    try{window.BM27SeasonEngine?.migrate?.(s)}catch{}try{persist()}catch{}try{renderAll()}catch{}toast2(`⚡ Forced: ${site==='away'?'@':'vs'} ${t?.name||'opponent'} on ${new Date(g.date).toLocaleDateString(undefined,{month:'short',day:'numeric'})}`)})}
function ui(){const s=save(),page=$('schedulePage');if(!s||!page)return;if($('v380Force'))return;const b=document.createElement('button');b.id='v380Force';b.type='button';b.className='secondary';b.textContent='⚡ FORCE ADD GAME';b.style.margin='0 8px 12px 0';b.onclick=openDialog;page.prepend(b)}
const css=document.createElement('style');css.textContent='.v380-lab{display:flex;flex-direction:column;gap:4px;font-size:12px;margin:6px 0}';document.head.appendChild(css);
setInterval(()=>{try{ui()}catch{}},1200);
window.BM27ForceGame={open:openDialog};
})();
