/* ---------- sound ---------- */
let AC,mg,mute=false;
function audio(){if(AC||mute)return;try{AC=new(window.AudioContext||webkitAudioContext)();mg=AC.createGain();mg.gain.value=.5;mg.connect(AC.destination);
 const b=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;AC.nz=b;
 const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;s.loop=true;f.type='lowpass';f.frequency.value=900;g.gain.value=.07;s.connect(f).connect(g).connect(mg);s.start();
 setInterval(()=>{if(S&&$('title').hidden&&!document.hidden)tone(1900,.02,.03,'square')},1000)}catch(e){AC=null}}
function tone(f,t=.15,v=.12,ty='triangle',w=0){if(!AC||mute)return;const n=AC.currentTime+w,q=AC.createOscillator(),g=AC.createGain();q.type=ty;q.frequency.value=f;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.0001,n+t);q.connect(g).connect(mg);q.start(n);q.stop(n+t)}
function boom(){if(!AC||mute)return;const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain(),n=AC.currentTime;s.buffer=AC.nz;f.type='lowpass';f.frequency.setValueAtTime(400,n);f.frequency.exponentialRampToValueAtTime(50,n+1.8);g.gain.setValueAtTime(.9,n);g.gain.exponentialRampToValueAtTime(.001,n+1.9);s.connect(f).connect(g).connect(mg);s.start();s.stop(n+1.9)}
const fx={find(){tone(523,.2);tone(784,.35,.12,'triangle',.1)},bad(){tone(165,.4,.15,'sawtooth');tone(155,.5,.15,'sawtooth',.05)},good(){[392,523,659].forEach((f,i)=>tone(f,.35,.1,'triangle',i*.09))},tap(){tone(330,.05,.06)}};

/* ---------- stage ---------- */
let svg,gx,cam=0,tx=0,after=null,busy=false,raf=0,last=0;
const defs='<defs><radialGradient id="gl"><stop stop-color="#ffdf9a" stop-opacity=".55"/><stop offset="1" stop-color="#ffdf9a" stop-opacity="0"/></radialGradient><radialGradient id="vg" cx=".5" cy=".5" r=".75"><stop offset=".45" stop-color="#12060f" stop-opacity="0"/><stop offset="1" stop-color="#12060f" stop-opacity=".72"/></radialGradient></defs>';
const nb=d=>ORD[(ORD.indexOf(S.room)+d+ORD.length)%ORD.length];
function draw(){
 const R=ROOMS[S.room];
 const ring=h=>S.f[h.id]?`<circle cx="${h.x}" cy="${h.y}" r="13" fill="#1a0d18aa"/>${l(`M${h.x-6} ${h.y}l4 5l8-9`,'#f6d9d5',3)}`:`<circle class="pulse" cx="${h.x}" cy="${h.y}" r="17" fill="#fff5"/><circle class="ring" cx="${h.x}" cy="${h.y}" r="12" fill="#e2343f" stroke="#fff" stroke-width="4"/>`;
 $('stage').innerHTML=`<svg role="group" aria-label="${R.n}">${defs}${R.art()}<rect id="vig" width="1000" height="600" fill="url(#vg)" pointer-events="none"/>
 ${[[-1,30],[1,970]].map(([d,x])=>`<g class="hs" tabindex="0" role="button" data-d="${d}" aria-label="Go to ${ROOMS[nb(d)].n.toLowerCase()}">${r(x-30,470,60,70,'#1a0d18cc',8)+l(d<0?`M${x+8} 488l-16 17l16 17`:`M${x-8} 488l16 17l-16 17`,'#fff',6)}</g>`).join('')}
 ${R.who?`<g class="hs" tabindex="0" role="button" data-p="${R.who}" aria-label="Talk to ${PPL[R.who].n}"><g transform="translate(${R.px} 545)">${person(R.who)}${r(-52,-330,104,32,'#f6d9d5',16)+`<text y="-308" text-anchor="middle" font-family="Alegreya Sans,sans-serif" font-weight="800" font-size="20" fill="#22101e">Talk</text>`}</g></g>`:''}
 <g id="me" pointer-events="none"><g>${person('me')}</g></g>
 ${R.hs.map(h=>`<g class="hs" tabindex="0" role="button" data-h="${h.id}" aria-label="${esc(h.n)}${S.f[h.id]?', searched':''}">${c(h.x,h.y,38,'#0000')+ring(h)}</g>`).join('')}
</svg>`;
 svg=$('stage').firstElementChild;gx=svg.querySelector('#me');tx=S.x;place(1);hud();
 svg.addEventListener('click',e=>{if(busy)return;const g=e.target.closest('.hs');act(g,e)});
 svg.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&!busy){e.preventDefault();act(e.target.closest('.hs'))}})}
