/* BM27 v3.4.2 — End-of-season repair. Fixes saves where the regular season ends but District games never
   appear and/or Advance Day stops working:
   - Senior Night can no longer block every game: it is only ever picked from your regular-season home games,
     and if none are left (or the Senior Night game went missing) the requirement is waived.
   - A District/State game that was wrongly turned into "Senior Night" gets its tournament type back.
   - Ghost games (your games left in the season ledger after being removed from your schedule) are cleared,
     so your class's regular season can finish and Districts can be drawn.
   - Your regular-season games stuck in the past get played.
   - If anything still fails, Advance Day always moves the calendar forward and the error is shown. */
(()=>{'use strict';
if(window.__BM27_V343__)return;window.__BM27_V343__=true;
const eq=(a,b)=>String(a)===String(b);
const save=()=>{try{return typeof current!=='undefined'&&current&&current.teams?current:null}catch{return null}};
const E=()=>window.BM27SeasonEngine;
const POST=t=>/district|state tournament|sectional|quarterfinal|state championship|madness|conference tournament/i.test(String(t||''));
const toast2=m=>{try{toast(m)}catch{}};
const isRegular=g=>!g.tournamentId&&!POST(g.type)&&g.type!=='summer'&&g.type!=='fall';

function fixSeniorNight(s){let n=0;const sched=s.schedule||[];
  // a tournament game must never carry the Senior Night label
  for(const g of sched){if(g.tournamentId&&(g.seniorNight||g.type==='Senior Night')){const t=(s.tournaments||[]).find(t=>eq(t.id,g.tournamentId));g.seniorNight=false;g.type=t?.type&&POST(t.type)?t.type:(g.roundName&&/state/i.test(g.roundName)?'State Tournament':t?.type||'Tournament');if(eq(s.seniorNightGameId,g.id))s.seniorNightGameId=null;n++}}
  if(s.seniorNightWaived)return n;
  const seniors=(()=>{try{return myTeam()?.roster?.filter(p=>Number(p.grade)===12)||[]}catch{return[]}})();if(!seniors.length)return n;
  const sn=sched.find(g=>eq(g.id,s.seniorNightGameId));if(sn&&sn.home&&!sn.neutral)return n;
  const homes=sched.filter(g=>!g.played&&g.home&&!g.neutral&&isRegular(g));
  if(homes.length){const pick=homes[homes.length-1];sched.forEach(x=>x.seniorNight=false);pick.seniorNight=true;if(pick.type==='Regular Season'||!pick.type)pick.type='Senior Night';s.seniorNightGameId=pick.id;n++}
  else{const done=sched.find(g=>g.played&&g.seniorNight);if(done)s.seniorNightGameId=done.id;else s.seniorNightWaived=true;n++}
  return n}
// replace the auto-picker so it can never grab a postseason game
window.BM27AutoSeniorNight=function(){const s=save();if(s)fixSeniorNight(s)};

function fixGhosts(s){const eng=E()?.state?.(s);if(!eng)return 0;const refs=new Set((s.schedule||[]).map(g=>String(g.engineGameId||'')));const me=String(s.schoolId);const before=eng.games.length;
  eng.games=eng.games.filter(g=>g.status==='final'||g.tournamentId||g.nationalMatchId||POST(g.type)||/summer|fall|league|showdown/i.test(String(g.type||''))||!(eq(g.team1Id,me)||eq(g.team2Id,me))||refs.has(String(g.id)));
  return before-eng.games.length}
function playStuck(s){let n=0;const today=new Date(s.day);for(const g of (s.schedule||[]).filter(g=>!g.played&&isRegular(g)&&new Date(g.date)<new Date(today.getTime()-864e5))){try{E()?.simulateUserGame?.(g,{silent:true});if(g.played)n++}catch(e){console.warn('BM27 repair: stuck game',e)}}return n}
function repair(s=save(),loud=false){if(!s)return null;const r={seniorNight:0,ghosts:0,stuck:0,districts:false};
  try{r.seniorNight=fixSeniorNight(s)}catch(e){console.warn('BM27 repair SN',e)}
  try{r.ghosts=fixGhosts(s)}catch(e){console.warn('BM27 repair ghosts',e)}
  try{r.stuck=playStuck(s)}catch(e){console.warn('BM27 repair stuck',e)}
  const had=(s.tournaments||[]).some(t=>t.type==='District Tournament');
  try{E()?.runPostseason?.();E()?.rebuildRecords?.()}catch(e){console.warn('BM27 repair postseason',e)}
  r.districts=!had&&(s.tournaments||[]).some(t=>t.type==='District Tournament');
  if(r.seniorNight||r.ghosts||r.stuck||r.districts){try{persist()}catch{}}
  if(loud)toast2(`Season check: ${[r.districts&&'Districts drawn',r.ghosts&&`${r.ghosts} ghost game${r.ghosts>1?'s':''} cleared`,r.stuck&&`${r.stuck} stuck game${r.stuck>1?'s':''} played`,r.seniorNight&&'Senior Night fixed'].filter(Boolean).join(' · ')||'everything looks good'}`);
  return r}

// Advance Day can never get stuck: errors are caught and the calendar still moves forward
function wrapAdvance(){const f=window.advance;if(typeof f!=='function'||f.__v343)return;
  const w=function(days){const s=save();const before=s?.day;let err=null,r;try{r=f.apply(this,arguments)}catch(e){err=e;console.error('BM27 advance',e)}
    const s2=save();if(s2&&before&&s2.day===before){const n=Math.max(1,Math.floor(+days||1));const d=new Date(s2.day);d.setDate(d.getDate()+n);s2.day=d.toISOString();
      try{E()?.simulateAiUntil?.(s2.day,{classNo:myTeam()?.class,all:false})}catch{}repair(s2);try{renderAll()}catch(e){console.error('BM27 render',e)}try{persist()}catch{}
      if(err)toast2('Fixed a problem while advancing — your season keeps going.')}
    return r};
  w.__v343=w.__v320=w.__v330=true;window.advance=w;try{advance=w}catch{}}
// the Advance/Sim Week buttons call advance() through older handlers; route them through the safe wrapper
document.addEventListener('click',e=>{const b=e.target.closest?.('#advanceBtn,#simWeekBtn');if(!b||b.disabled)return;const s=save();if(!s||s.v342?.retired)return;wrapAdvance();
  e.preventDefault();e.stopImmediatePropagation();window.advance(b.id==='simWeekBtn'?7:1)},true);

let last='';
setInterval(()=>{try{wrapAdvance();const s=save();if(!s||document.getElementById('game')?.classList.contains('hidden'))return;
  const k=s.id+'|'+s.day;if(k===last)return;last=k;
  // only act from mid-February on, or when the Senior Night game is missing
  const d=String(s.day).slice(5,10);if((d>='02-15'&&d<='04-30')||(s.seniorNightGameId&&!(s.schedule||[]).some(g=>eq(g.id,s.seniorNightGameId))))repair(s)}catch(e){console.warn('BM27 v343',e)}},1500);
window.BM27SeasonRepair={repair:()=>repair(save(),true),version:'3.4.2'};
})();
