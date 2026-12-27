/* ---------- talking ---------- */
function talk(i,t){
 const a=S.ask[i]||(S.ask[i]={}),P=PPL[i],cost=DF[S.df].c,say=(k,x)=>{if(!a[k]){a[k]=1;spend(cost)}save();hud();if(S.time>=1800)panel({who:i,h:P.n,t:x,o:[{t:'The sun is coming up',c:'w go',f:done}]});else talk(i,x)};
 const q=[{t:'Where were you?',k:'al',f:()=>say('al',AL[i].say)},{t:'Look them over',k:'look',f:()=>say('look',LOOK[i])},{t:'Tell me about Edmund',k:'ed',f:()=>say('ed',ED[i])},{t:'Who do you suspect?',k:'go',f:()=>say('go',GO[i])}];
 if(S.f['se_'+i])q.push({t:'Explain what I found',k:'se',c:'w',f:()=>say('se',SE[i].ask)});
 if(S.f['al_'+i]&&a.al&&!S.st[i]){
  q.push({t:'Your story checks out',c:'pale0',f:()=>{spend(cost);if(!lies(i)){S.st[i]='true';suspect(-6);fx.good();const h=S.hints[S.h++%S.hints.length];S.heard.push([i,h]);save();hud();talk(i,'“Thank you, Detective. Then let me help you.”\n'+h)}else{S.st[i]='fooled';suspect(8);fx.bad();save();hud();talk(i,'“Of course it does.” A tiny smile. You get the feeling you just missed something.')}}});
  q.push({t:'You’re lying to me',c:'go',f:()=>{spend(cost);if(lies(i)){S.st[i]='alt';suspect(-4);fx.good();save();hud();talk(i,SE[i].alt)}else{S.st[i]='wrong';suspect(12);fx.bad();save();hud();talk(i,'“How dare you. I told you the truth, and everyone here is going to hear about this.”')}}})}
 panel({who:i,h:P.n,t:t||(a.met?'“Yes, Detective?”':({celeste:'“You were sitting right beside me when the lights went out. Weren’t you?”',julian:'“Drink? No? Suit yourself. It’s been that sort of night.”',imani:'“I’ve seen to the body. There is nothing more I can do for him.”',rosa:'“Wipe your feet. Murder or no murder.”',theo:'“A detective as a dinner guest. And then a murder. What are the odds?”',magnus:'“I advise you to choose your questions carefully.”'})[i]),
  o:[...q.map(x=>({...x,t:(x.k&&a[x.k]?'✓ ':'')+x.t})),{t:'Goodbye',c:'w pale',f:done}]});a.met=1;const b=[...$('pn').querySelectorAll('.pale')].pop();b.style.background='#22101e';b.style.color='#fff'}

/* ---------- casebook, map, accusation ---------- */
function sheet(h,b){$('sheet').innerHTML=`<div><header><h2>${h}</h2><button class="pale" data-close>Close</button></header>${b}</div>`;$('sheet').hidden=false;$('sheet').scrollTop=0;fx.tap()}
function evid(g){return ROOMS_ALL().filter(h=>S.f[h.id]&&(g==='wpn'?h.w:h.g===g)).map(h=>`<li><b>${esc(h.n)}.</b> ${esc(clue(h))}</li>`).join('')}
const ROOMS_ALL=()=>Object.values(HS);
function book_(){
 const sec=(t,b,e)=>`<h3>${t}</h3><ul class="ev">${b||`<li>${e}</li>`}</ul>`;
 sheet('Casebook',`<p style="margin:0">The person who pushed past you in the dark was the killer. Match your memories to a guest, then prove the weapon and the way in.</p>`+
 sec('What you remember',['smell','hear','touch'].filter(s=>S.sen[s]).map(s=>`<li>${esc(sense(s))}</li>`).join('')+(S.ev.note?`<li><b>The threatening note.</b> The writer was ${TR[S.k][2]}-handed.</li>`:''),'Nothing yet. Look for things that were yours that night: your coat, your glass, the music.')+
 `<h3>The guests</h3><div class="sp">${IDS.map(i=>{const a=S.ask[i]||{},m=S.mark[i]||'',st={true:'You cleared this story.',alt:'Caught lying. New story: '+SE[i].alt,wrong:'You called them a liar, and you were wrong.',fooled:'You accepted this story, but it doesn’t hold up.'}[S.st[i]]||'';return`<div class="card ${m}"><div class="top">${face(i)}<div><h4>${P(i)}</h4>${PPL[i].job}</div></div>${a.look?`<p>${esc(LOOK[i])}</p>`:'<p>You haven’t looked them over yet.</p>'}${a.al?`<p><b>Says:</b> ${esc(AL[i].say)}</p>`:''}${S.f['al_'+i]?`<p><b>Checked:</b> ${esc(clue(HS['al_'+i]))}</p>`:''}${st?`<p><b>${esc(st)}</b></p>`:''}${S.f['se_'+i]?`<p><b>Secret:</b> ${esc(SE[i].it)}.</p>`:''}<div class="mk"><button data-mk="${i}" data-v="suspect" aria-pressed="${m==='suspect'}">Suspect</button><button data-mk="${i}" data-v="cleared" aria-pressed="${m==='cleared'}">Rule out</button></div></div>`}).join('')}</div>`+
 sec('The crime',evid('crime'),'Search the study.')+sec('Possible weapons',evid('wpn'),'Each room apart from the study has one.')+sec('How they got in',evid('route'),'Check the study’s door, window and clock.')+
 (S.heard.length?sec('What cleared guests told you',S.heard.map(([i,h])=>`<li><b>${P(i)}:</b> ${esc(h)}</li>`).join('')):''))}
