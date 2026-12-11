/* BM27 v3.3 — Regular season ends February 25 + view any team.
   1) Every regular-season game (yours and the AI's) is played on or before Feb 25. Games scheduled
      later are pulled back in order; new games/tournaments can't be added after Feb 25, and nothing
      can be added once the date has passed. District/State postseason runs after as before.
   2) Teams page (and clickable team names in Conference/Standings): any school's roster, ratings,
      record and full schedule/results. */
(()=>{'use strict';
if(window.__BM27_V330__)return;window.__BM27_V330__=true;
const VERSION='3.3.0';
const $=id=>document.getElementById(id);
const eq=(a,b)=>String(a)===String(b);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const save=()=>{try{return typeof current!=='undefined'&&current&&current.teams?current:null}catch{return null}};
const me=()=>{try{return myTeam()}catch{return null}};
const DAY=864e5;
const endOf=s=>new Date(`${(Number(s?.season)||2026)+1}-02-25T21:00:00`);   // last tip-off of the regular season
const endKey=s=>`${(Number(s?.season)||2026)+1}-02-25`;
const POST=/district|sectional|quarterfinal|state tournament|state championship|state final|playoff|postseason|madness|national|conference tournament|conference opening|conference championship/i;
const isPost=(g,s)=>{if(POST.test(String(g.type||''))||POST.test(String(g.roundName||'')))return true;const t=g.tournamentId&&(s.tournaments||[]).find(x=>eq(x.id,g.tournamentId));return !!(t&&POST.test(String(t.type||t.kind||t.name||'')))};
const toast2=m=>{try{toast(m)}catch{alert(m)}};
const fmt=d=>new Date(d).toLocaleDateString(undefined,{month:'short',day:'numeric'});

/* ---------- 1. Feb 25 ---------- */
// Spread a list of games evenly from `from` to `end`, keeping their order (time of day kept).
function squeeze(games,from,end,minGap,stretch){
  if(!games.length)return 0;games.sort((a,b)=>new Date(a.date)-new Date(b.date));
  const first=Math.max(from.getTime(),new Date(games[0].date).getTime());const span=end.getTime()-first;
  const oldSpan=Math.max(1,new Date(games[games.length-1].date).getTime()-first);let n=0,prev=-Infinity;
  for(const g of games){const t=new Date(g.date).getTime();let nt=first+Math.max(0,t-first)*(stretch?span/oldSpan:Math.min(1,span/oldSpan));
    if(minGap&&nt<prev+minGap)nt=prev+minGap;const d=new Date(nt);const o=new Date(g.date);d.setHours(o.getHours(),o.getMinutes(),0,0);
    if(d>end)d.setTime(end.getTime());if(d.toISOString()!==new Date(g.date).toISOString()){g.date=d.toISOString();n++}prev=d.getTime()}
  return n}
let known=new Map();   // save id -> ids of your games already seen (to catch games added after the deadline)
const off=s=>s?.v340?.settings?.feb25===false;
function enforce(s=save()){
  if(!s||off(s))return;const end=endOf(s),today=new Date(s.day),eng=window.BM27SeasonEngine?.state?.(s);
  const sched=s.schedule||[];const seen=known.get(s.id);let removed=0,moved=0;
  // 0) once a season: spread the remaining regular season out so the last games are played on Feb 25
  const regU=g=>!g.played&&!g.tournamentId&&!g.forced&&!isPost(g,s);
  if(today<end){const pend=sched.filter(g=>regU(g)&&new Date(g.date)>today);
    if(pend.length&&!pend.some(g=>g.v330s===Number(s.season))){const tdays=new Set(sched.filter(g=>g.tournamentId).map(g=>String(g.date).slice(0,10)));moved+=squeeze(pend,new Date(Math.max(today.getTime()+DAY,new Date(pend.sort((x,y)=>new Date(x.date)-new Date(y.date))[0].date).getTime())),end,DAY,true);
      for(const g of pend){let k=0;while(tdays.has(String(g.date).slice(0,10))&&k++<3){const d=new Date(g.date);d.setDate(d.getDate()-1);g.date=d.toISOString()}}
      if(eng)for(const g of pend){const eg=g.engineGameId&&eng.games.find(x=>eq(x.id,g.engineGameId));if(eg&&eg.status!=='final')eg.date=g.date}
      for(const g of pend)g.v330s=Number(s.season)}}
  if(eng&&today<end&&eng.v330Stretch!==Number(s.season)){const ai=eng.games.filter(g=>g.status!=='final'&&!g.userVisible&&!g.tournamentId&&!isPost(g,s)&&Number(g.season||s.season)===Number(s.season)&&new Date(g.date)>today);
    if(ai.length){moved+=squeeze(ai,new Date(Math.max(today.getTime()+DAY,new Date(ai.sort((x,y)=>new Date(x.date)-new Date(y.date))[0].date).getTime())),end,0,true);eng.v330Stretch=Number(s.season)}}
  // a) new games of yours dated after Feb 25 (or any new regular game once Feb 25 has passed) are refused
  if(seen){for(let i=sched.length-1;i>=0;i--){const g=sched[i];if(seen.has(String(g.id))||g.played||g.forced||isPost(g,s))continue;
    if(new Date(g.date)>end||today>end){if(g.tournamentId)continue;sched.splice(i,1);removed++;if(eng&&g.engineGameId)eng.games=eng.games.filter(x=>!eq(x.id,g.engineGameId))}}}
  // b) your existing unplayed regular games after Feb 25 move earlier (one per day at most)
  const late=sched.filter(g=>!g.played&&!g.tournamentId&&!g.forced&&!isPost(g,s)&&new Date(g.date)>end);
  if(late.length&&today<end){const pending=sched.filter(g=>!g.played&&!g.tournamentId&&!g.forced&&!isPost(g,s)&&new Date(g.date)>today);
    moved+=squeeze(pending,new Date(today.getTime()+DAY),end,DAY);
    // too many games for the days left: drop the extras
    for(const g of pending)if(new Date(g.date)>end){if(g.seniorNight||eq(g.id,s.seniorNightGameId)){g.date=new Date(end).toISOString();continue}const i=sched.indexOf(g);if(i>=0){sched.splice(i,1);removed++;if(eng&&g.engineGameId)eng.games=eng.games.filter(x=>!eq(x.id,g.engineGameId))}}
    if(eng)for(const g of pending){const eg=g.engineGameId&&eng.games.find(x=>eq(x.id,g.engineGameId));if(eg&&eg.status!=='final')eg.date=g.date}}
  // c) AI regular-season games after Feb 25 move earlier (order kept)
  if(eng){const ai=eng.games.filter(g=>g.status!=='final'&&!g.userVisible&&!g.tournamentId&&!isPost(g,s)&&Number(g.season||s.season)===Number(s.season));
    if(ai.some(g=>new Date(g.date)>end))moved+=squeeze(ai.filter(g=>new Date(g.date)>today),new Date(Math.max(today.getTime()+DAY,new Date(`${s.season}-11-24T12:00:00`).getTime())),end,0)}
  known.set(s.id,new Set(sched.map(g=>String(g.id))));
  if(removed&&seen)toast2(today>end?'The regular season is over — no more games can be added.':`Regular season ends Feb 25 — games after that can't be added.`);
  if(moved||removed){sched.sort((a,b)=>new Date(a.date)-new Date(b.date));try{persist()}catch{}}
  return {moved,removed};
}
// date pickers: can't pick past Feb 25; forms with a later date (or anything once it has passed) are stopped
function capInputs(){const s=save();if(!s)return;if(off(s)){document.querySelectorAll('input[type="date"][max]').forEach(i=>i.removeAttribute('max'));return}const k=endKey(s);
  document.querySelectorAll('input[type="date"]:not([data-force])').forEach(i=>{if(i.max!==k)i.max=k;if(i.value&&i.value>k){i.value=k}})}
function blocked(root){const s=save();if(!s||!root||off(s)||root.dataset?.force)return false;const dates=[...root.querySelectorAll('input[type="date"]')];if(!dates.length)return false;
  const k=endKey(s);if(new Date(s.day)>endOf(s))return'The regular season ended Feb 25 — no more games or tournaments can be added.';
  if(dates.some(i=>i.value&&i.value>k))return`The regular season ends Feb 25 — pick a date on or before ${fmt(endOf(s))}.`;return false}
const isCancel=b=>!!b&&(/cancel|close/i.test(b.value||'')||b.classList?.contains('icon-btn')||b.formNoValidate);
document.addEventListener('submit',e=>{if(isCancel(e.submitter))return;const m=blocked(e.target);if(m){e.preventDefault();e.stopImmediatePropagation();toast2(m)}},true);
document.addEventListener('click',e=>{const b=e.target.closest?.('form button:not([type="button"]),input[type="submit"]');if(!b||isCancel(b))return;const m=blocked(b.form||b.closest('dialog,form,.modal'));if(m){e.preventDefault();e.stopImmediatePropagation();toast2(m)}},true);

/* ---------- 2. Teams viewer ---------- */
const mo=t=>t&&!t.outOfState&&!t.nationalOnly&&!t.international&&!t.isInternational;
let viewId=null,filt={q:'',cls:'',conf:''};
function teamOvr(t){try{const r=(t.roster||[]).filter(p=>Number.isFinite(+p.overall));return r.length?teamRating(r):(t.rating||t.overall||'—')}catch{return t.rating||'—'}}
function gamesFor(t,s){const season=Number(s.season);const out=[];
  if(eq(t.id,s.schoolId)){for(const g of s.schedule||[]){const o=s.teams.find(x=>eq(x.id,g.opponentId));out.push({date:g.date,opp:o,home:g.home,type:g.type||'Regular Season',played:!!g.played,us:+g.myScore,them:+g.oppScore})}}
  else for(const g of window.BM27SeasonEngine?.state?.(s)?.games||[]){if(Number(g.season||season)!==season)continue;const a=eq(g.team1Id,t.id),b=eq(g.team2Id,t.id);if(!a&&!b)continue;
    const o=s.teams.find(x=>eq(x.id,a?g.team2Id:g.team1Id));const fin=g.status==='final';out.push({date:g.date,opp:o,home:a,type:g.type||'Regular Season',played:fin,us:a?+g.score1:+g.score2,them:a?+g.score2:+g.score1})}
  return out.sort((x,y)=>new Date(x.date)-new Date(y.date))}
function link(t){return t?`<a href="#" class="v330-link" data-team="${esc(t.id)}">${esc(t.name)}</a>`:'TBD'}
function ensureShell(){const main=document.querySelector('#game main'),nav=document.querySelector('#sidebar nav');if(!main||!nav)return false;
  if(!$('v330Nav')){const b=document.createElement('button');b.type='button';b.className='nav';b.id='v330Nav';b.textContent='Teams';b.onclick=()=>open(null);nav.appendChild(b);try{window.BM27V280?.addGroup?.('teams330','TEAMS',['v330Nav'])}catch{}}
  if(!$('v330Page')){const sec=document.createElement('section');sec.id='v330Page';sec.className='page';main.appendChild(sec)}return true}
function open(id){if(!save())return;ensureShell();viewId=id;window.BM27V330.viewing=id||null;document.querySelectorAll('#game .nav').forEach(x=>x.classList.toggle('active',x.id==='v330Nav'));document.querySelectorAll('#game .page').forEach(p=>p.classList.remove('active'));$('v330Page').classList.add('active');if($('pageTitle'))$('pageTitle').textContent='Teams';render();window.scrollTo({top:0})}
function render(){const s=save(),host=$('v330Page');if(!s||!host)return;const t=viewId&&s.teams.find(x=>eq(x.id,viewId));host.innerHTML=t?detail(t,s):list(s);wire(s)}
function list(s){const teams=s.teams.filter(mo);const confs=[...new Set(teams.map(t=>t.conference||'Independent'))].sort();
  const q=filt.q.toLowerCase();const rows=teams.filter(t=>(!q||String(t.name).toLowerCase().includes(q))&&(!filt.cls||eq(t.class,filt.cls))&&(!filt.conf||(t.conference||'Independent')===filt.conf)).sort((a,b)=>String(a.name).localeCompare(String(b.name)));
  return`<div class="section-head"><div><p class="eyebrow">SCOUTING</p><h3>Every Team</h3><p class="muted small">Tap a school to see its roster and schedule. ${teams.length} Missouri schools.</p></div></div>
  <div class="v330-filters"><input id="v330Q" placeholder="Search schools…" value="${esc(filt.q)}"><select id="v330C"><option value="">All classes</option>${[1,2,3,4,5,6].map(c=>`<option ${eq(filt.cls,c)?'selected':''} value="${c}">Class ${c}</option>`).join('')}</select><select id="v330F"><option value="">All conferences</option>${confs.map(c=>`<option ${filt.conf===c?'selected':''}>${esc(c)}</option>`).join('')}</select></div>
  <div class="card"><table class="cl-table v330-list"><thead><tr><th>SCHOOL</th><th>CLASS</th><th>CONFERENCE</th><th>RECORD</th><th>OVR</th></tr></thead><tbody>${rows.slice(0,300).map(t=>`<tr data-team="${esc(t.id)}" class="${eq(t.id,s.schoolId)?'mine':''}"><td>${esc(t.name)}</td><td>C${esc(t.class)}${t.district?` · D${esc(t.district)}`:''}</td><td>${esc(t.conference||'Independent')}</td><td>${t.wins||0}-${t.losses||0}</td><td><b>${teamOvr(t)}</b></td></tr>`).join('')}</tbody></table>${rows.length>300?`<p class="muted small">Showing 300 of ${rows.length} — narrow the search.</p>`:''}${rows.length?'':'<p class="muted small">No schools match.</p>'}</div>`}
function detail(t,s){const games=gamesFor(t,s);const roster=(t.roster||[]).slice().sort((a,b)=>(b.overall||0)-(a.overall||0));
  const reg=games.filter(g=>!POST.test(g.type));const left=reg.filter(g=>!g.played).length;
  const ppg=p=>{const st=p.stats||{};const gp=+st.games||+st.gp||0;return gp?((+st.points||+st.pts||0)/gp).toFixed(1):'—'};
  return`<div class="section-head"><div><p class="eyebrow">SCOUTING REPORT</p><h3>${esc(t.name)} ${esc(t.mascot||'')}</h3><p class="muted small">Class ${esc(t.class)}${t.district?` · District ${esc(t.district)}`:''} · ${esc(t.conference||'Independent')} · ${t.wins||0}-${t.losses||0} · Team OVR ${teamOvr(t)}</p></div><button type="button" class="secondary" id="v330Back">← ALL TEAMS</button></div>
  <div class="cl-grid2"><div class="card"><h4>ROSTER</h4>${roster.length?`<div class="v330-scroll"><table class="cl-table"><thead><tr><th>PLAYER</th><th>POS</th><th>GR</th><th>HT</th><th>OVR</th><th>SHT</th><th>FIN</th><th>DEF</th><th>PAS</th><th>REB</th><th>ATH</th><th>PPG</th></tr></thead><tbody>${roster.map(p=>`<tr><td><b>${esc(p.name)}</b></td><td>${esc(p.pos)}</td><td>${esc(p.grade)}</td><td>${esc(p.height)}</td><td class="rating">${p.overall??'—'}</td><td>${p.shooting??''}</td><td>${p.finishing??''}</td><td>${p.defense??''}</td><td>${p.passing??''}</td><td>${p.rebounding??''}</td><td>${p.athleticism??''}</td><td>${ppg(p)}</td></tr>`).join('')}</tbody></table></div>`:'<p class="muted small">No roster on file for this school.</p>'}</div>
  <div class="card"><h4>SCHEDULE & RESULTS</h4><p class="muted small">${reg.length} regular-season games · ${left} left · season ends Feb 25</p>${games.map(g=>`<div class="v320-g ${g.played?(g.us>g.them?'w':'l'):''}"><span>${fmt(g.date)} · ${g.home?'vs':'@'} ${link(g.opp)}${POST.test(g.type)||/tournament/i.test(g.type)?` <em class="muted small">${esc(g.type)}</em>`:''}</span><b>${g.played?`${g.us>g.them?'W':'L'} ${g.us}-${g.them}`:''}</b></div>`).join('')||'<p class="muted small">No games scheduled.</p>'}</div></div>`}
function wire(s){const h=$('v330Page');if(!h)return;
  h.querySelector('#v330Back')?.addEventListener('click',()=>open(null));
  const q=h.querySelector('#v330Q');if(q){q.oninput=()=>{filt.q=q.value;const pos=q.selectionStart;render();const n=$('v330Q');n.focus();try{n.setSelectionRange(pos,pos)}catch{}}}
  h.querySelector('#v330C')?.addEventListener('change',e=>{filt.cls=e.target.value;render()});
  h.querySelector('#v330F')?.addEventListener('change',e=>{filt.conf=e.target.value;render()})}
// click any team row/link (Teams list, Conference table, scouting schedules) -> scouting report
document.addEventListener('click',e=>{if(!e.target.closest?.('#v330Page'))try{window.BM27V330.viewing=$('v330Page')?.classList.contains('active')?window.BM27V330.viewing:null}catch{}const el=e.target.closest?.('[data-team]');if(el&&el.closest('#v330Page,#v320Page')){e.preventDefault();open(el.dataset.team);return}
  const row=e.target.closest?.('#v320Page tbody tr, #standingsPage tbody tr, #standings tbody tr');if(!row)return;const s=save();if(!s)return;
  const txt=row.textContent;const t=s.teams.filter(mo).filter(x=>txt.includes(x.name)).sort((a,b)=>b.name.length-a.name.length)[0];if(t){e.preventDefault();open(t.id)}});

/* ---------- wiring ---------- */
function wrap(name){const f=window[name];if(typeof f!=='function'||f.__v330)return;const w=function(){const r=f.apply(this,arguments);try{enforce()}catch(e){console.warn('BM27 season end',e)}return r};w.__v330=true;window[name]=w;try{if(name==='openSave')openSave=w;if(name==='advance')advance=w}catch{}}
let last='';
setInterval(()=>{try{['openSave','advance'].forEach(wrap);const s=save();if(!s||$('game')?.classList.contains('hidden'))return;ensureShell();capInputs();
  const sig=[s.id,s.day,(s.schedule||[]).length,window.BM27SeasonEngine?.state?.(s)?.games?.length].join('|');if(sig!==last){last=sig;enforce(s)}}catch(e){console.warn('BM27 v330',e)}},700);
window.BM27V330={version:VERSION,enforce,open,endOf};
})();