function act(g,e){
 audio();if($('pn'))return;
 if(!g){const m=svg.getScreenCTM();if(m&&e)go((e.clientX-m.e)/m.a);return}
 if(g.dataset.h){const h=HS[g.dataset.h];go(h.x+(h.x>S.x?-55:55),()=>look(h))}
 else if(g.dataset.p){const x=ROOMS[S.room].px;go(x+(S.x<x?-105:105),()=>talk(g.dataset.p))}
 else{const d=+g.dataset.d;go(d<0?30:970,()=>enter(nb(d),d<0?900:100))}}
function go(x,f){tx=Math.max(45,Math.min(955,x));after=f||null;if(calm)S.x=tx;last=0;cancelAnimationFrame(raf);raf=requestAnimationFrame(step)}
function step(t){const dt=last?Math.min(50,t-last):16;last=t;const d=tx-S.x,v=dt*.52;gx.firstElementChild.setAttribute('class','walk');
 if(Math.abs(d)<=v){S.x=tx;gx.firstElementChild.removeAttribute('class');place();const f=after;after=null;if(f)f();return}
 S.x+=Math.sign(d)*v;place();raf=requestAnimationFrame(step)}
function place(){const b=$('stage').getBoundingClientRect(),h=b.height||500,w=Math.min(b.width||400,h*1000/600),vw=Math.min(1000,600*w/h);cam=Math.max(0,Math.min(1000-vw,S.x-vw/2));svg.setAttribute('viewBox',`${cam} 0 ${vw} 600`);const v=svg.querySelector('#vig');v.setAttribute('x',cam);v.setAttribute('width',vw);gx.setAttribute('transform',`translate(${S.x} 578)`)}
new ResizeObserver(()=>{if(svg&&S)place()}).observe($('stage'));
const tm=m=>{const h=Math.floor(m/60)%24;return`${h%12||12}:${String(m%60).padStart(2,'0')}`};
function hud(){$('rn').textContent=ROOMS[S.room].n;$('clk').textContent=tm(S.time);$('sb').style.width=S.sus+'%';$('sn').textContent=S.sus+'%'}
function enter(k,x){S.room=k;S.x=x??(ROOMS[k].px?ROOMS[k].px+(ROOMS[k].px>500?-190:190):300);close();save();fx.tap();draw()}

/* ---------- panels ---------- */
function close(){$('pn')?.remove();$('sheet').hidden=true}
function panel(o){$('pn')?.remove();const d=document.createElement('div');d.className='panel';d.id='pn';
 d.innerHTML=`<div class="say">${o.pic||(o.who?face(o.who):item())}<div><h3>${esc(o.h)}</h3><p>${esc(o.t)}</p></div></div><div class="opts">${o.o.map((q,i)=>`<button data-i="${i}" class="${q.c||''}">${esc(q.t)}</button>`).join('')}</div>`;
 d.onclick=e=>{const b=e.target.closest('[data-i]');if(b){fx.tap();o.o[+b.dataset.i].f()}};$('stage').append(d);d.querySelector('button').focus({preventScroll:true})}
