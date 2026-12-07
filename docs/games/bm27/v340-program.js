/* BM27 v3.4 — PROGRAM hub, part 1: Signed Rivalries + Rival Meter, Coach Notebook, Season Settings.
   Shared page helper (BM27P340) is also used by v341 (Alumni) and v342 (Showdown / Career). */
(()=>{'use strict';
if(window.__BM27_V340__)return;window.__BM27_V340__=true;
const VERSION='3.4.0';
const $=id=>document.getElementById(id);
const eq=(a,b)=>String(a)===String(b);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const save=()=>{try{return typeof current!=='undefined'&&current&&current.teams?current:null}catch{return null}};
const me=()=>{try{return myTeam()}catch{return null}};
const toast2=m=>{try{toast(m)}catch{}};
const persist2=()=>{try{persist()}catch{}};
const uid2=()=>{try{return uid()}catch{return 'x'+Date.now().toString(36)+Math.random().toString(36).slice(2,7)}};
const fmt=d=>new Date(d).toLocaleDateString(undefined,{month:'short',day:'numeric'});
const team=id=>save()?.teams?.find(t=>eq(t.id,id));
const mo=t=>t&&!t.outOfState&&!t.nationalOnly&&!t.international&&!t.isInternational;
function st(s=save()){if(!s)return null;const v=s.v340=s.v340||{};v.rivals=v.rivals||[];v.h2h=v.h2h||{};v.seen=v.seen||{};v.notes=v.notes||[];v.declined=v.declined||{};
  v.settings=v.settings||{};for(const [k,d] of Object.entries({gameLimit:true,feb25:true,devSpeed:'Normal',autoRivalry:true,jobOffers:true,uiScale:100,rivalBanner:true}))if(!(k in v.settings))v.settings[k]=d;return v}
const setting=(k,s=save())=>st(s)?.settings?.[k];

/* ---------- shared page helper ---------- */
const PAGES={};
function page(navId,secId,label,title,render){PAGES[navId]={secId,label,title,render}}
function ensureNav(){const nav=document.querySelector('#sidebar nav'),main=document.querySelector('#game main');if(!nav||!main)return false;
  for(const [navId,p] of Object.entries(PAGES)){if(!$(navId)){const b=document.createElement('button');b.type='button';b.className='nav';b.id=navId;b.textContent=p.label;b.onclick=()=>openPage(navId);nav.appendChild(b)}
    if(!$(p.secId)){const s=document.createElement('section');s.id=p.secId;s.className='page';main.appendChild(s)}}
  try{const ks=Object.keys(PAGES).sort((a,b)=>(a==='v340SettingsNav')-(b==='v340SettingsNav'));window.BM27V280?.addGroup?.('program340','PROGRAM',ks)}catch{}return true}
function openPage(navId,arg){const p=PAGES[navId];if(!p||!save())return;ensureNav();document.querySelectorAll('#game .nav').forEach(x=>x.classList.toggle('active',x.id===navId));document.querySelectorAll('#game .page').forEach(x=>x.classList.remove('active'));$(p.secId).classList.add('active');if($('pageTitle'))$('pageTitle').textContent=p.title;try{p.render($(p.secId),arg)}catch(e){console.warn('BM27 page',navId,e);$(p.secId).innerHTML=`<div class="card"><p>Something went wrong loading this page.</p></div>`}window.scrollTo({top:0})}
function rerender(navId){const p=PAGES[navId];if(p&&$(p.secId)?.classList.contains('active'))p.render($(p.secId))}
function head(eyebrow,title,sub,right=''){return`<div class="section-head"><div><p class="eyebrow">${eyebrow}</p><h3>${title}</h3>${sub?`<p class="muted small">${sub}</p>`:''}</div>${right}</div>`}
function teamOptions(sel='',filter=t=>true){const s=save();return s.teams.filter(t=>mo(t)&&!eq(t.id,s.schoolId)&&filter(t)).sort((a,b)=>a.name.localeCompare(b.name)).map(t=>`<option value="${esc(t.id)}" ${eq(t.id,sel)?'selected':''}>${esc(t.name)} (C${esc(t.class)})</option>`).join('')}
window.BM27P340={page,openPage,rerender,head,esc,eq,save,me,toast:toast2,persist:persist2,uid:uid2,fmt,team,mo,st,setting,teamOptions};

/* ---------- head-to-head tracking ---------- */
function track(s=save()){const v=st(s);if(!v)return 0;let n=0;
  for(const g of s.schedule||[]){if(!g.played||v.seen[g.id]||g.opponentId==null)continue;v.seen[g.id]=1;n++;
    const k=String(g.opponentId),h=v.h2h[k]=v.h2h[k]||{w:0,l:0,games:[]};const us=+g.myScore,them=+g.oppScore,win=us>them;win?h.w++:h.l++;
    h.games.push({season:+s.season,date:g.date,us,them,type:g.type||'Regular Season'});if(h.games.length>40)h.games=h.games.slice(-40);
    const r=v.rivals.find(x=>eq(x.id,k));
    if(r){r.holder=win?String(s.schoolId):k;r.last={season:+s.season,us,them};const t=team(k);
      s.news=s.news||[];s.news.unshift({date:s.day,category:'Rivalry',text:`${win?'🏆':'💔'} ${r.trophy||'Rivalry'}: ${me()?.name} ${win?'beat':'fell to'} ${t?.name||'rival'} ${us}-${them}. ${win?'The trophy stays home.':'The trophy leaves town.'}`});
      if(win){try{window.BM27CoachLife?.addXP?.(40,'Rivalry win')}catch{}toast2(`🏆 Rivalry win! ${r.trophy||''}`)}}}
  return n}
// Rival Meter 0-100: geography + league ties + how close, recent, frequent and high-stakes your meetings have been
function heat(id,s=save()){const v=st(s),t=team(id),m=me();if(!t||!m)return 0;const h=v.h2h[String(id)]||{games:[]};let x=10;
  if(eq(t.district,m.district)&&eq(t.class,m.class))x+=18;if(t.conference&&t.conference!=='Independent'&&t.conference===m.conference)x+=14;if(eq(t.class,m.class))x+=4;
  const season=+s.season;for(const g of h.games){const w=Math.pow(.7,Math.max(0,season-g.season));const margin=Math.abs(g.us-g.them);
    x+=w*(4+(margin<=5?7:margin<=10?3:-2)+(g.us<g.them?4:0)+(/district|state|tournament|madness|playoff/i.test(g.type)?9:0))}
  if(v.rivals.some(r=>eq(r.id,id)))x+=15;return Math.max(0,Math.min(100,Math.round(x)))}
const heatLabel=h=>h>=85?'ALL-OUT WAR':h>=65?'BAD BLOOD':h>=45?'HEATED':h>=25?'WARM':'COLD';
function meter(h){return`<div class="v340-meter"><div style="width:${h}%"></div></div><div class="v340-heat"><b>${h}</b> ${heatLabel(h)}</div>`}

/* ---------- signed rivalries ---------- */
function acceptChance(t,s){const m=me(),v=st(s);let p=.45;if(eq(t.district,m.district)&&eq(t.class,m.class))p+=.2;if(t.conference&&t.conference===m.conference)p+=.12;
  const h=v.h2h[String(t.id)];p+=Math.min(.18,(h?.games?.length||0)*.03);p-=Math.min(.25,Math.abs((+t.rating||70)-(+m.rating||70))*.012);if(Math.abs(+t.class-+m.class)>2)p-=.15;return Math.max(.08,Math.min(.95,p))}
const FOREVER=9999;
function propose(id,years,trophy,force){const s=save(),v=st(s),t=team(id);if(!t)return;const forever=years==='forever';
  if(v.rivals.length>=4)return toast2('You can have up to 4 signed rivalries.');if(v.rivals.some(r=>eq(r.id,id)))return toast2('Already a signed rivalry.');
  if(!force&&v.declined[id]===+s.season)return toast2(`${t.name} already turned you down this season.`);
  const p=acceptChance(t,s);if(force||Math.random()<p){v.rivals.push({id:String(id),since:+s.season,years:forever?FOREVER:+years||3,until:forever?FOREVER:+s.season+(+years||3)-1,forever,forced:!!force,trophy:trophy||`The ${t.name.split(' ')[0]} Cup`,holder:null});
    s.news=s.news||[];s.news.unshift({date:s.day,category:'Rivalry',text:force?`⚔️ ${me().name} declared ${t.name} a ${forever?'never-ending':years+'-year'} rival. They'll meet every season for ${trophy||'the trophy'}.`:`✍️ ${me().name} and ${t.name} signed a ${forever?'never-ending':years+'-year'} rivalry. They'll meet every season for ${trophy||'the trophy'}.`});toast2(force?`⚔️ ${t.name} is now your rival!`:`✍️ ${t.name} signed the rivalry!`);scheduleRivals(s)}
  else{v.declined[id]=+s.season;toast2(`${t.name} declined the rivalry (${Math.round(p*100)}% chance).`)}persist2()}
// add a game vs each signed rival when the schedule hasn't started
function scheduleRivals(s=save()){const v=st(s);if(!v||setting('autoRivalry',s)===false)return false;const sched=s.schedule||[];if(!sched.length||sched.some(g=>g.played))return false;let ch=false;
  for(const r of v.rivals.filter(r=>r.until>=+s.season)){const have=sched.find(g=>eq(g.opponentId,r.id));if(have){if(!have.rivalry){have.rivalry=true;ch=true}continue}
    const i=sched.findIndex(g=>!g.played&&!g.tournamentId&&!g.rivalry&&(g.type==='Regular Season'||!g.type)&&!g.conferenceGame);
    if(i>=0){sched[i].opponentId=r.id;sched[i].rivalry=true;sched[i].type='Rivalry';ch=true}
    else if(sched.length<26||setting('gameLimit',s)===false){const d=new Date(`${+s.season+1}-01-30T19:00:00`);sched.push({id:uid2(),opponentId:r.id,date:d.toISOString(),home:+s.season%2===0,neutral:false,played:false,type:'Rivalry',rivalry:true});ch=true}}
  if(ch){sched.sort((a,b)=>new Date(a.date)-new Date(b.date));persist2()}return ch}
function renderRivals(host){const s=save(),v=st(s),m=me();track(s);
  const signed=v.rivals.map(r=>{const t=team(r.id);if(!t)return'';const h=v.h2h[r.id]||{w:0,l:0,games:[]};const hh=heat(r.id,s);const exp=r.until<+s.season;const nxt=(s.schedule||[]).find(g=>!g.played&&eq(g.opponentId,r.id));
    return`<div class="card v340-rival"><div class="v340-rh"><div><p class="eyebrow">${esc(r.trophy)}</p><h4>${esc(t.name)} ${esc(t.mascot||'')}</h4><p class="muted small">${r.forced?'Forced':'Signed'} ${r.since} · ${r.forever||r.until>=FOREVER?'<b class="v340-green">♾️ NEVER ENDS</b>':exp?'<b class="v340-red">EXPIRED</b>':`through ${r.until}-${String(r.until+1).slice(2)}`} · All-time ${h.w}-${h.l} · Trophy: ${r.holder?(eq(r.holder,s.schoolId)?'<b class="v340-green">YOURS</b>':esc(t.name)):'up for grabs'}</p></div></div>
     ${meter(hh)}<p class="small">${nxt?`Next meeting: <b>${fmt(nxt.date)}</b> ${nxt.home?'at home':'on the road'}`:'Not on this season\'s schedule yet.'}</p>
     <div class="v340-row">${exp?`<button type="button" class="secondary" data-renew="${esc(r.id)}">RENEW 3 YEARS</button>`:''}${r.forever||r.until>=FOREVER?'':`<button type="button" class="secondary" data-forever="${esc(r.id)}">♾️ MAKE IT FOREVER</button>`}<button type="button" class="secondary" data-scout="${esc(r.id)}">SCOUT</button><button type="button" class="secondary" data-end="${esc(r.id)}">END RIVALRY</button></div>
     ${h.games.length?`<details><summary class="small">Series history (${h.games.length})</summary>${h.games.slice().reverse().map(g=>`<div class="v320-g ${g.us>g.them?'w':'l'}"><span>${g.season}-${String(g.season+1).slice(2)} · ${esc(g.type)}</span><b>${g.us>g.them?'W':'L'} ${g.us}-${g.them}</b></div>`).join('')}</details>`:''}</div>`}).join('');
  const natural=s.teams.filter(t=>mo(t)&&!eq(t.id,s.schoolId)&&!v.rivals.some(r=>eq(r.id,t.id))).map(t=>[t,heat(t.id,s)]).sort((a,b)=>b[1]-a[1]).slice(0,6);
  host.innerHTML=head('PROGRAM','Rivalries','Sign up to 4 official rivalries. Signed rivals meet every season and play for a trophy. The Rival Meter heats up with close games, upsets, postseason meetings and losses.')+
   `<div class="cl-grid2"><div>${signed||'<div class="card"><p class="muted">No signed rivalries yet. Propose one below.</p></div>'}</div>
   <div><div class="card"><h4>✍️ PROPOSE A RIVALRY</h4><div class="v340-form"><select id="v340RivTeam"><option value="">Choose a school…</option>${teamOptions()}</select>
     <select id="v340RivYears"><option value="2">2 years</option><option value="3" selected>3 years</option><option value="4">4 years</option><option value="forever">♾️ Forever (never ends)</option></select>
     <input id="v340RivTrophy" maxlength="40" placeholder="Trophy name (optional)"><div class="v340-force"><div><b>⚔️ Force it</b><p class="muted small">Skip the offer — they're your rival whether they like it or not.</p></div><label class="v340-tog"><input type="checkbox" id="v340RivForce"><span></span></label></div><p class="muted small" id="v340RivOdds">Pick a school to see how likely they are to sign.</p>
     <button type="button" class="primary" id="v340RivGo">SEND RIVALRY OFFER</button></div></div>
   <div class="card"><h4>🔥 RIVAL METER — NATURAL RIVALS</h4>${natural.map(([t,h])=>`<div class="v340-nat"><div><b>${esc(t.name)}</b><span class="muted small"> C${esc(t.class)} · ${(v.h2h[t.id]?.w||0)}-${(v.h2h[t.id]?.l||0)}</span>${meter(h)}</div><button type="button" class="secondary" data-pick="${esc(t.id)}">PROPOSE</button></div>`).join('')}</div></div></div>`;
  const sel=$('v340RivTeam');sel.onchange=()=>{const t=team(sel.value);$('v340RivOdds').textContent=t?`${t.name}: ${Math.round(acceptChance(t,s)*100)}% chance to sign · Rival Meter ${heat(t.id,s)}`:''};
  const fz=$('v340RivForce'),go=$('v340RivGo');fz.onchange=()=>{go.textContent=fz.checked?'FORCE THE RIVALRY':'SEND RIVALRY OFFER'};
  go.onclick=()=>{if(!sel.value)return toast2('Choose a school first.');propose(sel.value,$('v340RivYears').value,$('v340RivTrophy').value.trim(),fz.checked);renderRivals(host)};
  host.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{sel.value=b.dataset.pick;sel.onchange();sel.scrollIntoView({block:'center'})});
  host.querySelectorAll('[data-end]').forEach(b=>b.onclick=()=>{if(!confirm('End this rivalry agreement?'))return;v.rivals=v.rivals.filter(r=>!eq(r.id,b.dataset.end));persist2();renderRivals(host)});
  host.querySelectorAll('[data-forever]').forEach(b=>b.onclick=()=>{const r=v.rivals.find(r=>eq(r.id,b.dataset.forever));r.forever=true;r.until=FOREVER;persist2();toast2('♾️ This rivalry never ends now.');scheduleRivals(s);renderRivals(host)});
  host.querySelectorAll('[data-renew]').forEach(b=>b.onclick=()=>{const r=v.rivals.find(r=>eq(r.id,b.dataset.renew));r.until=+s.season+2;persist2();toast2('Rivalry renewed for 3 more years.');scheduleRivals(s);renderRivals(host)});
  host.querySelectorAll('[data-scout]').forEach(b=>b.onclick=()=>window.BM27V330?.open?.(b.dataset.scout));}
page('v340RivalsNav','v340RivalsPage','Rivalries','Rivalries',renderRivals);
// dashboard banner for the next game when it's a rivalry / high heat
function banner(){const s=save(),host=$('dashboardPage');if(!s||!host)return;let el=$('v340Banner');const next=(s.schedule||[]).find(g=>!g.played);
  const show=next&&setting('rivalBanner',s)!==false&&(next.rivalry||heat(next.opponentId,s)>=60);
  if(!show){el?.remove();return}const t=team(next.opponentId),h=heat(next.opponentId,s),r=st(s).rivals.find(r=>eq(r.id,next.opponentId));
  const html=`<div><p class="eyebrow">${r?'RIVALRY GAME · '+esc(r.trophy):'RIVAL METER'}</p><b>${next.home?'vs':'@'} ${esc(t?.name||'')} — ${fmt(next.date)}</b></div><div class="v340-bm">${meter(h)}</div>`;
  if(!el){el=document.createElement('div');el.id='v340Banner';el.className='card v340-banner';host.prepend(el)}if(el.dataset.h!==html){el.dataset.h=html;el.innerHTML=html}}

/* ---------- coach notebook ---------- */
const TAGS=['General','Opponent','Player','Recruiting','Practice','Game Plan'];
let nbQ='',nbEdit=null;
function renderNotebook(host,arg){const s=save(),v=st(s);if(arg&&arg.teamId)nbEdit={teamId:arg.teamId,tag:'Opponent'};
  const q=nbQ.toLowerCase();const notes=v.notes.filter(n=>!q||(`${n.title} ${n.body} ${n.tag} ${team(n.teamId)?.name||''}`).toLowerCase().includes(q)).sort((a,b)=>(b.pinned-a.pinned)||String(b.updated).localeCompare(String(a.updated)));
  const e=nbEdit&&nbEdit.id?v.notes.find(n=>n.id===nbEdit.id):nbEdit||{};
  host.innerHTML=head('PROGRAM','Coach Notebook',`${v.notes.length} note${v.notes.length===1?'':'s'} · saved with this career`)+
  `<div class="cl-grid2"><div class="card"><h4>${e.id?'EDIT NOTE':'NEW NOTE'}</h4><div class="v340-form">
   <input id="v340NTitle" maxlength="80" placeholder="Title" value="${esc(e.title||'')}">
   <div class="v340-row"><select id="v340NTag">${TAGS.map(t=>`<option ${t===(e.tag||'General')?'selected':''}>${t}</option>`).join('')}</select><select id="v340NTeam"><option value="">No team</option>${teamOptions(e.teamId||'')}</select></div>
   <textarea id="v340NBody" rows="8" placeholder="Scouting notes, plays to try, players to watch…">${esc(e.body||'')}</textarea>
   <div class="v340-row"><button type="button" class="primary" id="v340NSave">${e.id?'SAVE CHANGES':'ADD NOTE'}</button>${e.id||e.teamId?'<button type="button" class="secondary" id="v340NCancel">CANCEL</button>':''}</div></div></div>
   <div><input id="v340NQ" class="v340-search" placeholder="Search notes…" value="${esc(nbQ)}">${notes.map(n=>`<div class="card v340-note ${n.pinned?'pinned':''}"><div class="v340-rh"><div><p class="eyebrow">${esc(n.tag)}${n.teamId?' · '+esc(team(n.teamId)?.name||''):''} · ${fmt(n.day||n.updated)}</p><h4>${n.pinned?'📌 ':''}${esc(n.title||'Untitled')}</h4></div></div><p class="v340-body">${esc(n.body).replace(/\n/g,'<br>')}</p>
     <div class="v340-row"><button type="button" class="secondary" data-npin="${n.id}">${n.pinned?'UNPIN':'PIN'}</button><button type="button" class="secondary" data-nedit="${n.id}">EDIT</button><button type="button" class="secondary" data-ndel="${n.id}">DELETE</button></div></div>`).join('')||'<div class="card"><p class="muted">No notes yet.</p></div>'}</div></div>`;
  $('v340NSave').onclick=()=>{const title=$('v340NTitle').value.trim(),body=$('v340NBody').value.trim();if(!title&&!body)return toast2('Write something first.');
    const data={title:title||body.slice(0,40),body,tag:$('v340NTag').value,teamId:$('v340NTeam').value||null,updated:new Date().toISOString(),day:s.day};
    if(e.id)Object.assign(v.notes.find(n=>n.id===e.id),data);else v.notes.push({id:uid2(),pinned:false,...data});nbEdit=null;persist2();toast2('Note saved.');renderNotebook(host)};
  $('v340NCancel')&&($('v340NCancel').onclick=()=>{nbEdit=null;renderNotebook(host)});
  const qi=$('v340NQ');qi.oninput=()=>{nbQ=qi.value;const p=qi.selectionStart;renderNotebook(host);const n=$('v340NQ');n.focus();try{n.setSelectionRange(p,p)}catch{}};
  host.querySelectorAll('[data-npin]').forEach(b=>b.onclick=()=>{const n=v.notes.find(n=>n.id===b.dataset.npin);n.pinned=!n.pinned;persist2();renderNotebook(host)});
  host.querySelectorAll('[data-nedit]').forEach(b=>b.onclick=()=>{nbEdit={id:b.dataset.nedit};renderNotebook(host)});
  host.querySelectorAll('[data-ndel]').forEach(b=>b.onclick=()=>{if(!confirm('Delete this note?'))return;v.notes=v.notes.filter(n=>n.id!==b.dataset.ndel);persist2();renderNotebook(host)})}
page('v340NotebookNav','v340NotebookPage','Notebook','Coach Notebook',renderNotebook);
// notes on scouting reports (Teams page)
function scoutNotes(){const host=$('v330Page'),s=save();if(!host||!host.classList.contains('active')||!s)return;const id=window.BM27V330?.viewing;const box=$('v340ScoutNotes');
  if(!id){box?.remove();return}const notes=st(s).notes.filter(n=>eq(n.teamId,id));const html=`<h4>📓 MY NOTES</h4>${notes.map(n=>`<div class="v340-mini"><b>${esc(n.title)}</b><p class="small">${esc(n.body).slice(0,240)}</p></div>`).join('')||'<p class="muted small">No notes on this team.</p>'}<button type="button" class="secondary" id="v340ScoutAdd">+ ADD NOTE</button>`;
  if(box&&box.dataset.h===html+id)return;const el=box||document.createElement('div');el.id='v340ScoutNotes';el.className='card';el.dataset.h=html+id;el.innerHTML=html;if(!box)host.appendChild(el);
  $('v340ScoutAdd').onclick=()=>openPage('v340NotebookNav',{teamId:id})}

/* ---------- settings ---------- */
function applyUi(s=save()){const z=+setting('uiScale',s)||100;const want=z===100?'':String(z/100);if(document.body.style.zoom!==want)document.body.style.zoom=want}
function renderSettings(host){const s=save(),v=st(s),S=v.settings;const opt=(k,vals)=>vals.map(([val,lab])=>`<option value="${val}" ${String(S[k])===String(val)?'selected':''}>${lab}</option>`).join('');
  const row=(k,label,help,ctrl)=>`<div class="v340-set"><div><b>${label}</b><p class="muted small">${help}</p></div>${ctrl}</div>`;
  const tog=k=>`<label class="v340-tog"><input type="checkbox" data-set="${k}" ${S[k]?'checked':''}><span></span></label>`;
  host.innerHTML=head('PROGRAM','Season Settings','These apply to this career only.')+`<div class="card">
   ${row('gameLimit','Game limit (26 games)','MSHSAA allows 26 games. Turn this off to add as many regular-season games as you want using the ADD EXTRA GAME button on the Schedule page.',tog('gameLimit'))}
   ${row('feb25','Regular season ends Feb 25','Last regular-season games are played on Feb 25 and nothing can be added after that date.',tog('feb25'))}
   ${row('difficulty','Difficulty','Changes how tough your opponents play.',`<select data-sel="difficulty">${['Freshman','Varsity','All-State'].map(d=>`<option ${s.difficulty===d?'selected':''}>${d}</option>`).join('')}</select>`)}
   ${row('devSpeed','Player development','How fast your players improve during the season.',`<select data-sel="devSpeed">${opt('devSpeed',[['Slow','Slow'],['Normal','Normal'],['Fast','Fast']])}</select>`)}
   ${row('autoRivalry','Schedule signed rivals automatically','Every signed rival is put on your schedule each season.',tog('autoRivalry'))}
   ${row('rivalBanner','Rival Meter on the dashboard','Shows the Rival Meter before rivalry games and heated matchups.',tog('rivalBanner'))}
   ${row('jobOffers','Coaching job offers','Other schools can offer you their job after each season (Career page). You can always say no.',tog('jobOffers'))}
   ${row('repair','Season check','Stuck at the end of the season? This fixes Senior Night, clears ghost games, plays stuck games and draws Districts if they are missing.','<button type="button" class="secondary" id="v340Repair">RUN SEASON CHECK</button>')}
   ${row('uiScale','Interface size','Make everything bigger or smaller.',`<select data-sel="uiScale">${opt('uiScale',[[85,'Small'],[100,'Normal'],[115,'Large'],[130,'Extra large']])}</select>`)}
  </div>`;
  const rb=host.querySelector('#v340Repair');if(rb)rb.onclick=()=>{try{window.BM27SeasonRepair?.repair?.();renderAll()}catch(e){toast2('Season check failed: '+e.message)}};
  host.querySelectorAll('[data-set]').forEach(i=>i.onchange=()=>{S[i.dataset.set]=i.checked;persist2();toast2('Setting saved.');try{window.BM27V330?.enforce?.()}catch{}});
  host.querySelectorAll('[data-sel]').forEach(i=>i.onchange=()=>{const k=i.dataset.sel;if(k==='difficulty')s.difficulty=i.value;else S[k]=k==='uiScale'?+i.value:i.value;persist2();applyUi(s);toast2('Setting saved.')})}
page('v340SettingsNav','v340SettingsPage','Settings','Season Settings',renderSettings);
// development speed: Slow skips about half of development ticks, Fast runs an extra one
function wrapDevelop(){if(typeof develop!=='function'||develop.__v340)return;const base=develop;const w=function(){const sp=setting('devSpeed');if(sp==='Slow'&&Math.random()<.5)return;const r=base.apply(this,arguments);if(sp==='Fast'){try{base.apply(this,arguments)}catch{}}return r};w.__v340=true;try{develop=w}catch{}window.develop=w}
// no game limit: extra-game button + dialog on the Schedule page
function extraGameUi(){const s=save(),page=$('schedulePage');if(!s||!page)return;let b=$('v340Extra');const on=setting('gameLimit',s)===false;
  if(!on){b?.remove();return}if(b)return;b=document.createElement('button');b.id='v340Extra';b.type='button';b.className='primary';b.textContent='+ ADD EXTRA GAME (NO LIMIT)';b.style.margin='0 0 12px';
  b.onclick=()=>{const s=save();const d=document.createElement('dialog');d.className='v340-dialog';const def=new Date(Math.max(new Date(s.day).getTime()+864e5,new Date(`${s.season}-11-24T12:00:00`).getTime())).toISOString().slice(0,10);
    d.innerHTML=`<form method="dialog" class="v340-form"><h3>Add Extra Game</h3><p class="muted small">Game limit is off. You have ${s.schedule.length} games.</p><select id="v340XOpp">${teamOptions()}</select><input type="date" id="v340XDate" value="${def}"><select id="v340XSite"><option value="home">Home</option><option value="away">Away</option><option value="neutral">Neutral</option></select><div class="v340-row"><button class="primary" value="ok">ADD GAME</button><button class="secondary" value="cancel" formnovalidate>CANCEL</button></div></form>`;
    document.body.appendChild(d);d.showModal();d.addEventListener('close',()=>{if(d.returnValue==='ok'){const date=$('v340XDate').value;const site=$('v340XSite').value;
      if(new Date(`${date}T19:00:00`)<=new Date(s.day))toast2('Pick a date after today.');
      else{s.schedule.push({id:uid2(),opponentId:$('v340XOpp').value,date:new Date(`${date}T19:00:00`).toISOString(),home:site==='home',neutral:site==='neutral',played:false,type:'Regular Season'});s.schedule.sort((a,b)=>new Date(a.date)-new Date(b.date));persist2();try{renderAll()}catch{}toast2('Extra game added.')}}d.remove()})};
  page.prepend(b)}

/* ---------- wiring ---------- */
let sig='';
setInterval(()=>{try{wrapDevelop();const s=save();if(!s||$('game')?.classList.contains('hidden'))return;st(s);ensureNav();applyUi(s);
  const k=[s.id,s.day,(s.schedule||[]).filter(g=>g.played).length,(s.schedule||[]).length].join('|');if(k!==sig){sig=k;if(track(s))persist2();if(scheduleRivals(s)){try{renderAll()}catch{}}rerender('v340RivalsNav')}
  banner();scoutNotes();extraGameUi()}catch(e){console.warn('BM27 v340',e)}},800);
window.BM27V340={version:VERSION,heat,heatLabel,track,propose,scheduleRivals,openPage};
})();