const P=i=>esc(PPL[i].n);
function map_(){sheet('Harlow House',`<div class="map">${ORD.map(k=>{const R=ROOMS[k],n=R.hs.filter(h=>!S.f[h.id]).length;return`<button data-go="${k}" class="${k===S.room?'on':''}" style="background:${R.col==='#c98f7a'?'#8d3b3f':R.col==='#b8566b'?'#a03f56':R.col}"><b>${R.n}</b><span>${R.who?P(R.who)+'<br>':''}${n?n+' left to search':'All searched'}</span></button>`}).join('')}</div>`)}
let G={};
function accuse(forced){
 const on=(a,b)=>`aria-pressed="${a===b}"`;
 $('sheet').dataset.forced=forced?1:'';
 sheet(forced?'Dawn. Name the killer':'Make your accusation',`<p style="margin:0">You only get to do this once.</p><h3>Who did it?</h3><div class="pick">${IDS.map(i=>`<button data-g="k" data-v="${i}" ${on(G.k,i)}>${face(i)}${PPL[i].n.replace('Dr. ','').split(' ')[0]}</button>`).join('')}</div><h3>With what?</h3><div class="pick" style="grid-template-columns:repeat(auto-fill,minmax(150px,1fr))">${Object.keys(WP).map(i=>`<button data-g="w" data-v="${i}" ${on(G.w,i)}>${WP[i].n}</button>`).join('')}</div><h3>How did they get in?</h3><div class="pick" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">${Object.keys(RT).map(i=>`<button data-g="rt" data-v="${i}" ${on(G.rt,i)}>${RT[i]}</button>`).join('')}</div><button class="go" style="width:100%;margin-top:22px;min-height:56px" data-acc ${G.k&&G.w&&G.rt?'':'disabled'}>${G.k?'Accuse '+P(G.k):'Accuse'}</button>`);
 if(forced)$('sheet').querySelector('[data-close]').hidden=true}
function dawn(){boom();panel({who:'me',h:'6:00 in the morning',t:'Headlights on the hill. The police are here, and they want a name.',o:[{t:'Name the killer',c:'w go',f:()=>accuse(true)}]})}
$('sheet').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if('close'in d){close();draw();if(S.time>=1800)dawn()}
 else if(d.go)enter(d.go);
 else if(d.mk){S.mark[d.mk]=S.mark[d.mk]===d.v?'':d.v;save();const y=$('sheet').scrollTop;book_();$('sheet').scrollTop=y}
 else if(d.g){G[d.g]=d.v;const y=$('sheet').scrollTop;accuse($('sheet').dataset.forced);$('sheet').scrollTop=y}
 else if('acc'in d)verdict();
 else if('home'in d){close();home()}
 else if('again'in d){close();start()}};
