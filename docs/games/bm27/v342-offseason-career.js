/* BM27 v3.4 — Offseason & career.
   1) MSHSAA SUMMER SHOWDOWN: each offseason you choose Summer + Fall Leagues OR one statewide event with
      every MSHSAA school. 10 rounds, everyone plays all 10 (winners play winners, losers play losers), and
      every school gets a final place — 1st to last. Rounds 1-5 are the summer, rounds 6-10 the fall.
   2) COACHING CAROUSEL (optional): after a season, other schools can offer you their job, or you can apply.
   3) RETIREMENT (optional): retire with a career ceremony; you can always come back. */
(()=>{'use strict';
if(window.__BM27_V342__)return;window.__BM27_V342__=true;
const P=()=>window.BM27P340;const $=id=>document.getElementById(id);
const eq=(a,b)=>String(a)===String(b);
const ROUNDS=10,SUMMER_ROUNDS=5;
const DATES=(y)=>[`${y}-06-06`,`${y}-06-13`,`${y}-06-20`,`${y}-06-27`,`${y}-07-11`,`${y}-09-12`,`${y}-09-19`,`${y}-09-26`,`${y}-10-03`,`${y}-10-10`];
const phase=s=>{try{return window.BM27V2736?.phase?.(s)||'regular'}catch{return 'regular'}};
function st(s){const v=s.v342=s.v342||{};v.choice=v.choice||{};v.history=v.history||[];v.schools=v.schools||[];v.offers=v.offers||{};v.applied=v.applied||{};return v}
const mo=t=>t&&!t.outOfState&&!t.nationalOnly&&!t.international&&!t.isInternational;
const rating=t=>{try{const r=(t.roster||[]).filter(p=>Number.isFinite(+p.overall));return r.length?teamRating(r):(+t.rating||65)}catch{return +t.rating||65}};

/* ================= 1. SUMMER SHOWDOWN ================= */
function sd(s){const v=st(s);return v.sd&&v.sd.season===+s.season?v.sd:null}
function startShowdown(s){const v=st(s),teams=s.teams.filter(mo);
  const ids=teams.map(t=>String(t.id));if(ids.length%2)ids.push('sd-select');
  v.sd={season:+s.season,ids,rec:Object.fromEntries(ids.map(id=>[id,{w:0,l:0,pf:0,pa:0,opp:[]}])),rounds:[],done:false,seed:Object.fromEntries(teams.map(t=>[String(t.id),rating(t)]))};
  v.choice[+s.season]='showdown';
  // remove any unplayed hand-made league games
  s.leagues=s.leagues||{summer:[],fall:[]};s.leagues.summer=(s.leagues.summer||[]).filter(g=>g.played);s.leagues.fall=(s.leagues.fall||[]).filter(g=>g.played);
  pairRound(s);s.news=s.news||[];s.news.unshift({date:s.day,category:'Summer Showdown',text:`🏟️ The MSHSAA Summer Showdown is on: ${teams.length} schools, 10 rounds, every school gets a final place.`});P().persist();try{renderAll()}catch{}}
function pairRound(s){const v=st(s),x=v.sd;if(!x||x.rounds.length>=ROUNDS)return;const r=x.rounds.length;
  const order=x.ids.slice().sort((a,b)=>(x.rec[b].w-x.rec[a].w)||((x.seed[b]||0)-(x.seed[a]||0))||(a<b?-1:1));const used=new Set(),games=[];
  for(let i=0;i<order.length;i++){const a=order[i];if(used.has(a))continue;let j=i+1;while(j<order.length&&(used.has(order[j])||x.rec[a].opp.includes(order[j])))j++;if(j>=order.length){j=i+1;while(used.has(order[j]))j++}
    const b=order[j];used.add(a);used.add(b);games.push({a,b,sa:null,sb:null})}
  x.rounds.push(games);
  // your game goes in the league list so it plays like any league game
  const mine=games.find(g=>eq(g.a,s.schoolId)||eq(g.b,s.schoolId));if(!mine)return;const opp=eq(mine.a,s.schoolId)?mine.b:mine.a;const type=r<SUMMER_ROUNDS?'summer':'fall';
  s.leagues[type]=s.leagues[type]||[];s.leagues[type].push({id:`sd-${x.season}-${r+1}`,opponentId:opp==='sd-select'?(s.teams.find(t=>!mo(t))?.id||opp):opp,date:new Date(`${DATES(x.season)[r]}T18:00:00`).toISOString(),home:r%2===0,neutral:true,played:false,type:type==='summer'?'Summer League':'Fall League',showdown:true,round:r+1})}
function simPair(x,g){const ra=x.seed[g.a]??60,rb=x.seed[g.b]??60;const pa=1/(1+Math.pow(10,(rb-ra)/11));const aw=Math.random()<pa;const base=52+Math.round(Math.random()*20);const m=1+Math.floor(Math.random()*16);return aw?[base+m,base]:[base,base+m]}
function record(x,g){const A=x.rec[g.a],B=x.rec[g.b];A.pf+=g.sa;A.pa+=g.sb;B.pf+=g.sb;B.pa+=g.sa;A.opp.push(g.b);B.opp.push(g.a);if(g.sa>g.sb){A.w++;B.l++}else{B.w++;A.l++}}
// after you play your round game: finish the round, then pair the next one when its phase allows
function tickShowdown(s){const x=sd(s);if(!x||x.done)return false;let ch=false;const r=x.rounds.length-1,round=x.rounds[r];
  if(round&&round.some(g=>g.sa==null)){const lg=[...(s.leagues.summer||[]),...(s.leagues.fall||[])].find(g=>g.id===`sd-${x.season}-${r+1}`);
    if(!lg||lg.played){for(const g of round){if(g.sa!=null)continue;if(lg&&(eq(g.a,s.schoolId)||eq(g.b,s.schoolId))){const mineA=eq(g.a,s.schoolId);g.sa=mineA?+lg.myScore:+lg.oppScore;g.sb=mineA?+lg.oppScore:+lg.myScore;if(g.sa===g.sb)g.sa++}else[g.sa,g.sb]=simPair(x,g);record(x,g)}ch=true}}
  const finished=x.rounds.length&&x.rounds[x.rounds.length-1].every(g=>g.sa!=null);
  if(finished&&x.rounds.length<ROUNDS){const next=x.rounds.length;const ph=phase(s);if(next<SUMMER_ROUNDS?ph==='summer':ph==='fall'){pairRound(s);ch=true}}
  else if(finished&&x.rounds.length===ROUNDS&&!x.done){x.done=true;const st2=standings(x);const mine=st2.findIndex(r=>eq(r.id,s.schoolId))+1;const champ=s.teams.find(t=>eq(t.id,st2[0].id));const R=x.rec[String(s.schoolId)]||{w:0,l:0};
    st(s).history.push({season:x.season,place:mine,of:st2.length,w:R.w,l:R.l,champion:champ?.name});s.news=s.news||[];s.news.unshift({date:s.day,category:'Summer Showdown',text:`🏆 ${champ?.name} won the MSHSAA Summer Showdown. ${P().me()?.name} finished ${ord(mine)} of ${st2.length} (${R.w}-${R.l}).`});
    try{window.BM27CoachLife?.addXP?.(mine===1?150:mine<=16?60:20,'Summer Showdown')}catch{}try{toast(`Summer Showdown final: you finished ${ord(mine)} of ${st2.length}`)}catch{}ch=true}
  return ch}
const ord=n=>{const s=['th','st','nd','rd'],v=n%100;return n+(s[(v-20)%10]||s[v]||s[0])};
function standings(x){const ids=x.ids.filter(id=>id!=='sd-select');const bh=id=>x.rec[id].opp.reduce((a,o)=>a+(x.rec[o]?.w||0),0);
  return ids.map(id=>({id,...x.rec[id],bh:bh(id)})).sort((a,b)=>(b.w-a.w)||(b.bh-a.bh)||((b.pf-b.pa)-(a.pf-a.pa))||((x.seed[b.id]||0)-(x.seed[a.id]||0)))}
let sdQ='',sdAll=false;
function renderShowdown(host){const p=P(),s=p.save(),esc=p.esc,x=sd(s),ph=phase(s),choice=st(s).choice[+s.season];const hist=st(s).history.slice().reverse();
  const histHtml=hist.length?`<div class="card"><h4>PAST SHOWDOWNS</h4>${hist.map(h=>`<div class="v320-g"><span>${h.season} · Champion: ${esc(h.champion)}</span><b>${ord(h.place)} of ${h.of} (${h.w}-${h.l})</b></div>`).join('')}</div>`:'';
  if(!x){const can=ph==='summer'&&!(s.leagues?.summer||[]).some(g=>g.played)&&choice!=='leagues';
    host.innerHTML=p.head('OFFSEASON','MSHSAA Summer Showdown','Every MSHSAA school. 10 rounds. Everyone plays all 10 games — winners play winners, losers play losers — and every school gets a final place, 1st to last.')+
    `<div class="card"><p>${can?'Choose your offseason. This replaces Summer League and Fall League for this year.':ph==='summer'?(choice==='leagues'?'You chose Summer & Fall Leagues this year.':'Summer League games have already been played this year.'):'The choice opens when Summer League starts (May 30), after the season ends.'}</p>
     ${can?'<div class="v340-row"><button type="button" class="primary" id="v342Go">PLAY THE SUMMER SHOWDOWN</button><button type="button" class="secondary" id="v342Leagues">SUMMER & FALL LEAGUES</button></div>':''}</div>${histHtml}`;
    $('v342Go')&&($('v342Go').onclick=()=>{startShowdown(s);renderShowdown(host)});$('v342Leagues')&&($('v342Leagues').onclick=()=>{st(s).choice[+s.season]='leagues';p.persist();try{document.querySelector('[data-page="leagues"]')?.click()}catch{}});return}
  const table=standings(x);const mineI=table.findIndex(r=>eq(r.id,s.schoolId));const name=id=>s.teams.find(t=>eq(t.id,id))?.name||'Showdown Select';
  const pools={};for(const r of table){const k=`${r.w}-${r.l}`;pools[k]=(pools[k]||0)+1}
  const myGames=x.rounds.map((rd,i)=>{const g=rd.find(g=>eq(g.a,s.schoolId)||eq(g.b,s.schoolId));if(!g)return'';const A=eq(g.a,s.schoolId);const opp=A?g.b:g.a;const us=A?g.sa:g.sb,them=A?g.sb:g.sa;
    return`<div class="v320-g ${us==null?'':us>them?'w':'l'}"><span>Round ${i+1} · ${new Date(DATES(x.season)[i]).toLocaleDateString(undefined,{month:'short',day:'numeric',timeZone:'UTC'})} · vs ${esc(name(opp))}</span><b>${us==null?(i<SUMMER_ROUNDS?'Play on Leagues page':'Fall')+'':`${us>them?'W':'L'} ${us}-${them}`}</b></div>`}).join('');
  const q=sdQ.toLowerCase();const rows=table.map((r,i)=>({...r,place:i+1})).filter(r=>!q||name(r.id).toLowerCase().includes(q));const view=sdAll||q?rows:rows.slice(0,25);
  host.innerHTML=p.head('OFFSEASON · '+x.season,'MSHSAA Summer Showdown',`${table.length} schools · Round ${Math.min(x.rounds.length,ROUNDS)} of ${ROUNDS}${x.done?' · FINAL':''}`)+
  `<div class="cl-grid2"><div><div class="card v340-banner"><div><p class="eyebrow">${x.done?'FINAL PLACE':'CURRENT PLACE'}</p><b class="v342-place">${ord(mineI+1)} <span class="muted small">of ${table.length}</span></b></div><div><p class="eyebrow">RECORD</p><b class="v342-place">${table[mineI]?.w||0}-${table[mineI]?.l||0}</b></div></div>
    <div class="card"><h4>MY SHOWDOWN</h4>${myGames}${!x.done?`<p class="muted small">Play your round game on the Leagues page — the rest of the state plays the same day.${x.rounds.length===SUMMER_ROUNDS&&ph==='summer'&&x.rounds[SUMMER_ROUNDS-1].every(g=>g.sa!=null)?' Summer rounds done — start Fall to continue.':''}</p><button type="button" class="primary" id="v342ToLeagues">GO TO MY GAME</button>`:''}</div>
    <div class="card"><h4>RECORD POOLS</h4><div class="v342-pools">${Object.entries(pools).sort((a,b)=>+b[0].split('-')[0]-+a[0].split('-')[0]).map(([k,n])=>`<span><b>${k}</b> ${n}</span>`).join('')}</div></div>${histHtml}</div>
   <div class="card"><h4>STANDINGS</h4><input class="v340-search" id="v342Q" placeholder="Find a school…" value="${p.esc(sdQ)}"><table class="cl-table"><thead><tr><th>#</th><th>SCHOOL</th><th>W-L</th><th>SOS</th><th>+/-</th></tr></thead><tbody>${view.map(r=>`<tr class="${eq(r.id,s.schoolId)?'mine':''}"><td><b>${r.place}</b></td><td>${esc(name(r.id))}</td><td><b>${r.w}-${r.l}</b></td><td>${r.bh}</td><td>${r.pf-r.pa}</td></tr>`).join('')}</tbody></table>${!sdAll&&!q?`<button type="button" class="secondary" id="v342All">SHOW ALL ${table.length}</button>`:''}</div></div>`;
  $('v342ToLeagues')&&($('v342ToLeagues').onclick=()=>document.querySelector('[data-page="leagues"]')?.click());$('v342All')&&($('v342All').onclick=()=>{sdAll=true;renderShowdown(host)});
  const qi=$('v342Q');qi.oninput=()=>{sdQ=qi.value;const c=qi.selectionStart;renderShowdown(host);const n=$('v342Q');n.focus();try{n.setSelectionRange(c,c)}catch{}}}
// Leagues page: choice card / showdown notice, hide manual league buttons during a showdown
function leaguesUi(s){const page=$('leaguesPage');if(!page)return;const x=sd(s),ph=phase(s),choice=st(s).choice[+s.season];let card=$('v342LeagueCard');
  const show=x||(ph==='summer'&&!choice&&!(s.leagues?.summer||[]).some(g=>g.played));
  page.querySelectorAll('[data-league-add],[data-league-ai]').forEach(b=>{b.style.display=x?'none':''});
  if(!show){card?.remove();return}const html=x?`<div><p class="eyebrow">MSHSAA SUMMER SHOWDOWN</p><b>Round ${x.rounds.length} of ${ROUNDS}${x.done?' · Final':''} — your games are listed below.</b></div><button type="button" class="secondary" data-v342open>STANDINGS</button>`
   :`<div><p class="eyebrow">CHOOSE YOUR OFFSEASON</p><b>Summer & Fall Leagues, or the statewide Summer Showdown?</b></div><button type="button" class="primary" data-v342open>SEE THE SHOWDOWN</button>`;
  if(!card){card=document.createElement('div');card.id='v342LeagueCard';card.className='card v340-banner';page.prepend(card)}if(card.dataset.h!==html){card.dataset.h=html;card.innerHTML=html;card.querySelector('[data-v342open]').onclick=()=>P().openPage('v342ShowdownNav')}}

/* ================= 2. COACHING CAROUSEL ================= */
function rep(s){const h=s.history||{};const w=+h.wins||0,l=+h.losses||0;const pct=w+l?w/(w+l):.5;return Math.round(40+pct*45+(+h.titles||0)*6+(+h.districtTitles||0)*2+Math.min(10,(h.seasons||[]).length))}
function windowOpen(s){return phase(s)==='summer'&&(s.history?.seasons||[]).length>0&&!(s.leagues?.summer||[]).some(g=>g.played)&&!sd(s)?.rounds?.some(r=>r.some(g=>g.sa!=null))}
function offers(s){const v=st(s),S=+s.season;if(v.offers[S])return v.offers[S];const R=rep(s),me=P().me();const pool=s.teams.filter(t=>mo(t)&&!eq(t.id,s.schoolId));
  const r=pool.map(t=>[t,Math.abs(rating(t)-(55+R*.35))+Math.random()*12]).sort((a,b)=>a[1]-b[1]).slice(0,4+Math.floor(Math.random()*2)).map(([t])=>({id:String(t.id),years:2+Math.floor(Math.random()*4),pitch:['wants a program builder','is ready to win now','needs a culture change','loved how your teams compete','has new facilities on the way'][Math.floor(Math.random()*5)]}));
  v.offers[S]=r;P().persist();return r}
function switchTo(s,id){const v=st(s),old=P().me(),t=s.teams.find(x=>eq(x.id,id));if(!t||!old)return;
  v.schools.push({id:String(old.id),name:old.name,until:+s.season});s.schoolId=t.id;
  s.leagues=s.leagues||{summer:[],fall:[]};s.leagues.summer=(s.leagues.summer||[]).filter(g=>g.played);s.leagues.fall=(s.leagues.fall||[]).filter(g=>g.played);
  if(s.v2)delete s.v2.programPlayers;s.tryoutPool=[];if(s.v340)s.v340.rivals=[];if(v.sd&&v.sd.season===+s.season){const mine=v.sd.rounds.at(-1)?.find(g=>eq(g.a,old.id)||eq(g.b,old.id));void mine}
  s.news=s.news||[];s.news.unshift({date:s.day,category:'Coaching Carousel',text:`📝 Coach move! You left ${old.name} to take over ${t.name} (Class ${t.class}).`});
  try{window.BM27Conferences?.sync?.()}catch{}P().persist();try{renderAll()}catch{}try{toast(`Welcome to ${t.name}!`)}catch{}}
function renderCareer(host){const p=P(),s=p.save(),esc=p.esc,v=st(s),me=p.me(),h=s.history||{};const R=rep(s);
  const retired=v.retired;const open=windowOpen(s)&&p.setting('jobOffers')!==false&&!retired;const off=open?offers(s):[];
  const schools=[...v.schools.map(x=>`${esc(x.name)} (until ${x.until})`),`${esc(me.name)} (now)`].join(' → ');
  const nba=(window.BM27Alumni?.list?.()||[]).map(a=>window.BM27Alumni.career(a)).filter(c=>c.draft&&c.draft.team).length;
  const lvl=(()=>{try{return window.BM27CoachLife?.level?.()}catch{return null}})();
  const sum=`<div class="v342-stats">${[['Seasons',(h.seasons||[]).length],['Wins',h.wins||0],['Losses',h.losses||0],['District titles',h.districtTitles||0],['State titles',h.titles||0],['Alumni in NBA',nba],['Coach rep',R]].map(([k,val])=>`<div><span>${k}</span><b>${val}</b></div>`).join('')}</div>`;
  if(retired){const hof=(h.wins||0)/Math.max(1,(h.wins||0)+(h.losses||0))>=.65||(h.titles||0)>=2;
    host.innerHTML=p.head('RETIRED · '+retired.season,`Coach — Thank You`,`${hof?'🏛️ Hall of Fame coach · ':''}${schools}`)+`<div class="card v342-ret"><h4>🎉 CAREER CELEBRATION</h4>${sum}<p>${esc(retired.message||'')}</p><p class="muted small">The season is paused while you're retired.</p><button type="button" class="secondary" id="v342Unretire">COME OUT OF RETIREMENT</button></div>`;
    $('v342Unretire').onclick=()=>{delete v.retired;s.news=s.news||[];s.news.unshift({date:s.day,category:'Program',text:`📣 Coach is BACK — out of retirement at ${me.name}.`});p.persist();renderCareer(host)};return}
  host.innerHTML=p.head('PROGRAM','Coaching Career',schools)+`<div class="card">${sum}</div>
   <div class="cl-grid2"><div class="card"><h4>📝 JOB OFFERS</h4>${p.setting('jobOffers')===false?'<p class="muted small">Job offers are turned off in Settings.</p>':!open?`<p class="muted small">Schools reach out after a season ends — between May 30 and your first Summer game. ${(h.seasons||[]).length?'':'Finish your first season first.'}</p>`:
     off.map(o=>{const t=s.teams.find(x=>eq(x.id,o.id));return t?`<div class="v340-set"><div><b>${esc(t.name)}</b><p class="muted small">Class ${esc(t.class)} · ${esc(t.conference||'Independent')} · OVR ${rating(t)} · ${o.years}-year deal — ${esc(o.pitch)}</p></div><div class="v340-row"><button type="button" class="secondary" data-scout="${esc(t.id)}">SCOUT</button><button type="button" class="primary" data-take="${esc(t.id)}">TAKE JOB</button></div></div>`:''}).join('')+
     `<h4 style="margin-top:14px">APPLY ANYWHERE</h4><div class="v340-form"><select id="v342Apply"><option value="">Choose a school…</option>${p.teamOptions()}</select><button type="button" class="secondary" id="v342ApplyGo">APPLY</button></div>`}</div>
   <div class="card"><h4>🎓 RETIREMENT</h4><p class="muted small">Hang it up with a career celebration. Your save stays — you can come back any time.</p><button type="button" class="secondary" id="v342Retire">RETIRE</button></div></div>`;
  host.querySelectorAll('[data-scout]').forEach(b=>b.onclick=()=>window.BM27V330?.open?.(b.dataset.scout));
  host.querySelectorAll('[data-take]').forEach(b=>b.onclick=()=>{const t=s.teams.find(x=>eq(x.id,b.dataset.take));if(confirm(`Leave ${me.name} and become head coach at ${t.name}?`)){switchTo(s,t.id);renderCareer(host)}});
  $('v342ApplyGo')&&($('v342ApplyGo').onclick=()=>{const id=$('v342Apply').value;if(!id)return;const t=s.teams.find(x=>eq(x.id,id));const k=`${s.season}-${id}`;if(v.applied[k])return p.toast('You already applied there this year.');v.applied[k]=1;
    const chance=Math.max(.05,Math.min(.9,.5+(R-(45+rating(t)*.4))/40));if(Math.random()<chance){if(confirm(`${t.name} hired you! Take the job?`)){switchTo(s,id);renderCareer(host)}else p.persist()}else{p.persist();p.toast(`${t.name} went another direction (${Math.round(chance*100)}% chance).`)}});
  $('v342Retire').onclick=()=>{if(!confirm('Retire from coaching? You can come out of retirement later.'))return;
    v.retired={season:+s.season,day:s.day,message:`${(h.seasons||[]).length} seasons, ${h.wins||0} wins, ${h.titles||0} state title${(h.titles||0)===1?'':'s'}. The gym will never be the same.`};
    s.news=s.news||[];s.news.unshift({date:s.day,category:'Program',text:`🎓 Coach retires after ${(h.seasons||[]).length} seasons (${h.wins||0}-${h.losses||0}).`});p.persist();renderCareer(host)}}
// retired: block advancing
document.addEventListener('click',e=>{const b=e.target.closest?.('#advanceBtn,#v2736PhaseAdvance,#nextSeasonBtn');if(!b)return;const s=P()?.save();if(s?.v342?.retired){e.preventDefault();e.stopImmediatePropagation();P().toast('You are retired. Come out of retirement on the Career page to keep playing.')}},true);

function boot(){if(!P())return setTimeout(boot,300);
  P().page('v342ShowdownNav','v342ShowdownPage','Showdown','Summer Showdown',renderShowdown);
  P().page('v342CareerNav','v342CareerPage','Career','Coaching Career',renderCareer);
  let last='';setInterval(()=>{try{const s=P().save();if(!s||$('game')?.classList.contains('hidden'))return;
    const k=[s.id,s.day,phase(s),(s.leagues?.summer||[]).filter(g=>g.played).length,(s.leagues?.fall||[]).filter(g=>g.played).length].join('|');
    if(k!==last){last=k;if(tickShowdown(s)){P().persist();try{renderLeagues?.()}catch{}P().rerender('v342ShowdownNav')}}leaguesUi(s)}catch(e){console.warn('BM27 v342',e)}},800)}
boot();
window.BM27V342={startShowdown:()=>startShowdown(P().save()),tick:()=>tickShowdown(P().save()),standings:()=>sd(P().save())&&standings(sd(P().save())),switchTo:id=>switchTo(P().save(),id),rep:()=>rep(P().save())};
})();
