/* BM27 v3.4.4 — Realistic national field.
   - The national pool is the real top programs from every state (MaxPreps 2025-26 final state rankings),
     rated on the game's scale (calibrated against Missouri schools that appear in both) and varied a little
     every season. It replaces the live NCES directory, which had no basketball data and often failed to load.
   - Selection works like the real thing: every state's best team gets an automatic bid (Missouri's goes to the
     highest-class state champion), the remaining 17 spots are at-large by national ranking, the First Four
     pairs the last four at-large teams and the four lowest automatic qualifiers, and the field is seeded 1-68. */
(()=>{'use strict';
if(window.__BM27_V345__)return;window.__BM27_V345__=true;
const eq=(a,b)=>String(a)===String(b);
const save=()=>{try{return typeof current!=='undefined'&&current&&current.teams?current:null}catch{return null}};
const norm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
function h32(s){let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
const NAMES={AL:'Alabama',AK:'Alaska',AZ:'Arizona',AR:'Arkansas',CA:'California',CO:'Colorado',CT:'Connecticut',DE:'Delaware',DC:'Washington, D.C.',FL:'Florida',GA:'Georgia',HI:'Hawaii',ID:'Idaho',IL:'Illinois',IN:'Indiana',IA:'Iowa',KS:'Kansas',KY:'Kentucky',LA:'Louisiana',ME:'Maine',MD:'Maryland',MA:'Massachusetts',MI:'Michigan',MN:'Minnesota',MS:'Mississippi',MO:'Missouri',MT:'Montana',NE:'Nebraska',NV:'Nevada',NH:'New Hampshire',NJ:'New Jersey',NM:'New Mexico',NY:'New York',NC:'North Carolina',ND:'North Dakota',OH:'Ohio',OK:'Oklahoma',OR:'Oregon',PA:'Pennsylvania',RI:'Rhode Island',SC:'South Carolina',SD:'South Dakota',TN:'Tennessee',TX:'Texas',UT:'Utah',VT:'Vermont',VA:'Virginia',WA:'Washington',WV:'West Virginia',WI:'Wisconsin',WY:'Wyoming'};
// parse the bundled data
const ALL=[];for(const line of String(window.BM27_NATIONAL_RAW||'').trim().split('\n')){const [st,rest]=line.split(':');(rest||'').split(';').forEach((r,i)=>{const [nc,rec,rt]=r.split('~');const [name,city]=nc.split('|');ALL.push({id:`mp-${st}-${i+1}`,state:st,name,city:city||'',rec,mp:+rt,stateRank:i+1})})}
const OOS=ALL.filter(t=>t.state!=='MO'),MOREF=ALL.filter(t=>t.state==='MO');
if(!OOS.length)return;
// calibrate MaxPreps ratings to the game's rating scale using Missouri schools in this save
const SLOPE=.55;let cal={key:'',b:60};
function intercept(s){const key=s.id+'|'+s.season;if(cal.key===key)return cal.b;const mo=(s.teams||[]).filter(t=>!t.outOfState&&!t.nationalOnly);
  const pairs=[];for(const r of MOREF){const t=mo.find(x=>norm(x.name)===norm(r.name));if(t&&+t.rating)pairs.push([+t.rating,r.mp])}
  let b;if(pairs.length>=3){b=pairs.reduce((a,p)=>a+p[0],0)/pairs.length-SLOPE*pairs.reduce((a,p)=>a+p[1],0)/pairs.length}
  else{const top=mo.map(t=>+t.rating||0).sort((a,b)=>b-a).slice(0,8);const avg=top.length?top.reduce((a,b)=>a+b,0)/top.length:78;b=avg-SLOPE*37}
  cal={key,b:Math.max(45,Math.min(75,b))};return cal.b}
function rows(s){const b=intercept(s),season=+s.season||2026;return OOS.map(t=>{const noise=((h32(t.id+'|'+season)%1000)/1000-.5)*7;return{id:t.id,name:t.name,city:t.city,state:t.state,mascot:'',rating:Math.round(Math.max(55,Math.min(97,b+SLOPE*t.mp+noise))),source:'MaxPreps 2025-26 state rankings',realSchool:true}})}
// keep the national directory pointed at this data (the old live loader can't overwrite it)
let dirKey='',dirRows=[];
function directory(){const s=save();if(!s)return dirRows;const k=s.id+'|'+s.season+'|'+intercept(s);if(k!==dirKey){dirKey=k;dirRows=rows(s)}return dirRows}
try{Object.defineProperty(window,'BM27NationalDirectory',{configurable:true,get:directory,set(){}})}catch{}
// national rankings: everyone on one scale — strength (rating) plus how well they've actually done (record)
function progress(s){const y=+s.season||2026,a=new Date(`${y}-11-24T12:00:00`).getTime(),z=new Date(`${y+1}-02-25T21:00:00`).getTime(),d=new Date(s.day).getTime();return Math.max(0,Math.min(1,(d-a)/(z-a)))}
function oosRecord(t,s){const base=ALL.find(x=>x.id===t.id);const [w0,l0]=String(base?.rec||'20-8').split('-').map(Number);const season=+s.season||2026;const g=(w0+l0)||28;
  const pct=Math.max(.3,Math.min(.99,w0/g+((h32(t.id+'|rec|'+season)%1000)/1000-.5)*.16));const games=Math.round(Math.max(22,Math.min(32,g+((h32(t.id+'|g|'+season)%5)-2)))*progress(s));const wins=Math.round(games*pct);return{wins,losses:games-wins}}
const power=(r,w,l)=>{const g=w+l;return r+(g?(w/g-.5):0)*14+Math.min(g,30)*.05};
let rk={key:'',rows:[]};
function rankings(s=save()){if(!s)return[];const key=[s.id,s.season,String(s.day).slice(0,10),(s.teams||[]).reduce((a,t)=>a+(t.wins||0)*3+(t.losses||0),0)].join('|');if(rk.key===key)return rk.rows;
  const out=[];for(const t of directory()){const r=oosRecord(t,s);out.push({...t,...r,local:false,isUser:false,power:power(t.rating,r.wins,r.losses)})}
  for(const t of (s.teams||[]).filter(t=>!t.outOfState&&!t.nationalOnly&&t.name)){const isUser=eq(t.id,s.schoolId);const cls=Math.max(1,Math.min(6,+t.class||3));out.push({id:String(t.id),name:t.name,mascot:t.mascot||'',city:t.city||'',state:'MO',rating:+t.rating||65,wins:+t.wins||0,losses:+t.losses||0,local:true,isUser,power:power(+t.rating||65,+t.wins||0,+t.losses||0)-(6-cls)*1.8-1+(isUser?.5:0)})}
  out.sort((a,b)=>b.power-a.power||b.wins-a.wins||String(a.name).localeCompare(String(b.name)));out.forEach((r,i)=>{r.rank=i+1;r.nationalScore=Math.round(r.power*10);r.nationalPoints=Math.round(r.power*10)});rk={key,rows:out};return out}
window.BM27NationalRank=rankings;
// selection
function select(s,ctx={}){const rankRows=rankings(s).map(r=>({...r,id:(r.isUser||eq(r.id,s.schoolId))?'national-user':String(r.id),st:String(r.state||'').length===2?String(r.state).toUpperCase():(Object.keys(NAMES).find(k=>NAMES[k]===r.state)||'MO')}));
  const seen=new Set(),R=rankRows.filter(r=>!seen.has(r.id)&&seen.add(r.id));R.forEach((r,i)=>r.nrank=i+1);
  const auto=new Map();
  for(const st of Object.keys(NAMES)){if(st==='MO')continue;const best=R.find(r=>r.st===st);if(best)auto.set(best.id,st)}
  const moAuto=ctx.autoFieldId?String(ctx.autoFieldId):R.find(r=>r.st==='MO')?.id;if(moAuto)auto.set(moAuto,'MO');
  const autos=R.filter(r=>auto.has(r.id));const need=Math.max(0,68-autos.length);const atLarge=R.filter(r=>!auto.has(r.id)).slice(0,need);const lastOut=R.filter(r=>!auto.has(r.id)).slice(need,need+4);
  const field=[...autos,...atLarge].sort((a,b)=>a.nrank-b.nrank);
  // First Four: last four at-large in + four lowest automatic qualifiers
  const L=atLarge.slice().sort((a,b)=>b.nrank-a.nrank).slice(0,4).reverse(),A=autos.slice().sort((a,b)=>b.nrank-a.nrank).slice(0,4).reverse();
  const ff=new Set([...L,...A].map(r=>r.id));const main=field.filter(r=>!ff.has(r.id)).slice(0,60);
  const order=[...main.map(r=>r.id),L[0]?.id,L[1]?.id,A[0]?.id,A[1]?.id,A[2]?.id,A[3]?.id,L[3]?.id,L[2]?.id].filter(Boolean);
  const meta={};for(const r of field)meta[r.id]={bid:auto.has(r.id)?'auto':'at-large',st:r.st,stName:NAMES[r.st]||r.st,rec:`${r.wins||0}-${r.losses||0}`,nrank:r.nrank,name:r.name};
  for(const r of lastOut)meta[r.id]={bid:'out',st:r.st,stName:NAMES[r.st]||r.st,rec:`${r.wins||0}-${r.losses||0}`,nrank:r.nrank,name:r.name};
  const user=R.find(r=>r.id==='national-user');
  return{field:order,userRank:user?.nrank||R.length,userSelected:order.includes('national-user'),meta,lastFourOut:lastOut.map(r=>r.id),autoCount:autos.length,states:new Set(field.map(r=>r.st)).size}}
window.BM27NationalSelect=select;
window.BM27NationalField={rows:()=>directory(),select:()=>select(save()),names:NAMES,count:OOS.length,source:window.BM27_NATIONAL_SOURCE};
})();