const spend=n=>{S.time=Math.min(1800,S.time+n)},suspect=n=>{S.sus=Math.max(0,Math.min(100,S.sus+n))};
/* runs after every closed panel: story events, dawn, being locked up */
function done(){close();save();draw();
 if(S.sus>=100)return lose('jail');
 if(S.time>=1800)return dawn();
 const pr=(S.time-1320)/480;
 if(pr>.28&&!S.ev.note){S.ev.note=1;suspect(6);boom();fx.bad();save();hud();return panel({h:'A note under the door',t:`“STOP DIGGING. YOU WERE THERE TOO.”\nThe ink is smeared ${TR[S.k][2]==='left'?'all the way across, the way a left-handed writer drags their hand over wet words.':'nowhere at all. A left-handed writer would have dragged their hand through it.'}`,o:[{t:'Keep it as evidence',c:'w go',f:done}]})}
 if(pr>.6&&!S.ev.vote){S.ev.vote=1;boom();save();return panel({who:'magnus',h:'The guests corner you',t:'“Your cufflink was in his hand, Detective. Give us one good reason not to lock you in the cellar until the police come.”',o:[
  {t:'Show them my evidence',c:'w',f:()=>{const n=Object.keys(S.f).length;if(n>=14){suspect(-18);fx.good();re(`You lay out ${n} pieces of evidence, one after another. The room goes quiet. They back off.`)}else{suspect(12);fx.bad();re('You only have a few scraps to show. Somebody laughs, and not kindly.')}}},
  {t:'Admit someone drugged my wine',c:'w',f:()=>{if(S.f.m2){suspect(-14);fx.good();re('You hold up the glass. Dr. Okafor sniffs it and nods slowly. “Sleeping powder. The Detective is telling the truth.”')}else{suspect(10);fx.bad();re('“Drugged by whom? With what?” You have no answer. You never checked your glass.')}}},
  {t:'Pull rank and shout',c:'w',f:()=>{suspect(8);re('It works for now, but you can hear them whispering.')}}]})}}
const re=t=>{hud();panel({who:'me',h:nm(),t,o:[{t:'Back to work',c:'w go',f:done}]})};
const nm=()=>pref.name||'Detective';
function look(h){
 const nw=!S.f[h.id];
 if(h.m&&nw)return memory(h);
 if(nw){S.f[h.id]=1;spend(DF[S.df].c);fx.find();save();hud()}
 panel({h:h.n,t:clue(h),o:[{t:nw?'Add to casebook':'Leave it',c:'w go',f:done}]})}
function memory(h){
 const left=[['smell','Breathe in'],['hear','Listen'],['touch','Feel']].filter(a=>!S.sen[a[0]]);
 const d=$('dark');d.hidden=false;d.className='fl';boom();
 d.innerHTML=`<div><h2>${esc(h.n)}</h2><p>${esc(h.m)}</p><p>It’s 9:44. The lights are out. Someone is hurrying out of the study, right past you. You can only hold on to one thing.</p>${left.map(a=>`<button class="go" data-s="${a[0]}">${a[1]}</button>`).join('')}</div>`;
 d.onclick=e=>{const s=e.target.dataset?.s;if(!s)return;S.f[h.id]=1;S.sen[s]=1;spend(DF[S.df].c);fx.find();save();
  d.className='';d.innerHTML=`<div><h2>You remember</h2><p>${esc(sense(s))}</p><button class="pale" data-x="1">Open your eyes</button></div>`;d.onclick=e=>{if(e.target.dataset?.x){d.hidden=true;done()}}}}
const sense=s=>s==='smell'?`The killer smelled of ${SC[TR[S.k][0]]}.`:s==='hear'?(TR[S.k][1]==='hard'?'The killer’s heels were hard. Click, click, click, all the way down the hall.':'The killer made no sound at all. Soft shoes. You only felt the air move.'):`A hand shoved your shoulder. It was the killer’s ${TR[S.k][2]} hand, the one they use without thinking.`;