$('bm').onclick=()=>{audio();if(!busy&&!$('pn'))map_()};$('bc').onclick=()=>{audio();if(!busy)book_()};$('ba').onclick=()=>{audio();if(!busy&&!$('pn'))accuse()};
/* the casebook may open over a conversation, and closing it returns to the room */
const lineup=k=>`<svg viewBox="0 0 900 350" style="width:100%;border-radius:10px">${defs}${r(0,0,900,350,'#5b2a66')+Array.from({length:18},(_,i)=>r(i*50+20,0,10,300,'#4d2257')).join('')+r(0,290,900,60,'#4d2718')+c(80+IDS.indexOf(k)*148,140,150,'url(#gl)')+IDS.map((i,n)=>`<g opacity="${i===k?1:.45}">${at(80+n*148,330,person(i))}</g>`).join('')}</svg>`;
function endSheet(h,b){pref.played++;S=null;save();sheet(h,b+`<div class="opts"><button class="go" data-again>New case</button><button class="pale" data-home>Main menu</button></div>`);$('sheet').querySelector('[data-close]').hidden=true;G={}}
const truth=()=>`${PPL[S.k].n} killed Edmund with the ${WP[S.w].n.toLowerCase()}. ${{door:'They took the spare key, unlocked the study, and locked it again behind them.',window:'They slipped out through the garden door and came in by the study window.',passage:'They came through the hidden passage between the library and the study.'}[S.rt]} ${SE[S.k].why}`;
function verdict(){
 const w=G.w===S.w,t=G.rt===S.rt;
 if(G.k!==S.k){fx.bad();boom();const n=P(G.k);return endSheet('The wrong name',lineup(G.k)+`<p>${n} is led out into the rain, still shouting. As the car pulls away, you catch ${SC[TR[S.k][0]]} in the air, and your stomach drops.</p><p><b>What really happened.</b> ${esc(truth())}</p>`)}
 fx.good();const pts=50+(w?20:0)+(t?20:0)+Math.round((1800-S.time)/48),rk=pts>=95?'Legendary detective':pts>=90?'Case closed':pts>=70?'Solid work':'Lucky guess';
 pref.solved++;pref.best=Math.max(pref.best,pts);
 const cf={celeste:'“He was going to take everything. I sat beside you all through dinner, Detective, and you never saw a thing.”',julian:'“I only wanted him to say yes. Just once. Then the lights went out, and I thought, well. Now or never.”',imani:'“I have saved four hundred lives. I told myself that made room for one.”',rosa:'“He looked at me and said, ‘The soup was cold.’ Eleven years, and that is what he said.”',theo:'“I came here to write the ending of his story. I suppose I did.”',magnus:'“The defence rests. I put your cufflink in his hand. It was rather a good touch, I thought.”'}[S.k];
 endSheet(rk,lineup(S.k)+`<p style="font-size:20px">${esc(cf)}</p><p><b>What really happened.</b> ${esc(truth())}</p><ul class="ev"><li><b>The killer:</b> right</li><li><b>The weapon:</b> ${w?'right':'wrong, and a good lawyer will notice'}</li><li><b>The way in:</b> ${t?'right':'wrong, but the confession covers it'}</li><li><b>Score:</b> ${pts} out of 100</li></ul>`)}
function lose(){fx.bad();boom();endSheet('Locked in the cellar',`<svg viewBox="0 0 900 350" style="width:100%;border-radius:10px">${defs}${r(0,0,900,350,'#2a1a2a')+c(450,130,170,'url(#gl)')+at(450,335,person('me'))+Array.from({length:12},(_,i)=>r(i*80+10,0,16,350,'#0c0610')).join('')}</svg><p>They don’t trust you any more. The bolt slides shut, and upstairs somebody pours themselves a drink.</p><p><b>What really happened.</b> ${esc(truth())}</p>`)}

