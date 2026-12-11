/* BM27 v3.5.1 — Coaching Staff (PROGRAM → Staff).
   Rename yourself (head coach) and anyone on staff, give them custom titles, change who coaches which team,
   hire from the candidate pool, and create your own coaches from scratch. A created coach's salary is based
   on the ratings you give them, so building a superstar staff still costs real budget. */
(()=>{'use strict';
if(window.__BM27_V347__)return;window.__BM27_V347__=true;
const P=()=>window.BM27P340;const $=id=>document.getElementById(id);
const ROLES=[['Assistant Coach','Varsity',18000],['JV Head Coach','JV',14500],['Freshman Head Coach','Freshman',12500],['Player Development Coach','Program',14000],['Scout','Program',9500],['Recruiting Coordinator','Program',13000],['Athletic Trainer','Program',15500],['Office Manager','Office',11500],['Scheduler','Office',9000],['Academic Advisor','Office',10500]];
const KEYS=[['coaching','Coaching'],['development','Development'],['recruiting','Recruiting'],['scouting','Scouting'],['admin','Admin']];
const MAIN={'Assistant Coach':'coaching','JV Head Coach':'coaching','Freshman Head Coach':'coaching','Player Development Coach':'development','Scout':'scouting','Recruiting Coordinator':'recruiting','Athletic Trainer':'development','Office Manager':'admin','Scheduler':'admin','Academic Advisor':'admin'};
const cash=n=>'$'+Math.round(Number(n)||0).toLocaleString();
const clamp=(n,a,b)=>Math.max(a,Math.min(b,Math.round(Number(n)||0)));
function v2(s){s.v2=s.v2||{};s.v2.staff=s.v2.staff||[];s.v2.staffPool=s.v2.staffPool||[];s.v2.finances=s.v2.finances||{cash:0,ledger:[]};s.v2.finances.ledger=s.v2.finances.ledger||[];return s.v2}
function st(s){const v=s.v347=s.v347||{};v.head=v.head||{name:'',title:'Head Coach'};return v}
const label=x=>x.title||x.role;
const levels=()=>['Varsity','JV','Freshman','Program','Office'];
function ovr(x){const k=MAIN[x.role]||'coaching';return Math.round((Number(x[k])||50)*.6+KEYS.reduce((a,[kk])=>a+(Number(x[kk])||50),0)/KEYS.length*.4)}
function salaryFor(role,r){const base=(ROLES.find(x=>x[0]===role)||ROLES[0])[2];const main=Number(r[MAIN[role]||'coaching'])||60;const avg=KEYS.reduce((a,[k])=>a+(Number(r[k])||50),0)/KEYS.length;return Math.round((base*(0.55+Math.pow(main/70,2.2)*.45+(avg-60)/120))/250)*250}
const initials=n=>String(n||'?').split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0].toUpperCase()).join('')||'?';
let view={edit:null,role:'all',draft:null};
function draft(){return view.draft=view.draft||{name:'',title:'',role:'Assistant Coach',assignment:'Varsity',coaching:70,development:65,recruiting:60,scouting:55,admin:55}}
function render(host){const p=P(),s=p.save(),esc=p.esc;const V=v2(s),H=st(s);const hired=V.staff,pool=V.staffPool;const meT=p.me();
  const pay=hired.reduce((a,x)=>a+(Number(x.salary)||0),0);const d=draft();const dSal=salaryFor(d.role,d);
  const card=x=>{const ed=view.edit===String(x.id);return`<div class="v347-card${ed?' ed':''}"><div class="v347-av">${esc(initials(x.name))}</div><div class="v347-main">
    ${ed?`<div class="v340-form"><input data-f="name" value="${esc(x.name)}" maxlength="40" placeholder="Name"><input data-f="title" value="${esc(x.title||'')}" maxlength="40" placeholder="Custom title (optional) — e.g. Defensive Coordinator"><div class="v340-row"><select data-f="role" title="Job (what they do in the game)">${ROLES.map(r=>`<option ${r[0]===x.role?'selected':''}>${r[0]}</option>`).join('')}</select><select data-f="assignment">${levels().map(l=>`<option ${l===x.assignment?'selected':''}>${l}</option>`).join('')}</select></div><div class="v340-row"><button type="button" class="primary" data-save="${esc(x.id)}">SAVE</button><button type="button" class="secondary" data-cancel>CANCEL</button></div></div>`
    :`<b>${esc(x.name)}</b><span class="small">${esc(label(x))}${x.title?` <em class="muted">(${esc(x.role)})</em>`:''} · ${esc(x.assignment||'')}${x.created?' · <em class="muted">created</em>':''}</span><span class="muted small">${KEYS.map(([k,l])=>`${l.slice(0,3)} ${Number(x[k])||'—'}`).join(' · ')} · ${cash(x.salary)}/yr</span>`}
    </div><div class="v347-side"><b class="v347-ovr">${ovr(x)}</b>${ed?'':`<button type="button" class="secondary small-btn" data-edit="${esc(x.id)}">EDIT</button><button type="button" class="secondary small-btn" data-fire="${esc(x.id)}">FIRE</button>`}</div></div>`};
  const roleOpts=['all',...ROLES.map(r=>r[0])];const shown=pool.filter(x=>view.role==='all'||x.role===view.role).sort((a,b)=>ovr(b)-ovr(a)).slice(0,14);
  const missing=['Office Manager','Athletic Trainer'].filter(r=>!hired.some(x=>x.role===r));if(!hired.some(x=>/Coach/.test(x.role)))missing.push('a coach');
  host.innerHTML=p.head('PROGRAM','Coaching Staff',`${hired.length} on staff · payroll ${cash(pay)}/yr · budget ${cash(V.finances.cash)}`)+
  `<div class="cl-grid2 v347-grid"><div>
   <div class="card"><h4>🧢 HEAD COACH (YOU)</h4><div class="v340-form"><input id="v347HN" maxlength="40" placeholder="Your name — e.g. Coach Runyon" value="${esc(H.head.name)}"><input id="v347HT" maxlength="40" placeholder="Title" value="${esc(H.head.title||'Head Coach')}"><button type="button" class="primary" id="v347HSave">SAVE</button></div><p class="muted small">${H.head.name?`${esc(H.head.title||'Head Coach')} ${esc(H.head.name)} · ${esc(meT?.name||'')}`:'Give yourself a name — it shows on your staff page and in your program.'}</p></div>
   <div class="card"><h4>✨ CREATE A COACH</h4><div class="v340-form">
     <input id="v347N" maxlength="40" placeholder="Name" value="${esc(d.name)}">
     <input id="v347T" maxlength="40" placeholder="Custom title (optional) — e.g. Associate Head Coach" value="${esc(d.title)}">
     <div class="v340-row"><select id="v347R">${ROLES.map(r=>`<option ${r[0]===d.role?'selected':''}>${r[0]}</option>`).join('')}</select><select id="v347A">${levels().map(l=>`<option ${l===d.assignment?'selected':''}>${l}</option>`).join('')}</select></div>
     ${KEYS.map(([k,l])=>`<label class="v347-sl"><span>${l}${MAIN[d.role]===k?' ★':''}</span><input type="range" min="40" max="99" value="${d[k]}" data-k="${k}"><b>${d[k]}</b></label>`).join('')}
     <p class="small">Salary: <b id="v347Sal">${cash(dSal)}</b>/yr <span class="muted">(★ = the rating that matters most for this job)</span></p>
     <div class="v340-row"><button type="button" class="primary" id="v347Make">CREATE &amp; HIRE</button><button type="button" class="secondary" id="v347Pool">ADD TO CANDIDATES</button><button type="button" class="secondary" id="v347Rand">🎲 RANDOM NAME</button></div></div></div>
  </div><div>
   <div class="card"><h4>👥 YOUR STAFF</h4>${missing.length?`<p class="small v340-red">Needed before regular-season games: ${missing.join(', ')}.</p>`:''}${hired.length?hired.map(card).join(''):'<p class="muted">No one on staff yet — hire from the candidates or create your own coach.</p>'}</div>
   <div class="card"><div class="v340-row" style="justify-content:space-between"><h4 style="margin:0">📋 CANDIDATES</h4><select id="v347F">${roleOpts.map(r=>`<option value="${esc(r)}" ${r===view.role?'selected':''}>${r==='all'?'All jobs':esc(r)}</option>`).join('')}</select></div>
     ${shown.length?shown.map(x=>`<div class="v347-card"><div class="v347-av">${esc(initials(x.name))}</div><div class="v347-main"><b>${esc(x.name)}</b><span class="small">${esc(label(x))} · ${esc(x.assignment||'')}</span><span class="muted small">${KEYS.map(([k,l])=>`${l.slice(0,3)} ${Number(x[k])||'—'}`).join(' · ')} · ${cash(x.salary)}/yr</span></div><div class="v347-side"><b class="v347-ovr">${ovr(x)}</b><button type="button" class="primary small-btn" data-hire="${esc(x.id)}">HIRE</button></div></div>`).join(''):'<p class="muted">No candidates for that job right now.</p>'}</div>
  </div></div>`;
  // ---- wiring ----
  const redraw=()=>render(host);
  $('v347HSave').onclick=()=>{H.head.name=$('v347HN').value.trim().slice(0,40);H.head.title=$('v347HT').value.trim().slice(0,40)||'Head Coach';p.persist();p.toast(H.head.name?`Saved — ${H.head.title} ${H.head.name}`:'Head coach name cleared');redraw()};
  const readDraft=()=>{d.name=$('v347N').value;d.title=$('v347T').value;d.role=$('v347R').value;d.assignment=$('v347A').value;host.querySelectorAll('[data-k]').forEach(i=>d[i.dataset.k]=+i.value)};
  host.querySelectorAll('[data-k]').forEach(i=>i.oninput=()=>{i.nextElementSibling.textContent=i.value;readDraft();$('v347Sal').textContent=cash(salaryFor(d.role,d))});
  $('v347R').onchange=()=>{readDraft();const r=ROLES.find(x=>x[0]===d.role);if(r)d.assignment=r[1];redraw()};
  $('v347Rand').onclick=()=>{readDraft();const F=['Marcus','Jaylen','Ethan','Carter','Isaiah','Noah','Caleb','Mason','Malik','Trey','Dylan','Jordan','Tyler','Brandon','Derrick','Andre','Cole','Grant','Reggie','Terrence','Dana','Kendra','Monique','Tasha','Erin','Lauren'];const L=['Johnson','Williams','Brown','Davis','Miller','Wilson','Moore','Taylor','Anderson','Thomas','Jackson','White','Harris','Martin','Thompson','Robinson','Clark','Lewis','Walker','Hall','Young','King','Wright','Hill','Green','Baker'];d.name=F[Math.floor(Math.random()*F.length)]+' '+L[Math.floor(Math.random()*L.length)];redraw()};
  const build=()=>{readDraft();if(!d.name.trim()){p.toast('Give your coach a name first.');return null}const x={id:p.uid(),name:d.name.trim().slice(0,40),role:d.role,assignment:d.assignment,salary:salaryFor(d.role,d),created:true};if(d.title.trim())x.title=d.title.trim().slice(0,40);for(const [k] of KEYS)x[k]=clamp(d[k],40,99);return x};
  $('v347Make').onclick=()=>{const x=build();if(!x)return;if((Number(V.finances.cash)||0)<x.salary*.2)return p.toast(`Not enough budget — you need ${cash(x.salary*.2)} on hand to hire ${x.name}.`);V.staff.push(x);view.draft=null;s.news=s.news||[];s.news.unshift({date:s.day,category:'Program',text:`🧢 ${s.v347.head.name?s.v347.head.name+' adds':'New hire:'} ${x.name} joins the staff as ${label(x)} (${x.assignment}).`});p.persist();try{renderAll()}catch{}p.toast(`${x.name} hired as ${label(x)}`);redraw()};
  $('v347Pool').onclick=()=>{const x=build();if(!x)return;V.staffPool.unshift(x);view.draft=null;p.persist();p.toast(`${x.name} added to the candidates`);redraw()};
  $('v347F').onchange=e=>{view.role=e.target.value;redraw()};
  host.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>{view.edit=b.dataset.edit;redraw()});
  host.querySelectorAll('[data-cancel]').forEach(b=>b.onclick=()=>{view.edit=null;redraw()});
  host.querySelectorAll('[data-save]').forEach(b=>b.onclick=()=>{const x=hired.find(y=>String(y.id)===b.dataset.save);if(!x)return;const box=b.closest('.v347-card');const g=f=>box.querySelector(`[data-f="${f}"]`).value;const nm=g('name').trim();if(!nm)return p.toast('Name can’t be empty.');
    const old=x.name;x.name=nm.slice(0,40);const t=g('title').trim();if(t)x.title=t.slice(0,40);else delete x.title;x.role=g('role');x.assignment=g('assignment');view.edit=null;p.persist();try{renderAll()}catch{}p.toast(old!==x.name?`${old} is now ${x.name}`:'Staff member saved');redraw()});
  host.querySelectorAll('[data-fire]').forEach(b=>b.onclick=()=>{const i=hired.findIndex(y=>String(y.id)===b.dataset.fire);if(i<0)return;const x=hired[i];if(!confirm(`Let ${x.name} go?`))return;hired.splice(i,1);V.staffPool.push(x);p.persist();p.toast(`${x.name} left the staff`);redraw()});
  host.querySelectorAll('[data-hire]').forEach(b=>b.onclick=()=>{const i=pool.findIndex(y=>String(y.id)===b.dataset.hire);if(i<0)return;const x=pool[i];if((Number(V.finances.cash)||0)<x.salary*.2)return p.toast('Not enough available budget for this hire.');hired.push(x);pool.splice(i,1);p.persist();try{renderAll()}catch{}p.toast(`${x.name} hired`);redraw()});
}
const CSS=`.v347-card{display:flex;gap:10px;align-items:center;padding:10px 0;border-bottom:1px solid rgba(255,255,255,.07)}.v347-card.ed{align-items:flex-start}.v347-av{flex:0 0 40px;height:40px;border-radius:50%;display:grid;place-items:center;font-weight:800;background:linear-gradient(135deg,#1d4ed8,#f5b400);color:#fff}.v347-main{flex:1;display:flex;flex-direction:column;gap:2px;min-width:0}.v347-side{display:flex;flex-direction:column;gap:4px;align-items:flex-end}.v347-ovr{font-size:20px;color:#f5b400}.v347-sl{display:grid;grid-template-columns:110px 1fr 32px;align-items:center;gap:8px;font-size:13px}.v347-sl input{padding:0!important}.cl-grid2{display:grid;grid-template-columns:minmax(280px,380px) 1fr;gap:12px}@media(max-width:820px){.cl-grid2{grid-template-columns:1fr}}`;
function boot(){if(!P())return setTimeout(boot,300);if(!$('v347css')){const e=document.createElement('style');e.id='v347css';e.textContent=CSS;document.head.appendChild(e)}P().page('v347Nav','v347Page','Staff','Coaching Staff',render)}
boot();
window.BM27Staff={salaryFor,ovr,head:()=>st(P().save()).head};
})();
