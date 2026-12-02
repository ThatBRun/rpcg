/* BM27 v3.4 — Alumni revamp. Every graduate gets a full career: college seasons (with a full game-by-game
   schedule and box lines), the NBA Draft, and an NBA career (82-game schedules, All-Star nods). Careers are
   deterministic per player, and only the FUTURE changes when you help: you get 3 Connections every season to
   spend on workouts, scout calls, draft prep or pro-day showcases. Builds on the graduates the game already
   records (v2.7.16 college alumni + v2.7.20 graduates). */
(()=>{'use strict';
if(window.__BM27_V341__)return;window.__BM27_V341__=true;
const P=()=>window.BM27P340;
const NBA=['Atlanta Hawks','Boston Celtics','Brooklyn Nets','Charlotte Hornets','Chicago Bulls','Cleveland Cavaliers','Dallas Mavericks','Denver Nuggets','Detroit Pistons','Golden State Warriors','Houston Rockets','Indiana Pacers','LA Clippers','Los Angeles Lakers','Memphis Grizzlies','Miami Heat','Milwaukee Bucks','Minnesota Timberwolves','New Orleans Pelicans','New York Knicks','Oklahoma City Thunder','Orlando Magic','Philadelphia 76ers','Phoenix Suns','Portland Trail Blazers','Sacramento Kings','San Antonio Spurs','Toronto Raptors','Utah Jazz','Washington Wizards'];
const CONN=3;
function h32(str){let h=2166136261;for(const c of String(str)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function rnd(seed){let x=h32(seed)||1;return()=>{x^=x<<13;x>>>=0;x^=x>>17;x^=x<<5;x>>>=0;return x/4294967296}}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const norm=s=>String(s||'').trim().toLowerCase();
function colleges(){const L=(window.BM27_ALL_COLLEGES&&window.BM27_ALL_COLLEGES.length?window.BM27_ALL_COLLEGES:window.D1_COLLEGES)||[];return L.length?L:[{name:'State University',prestige:70}]}
function st(s){const v=s.v341=s.v341||{};v.boost=v.boost||{};v.conn=v.conn||{};v.news=v.news||{};return v}

/* ---------- roster of alumni ---------- */
function list(s){const out=[],seen=new Set();const add=(a,src)=>{if(!a||!a.name)return;const key=a.playerId!=null?`p${a.playerId}`:`n${norm(a.name)}|${a.season}`;if(seen.has(key))return;
  if(a.playerId==null&&out.some(x=>norm(x.name)===norm(a.name)&&+x.season===+a.season))return;seen.add(key);out.push({key,name:a.name,pos:a.pos||'G',overall:+a.overall||60,season:+a.season,college:a.collegeName&&a.collegeName!=='College not recorded'?a.collegeName:null,assoc:a.association||null,src})};
  for(const a of s?.v2716?.collegeAlumni||[])add(a,'college');for(const g of s?.v2720?.graduates||[])add(g,'grad');for(const a of s?.v341?.extra||[])add(a,'extra');return out}

/* ---------- career simulation ---------- */
function boostsBefore(s,key,season,kind){return (st(s).boost[key]||[]).filter(b=>b.kind===kind&&b.season<season).reduce((a,b)=>a+b.amt,0)}
function pickCollege(a){if(a.college)return{name:a.college,prestige:(colleges().find(c=>c.name===a.college)?.prestige)||70};const L=colleges(),r=rnd(a.key+'c');const target=clamp(40+(a.overall-50)*1.2,40,97);
  const ranked=L.slice().sort((x,y)=>Math.abs((+x.prestige||65)-target)-Math.abs((+y.prestige||65)-target));return ranked[Math.floor(r()*Math.min(8,ranked.length))]||L[0]}
function career(s,a){const r=rnd(a.key),S=+s.season,col=pickCollege(a);const pot=clamp(a.overall+Math.round(r()*14-2),45,99);
  const out={a,college:col.name,prestige:+col.prestige||65,pot,seasons:[],draft:null,pro:[],status:'',stage:'college',retiredYear:null};
  let skill=clamp(a.overall-10+r()*3,40,96);let year=a.season+1,cy=0,declared=false;
  // college (up to 4 seasons)
  while(cy<4){cy++;const dev=1.2+r()*2.5+boostsBefore(s,a.key,year,'dev');void pot;skill=clamp(skill+dev,40,104);
    const role=clamp((skill-(out.prestige-8))/12,0,1.4);const ppg=+(clamp(2+role*12+r()*4+(cy-1)*1.2,0.5,27)).toFixed(1);
    const gp=28+Math.floor(r()*6);const w=clamp(Math.round(gp*(.35+out.prestige/200+r()*.2)),4,gp-1);
    out.seasons.push({year,cy,school:col.name,skill:Math.round(skill),gp,ppg,rpg:+(1+r()*6+(/C|PF/.test(a.pos)?2.5:0)).toFixed(1),apg:+(.5+r()*4+(/PG/.test(a.pos)?2:0)).toFixed(1),w,l:gp-w});
    if(year>=S)break;   // future seasons aren't decided yet
    const stock=skill+boostsBefore(s,a.key,year+1,'draft')+r()*6-3;
    if(stock>=100&&cy===1||stock>=98&&cy===2||stock>=96&&cy===3||stock>=93&&cy===4){declared=true;break}
    if(cy===4)break;year++}
  const last=out.seasons[out.seasons.length-1];
  if(!declared&&!(cy===4&&last.year<S)){out.status=last.year===S?(s.day&&String(s.day)<`${S}-11-01`?`Getting ready for ${['freshman','sophomore','junior','senior'][cy-1]} year at ${col.name}`:`${['Freshman','Sophomore','Junior','Senior'][cy-1]} at ${col.name}`):`Committed to ${col.name}`;out.cur={kind:'college',year:last.year};return out}
  // draft (June after the last college season)
  const dy=last.year+1;const stock=skill+boostsBefore(s,a.key,dy,'draft')+rnd(a.key+'d')()*6-3;const draftPending=dy>S||(dy===S&&String(s.day)<`${S}-06-25`);
  if(draftPending){out.stage='draft';out.status=`Declared for the ${dy} NBA Draft — projected ${stock>=100?'lottery pick':stock>=96?'1st round':stock>=93?'2nd round':'undrafted'}`;out.projected=stock;out.proj=stock>=100?'Lottery pick':stock>=96?'1st round':stock>=93?'2nd round':'Undrafted';out.cur=null;return out}
  if(stock>=93){const pick=clamp(Math.round(61-(stock-93)*6.5+rnd(a.key+'p')()*6),1,60);out.draft={year:dy,pick,round:pick<=30?1:2,team:NBA[h32(a.key+'t')%30]}}
  else{const gl=boostsBefore(s,a.key,dy+1,'proday')>0&&stock>=89;out.draft={year:dy,pick:null,team:gl?'G League call-up':null};
    if(!gl){out.stage='overseas';out.status=`Undrafted in ${dy} — playing professionally overseas`;out.cur=null;return out}}
  // NBA career
  out.stage='nba';let ps=skill,team=out.draft.team==='G League call-up'?NBA[h32(a.key+'g')%30]:out.draft.team;const length=clamp(Math.round((skill-90)*1.1+1+rnd(a.key+'l')()*5),1,17);
  for(let y=dy;y<=S&&y<dy+length;y++){const rr=rnd(a.key+'n'+y);ps=clamp(ps+(y-dy<4?rr()*1.5:y-dy<9?rr()*1.2-.6:-1.5-rr()*2)+boostsBefore(s,a.key,y,'dev')*.4,60,104);
    if(rr()<.12&&y>dy)team=NBA[h32(a.key+y)%30];const ppg=+clamp((ps-90)*1.9+rr()*4,1.5,33).toFixed(1);
    out.pro.push({year:y,team,ppg,rpg:+(1.5+rr()*7+(/C|PF/.test(a.pos)?2:0)).toFixed(1),apg:+(.8+rr()*5+(/PG/.test(a.pos)?2:0)).toFixed(1),gp:50+Math.floor(rr()*33),allStar:ps>=99&&y>dy&&rr()<.55})}
  const lp=out.pro[out.pro.length-1];
  if(dy+length<=S){out.stage='retired';out.retiredYear=dy+length;out.status=`Retired after ${out.pro.length} NBA season${out.pro.length===1?'':'s'}`;out.cur=null}
  else if(!lp){out.status=`Drafted ${out.draft.pick?`#${out.draft.pick}`:''} by ${team} — rookie season ahead`;out.cur=null}
  else{out.status=`${lp.allStar?'⭐ All-Star · ':''}${['Rookie','2nd','3rd'][out.pro.length-1]||out.pro.length+'th'}${out.pro.length===1?'':' season'} with the ${lp.team}`;out.cur={kind:'nba',year:lp.year,team:lp.team}}
  return out}

/* ---------- full schedules ---------- */
function schedule(s,c){if(!c.cur)return null;const {kind,year}=c.cur;const r=rnd(c.a.key+'s'+year);const out=[];
  if(kind==='college'){const L=colleges().filter(x=>x.name!==c.college);const n=c.seasons.find(x=>x.year===year)?.gp||30;const sea=c.seasons.find(x=>x.year===year);
    let d=new Date(`${year}-11-04T19:00:00`);for(let i=0;i<n;i++){d=new Date(d.getTime()+(i<11?3.4:4.1)*864e5);const o=L[Math.floor(r()*L.length)];out.push({date:d.toISOString(),opp:o.name,home:r()<.52,label:i>=n-3?'Conference Tournament':i>=11?'Conference':'Non-conference',winP:clamp(.5+((sea?.w||15)/(n||30)-.5)*1.4+((c.prestige-(+o.prestige||65))/120),.08,.93),base:sea?.ppg||8})}}
  else{let d=new Date(`${year}-10-22T19:30:00`);const p=c.pro.find(x=>x.year===year);for(let i=0;i<82;i++){d=new Date(d.getTime()+(i?2.05:0)*864e5);let o=NBA[Math.floor(r()*30)];if(o===c.cur.team)o=NBA[(NBA.indexOf(o)+7)%30];out.push({date:d.toISOString(),opp:o,home:i%2===0,label:'NBA',winP:.5,base:p?.ppg||8})}}
  const today=new Date(s.day);return out.map((g,i)=>{const rr=rnd(c.a.key+year+'g'+i);if(new Date(g.date)>today)return g;const win=rr()<g.winP;const pts=Math.max(0,Math.round(g.base+(rr()-.5)*g.base*1.1));
    const a=Math.round(60+rr()*25+(kind==='nba'?40:10)),b=a+(win?-1:1)*(1+Math.floor(rr()*15));return{...g,played:true,win,us:win?Math.max(a,b):Math.min(a,b),them:win?Math.min(a,b):Math.max(a,b),pts}})}

/* ---------- help ---------- */
const ACTIONS={dev:['💪 Personal workout','+ development next season',2],draft:['📞 Call NBA scouts','+ draft stock',3],prep:['🎤 Agent & draft prep','+ draft stock, fewer slips',2],proday:['🏟️ Pro day showcase','an undrafted alum gets a G League shot',1]};
function help(s,c,kind){const v=st(s),S=+s.season;const used=v.conn[S]||0;if(used>=CONN)return P().toast('No Connections left this season.');
  const b=v.boost[c.a.key]=v.boost[c.a.key]||[];if(b.some(x=>x.season===S&&x.act===kind))return P().toast('Already done for this player this season.');
  const k=kind==='prep'?'draft':kind;b.push({season:S,act:kind,kind:k,amt:ACTIONS[kind][2]});v.conn[S]=used+1;P().persist();P().toast(`${ACTIONS[kind][0]} — ${c.a.name}`);try{window.BM27CoachLife?.addXP?.(10,'Helped an alum')}catch{}}
function canHelp(c){const o=[];if(c.stage==='college'){o.push('dev','draft','prep')}else if(c.stage==='draft'){o.push('draft','prep')}else if(c.stage==='overseas'){o.push('proday')}else if(c.stage==='nba'){o.push('dev')}return o}

/* ---------- news ---------- */
function announce(s){const v=st(s);const quiet=!v.init;v.init=1;for(const a of list(s)){const c=career(s,a);if(quiet){if(c.draft&&c.draft.pick)v.news['d'+a.key]=1;v.news['a'+a.key]=c.pro.filter(p=>p.allStar).length;continue}
  if(c.draft&&c.draft.pick&&!v.news['d'+a.key]){v.news['d'+a.key]=1;s.news=s.news||[];s.news.unshift({date:s.day,category:'Alumni',text:`🏀 NBA Draft: ${a.name} (Class of ${a.season+1}) was drafted #${c.draft.pick} overall by the ${c.draft.team}!`});try{toast(`🏀 ${a.name} was drafted #${c.draft.pick} by the ${c.draft.team}!`)}catch{}}
  const as=c.pro.filter(p=>p.allStar).length;if(as&&v.news['a'+a.key]!==as){v.news['a'+a.key]=as;s.news=s.news||[];s.news.unshift({date:s.day,category:'Alumni',text:`⭐ ${a.name} made the NBA All-Star team${as>1?` (${as}x)`:''}!`})}}}

/* ---------- UI ---------- */
let filter='all',open=null;
function render(host){const p=P(),s=p.save(),esc=p.esc;const all=list(s).map(a=>career(s,a));const v=st(s),left=CONN-(v.conn[+s.season]||0);
  if(open){const c=all.find(c=>c.a.key===open);if(c)return detail(host,s,c,left);open=null}
  const groups={all:all,college:all.filter(c=>c.stage==='college'),draft:all.filter(c=>c.stage==='draft'),nba:all.filter(c=>c.stage==='nba'),other:all.filter(c=>['overseas','retired'].includes(c.stage))};
  const shown=groups[filter]||all;const nbaEver=all.filter(c=>c.draft&&c.draft.team).length;
  host.innerHTML=p.head('PROGRAM','Alumni',`${all.length} graduates tracked · ${nbaEver} reached the NBA · ${left}/${CONN} Connections left this season`)+
   `<div class="v341-tabs">${[['all','All'],['college','College'],['draft','Draft'],['nba','NBA'],['other','Overseas / Retired']].map(([k,l])=>`<button type="button" class="${filter===k?'on':''}" data-f="${k}">${l} <b>${groups[k].length}</b></button>`).join('')}</div>
   <div class="v341-grid">${shown.map(c=>`<button type="button" class="card v341-card" data-k="${esc(c.a.key)}"><p class="eyebrow">CLASS OF ${c.a.season+1} · ${esc(c.a.pos)}</p><h4>${esc(c.a.name)}</h4><p class="small">${esc(c.status)}</p><p class="muted small">${c.draft&&c.draft.pick?`Drafted #${c.draft.pick} (${c.draft.year})`:esc(c.college)}</p></button>`).join('')||`<div class="card"><p class="muted">${all.length?'Nobody in this group.':'Your graduates show up here after your first senior class leaves. Every season they keep playing — in college and maybe the NBA.'}</p></div>`}</div>`;
  host.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{filter=b.dataset.f;render(host)});
  host.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{open=b.dataset.k;render(host);window.scrollTo({top:0})})}
function detail(host,s,c,left){const p=P(),esc=p.esc,a=c.a;const sch=schedule(s,c);const helps=canHelp(c);const used=(st(s).boost[a.key]||[]).filter(b=>b.season===+s.season).map(b=>b.act);
  const played=sch?sch.filter(g=>g.played):[];const rec=played.length?`${played.filter(g=>g.win).length}-${played.filter(g=>!g.win).length}`:'';
  host.innerHTML=p.head('ALUMNI · CLASS OF '+(a.season+1),esc(a.name),`${esc(a.pos)} · HS overall ${a.overall} · ${esc(c.status)}`,'<button type="button" class="secondary" id="v341Back">← ALL ALUMNI</button>')+
  `<div class="cl-grid2"><div>
   <div class="card"><h4>🚀 HELP ${esc(a.name.split(' ')[0].toUpperCase())} GO PRO</h4><p class="muted small">${left}/${CONN} Connections left this season. Help changes what happens next — not what already happened.</p>
    ${helps.length?helps.map(k=>`<div class="v340-set"><div><b>${ACTIONS[k][0]}</b><p class="muted small">${ACTIONS[k][1]}</p></div><button type="button" class="${used.includes(k)?'secondary':'primary'}" data-help="${k}" ${used.includes(k)||left<=0?'disabled':''}>${used.includes(k)?'DONE':'USE 1'}</button></div>`).join(''):`<p class="muted small">${c.stage==='retired'?'Enjoying retirement.':'Nothing to do right now.'}</p>`}
    ${c.stage==='draft'?`<p class="small">Draft projection: <b>${c.proj}</b></p>`:''}</div>
   <div class="card"><h4>COLLEGE — ${esc(c.college)}</h4><div class="v330-scroll"><table class="cl-table"><thead><tr><th>SEASON</th><th>YR</th><th>GP</th><th>PPG</th><th>RPG</th><th>APG</th><th>TEAM</th></tr></thead><tbody>${c.seasons.map(x=>`<tr><td>${x.year}-${String(x.year+1).slice(2)}</td><td>${['FR','SO','JR','SR'][x.cy-1]}</td><td>${x.year>=+s.season?'—':x.gp}</td><td>${x.year>=+s.season?'—':x.ppg}</td><td>${x.year>=+s.season?'—':x.rpg}</td><td>${x.year>=+s.season?'—':x.apg}</td><td>${x.year>=+s.season?'in progress':x.w+'-'+x.l}</td></tr>`).join('')}</tbody></table></div></div>
   ${c.draft?`<div class="card"><h4>NBA DRAFT ${c.draft.year}</h4><p>${c.draft.pick?`Round ${c.draft.round}, pick <b>#${c.draft.pick}</b> — ${esc(c.draft.team)}`:c.draft.team?'Undrafted → earned a G League call-up and an NBA shot':'Undrafted'}</p></div>`:''}
   ${c.pro.length?`<div class="card"><h4>NBA CAREER</h4><div class="v330-scroll"><table class="cl-table"><thead><tr><th>SEASON</th><th>TEAM</th><th>GP</th><th>PPG</th><th>RPG</th><th>APG</th></tr></thead><tbody>${c.pro.map(x=>`<tr><td>${x.year}-${String(x.year+1).slice(2)}${x.allStar?' ⭐':''}</td><td>${esc(x.team)}</td><td>${x.year===+s.season?'—':x.gp}</td><td>${x.ppg}</td><td>${x.rpg}</td><td>${x.apg}</td></tr>`).join('')}</tbody></table></div></div>`:''}
  </div><div class="card"><h4>${sch?`FULL SCHEDULE ${c.cur.year}-${String(c.cur.year+1).slice(2)} — ${esc(c.cur.kind==='nba'?c.cur.team:c.college)}`:'SCHEDULE'}</h4>${sch?`<p class="muted small">${sch.length} games${rec?` · ${rec} so far`:' · season hasn\'t started'}</p>${sch.map(g=>`<div class="v320-g ${g.played?(g.win?'w':'l'):''}"><span>${p.fmt(g.date)} · ${g.home?'vs':'@'} ${esc(g.opp)} <em class="muted small">${esc(g.label)}</em></span><b>${g.played?`${g.win?'W':'L'} ${g.us}-${g.them} · ${g.pts} pts`:''}</b></div>`).join('')}`:`<p class="muted small">${c.stage==='draft'?'Waiting on draft night (June 25).':c.stage==='overseas'?'Playing overseas — no NBA schedule.':c.stage==='retired'?'Retired.':'No games scheduled yet.'}</p>`}</div></div>`;
  $('v341Back').onclick=()=>{open=null;render(host)};host.querySelectorAll('[data-help]').forEach(b=>b.onclick=()=>{help(s,c,b.dataset.help);render(host)})}
const $=id=>document.getElementById(id);
function boot(){if(!P())return setTimeout(boot,300);P().page('v341AlumniNav','v341AlumniPage','Alumni','Alumni',render);
  let last='';setInterval(()=>{try{const s=P().save();if(!s)return;const k=s.id+'|'+s.day+'|'+(s.v2716?.collegeAlumni?.length||0);if(k!==last){last=k;const n=(s.news||[]).length;announce(s);if((s.news||[]).length!==n)P().persist()}}catch(e){console.warn('BM27 v341',e)}},1500)}
boot();
window.BM27Alumni={career:(a)=>career(P().save(),a),list:()=>list(P().save()),schedule:(c)=>schedule(P().save(),c),open:k=>{open=k;P().openPage('v341AlumniNav')}};
})();
