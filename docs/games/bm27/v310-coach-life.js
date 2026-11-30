/* BM27 v3.1 — COACH LIFE update.
   New hub group with: Coach Career (XP, levels, perks), Achievements (36 badges),
   Weekly State Polls (Top 10 per class with movement), Stat Leaders & All-District team,
   Weekly Challenges, and a playable 3-Point Shootout. Everything lives in current.cl and
   is computed from the existing save — Season, MySchool, logos and saves work as before. */
(()=>{'use strict';
if(window.__BM27_V310__)return;window.__BM27_V310__=true;
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const save=()=>{try{return typeof current!=='undefined'&&current&&current.teams?current:null}catch{return null}};
const me=()=>{try{return myTeam()}catch{return null}};
const eq=(a,b)=>String(a)===String(b);
const keep=()=>{try{persist()}catch{}};
const say=t=>{try{toast(t)}catch{}};
const logo=(n,c='clLogo')=>{try{return window.BM27Branding255?.html?.(n,c)||window.BM27Logos252?.html?.(n,c)||''}catch{return''}};

/* ---------- state ---------- */
function S(){const s=save();if(!s)return null;s.cl=s.cl||{};const c=s.cl;c.xp=c.xp||0;c.ach=c.ach||{};c.seen=c.seen||{};c.goalsDone=c.goalsDone||0;c.best3=c.best3||0;c.myRanks=c.myRanks||[];c.v=1;return c}
const LEVEL_XP=l=>Math.round(60*Math.pow(l-1,1.55));
function level(xp){let l=1;while(l<50&&xp>=LEVEL_XP(l+1))l++;return l}
const TITLES=[[1,'Rookie Coach'],[5,'Program Builder'],[10,'Respected Coach'],[18,'Conference Power'],[26,'State Contender'],[35,'Coaching Legend'],[45,'Hall of Famer']];
const title=l=>TITLES.filter(t=>l>=t[0]).pop()[1];
const PERKS=[[3,'Film Room','+5% player development every day'],[6,'Shootaround','3-Point Shootout green window +15%'],[10,'Skills Trainer','+10% player development every day'],[15,'Motivator','Win streaks of 3+ give bonus XP'],[20,'Elite Staff','+15% player development every day'],[30,'Program Culture','+20% player development every day'],[40,'Legend Status','Double XP from district & state titles']];
const devBoost=l=>l>=30?.2:l>=20?.15:l>=10?.10:l>=3?.05:0;
function addXP(n,why){const c=S();if(!c||!n)return;const before=level(c.xp);c.xp+=Math.round(n);const after=level(c.xp);
  if(after>before){say(`COACH LEVEL ${after} — ${title(after)}`);const perk=PERKS.find(p=>p[0]>before&&p[0]<=after);if(perk)setTimeout(()=>say(`Perk unlocked: ${perk[1]} — ${perk[2]}`),1600);news(`Coach reached level ${after} (${title(after)}).`)}
  if(why)c.lastXP={n:Math.round(n),why}}
function news(text){const s=save();if(!s)return;s.news=s.news||[];s.news.push({date:s.day,text})}

/* ---------- games ---------- */
function myGames(){const s=save();if(!s)return[];return(s.schedule||[]).filter(g=>g.played&&Number.isFinite(+g.myScore)&&Number.isFinite(+g.oppScore))}
function oppOf(g){const s=save();return s?.teams?.find(t=>eq(t.id,g.opponentId))}
function streak(){const g=myGames().slice().sort((a,b)=>new Date(a.date)-new Date(b.date));let n=0,w=null;for(let i=g.length-1;i>=0;i--){const won=+g[i].myScore>+g[i].oppScore;if(w===null)w=won;if(won!==w)break;n++}return{n,won:!!w}}
function weekKey(d){const x=new Date(d);const day=(x.getDay()+6)%7;x.setDate(x.getDate()-day);return x.toISOString().slice(0,10)}

/* ---------- achievements ---------- */
const ACH=[
 ['w1','First Whistle','Win your first game',c=>c.hist.wins>=1],
 ['w10','Double Digits','Win 10 career games',c=>c.hist.wins>=10],
 ['w50','Fifty Up','Win 50 career games',c=>c.hist.wins>=50],
 ['w100','Century Coach','Win 100 career games',c=>c.hist.wins>=100],
 ['w250','Program Icon','Win 250 career games',c=>c.hist.wins>=250],
 ['s20','Twenty-Win Club','Win 20 games in one season',c=>c.team.wins>=20],
 ['p10','Perfect Ten','Start a season 10-0',c=>c.team.wins>=10&&c.team.losses===0],
 ['blow','Mercy Rule','Win a game by 30 or more',c=>c.games.some(g=>g.myScore-g.oppScore>=30)],
 ['one','Heart Attack','Win a game by 1 point',c=>c.games.some(g=>g.myScore-g.oppScore===1)],
 ['c100','Triple Digits','Score 100 points in a game',c=>c.games.some(g=>g.myScore>=100)],
 ['lock','Lockdown','Hold an opponent under 30 in a win',c=>c.games.some(g=>g.oppScore<30&&g.myScore>g.oppScore)],
 ['st5','Heating Up','Win 5 games in a row',c=>c.streak.won&&c.streak.n>=5],
 ['st10','On Fire','Win 10 games in a row',c=>c.streak.won&&c.streak.n>=10],
 ['st20','Unstoppable','Win 20 games in a row',c=>c.streak.won&&c.streak.n>=20],
 ['road5','Road Warriors','Win 5 road games in a season',c=>c.games.filter(g=>!g.home&&!g.neutral&&g.myScore>g.oppScore).length>=5],
 ['upset','Giant Killer','Beat a team rated 8+ higher than you',c=>c.games.some(g=>g.myScore>g.oppScore&&(oppOf(g)?.rating||0)-c.team.rating>=8)],
 ['rev','Revenge Game','Beat a team that beat you earlier this season',c=>{const lost=new Set();for(const g of c.games.slice().sort((a,b)=>new Date(a.date)-new Date(b.date))){if(g.myScore<g.oppScore)lost.add(String(g.opponentId));else if(lost.has(String(g.opponentId)))return true}return false}],
 ['dist','District Champs','Win a district title',c=>(c.hist.districtTitles||0)>=1],
 ['dist3','District Dynasty','Win 3 district titles',c=>(c.hist.districtTitles||0)>=3],
 ['state','State Champions','Win a state title',c=>(c.hist.titles||0)>=1],
 ['state2','Back-to-Back','Win 2 state titles',c=>(c.hist.titles||0)>=2],
 ['top10','Ranked','Crack your class Top 10 poll',c=>c.cl.myRanks.some(r=>r.rank<=10)],
 ['no1','Number One','Be #1 in your class poll',c=>c.cl.myRanks.some(r=>r.rank===1)],
 ['ppg20','Bucket Getter','Have a player average 20+ PPG (5+ games)',c=>c.team.roster.some(p=>p.stats?.games>=5&&p.stats.points/p.stats.games>=20)],
 ['rpg10','Glass Cleaner','Have a player average 10+ RPG (5+ games)',c=>c.team.roster.some(p=>p.stats?.games>=5&&p.stats.rebounds/p.stats.games>=10)],
 ['apg6','Floor General','Have a player average 6+ APG (5+ games)',c=>c.team.roster.some(p=>p.stats?.games>=5&&p.stats.assists/p.stats.games>=6)],
 ['ovr85','Superstar','Develop a player to 85+ overall',c=>c.team.roster.some(p=>(p.overall||0)>=85)],
 ['deep','Deep Bench','Have 8 players rated 70+',c=>c.team.roster.filter(p=>(p.overall||0)>=70).length>=8],
 ['yr2','Year Two','Finish your first season',c=>(c.hist.seasons||[]).length>=1],
 ['yr5','Lifer','Finish 5 seasons',c=>(c.hist.seasons||[]).length>=5],
 ['lv10','Respected','Reach coach level 10',c=>level(c.cl.xp)>=10],
 ['lv25','State Contender','Reach coach level 26',c=>level(c.cl.xp)>=26],
 ['g5','Goal Getter','Complete 5 weekly challenges',c=>c.cl.goalsDone>=5],
 ['g25','Overachiever','Complete 25 weekly challenges',c=>c.cl.goalsDone>=25],
 ['sh20','Splash Brother','Score 20+ in the 3-Point Shootout',c=>c.cl.best3>=20],
 ['sh30','Range God','Score 30+ in the 3-Point Shootout',c=>c.cl.best3>=30],
];
function ctx(){const s=save(),t=me(),c=S();if(!s||!t||!c)return null;return{s,team:t,cl:c,hist:s.history||{},games:myGames().map(g=>({...g,myScore:+g.myScore,oppScore:+g.oppScore})),streak:streak()}}
function checkAch(quiet){const x=ctx();if(!x)return 0;let n=0;for(const[id,name,,test]of ACH){if(x.cl.ach[id])continue;let ok=false;try{ok=!!test(x)}catch{}if(ok){x.cl.ach[id]=x.s.day;n++;addXP(100,'Achievement');if(!quiet){say(`🏆 Achievement unlocked: ${name}`);news(`Achievement unlocked: ${name}.`)}}}return n}

/* ---------- XP from games ---------- */
function gameXP(){const c=S();if(!c)return;c.seen=c.seen||{};const lv=level(c.xp);for(const g of myGames()){const id=String(g.id||g.date+g.opponentId);if(c.seen[id])continue;c.seen[id]=1;
  const won=+g.myScore>+g.oppScore,m=Math.abs(g.myScore-g.oppScore);let xp=won?40+Math.min(20,m):12;
  if(won&&/district/i.test(g.type||''))xp+=20;if(won&&/(state|sectional|quarter|semi|final|playoff|postseason)/i.test((g.type||'')+(g.roundName||'')))xp+=40;
  if(won&&lv>=15){const st=streak();if(st.won&&st.n>=3)xp+=10}
  addXP(xp)}
  // prune the seen map so saves stay small (only this season's games are kept)
  const live=new Set((save()?.schedule||[]).map(g=>String(g.id||g.date+g.opponentId)));for(const k of Object.keys(c.seen))if(!live.has(k))delete c.seen[k];
  const h=save()?.history||{};const dt=h.districtTitles||0,st=h.titles||0;const mult=lv>=40?2:1;
  if(c.lastDT===undefined)c.lastDT=dt;if(dt>c.lastDT){addXP(300*mult*(dt-c.lastDT),'District title');c.lastDT=dt}
  if(c.lastST===undefined)c.lastST=st;if(st>c.lastST){addXP(1000*mult*(st-c.lastST),'State title');c.lastST=st}}

/* ---------- polls ---------- */
function pollFor(cls){const s=save();const teams=s.teams.filter(t=>String(t.class)===String(cls));return teams.map(t=>{const gp=(t.wins||0)+(t.losses||0);const pct=gp?t.wins/gp:.5;const diff=gp?((t.pf||0)-(t.pa||0))/gp:0;return{id:t.id,name:t.name,w:t.wins||0,l:t.losses||0,score:pct*55+Math.min(gp,12)*1.2*pct+(t.rating||60)*.45+diff*.35}}).sort((a,b)=>b.score-a.score)}
function runPoll(){const s=save(),c=S(),t=me();if(!s||!c||!t)return;const wk=weekKey(s.day);if(c.pollWeek===wk)return;
  const games=s.teams.reduce((a,x)=>a+(x.wins||0)+(x.losses||0),0);if(!games)return; // no poll before the season tips off
  const prev=c.poll||{};const now={};for(const cls of['1','2','3','4','5','6']){now[cls]=pollFor(cls).slice(0,25).map(x=>x.id)}
  c.prevPoll=prev;c.poll=now;c.pollWeek=wk;
  const mine=now[String(t.class)]?.findIndex(id=>eq(id,t.id));if(mine>=0&&(t.wins||0)+(t.losses||0)>=4){c.myRanks.push({wk,rank:mine+1});if(c.myRanks.length>30)c.myRanks.shift();if(mine<10)news(`${t.name} is #${mine+1} in this week's Class ${t.class} state poll.`)}}

/* ---------- weekly challenges ---------- */
const GOALS=[
 ['win2','Win 2 games this week',(gs)=>gs.filter(g=>g.myScore>g.oppScore).length>=2],
 ['score70','Score 70+ in a game',(gs)=>gs.some(g=>g.myScore>=70)],
 ['hold45','Hold an opponent under 45',(gs)=>gs.some(g=>g.oppScore<45)],
 ['road','Win a road game',(gs)=>gs.some(g=>!g.home&&!g.neutral&&g.myScore>g.oppScore)],
 ['by15','Win by 15 or more',(gs)=>gs.some(g=>g.myScore-g.oppScore>=15)],
 ['dist','Win a district game',(gs)=>gs.some(g=>/district/i.test(g.type||'')&&g.myScore>g.oppScore)],
 ['perfect','Go unbeaten this week (1+ games)',(gs)=>gs.length>0&&gs.every(g=>g.myScore>g.oppScore)],
 ['close','Win a game decided by 5 or less',(gs)=>gs.some(g=>g.myScore>g.oppScore&&g.myScore-g.oppScore<=5)],
];
function goals(){const s=save(),c=S();if(!s||!c)return null;const wk=weekKey(s.day);
  if(!c.goals||c.goals.wk!==wk){let seed=parseInt(wk.replace(/-/g,''),10)>>>0;const rnd=()=>{seed=(Math.imul(seed^(seed>>>15),2246822507)+0x9e3779b9)>>>0;return seed/4294967296};const pool=GOALS.map(g=>g[0]).map(id=>[rnd(),id]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);const pick=pool.slice(0,3);c.goals={wk,list:pick,done:[]}}
  return c.goals}
function checkGoals(){const s=save(),c=S(),G=goals();if(!G)return;const end=new Date(G.wk);end.setDate(end.getDate()+7);
  const gs=myGames().filter(g=>{const d=new Date(g.date);return d>=new Date(G.wk)&&d<end}).map(g=>({...g,myScore:+g.myScore,oppScore:+g.oppScore}));
  for(const id of G.list){if(G.done.includes(id))continue;const def=GOALS.find(x=>x[0]===id);if(def&&def[2](gs)){G.done.push(id);c.goalsDone++;addXP(60,'Challenge');say(`✅ Challenge complete: ${def[1]} (+60 XP)`)}}}

/* ---------- development perk ---------- */
function installDev(){if(typeof develop!=='function'||develop.__v310)return;const orig=develop;const w=function(){const r=orig.apply(this,arguments);try{const c=S(),t=me();const b=c?devBoost(level(c.xp)):0;if(b&&t)for(const p of t.roster||[]){if(Math.random()<.18*b){const k=['shooting','finishing','defense','passing','rebounding','athleticism'][Math.floor(Math.random()*6)];const cap=p.potential||99;if((p[k]||0)<cap){p[k]=(p[k]||0)+1;p.overall=Math.round((p.shooting+p.finishing+p.defense+p.passing+p.rebounding+p.athleticism)/6)}}}}catch{}return r};w.__v310=true;develop=w}

/* ---------- UI shell ---------- */
const TABS=[['cl-coach','Coach Career'],['cl-polls','State Polls'],['cl-leaders','Stat Leaders'],['cl-goals','Weekly Challenges'],['cl-ach','Achievements'],['cl-shoot','3-Point Shootout']];
let cur='';
function ensureShell(){const nav=document.querySelector('#sidebar nav'),main=document.querySelector('#game main');if(!nav||!main)return false;
  for(const[id,label]of TABS){if($(id))continue;const b=document.createElement('button');b.type='button';b.className='nav cl-nav';b.id=id;b.textContent=label;b.onclick=()=>openTab(id);nav.appendChild(b)}
  if(!$('clPage')){const sec=document.createElement('section');sec.id='clPage';sec.className='page';main.appendChild(sec)}return true}
function openTab(id){if(!save())return;cur=id;document.querySelectorAll('#game .nav').forEach(x=>x.classList.toggle('active',x.id===id));document.querySelectorAll('#game .page').forEach(p=>p.classList.remove('active'));$('clPage').classList.add('active');
  if($('pageTitle'))$('pageTitle').textContent=(TABS.find(t=>t[0]===id)||[,'Coach Life'])[1];render(id);window.scrollTo({top:0,behavior:'smooth'})}
document.addEventListener('click',e=>{const b=e.target.closest?.('#sidebar .nav');if(b&&!b.classList.contains('cl-nav')){document.querySelectorAll('.cl-nav').forEach(x=>x.classList.remove('active'));if(cur==='cl-shoot')Shoot.stop();cur=''}},true);
const head=(k,t,sub='')=>`<div class="section-head"><div><p class="eyebrow">${esc(k)}</p><h3>${esc(t)}</h3>${sub?`<p class="muted small">${sub}</p>`:''}</div><span class="cl-new">NEW IN 3.1</span></div>`;
function render(id){const host=$('clPage');if(!host)return;if(id!=='cl-shoot')Shoot.stop();try{host.innerHTML=({'cl-coach':pCoach,'cl-polls':pPolls,'cl-leaders':pLeaders,'cl-goals':pGoals,'cl-ach':pAch,'cl-shoot':pShoot})[id]();if(id==='cl-shoot')Shoot.mount();if(id==='cl-polls')bindPolls()}catch(e){console.warn('BM27 coach life',e);host.innerHTML='<div class="card"><p>Could not load this page.</p></div>'}}

function pCoach(){const c=S(),l=level(c.xp),a=LEVEL_XP(l),b=LEVEL_XP(Math.min(50,l+1)),pct=l>=50?100:Math.round((c.xp-a)/(b-a)*100);const st=streak();const h=save().history||{};
  return head('COACH LIFE','Coach Career',`Earn XP from wins, titles, challenges and achievements. Levels unlock perks that help your players develop.`)+
  `<div class="cl-hero card"><div class="cl-lv"><b>${l}</b><span>LEVEL</span></div><div class="cl-hero-main"><h2>${esc(title(l))}</h2><div class="cl-bar"><i style="width:${pct}%"></i></div><p class="muted small">${c.xp.toLocaleString()} XP${l<50?` • ${(b-c.xp).toLocaleString()} XP to level ${l+1}`:' • MAX LEVEL'}${c.lastXP?` • last: +${c.lastXP.n} (${esc(c.lastXP.why)})`:''}</p></div></div>
  <div class="cl-stats">${[['CAREER RECORD',`${h.wins||0}-${h.losses||0}`],['DISTRICT TITLES',h.districtTitles||0],['STATE TITLES',h.titles||0],['STREAK',st.n?`${st.won?'W':'L'}${st.n}`:'—'],['ACHIEVEMENTS',`${Object.keys(c.ach).length}/${ACH.length}`],['DEV BOOST',`+${Math.round(devBoost(l)*100)}%`]].map(([k,v])=>`<div class="card"><span>${k}</span><b>${v}</b></div>`).join('')}</div>
  <div class="card"><h4>PERKS</h4><div class="cl-perks">${PERKS.map(([lv,n,d])=>`<div class="${l>=lv?'on':''}"><b>LV ${lv} • ${esc(n)}</b><span>${esc(d)}</span><em>${l>=lv?'UNLOCKED':'LOCKED'}</em></div>`).join('')}</div></div>
  <div class="card"><h4>HOW TO EARN XP</h4><p class="muted small">Win +40 (plus margin, up to +20) • Loss +12 • District win +20 • Postseason win +40 • District title +300 • State title +1,000 • Weekly challenge +60 • Achievement +100 • 3-Point Shootout up to +60</p></div>`}

function bindPolls(){$('clPage').querySelectorAll('[data-cls]').forEach(b=>b.onclick=()=>{pollCls=b.dataset.cls;render('cl-polls')})}
let pollCls=null;
function pPolls(){const s=save(),c=S(),t=me();pollCls=pollCls||String(t.class);const cls=pollCls;
  const ids=c.poll?.[cls]||pollFor(cls).slice(0,25).map(x=>x.id);const prev=c.prevPoll?.[cls]||[];
  const rows=ids.slice(0,25).map((id,i)=>{const x=s.teams.find(q=>eq(q.id,id));if(!x)return'';const p=prev.findIndex(q=>eq(q,id));const mv=p<0?'<em class="new">NEW</em>':p>i?`<em class="up">▲${p-i}</em>`:p<i?`<em class="dn">▼${i-p}</em>`:'<em>—</em>';
    return`<tr class="${eq(id,t.id)?'mine':''}"><td><b>${i+1}</b></td><td>${logo(x.name,'clRowLogo')}${esc(x.name)}</td><td>${x.wins||0}-${x.losses||0}</td><td>D${esc(x.district)}</td><td>${mv}</td></tr>`}).join('');
  const mine=ids.findIndex(id=>eq(id,t.id));
  return head('STATE POLLS',`Class ${cls} Top 25`,c.pollWeek?`Week of ${new Date(c.pollWeek).toLocaleDateString()} • updates every Monday`:'Preseason projection • the first poll comes out after opening week')+
  `<div class="cl-chips">${['1','2','3','4','5','6'].map(k=>`<button type="button" data-cls="${k}" class="${k===cls?'on':''}">CLASS ${k}</button>`).join('')}</div>
  ${cls===String(t.class)?`<div class="card cl-mine"><b>${esc(t.name)}</b> ${mine>=0?`is <strong>#${mine+1}</strong> in Class ${cls}`:`is unranked in Class ${cls}`}${c.myRanks.length?` • best this career: #${Math.min(...c.myRanks.map(r=>r.rank))}`:''}</div>`:''}
  <div class="card"><table class="cl-table"><thead><tr><th>#</th><th>TEAM</th><th>REC</th><th>DIST</th><th>MOVE</th></tr></thead><tbody>${rows}</tbody></table></div>`}

function pLeaders(){const s=save(),t=me();const ros=(t.roster||[]).filter(p=>p.stats?.games);const pg=(p,k)=>p.stats.games?p.stats[k]/p.stats.games:0;
  const board=(k,lbl)=>{const top=ros.slice().sort((a,b)=>pg(b,k)-pg(a,k)).slice(0,5);return`<div class="card cl-lead"><h4>${lbl}</h4>${top.length?top.map((p,i)=>`<div><span>${i+1}. ${esc(p.name)} <i>${esc(p.pos||'')}</i></span><b>${pg(p,k).toFixed(1)}</b></div>`).join(''):'<p class="muted small">Play some games first.</p>'}</div>`};
  const dist=s.teams.filter(x=>String(x.class)===String(t.class)&&String(x.district)===String(t.district));
  const all=dist.flatMap(x=>(x.roster||[]).map(p=>({p,team:x}))).sort((a,b)=>(b.p.overall||0)-(a.p.overall||0));
  const first=all.slice(0,5),second=all.slice(5,10);
  const poy=all[0];
  const list=arr=>arr.map(({p,team})=>`<div><span>${logo(team.name,'clRowLogo')}${esc(p.name)} <i>${esc(p.pos||'')} • ${esc(team.name)}</i></span><b>${p.overall||'—'}</b></div>`).join('');
  return head('STAT LEADERS',`${t.name} leaders & Class ${t.class} District ${t.district} All-District`,'Team leaders use your season box scores. All-District is the projected vote from player ratings across your district.')+
  `<div class="cl-grid3">${board('points','POINTS PER GAME')}${board('rebounds','REBOUNDS PER GAME')}${board('assists','ASSISTS PER GAME')}</div>
  ${poy?`<div class="card cl-poy">${logo(poy.team.name,'clPoyLogo')}<div><span>DISTRICT PLAYER OF THE YEAR FRONT-RUNNER</span><h3>${esc(poy.p.name)}</h3><p class="muted small">${esc(poy.p.pos||'')} • ${esc(poy.team.name)} • ${poy.p.overall} OVR${poy.p.grade?` • Grade ${poy.p.grade}`:''}</p></div></div>`:''}
  <div class="cl-grid2"><div class="card cl-lead"><h4>ALL-DISTRICT FIRST TEAM</h4>${list(first)}</div><div class="card cl-lead"><h4>ALL-DISTRICT SECOND TEAM</h4>${list(second)}</div></div>`}

function pGoals(){checkGoals();const G=goals(),c=S();const end=new Date(G.wk);end.setDate(end.getDate()+6);
  return head('WEEKLY CHALLENGES',`Week of ${new Date(G.wk).toLocaleDateString()}`,`Three new challenges every Monday. Each one is worth 60 XP. Ends ${end.toLocaleDateString()}.`)+
  `<div class="cl-goals">${G.list.map(id=>{const d=GOALS.find(x=>x[0]===id);const ok=G.done.includes(id);return`<div class="card ${ok?'done':''}"><span>${ok?'✅':'⬜'}</span><b>${esc(d[1])}</b><em>${ok?'COMPLETE':'+60 XP'}</em></div>`}).join('')}</div>
  <div class="card"><p class="muted small">Challenges completed this career: <b>${c.goalsDone}</b></p></div>`}

function pAch(){const c=S();const got=Object.keys(c.ach).length;
  return head('ACHIEVEMENTS',`${got} of ${ACH.length} unlocked`,'Each achievement is worth 100 coach XP.')+
  `<div class="cl-bar big"><i style="width:${Math.round(got/ACH.length*100)}%"></i></div><div class="cl-ach">${ACH.map(([id,n,d])=>{const on=c.ach[id];return`<div class="card ${on?'on':''}"><span>${on?'🏆':'🔒'}</span><b>${esc(n)}</b><p>${esc(d)}</p>${on?`<em>${new Date(on).toLocaleDateString()}</em>`:''}</div>`}).join('')}</div>`}

/* ---------- 3-Point Shootout ---------- */
function pShoot(){const t=me(),c=S();const ros=(t.roster||[]).slice().sort((a,b)=>(b.shooting||0)-(a.shooting||0));
  return head('MINI GAME','3-Point Shootout',`Five racks, five balls each — the last ball of every rack is a money ball worth 2. Hold and release in the green. 60 seconds. Best: <b>${c.best3}</b>`)+
  `<div class="card cl-shoot"><div class="cl-shoot-top"><label>SHOOTER <select id="clShooter">${ros.map((p,i)=>`<option value="${i}">${esc(p.name)} • ${p.shooting||'—'} SHT</option>`).join('')}</select></label><button type="button" id="clShootGo" class="primary">START ▶</button></div>
  <canvas id="clShootCv" width="960" height="460"></canvas><p class="muted small">Tap & hold the court (or hold Space), let go at the top. Phones: hold anywhere on the court.</p></div>`}
const Shoot=(()=>{let G=null,raf=0,cv=null,x=null,down=false;
  const RACKS=[[.075,.44],[.235,.72],[.5,.86],[.765,.72],[.925,.44]];
  function mount(){cv=$('clShootCv');if(!cv)return;x=cv.getContext('2d');draw();$('clShootGo').onclick=start;
    const dn=e=>{e.preventDefault();if(!G||G.over)return;down=true;G.hold=0},up=e=>{e.preventDefault();if(down){down=false;shoot()}};
    cv.onpointerdown=dn;cv.onpointerup=up;cv.onpointercancel=up;cv.style.touchAction='none'}
  addEventListener('keydown',e=>{if(e.code==='Space'&&G&&!G.over&&cur==='cl-shoot'){e.preventDefault();if(!down){down=true;G.hold=0}}},true);
  addEventListener('keyup',e=>{if(e.code==='Space'&&G&&cur==='cl-shoot'){e.preventDefault();if(down){down=false;shoot()}}},true);
  function start(){const t=me(),c=S();const ros=(t.roster||[]).slice().sort((a,b)=>(b.shooting||0)-(a.shooting||0));const p=ros[+($('clShooter')?.value||0)]||ros[0];
    const sht=p?.shooting||60;let green=.045+(sht-50)*.0012;if(level(c.xp)>=6)green*=1.15;
    G={p,green:Math.max(.03,Math.min(.11,green)),t:60,rack:0,ball:0,score:0,made:0,shots:0,hold:0,fly:null,msg:'',over:false,streak:0};cancelAnimationFrame(raf);let last=performance.now();
    const loop=n=>{const dt=Math.min(.05,(n-last)/1000);last=n;if(G&&!G.over){G.t-=dt;if(down)G.hold+=dt;if(G.fly){G.fly.k+=dt/.55;if(G.fly.k>=1)land()}if(G.t<=0)end()}draw();raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop)}
  function meter(){return Math.min(1.25,G.hold/.75)}
  function shoot(){if(!G||G.over||G.fly)return;const v=meter(),off=Math.abs(v-.85);const ratingEdge=(G.p?.shooting||60)/100;
    let pr=off<=G.green?.97:off<=G.green*2.4?.42+ratingEdge*.25:.08;const money=G.ball===4;G.shots++;
    G.fly={k:0,make:Math.random()<pr,money,green:off<=G.green,from:RACKS[G.rack]};G.hold=0}
  function land(){const f=G.fly;G.fly=null;if(f.make){const pts=f.money?2:1;G.score+=pts;G.made++;G.streak++;G.msg=f.green?(f.money?'MONEY! +2':'GREEN!'):`+${pts}`}else{G.streak=0;G.msg=f.green?'RIMMED OUT':'BRICK'}
    G.ball++;if(G.ball>=5){G.ball=0;G.rack++;G.t=Math.max(G.t,0);if(G.rack>=5)end()}}
  function end(){if(G.over)return;G.over=true;const c=S();const xp=Math.min(60,G.score*2);if(xp)addXP(xp,'3-Point Shootout');if(G.score>c.best3){c.best3=G.score;say(`New 3-Point Shootout record: ${G.score}!`)}checkAch(false);keep()}
  function stop(){cancelAnimationFrame(raf);raf=0;down=false;if(G&&!G.over)G=null}
  function draw(){if(!x)return;const W=cv.width,H=cv.height;const kc=me()?.primary||'#1d4ed8';
    const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0b1020');g.addColorStop(.35,'#151b2b');g.addColorStop(.36,'#c58b4e');g.addColorStop(1,'#e2ad70');x.fillStyle=g;x.fillRect(0,0,W,H);
    x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=4;x.beginPath();x.ellipse(W/2,H*.2,W*.46,H*.62,0,0,Math.PI);x.stroke();
    x.fillStyle=kc;x.globalAlpha=.85;x.fillRect(W*.4,H*.2,W*.2,H*.45);x.globalAlpha=1;
    // backboard + rim
    x.fillStyle='rgba(220,235,255,.35)';x.fillRect(W/2-70,H*.05,140,70);x.strokeStyle='#fff';x.strokeRect(W/2-70,H*.05,140,70);x.strokeStyle='#ef4444';x.strokeRect(W/2-24,H*.05+30,48,32);
    x.strokeStyle='#f97316';x.lineWidth=5;x.beginPath();x.ellipse(W/2,H*.2,26,8,0,0,7);x.stroke();
    x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=1.5;for(let i=-3;i<=3;i++){x.beginPath();x.moveTo(W/2+i*8,H*.2+4);x.lineTo(W/2+i*5,H*.2+38);x.stroke()}
    // racks
    RACKS.forEach(([rx,ry],i)=>{const px=rx*W,py=ry*H;x.fillStyle='#111827';x.fillRect(px-36,py+8,72,10);for(let b=0;b<5;b++){const used=G&&(i<G.rack||(i===G.rack&&b<G.ball));if(used)continue;x.fillStyle=b===4?'#fbbf24':'#ea580c';x.beginPath();x.arc(px-28+b*14,py,7,0,7);x.fill()}});
    if(!G){x.fillStyle='rgba(2,6,23,.6)';x.fillRect(0,0,W,H);x.fillStyle='#fff';x.font='900 34px Inter,system-ui';x.textAlign='center';x.fillText('3-POINT SHOOTOUT',W/2,H/2);x.font='700 16px Inter,system-ui';x.fillText('Pick a shooter and press START',W/2,H/2+30);x.textAlign='left';return}
    // shooter at rack
    if(G.rack<5){const[rx,ry]=RACKS[G.rack];const px=rx*W,py=ry*H-40;x.fillStyle=kc;x.fillRect(px-12,py-10,24,34);x.fillStyle='#8d5524';x.beginPath();x.arc(px,py-20,11,0,7);x.fill();
      // meter
      const mv=meter(),mh=110,mx=px+34,my=py-60;x.fillStyle='rgba(2,6,23,.8)';x.fillRect(mx-6,my-4,20,mh+8);const gy=my+mh*(1-.85-G.green),gh=mh*G.green*2;x.fillStyle='#22c55e';x.fillRect(mx-3,gy,14,gh);x.fillStyle=Math.abs(mv-.85)<=G.green?'#22c55e':'#fbbf24';if(down)x.fillRect(mx-3,my+mh*(1-Math.min(1,mv)),14,mh*Math.min(1,mv))}
    // ball in flight
    if(G.fly){const k=G.fly.k,[fx,fy]=G.fly.from;const sx=fx*W,sy=fy*H-60,ex=W/2+(G.fly.make?0:(Math.random()<.5?-1:1)*22),ey=H*.2;const bx=sx+(ex-sx)*k,by=sy+(ey-sy)*k-Math.sin(k*Math.PI)*H*.32;x.fillStyle=G.fly.money?'#fbbf24':'#ea580c';x.beginPath();x.arc(bx,by,10,0,7);x.fill()}
    // HUD
    x.fillStyle='rgba(2,6,23,.82)';x.fillRect(12,12,300,62);x.fillStyle='#fff';x.font='900 28px Inter,system-ui';x.fillText(`${G.score} PTS`,26,52);x.font='800 14px Inter,system-ui';x.fillStyle=G.t<10?'#f87171':'#fbbf24';x.fillText(`${Math.max(0,G.t).toFixed(1)}s`,170,40);x.fillStyle='#cbd5e1';x.fillText(`${G.made}/${G.shots} • RACK ${Math.min(5,G.rack+1)}/5`,170,62);
    if(G.msg){x.fillStyle='#fff';x.font='900 30px Inter,system-ui';x.textAlign='center';x.fillText(G.msg,W/2,H*.45);x.textAlign='left'}
    if(G.over){x.fillStyle='rgba(2,6,23,.75)';x.fillRect(0,0,W,H);x.fillStyle='#fbbf24';x.font='900 40px Inter,system-ui';x.textAlign='center';x.fillText(`FINAL: ${G.score}`,W/2,H/2-6);x.fillStyle='#fff';x.font='700 16px Inter,system-ui';x.fillText(`${G.made} of ${G.shots} • +${Math.min(60,G.score*2)} XP • Best ${S().best3}`,W/2,H/2+26);x.fillText('Press START to go again',W/2,H/2+52);x.textAlign='left'}}
  return{mount,stop}})();

/* ---------- wiring ---------- */
function tick(){const s=save();const inGame=s&&!$('game')?.classList.contains('hidden');if(!inGame)return;
  if(ensureShell())window.BM27V280?.addGroup?.('coachlife','COACH LIFE',TABS.map(t=>t[0]));installDev();
  if(tick.day!==s.day||tick.id!==s.id){const first=tick.id!==s.id;tick.day=s.day;tick.id=s.id;
    try{S();gameXP();runPoll();checkGoals();checkAch(first)}catch(e){console.warn('BM27 coach life',e)}
    if(cur&&cur!=='cl-shoot'&&$('clPage')?.classList.contains('active'))render(cur)}}
setInterval(()=>{try{tick()}catch(e){console.warn('BM27 coach life tick',e)}},700);
window.BM27CoachLife={version:'3.1.0',level:()=>level(S()?.xp||0),addXP,checkAch,openTab,ACH:ACH.length};
})();