/* ---------- opening ---------- */
function start(){S=deal(Math.floor(Math.random()*1e9),pref.df);G={};$('title').hidden=true;save();S.room='dining';S.x=770;draw();busy=true;$('clk').textContent='9:38';$('rn').textContent='Earlier tonight';
 const L=[['me','Harlow House, 9:38 at night','Dinner for seven at the home of Edmund Harlow, the richest clockmaker in the country. You’re a guest. You still don’t know why he invited you.'],
 ['celeste','Celeste Harlow','“More wine, Detective? You look tired. Edmund’s in his study. He’s always in his study.”'],
 ['magnus','Magnus Pike','“The storm has washed out the bridge, I hear. Nobody in, nobody out until morning.”'],
 ['me','You','The room is starting to swim. The wine tastes bitter. One by one, the others leave the table. Then the clocks strike twenty to ten, all of them at once, and…']];
 let n=0;const nx=()=>{if(n<L.length){const[w,h,t]=L[n++];panel({who:w,h,t,o:[{t:n===L.length?'The lights go out':'Go on',c:'w go',f:nx},...(n===1?[{t:'Skip the story',c:'w',f:fin}]:[])]})}else{close();const d=$('dark');d.hidden=false;d.className='fl';boom();d.innerHTML='<div><h2>9:40</h2><p>Darkness. Glass breaks somewhere. Footsteps. Somebody pushes past you.</p><p>Six minutes later the lights come back, and Edmund won’t answer his door.</p><button class="go">Break it down</button></div>';d.onclick=e=>{if(e.target.tagName==='BUTTON')fin()}}};
 const fin=()=>{busy=false;$('dark').hidden=true;S.room='study';S.x=480;close();save();draw();panel({who:'me',h:nm(),t:'Edmund Harlow is dead, and I was in the house when it happened. One of the six did it. The police can’t get here until 6 in the morning.\n\nTap the red dots to search. Every search and question uses up time.',o:[{t:'Start investigating',c:'w go',f:done}]})};nx()}
function home(){$('title').hidden=false;$('cont').hidden=!S;$('nm').value=pref.name;
 $('rec').textContent=pref.played?`${pref.solved} of ${pref.played} cases solved. Best score ${pref.best}.`:'One dinner. One murder. Six suspects. And you were in the house.';
 $('df').innerHTML=DF.map((d,i)=>`<button data-i="${i}" aria-pressed="${i===pref.df}">${d.n}</button>`).join('');$('dd').textContent=DF[pref.df].d;
 $('tart').innerHTML=defs+r(0,0,600,1000,'#5c1730')+`<g transform="translate(0 75)">`+c(300,400,240,'#f0a08a')+c(300,400,196,'#f6d9d5')+p('M60 640V400L120 350V300H160V330L230 270L300 200L370 270L430 320V270H470V350L540 400V640Z','#2a1022')+[[110,440],[200,360],[285,290],[375,360],[465,440],[110,530],[465,530]].map(([x,y],i)=>r(x,y,30,46,i===3?'#e2343f':'#f7c98a',2)).join('')+'</g>'+r(0,650,600,400,'#2a1022')+IDS.map((i,n)=>at([60,145,225,375,455,540][n],640+(n%2)*16,person(i),.78)).join('')+at(300,725,person('me'),1.25)+`<g class="rain">${Array.from({length:60},(_,i)=>l(`M${(i*97)%620} ${(i*71)%1000-40}l-6 26`,'#fff3',2)).join('')}</g>`+`<linearGradient id="fd" x2="0" y2="1"><stop stop-color="#2a1022" stop-opacity="0"/><stop offset=".6" stop-color="#1a0d18"/></linearGradient>`+r(0,560,600,440,'url(#fd)')}
$('df').onclick=e=>{const i=e.target.dataset.i;if(i){pref.df=+i;save();home()}};
$('nm').oninput=()=>{pref.name=$('nm').value.trim();save()};
$('cs').onclick=()=>{pref.skin=(pref.skin+1)%SKIN.length;save();home()};$('cc').onclick=()=>{pref.coat=(pref.coat+1)%COAT.length;save();home()};
$('new').onclick=()=>{audio();start()};$('cont').onclick=()=>{audio();$('title').hidden=true;busy=false;draw();done()};
$('mute').onclick=()=>{mute=!mute;if(mg)mg.gain.value=mute?0:.5;else audio();$('mute').textContent=mute?'Sound off':'Sound on'};
const boot=d=>{load();if(d&&d.pref){pref=d.pref;S=d.S}home()};
window.claude?.hot?.snapshot?.(()=>({pref,S}));
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);
