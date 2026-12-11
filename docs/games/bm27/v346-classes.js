/* BM27 v3.5.0 — Classes, districts & realistic yearly realignment (PROGRAM → Classes).
   - Every Missouri school carries its real MSHSAA enrollment (2023-24 … 2026-27). Each offseason enrollment
     drifts the way it has been trending, and schools are re-classified the MSHSAA way: Classes 5 & 6 are the 64
     largest schools each, Class 1 is the smallest ~20%, and the classes in between split the rest. Private
     (non-public) schools build "championship factor" points from deep state runs and get bumped up a class.
     Districts are then redrawn geographically so neighbours stay together.
   - Change any school's class or district whenever you want (and lock it so realignment leaves it alone),
     add or remove classes, and remake the districts for any class with however many districts you like. */
(()=>{'use strict';
if(window.__BM27_V346__)return;window.__BM27_V346__=true;
const P=()=>window.BM27P340;const $=id=>document.getElementById(id);
const eq=(a,b)=>String(a)===String(b);
const norm=s=>String(s||'').toLowerCase().replace(/&/g,'and').replace(/['’.]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
function h32(s){let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
const rnd=k=>(h32(k)%100000)/100000;
const mo=t=>t&&!t.outOfState&&!t.nationalOnly&&!t.international&&!t.isInternational&&t.name;
// ---------- data ----------
const ENR=new Map();for(const r of String(window.BM27_ENROLL_RAW||'').split(';')){const [n,a,b,c,d]=r.split('|');if(n)ENR.set(norm(n),{name:n,y:[+a||0,+b||0,+c||0,+d||0]})}
const PRIVATE=new Set(['bishop dubourg','bishop leblond','calvary lutheran','cardinal ritter','chaminade college prep','christian brothers college','christian fellowship sr','columbia independent','cor jesu academy','cristo rey','crossroads college preparatory','de smet jesuit','duchesne','faith christian academy','faith walk','father tolton','gloria deo academy','helias catholic','incarnate word academy','john burroughs','lutheran kansas city','lutheran north','lutheran south','lutheran st charles','micds','mcauley catholic','miriam','missouri military academy','nerinx hall','neosho christian','new covenant academy','new heights christian','northland christian','notre dame cape girardeau','notre dame st louis','notre dame de sion','pembroke hill','principia','priory','rockhurst','rosati kain','sacred heart','saxony lutheran','school of the ozarks','springfield catholic','st dominic','st francis borgia','st joseph christian','st josephs academy','sluh','st marys south side','st michael the archangel','st paul lutheran concordia','st paul lutheran farmington','st pius x festus','st pius x kansas city','st teresas academy','st vincent','summit christian academy','the fulton school','the summit preparatory','thomas jefferson independent day','ursuline academy','valle catholic','veritas christian academy','vianney','villa duchesne','visitation academy','westminster christian academy','whitfield','barstow','st louis university high','st. louis university high']);
const BREAKS=window.BM27_BB_BREAKS_2027||[];
function st(s){const v=s.v346=s.v346||{};v.enr=v.enr||{};v.trend=v.trend||{};v.cf=v.cf||{};v.locks=v.locks||{};v.log=v.log||[];v.dpc=v.dpc||{};v.settings=v.settings||{};if(!('auto' in v.settings))v.settings.auto=true;return v}
function realName(t){try{return window.BM27Assign2027?.find?.(t.name)?.name||t.name}catch{return t.name}}
function enrRow(t){return ENR.get(norm(realName(t)))||ENR.get(norm(t.name))||null}
function isPrivate(t){const n=norm(realName(t));return PRIVATE.has(n)||PRIVATE.has(norm(t.name))}
function maxClass(s){return Math.max(1,Number(s.v2?.classSystem?.maxClass)||Math.max(...s.teams.filter(mo).map(t=>+t.class||0),6))}
// seed enrollment + trend for every school (real numbers where MSHSAA has them, otherwise estimated from class)
function seed(s){const v=st(s);let n=0;for(const t of s.teams.filter(mo)){const k=String(t.id);if(v.enr[k])continue;const r=enrRow(t);
    if(r&&r.y[0]){v.enr[k]=r.y[0];const ys=r.y.filter(Boolean);v.trend[k]=ys.length>1?Math.max(-.06,Math.min(.06,Math.pow(ys[0]/ys[ys.length-1],1/(ys.length-1))-1)):0;v.real=v.real||{};v.real[k]=1}
    else{const b=BREAKS.find(x=>x.c===Number(t.class))||{lo:100,hi:300};const hi=Math.min(b.hi,2000);v.enr[k]=Math.round(b.lo+(hi-b.lo)*(.25+.5*rnd(k)));v.trend[k]=0}n++}
  if(!v.cfSeeded){v.cfSeeded=1;try{const S=+s.season;for(const r of plan(s,{noCF:true}).rows){const d=Number(r.t.class)-r.base;if(r.priv&&d>0){v.cf[r.id]=v.cf[r.id]||{};v.cf[r.id][S-1]=d>=2?24:12}}}catch(e){console.warn('BM27 v346 cf seed',e)}}
  if(!v.home){v.home={};for(const t of s.teams.filter(mo))v.home[t.id]=[+t.class||0,String(t.district||'')]}
  return n}
// ---------- geography (built from real districts + real conferences: neighbours share them) ----------
function geo(s){const v=st(s);const ids=s.teams.filter(mo).map(t=>String(t.id));if(v.geo&&ids.every(id=>v.geo[id]))return v.geo;
  const idx=new Map(ids.map((id,i)=>[id,i]));const adj=ids.map(()=>new Set());const link=g=>{for(let i=0;i<g.length;i++)for(let j=i+1;j<g.length;j++){adj[g[i]].add(g[j]);adj[g[j]].add(g[i])}};
  const byD=new Map(),byC=new Map();for(const t of s.teams.filter(mo)){const h=v.home?.[t.id]||[t.class,t.district];const k=h[0]+'-'+h[1];(byD.get(k)||byD.set(k,[]).get(k)).push(idx.get(String(t.id)));const c=t.conference;if(c&&c!=='Independent')(byC.get(c)||byC.set(c,[]).get(c)).push(idx.get(String(t.id)))}
  byD.forEach(link);byC.forEach(link);
  const n=ids.length,D=new Float64Array(n*n);for(let a=0;a<n;a++){const dist=new Int16Array(n).fill(-1);dist[a]=0;const q=[a];for(let qi=0;qi<q.length;qi++){const u=q[qi];for(const w of adj[u])if(dist[w]<0){dist[w]=dist[u]+1;q.push(w)}}for(let b=0;b<n;b++)D[a*n+b]=dist[b]<0?12:dist[b]}
  // classical MDS → 2D map
  const B=new Float64Array(n*n),row=new Float64Array(n);let tot=0;for(let i=0;i<n;i++){let r=0;for(let j=0;j<n;j++){const d2=D[i*n+j]**2;B[i*n+j]=d2;r+=d2}row[i]=r/n;tot+=r}tot/=n*n;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)B[i*n+j]=-.5*(B[i*n+j]-row[i]-row[j]+tot);
  const eig=(prev)=>{let x=new Float64Array(n).map((_,i)=>Math.sin(i*1.7+(prev?2:0)));for(let it=0;it<80;it++){const y=new Float64Array(n);for(let i=0;i<n;i++){let a=0;const o=i*n;for(let j=0;j<n;j++)a+=B[o+j]*x[j];y[i]=a}if(prev){const d=y.reduce((a,v,i)=>a+v*prev.v[i],0);for(let i=0;i<n;i++)y[i]-=d*prev.v[i]}const nr=Math.hypot(...y)||1;for(let i=0;i<n;i++)x[i]=y[i]/nr}let lam=0;for(let i=0;i<n;i++){let a=0;for(let j=0;j<n;j++)a+=B[i*n+j]*x[j];lam+=a*x[i]}return{v:x,l:Math.max(lam,1e-9)}};
  const e1=eig(null),e2=eig(e1);v.geo={};ids.forEach((id,i)=>{v.geo[id]=[+(e1.v[i]*Math.sqrt(e1.l)).toFixed(3)+rnd(id+'x')*.01,+(e2.v[i]*Math.sqrt(e2.l)).toFixed(3)+rnd(id+'y')*.01]});return v.geo}
// balanced k-means: k districts of near-equal size, neighbours together
function cluster(s,teams,k){const G=geo(s);const pts=teams.map(t=>G[String(t.id)]||[rnd(t.id),rnd(t.id+'b')]);const n=teams.length;k=Math.max(1,Math.min(k,n));const cap=Math.ceil(n/k);
  let C=[];const order=pts.map((p,i)=>[Math.atan2(p[1],p[0]),i]).sort((a,b)=>a[0]-b[0]);for(let i=0;i<k;i++){const j=order[Math.floor((i+.5)*n/k)][1];C.push(pts[j].slice())}
  let asg=new Array(n).fill(0);
  for(let it=0;it<12;it++){const pairs=[];for(let i=0;i<n;i++)for(let c=0;c<k;c++)pairs.push([(pts[i][0]-C[c][0])**2+(pts[i][1]-C[c][1])**2,i,c]);pairs.sort((a,b)=>a[0]-b[0]);
    const cnt=new Array(k).fill(0),done=new Array(n).fill(false);for(const [,i,c] of pairs){if(done[i]||cnt[c]>=cap)continue;asg[i]=c;cnt[c]++;done[i]=true}
    C=C.map((_,c)=>{const m=pts.filter((_,i)=>asg[i]===c);return m.length?[m.reduce((a,p)=>a+p[0],0)/m.length,m.reduce((a,p)=>a+p[1],0)/m.length]:C[c]})}
  // number districts in a sweep across the map
  const rank=C.map((c,i)=>[Math.atan2(c[1],c[0]),i]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);const num=new Map(rank.map((c,i)=>[c,i+1]));
  return teams.map((t,i)=>[t,num.get(asg[i])])}
function districtCount(s,c){const v=st(s);if(v.dpc[c])return v.dpc[c];const set=new Set(s.teams.filter(t=>mo(t)&&Number(t.class)===c).map(t=>String(t.district)));return Math.max(4,set.size||(c>=5?8:16))}
// ---------- realignment ----------
function cfPoints(s,id){const v=st(s),S=+s.season;return Object.entries(v.cf[id]||{}).filter(([y])=>+y>S-6).reduce((a,[,p])=>a+p,0)}
function classSizes(s,N,total){if(N<=1)return{1:total};const sz={};if(N===2){sz[2]=Math.ceil(total/2);sz[1]=total-sz[2];return sz}
  // shaped like the real 2026-27 boys basketball breaks: C1 113 · C2 110 · C3 107 · C4 93 · C5 64 · C6 64
  const top=Math.min(64,Math.floor(total/(N+1)));sz[N]=top;sz[N-1]=top;const c1=Math.round(total*113/551);sz[1]=c1;let rest=total-top*2-c1;
  const mids=[];for(let c=2;c<N-1;c++)mids.push(c);if(!mids.length){sz[1]+=rest;return sz}
  const w=mids.map((c,i)=>mids.length===1?1:1-.15*i/(mids.length-1));const W=w.reduce((a,b)=>a+b,0);mids.forEach((c,i)=>{sz[c]=i===mids.length-1?rest:Math.round((total-top*2-c1)*w[i]/W);if(i<mids.length-1)rest-=sz[c]});return sz}
function plan(s,{N=maxClass(s),evolve=false,noCF=false}={}){seed(s);const v=st(s);const teams=s.teams.filter(mo);const S=+s.season;
  const enr=id=>{let e=v.enr[id]||100;if(evolve){const tr=v.trend[id]||0;e=Math.max(4,Math.round(e*(1+tr*.8+(rnd(id+'|'+S)-.5)*.06)))}return e};
  const rows=teams.map(t=>({t,id:String(t.id),e:enr(String(t.id)),priv:isPrivate(t),pts:cfPoints(s,String(t.id)),lock:v.locks[t.id]}));
  const free=rows.filter(r=>!r.lock).sort((a,b)=>b.e-a.e||String(a.t.name).localeCompare(String(b.t.name)));
  const sz=classSizes(s,N,free.length);let i=0;for(let c=N;c>=1;c--){for(let k=0;k<(sz[c]||0)&&i<free.length;k++,i++)free[i].base=c}for(;i<free.length;i++)free[i].base=1;
  // MSHSAA way: private schools with enough championship-factor points are shifted up, and they count inside the
  // receiving class's size (Class 6 is still 64 schools) — the smallest schools there drop to make room.
  for(const r of free){r.forced=null;if(!noCF&&r.priv&&r.pts>=12){const up=r.pts>=24?2:1;const c=Math.min(N,r.base+up);if(c>r.base)r.forced=c}}
  const pool=free.filter(r=>!r.forced);let j=0;
  for(let c=N;c>=1;c--){const f=free.filter(r=>r.forced===c);for(const r of f){r.c=c;r.why=`championship factor (${r.pts} pts)`}let room=Math.max(0,(sz[c]||0)-f.length);if(c===1)room=pool.length-j;for(;room>0&&j<pool.length;room--,j++){pool[j].c=c;pool[j].why='enrollment'}}
  for(const r of rows.filter(r=>r.lock)){r.c=Math.min(N,Math.max(1,+r.lock.c||+r.t.class||1));r.why='locked'}
  return{rows,sz,N}}
function apply(s,pl,{districts=true,reason='Realignment'}={}){const v=st(s);const moves=[];const counts={};for(let c=1;c<=pl.N;c++){counts[c]=v.dpc[c]||(s.teams.some(t=>mo(t)&&Number(t.class)===c)?districtCount(s,c):(c>=5?8:16))}
  for(const r of pl.rows){const t=r.t,from=Number(t.class);if(from!==r.c){moves.push({id:String(t.id),name:t.name,from,to:r.c,why:r.why,e:r.e});t.class=typeof t.class==='number'?r.c:String(r.c)}v.enr[r.id]=r.e}
  if(districts)for(let c=1;c<=pl.N;c++)redraw(s,c,counts[c],'geo',{skipLocked:true});
  s.v2=s.v2||{};s.v2.classSystem=s.v2.classSystem||{minClass:1,maxClass:pl.N,events:[]};s.v2.classSystem.maxClass=pl.N;
  v.log.unshift({season:+s.season,reason,moves:moves.slice(0,400),at:s.day});v.log=v.log.slice(0,12);return moves}
function redraw(s,c,k,method='geo',{skipLocked=false}={}){const v=st(s);const teams=s.teams.filter(t=>mo(t)&&Number(t.class)===c&&!(skipLocked&&v.locks[t.id]?.d));if(!teams.length)return 0;v.dpc[c]=k;
  let out;if(method==='random'){const sh=teams.slice().sort((a,b)=>rnd(a.id+'r'+s.season+Date.now())-rnd(b.id+'r'+s.season+Date.now()));out=sh.map((t,i)=>[t,(i%k)+1])}
  else if(method==='balanced'){const sh=teams.slice().sort((a,b)=>(+b.rating||0)-(+a.rating||0));out=sh.map((t,i)=>{const r=Math.floor(i/k),p=i%k;return[t,(r%2?k-p:p+1)]})}
  else out=cluster(s,teams,k);
  for(const [t,d] of out)t.district=typeof t.district==='number'?d:String(d);return out.length}
function rebuildSchedules(s){try{if(!(s.schedule||[]).some(g=>g.played)&&window.BM27SeasonEngine){window.BM27SeasonEngine.migrate(s,{reset:true});window.BM27SeasonEngine.rebuildRecords()}}catch(e){console.warn('BM27 v346 schedules',e)}try{window.BM27Conferences?.sync?.()}catch{}}
// championship factor from this season's state tournaments (private schools only)
function recordCF(s){const v=st(s),S=+s.season;for(const t of (s.tournaments||[]).filter(t=>t.type==='State Tournament'&&t.championId&&Number(t.season||S)===S)){
  const give=(id,p)=>{if(!id)return;const tm=s.teams.find(x=>eq(x.id,id));if(!tm||!isPrivate(tm))return;v.cf[id]=v.cf[id]||{};v.cf[id][S]=Math.max(v.cf[id][S]||0,p)};
  const fin=t.rounds?.at(-1)?.matches?.find(m=>!m.thirdPlace);give(t.championId,6);if(fin)give(eq(fin.winnerId,fin.team1Id)?fin.team2Id:fin.team1Id,4);give(t.thirdPlaceId,3);give(t.fourthPlaceId,2);
  const qf=t.rounds?.at(-3);for(const m of qf?.matches||[])if(m.winnerId)give(eq(m.winnerId,m.team1Id)?m.team2Id:m.team1Id,1)}}
// ---------- yearly realignment hook (runs after every other offseason step, including the old "official 2026-27" re-apply) ----------
let depth=0;
function wrapOffseason(){const f=window.applyOffseason;if(typeof f!=='function'||f.__v346)return;
  const w=function(){const outer=depth===0;let before=null,start=null;
    if(outer){const s=P()?.save();if(s){start=+s.season;before=new Map(s.teams.filter(mo).map(t=>[String(t.id),[t.class,t.district]]));try{seed(s);recordCF(s)}catch(e){console.warn('BM27 v346 cf',e)}}}
    depth++;let r;try{r=f.apply(this,arguments)}finally{depth--}
    if(!outer||!before)return r;const s2=P()?.save();if(!s2||+s2.season<=start)return r;   // offseason didn't run
    try{const v=st(s2);if(v.lastRealign===+s2.season)return r;v.lastRealign=+s2.season;
      // undo the old automatic shuffles (top-of-district up / bottom down, re-applied 2026-27 list), then realign the realistic way
      for(const t of s2.teams.filter(mo)){const b=before.get(String(t.id));if(b){t.class=b[0];t.district=b[1]}}
      const me=P().me();const yr=`${s2.season}-${String(+s2.season+1).slice(2)}`;s2.news=s2.news||[];
      if(v.settings.auto!==false){const pl=plan(s2,{evolve:true});const moves=apply(s2,pl,{reason:`${yr} realignment`});const mine=moves.find(m=>eq(m.id,me?.id));
        s2.news.unshift({date:s2.day,category:'Realignment',text:`📋 MSHSAA ${yr} class & district assignments: ${moves.filter(m=>m.to>m.from).length} schools moved up, ${moves.filter(m=>m.to<m.from).length} moved down.${mine?` ${me.name} moves ${mine.to>mine.from?'UP':'DOWN'} to Class ${mine.to}.`:` ${me?.name} stays in Class ${me?.class}.`}`});
        try{P().toast(mine?`📋 Realignment: you move to Class ${mine.to}`:'📋 New class & district assignments are out')}catch{}}
      else s2.news.unshift({date:s2.day,category:'Realignment',text:`📋 Yearly realignment is off — every school keeps its ${yr} class and district.`});
      try{window.BM27SeasonEngine?.migrate?.(s2,{reset:true})}catch{}P().persist();try{renderAll()}catch{}}catch(e){console.warn('BM27 v346 realign',e)}return r};
  w.__v346=true;w.__v300=true;window.applyOffseason=w;try{applyOffseason=w}catch{}}
// ---------- UI ----------
let view={cls:null,q:'',pick:null,preview:null};
function render(host){const p=P(),s=p.save(),esc=p.esc,v=st(s);seed(s);const N=maxClass(s);const me=p.me();
  const teams=s.teams.filter(mo);const by=c=>teams.filter(t=>Number(t.class)===c);const cls=view.cls||Number(me.class)||N;
  const range=c=>{const es=by(c).map(t=>v.enr[t.id]||0).sort((a,b)=>a-b);return es.length?`${es[0]}–${es.at(-1)}`:'—'};
  const sum=Array.from({length:N},(_,i)=>N-i).map(c=>`<button type="button" class="v346-cls ${c===cls?'on':''}" data-c="${c}"><b>Class ${c}</b><span>${by(c).length} schools · ${new Set(by(c).map(t=>String(t.district))).size} districts</span><span class="muted">enrollment ${range(c)}</span></button>`).join('');
  const ds=[...new Set(by(cls).map(t=>Number(t.district)))].sort((a,b)=>a-b);
  const pick=view.pick&&teams.find(t=>eq(t.id,view.pick));
  const log=v.log[0];const prev=view.preview;
  host.innerHTML=p.head('PROGRAM','Classes & Districts',`${teams.length} Missouri schools in ${N} classes · real MSHSAA enrollment · ${v.settings.auto!==false?'realistic realignment every offseason':'yearly realignment is OFF'}`)+
  `<div class="v346-sum">${sum}</div>
  <div class="cl-grid2"><div>
   <div class="card"><h4>✏️ CHANGE A SCHOOL</h4><div class="v340-form"><input id="v346Q" placeholder="Search a school…" value="${esc(view.q)}" list="v346List"><datalist id="v346List">${teams.map(t=>`<option value="${esc(t.name)}">`).join('')}</datalist>
     ${pick?`<p class="small"><b>${esc(pick.name)}</b> — Class ${esc(pick.class)}, District ${esc(pick.district)} · enrollment ${v.enr[pick.id]||'?'}${v.real?.[pick.id]?'':' (est.)'}${isPrivate(pick)?` · private · championship factor ${cfPoints(s,String(pick.id))} pts`:''}${v.locks[pick.id]?' · 🔒 locked':''}</p>
     <div class="v340-row"><select id="v346C">${Array.from({length:N},(_,i)=>i+1).map(c=>`<option ${c===Number(pick.class)?'selected':''}>${c}</option>`).join('')}</select><select id="v346D"></select><input id="v346E" type="number" min="1" max="6000" value="${v.enr[pick.id]||''}" title="Enrollment" style="width:110px"></div>
     <label class="v346-chk"><input type="checkbox" id="v346L" ${v.locks[pick.id]?'checked':''}> Lock — yearly realignment won't move this school</label>
     <button type="button" class="primary" id="v346Save">SAVE CHANGES</button>`:'<p class="muted small">Pick any Missouri school to change its class, district or enrollment.</p>'}</div></div>
   <div class="card"><h4>🗺️ REMAKE DISTRICTS</h4><div class="v340-form"><div class="v340-row"><select id="v346RC"><option value="all">All classes</option>${Array.from({length:N},(_,i)=>N-i).map(c=>`<option value="${c}" ${c===cls?'selected':''}>Class ${c}</option>`).join('')}</select><input id="v346RK" type="number" min="2" max="40" value="${districtCount(s,cls)}" style="width:90px" title="Districts"></div>
     <select id="v346RM"><option value="geo">Geographic — neighbours together (like MSHSAA)</option><option value="balanced">Balanced — spread the best teams out</option><option value="random">Random</option></select><button type="button" class="secondary" id="v346Remake">REMAKE DISTRICTS</button></div></div>
   <div class="card"><h4>➕ CLASSES</h4><p class="muted small">Adding Class ${N+1} splits off the biggest schools${N>6?`; removing Class ${N} folds it back into the classes below`:''}. Schools are re-sorted by enrollment right away and districts are redrawn.</p>
     <div class="v340-row"><input id="v346AK" type="number" min="2" max="32" value="8" style="width:90px" title="Districts in the new class"><button type="button" class="primary" id="v346Add">ADD CLASS ${N+1}</button>${N>6?`<button type="button" class="secondary" id="v346Rem">REMOVE CLASS ${N}</button>`:''}</div></div>
   <div class="card"><h4>📋 REALIGNMENT</h4><div class="v340-set"><div><b>Realistic yearly realignment</b><p class="muted small">Every offseason: enrollment changes, schools are re-classified by size (Classes ${N} & ${N-1} = the 64 largest each, Class 1 = the smallest ~20%), private schools with deep state runs get bumped up (championship factor), and districts are redrawn.</p></div><label class="v340-tog"><input type="checkbox" id="v346Auto" ${v.settings.auto!==false?'checked':''}><span></span></label></div>
     <div class="v340-row"><button type="button" class="secondary" id="v346Prev">PREVIEW NEXT YEAR</button><button type="button" class="secondary" id="v346Now">REALIGN EVERYONE NOW</button></div>
     ${prev?`<div class="v346-moves"><p class="small"><b>Preview:</b> ${prev.filter(m=>m.to>m.from).length} up · ${prev.filter(m=>m.to<m.from).length} down</p>${prev.slice(0,60).map(m=>`<div class="v320-g"><span>${esc(m.name)} <em class="muted small">${esc(m.why)} · ${m.e}</em></span><b class="${m.to>m.from?'v340-green':'v340-red'}">C${m.from} → C${m.to}</b></div>`).join('')}</div>`:''}
     ${log?`<details><summary class="small">Last change: ${esc(log.reason)} (${log.moves.length} moves)</summary>${log.moves.slice(0,80).map(m=>`<div class="v320-g"><span>${esc(m.name)} <em class="muted small">${esc(m.why)}</em></span><b>C${m.from} → C${m.to}</b></div>`).join('')}</details>`:''}</div>
  </div><div class="card"><h4>CLASS ${cls} DISTRICTS</h4><div class="v346-dist">${ds.map(d=>{const ts=by(cls).filter(t=>Number(t.district)===d).sort((a,b)=>(v.enr[b.id]||0)-(v.enr[a.id]||0));return`<div class="v346-d"><b>District ${d} <span class="muted small">${ts.length}</span></b>${ts.map(t=>`<a href="#" data-pick="${esc(t.id)}" class="${eq(t.id,me.id)?'me':''}">${esc(t.name)} <i>${v.enr[t.id]||''}${v.locks[t.id]?' 🔒':''}</i></a>`).join('')}</div>`}).join('')}</div></div></div>`;
  // wiring
  host.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{view.cls=+b.dataset.c;render(host)});
  host.querySelectorAll('[data-pick]').forEach(a=>a.onclick=e=>{e.preventDefault();view.pick=a.dataset.pick;view.q=teams.find(t=>eq(t.id,view.pick))?.name||'';render(host);host.scrollIntoView()});
  const qi=$('v346Q');qi.onchange=()=>{view.q=qi.value;const t=teams.find(t=>t.name===qi.value)||teams.find(t=>norm(t.name)===norm(qi.value));view.pick=t?.id||null;render(host)};
  if(pick){const fill=()=>{const c=+$('v346C').value;const k=districtCount(s,c);$('v346D').innerHTML=Array.from({length:k},(_,i)=>i+1).map(d=>`<option ${c===Number(pick.class)&&d===Number(pick.district)?'selected':''}>${d}</option>`).join('')};fill();$('v346C').onchange=fill;
    $('v346Save').onclick=()=>{const c=+$('v346C').value,d=+$('v346D').value,e=+$('v346E').value;pick.class=typeof pick.class==='number'?c:String(c);pick.district=typeof pick.district==='number'?d:String(d);if(e>0){v.enr[pick.id]=e;v.real=v.real||{};}
      if($('v346L').checked)v.locks[pick.id]={c,d:true};else delete v.locks[pick.id];v.log.unshift({season:+s.season,reason:`Manual change: ${pick.name}`,moves:[],at:s.day});p.persist();try{renderAll()}catch{}p.toast(`${pick.name} → Class ${c}, District ${d}`);render(host)}}
  $('v346Remake').onclick=()=>{const which=$('v346RC').value,k=Math.max(2,Math.min(40,+$('v346RK').value||8)),m=$('v346RM').value;const list=which==='all'?Array.from({length:N},(_,i)=>i+1):[+which];
    if(!confirm(`Remake ${which==='all'?'every class\'s':'Class '+which} districts (${which==='all'?'keeping each class\'s district count':k+' districts'}, ${m})?`))return;
    for(const c of list)redraw(s,c,which==='all'?districtCount(s,c):k,m);v.log.unshift({season:+s.season,reason:`Districts remade (${which==='all'?'all classes':'Class '+which}, ${m})`,moves:[],at:s.day});p.persist();try{renderAll()}catch{}p.toast('Districts remade.');render(host)};
  $('v346Add').onclick=()=>{const k=Math.max(2,Math.min(32,+$('v346AK').value||8));if(!confirm(`Add Class ${N+1} with ${k} districts and re-sort every school by enrollment now?`))return;v.dpc[N+1]=k;const pl=plan(s,{N:N+1});const mv=apply(s,pl,{reason:`Class ${N+1} added`});
    s.v2.classSystem.events=s.v2.classSystem.events||[];s.v2.classSystem.events.push({season:s.season,type:'manual-added',classNo:N+1,districts:k});s.news=s.news||[];s.news.unshift({date:s.day,category:'Realignment',text:`📋 Class ${N+1} created — ${mv.length} schools re-classified.`});rebuildSchedules(s);p.persist();try{renderAll()}catch{}view.cls=N+1;render(host)};
  $('v346Rem')&&($('v346Rem').onclick=()=>{if(!confirm(`Remove Class ${N}? Its schools fold into the classes below and everyone is re-sorted by enrollment.`))return;for(const k in v.locks)if(+v.locks[k].c>=N)v.locks[k].c=N-1;delete v.dpc[N];if(s.v231){s.v231.manualClassFloorMax=N-1;if(s.v231.manualClassDistricts)delete s.v231.manualClassDistricts[N]}const pl=plan(s,{N:N-1});const mv=apply(s,pl,{reason:`Class ${N} removed`});s.news=s.news||[];s.news.unshift({date:s.day,category:'Realignment',text:`📋 Class ${N} removed — ${mv.length} schools re-classified.`});rebuildSchedules(s);p.persist();try{renderAll()}catch{}view.cls=null;render(host)});
  $('v346Auto').onchange=e=>{v.settings.auto=e.target.checked;p.persist();p.toast(e.target.checked?'Realistic yearly realignment ON':'Yearly realignment OFF — classes stay as they are')};
  $('v346Prev').onclick=()=>{const pl=plan(s,{evolve:true});view.preview=pl.rows.filter(r=>r.c!==Number(r.t.class)).map(r=>({name:r.t.name,from:Number(r.t.class),to:r.c,why:r.why,e:r.e})).sort((a,b)=>(b.to-b.from)-(a.to-a.from));render(host)};
  $('v346Now').onclick=()=>{if(!confirm('Re-classify every school by enrollment and redraw all districts right now? (Schools you locked stay put.)'))return;const pl=plan(s,{});const mv=apply(s,pl,{reason:'Manual realignment'});view.preview=null;rebuildSchedules(s);p.persist();try{renderAll()}catch{}p.toast(`${mv.length} schools changed class.`);render(host)}}
const CSS=`.v346-sum{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin:10px 0}.v346-cls{display:flex;flex-direction:column;gap:2px;text-align:left;padding:10px;border-radius:10px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:inherit;cursor:pointer}.v346-cls.on{border-color:#f5b400;background:rgba(245,180,0,.12)}.v346-cls span{font-size:12px}.v346-dist{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:8px;max-height:75vh;overflow:auto}.v346-d{display:flex;flex-direction:column;gap:2px;padding:8px;border-radius:8px;background:rgba(255,255,255,.04)}.v346-d a{color:inherit;text-decoration:none;font-size:13px;display:flex;justify-content:space-between;gap:6px}.v346-d a:hover{color:#f5b400}.v346-d a.me{color:#f5b400;font-weight:700}.v346-d a i{opacity:.55;font-style:normal;font-size:11px}.v346-chk{display:flex;gap:6px;align-items:center;font-size:13px;margin:6px 0}.v346-moves{max-height:320px;overflow:auto;margin-top:8px}.cl-grid2{display:grid;grid-template-columns:minmax(280px,380px) 1fr;gap:12px}@media(max-width:820px){.cl-grid2{grid-template-columns:1fr}}`;
function boot(){if(!P())return setTimeout(boot,300);if(!document.getElementById('v346css')){const st=document.createElement('style');st.id='v346css';st.textContent=CSS;document.head.appendChild(st)}P().page('v346Nav','v346Page','Classes','Classes & Districts',render);
  setInterval(()=>{try{const old=$('classesDistrictsNav');if(old&&!old.__v346){old.__v346=true;old.style.display='none'}wrapOffseason();const s=P().save();if(s)seed(s)}catch(e){console.warn('BM27 v346',e)}},1500)}
boot();
window.BM27Classes={plan:o=>plan(P().save(),o),apply:(pl,o)=>apply(P().save(),pl,o),redraw:(c,k,m)=>redraw(P().save(),c,k,m),seed:()=>seed(P().save()),geo:()=>geo(P().save()),cf:id=>cfPoints(P().save(),id),isPrivate};
})();
