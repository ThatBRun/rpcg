const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---------- drawing helpers ---------- */
const r=(x,y,w,h,f,q=0,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" rx="${q}" ${e}/>`;
const c=(x,y,a,f,e='')=>`<circle cx="${x}" cy="${y}" r="${a}" fill="${f}" ${e}/>`;
const o=(x,y,a,b,f,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`;
const p=(d,f,e='')=>`<path d="${d}" fill="${f}" ${e}/>`;
const l=(d,s,w=3,e='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const at=(x,y,s,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`;

/* ---------- people ---------- */
const SKIN=['#f0c3a0','#d99f74','#a86b45','#6e4129'],COAT=['#b98a4e','#2f6f73','#8c2c3c','#4b4f63','#d9c9b8'];
const PPL={
 celeste:{n:'Celeste Harlow',job:'The widow',skin:'#f2cdb2',hair:'#c9552f',kind:'gown',a:'#0f8b84',b:'#0a625e',lip:'#c4202f'},
 julian:{n:'Julian Harlow',job:'The brother',skin:'#e6b48e',hair:'#2b1a14',kind:'suit',a:'#7b3b8c',b:'#54245f',v:'#e8c24a'},
 imani:{n:'Dr. Imani Okafor',job:'The family doctor',skin:'#7a4a2e',hair:'#1b1114',kind:'suit',a:'#e6e0ea',b:'#b7adc2',v:'#d0476a',lip:'#a02c46'},
 rosa:{n:'Rosa Delgado',job:'The cook',skin:'#c98d62',hair:'#3a2018',kind:'apron',a:'#33548c',b:'#243c66',lip:'#a4453f'},
 theo:{n:'Theo Vance',job:'The biographer',skin:'#8f5a38',hair:'#2a1712',kind:'suit',a:'#d9822b',b:'#a85d16',v:'#f1dcc0'},
 magnus:{n:'Magnus Pike',job:'The lawyer',skin:'#efb9a0',hair:'#d8d3d0',kind:'suit',a:'#2c2f3f',b:'#1a1c28',v:'#8d2434',w:1.3}};
const IDS=Object.keys(PPL);
function person(id){
 const me=id==='me',q=me?{skin:SKIN[pref.skin],hair:'#2d1a16',kind:'coat',a:COAT[pref.coat],b:'#0004'}:PPL[id],w=q.w||1,X=n=>n*w,sk=q.skin;
 let s=o(0,2,X(48),9,'#0005');
 if(q.kind==='gown')s+=p('M-28-170Q-20-120-54 0L54 0Q20-120 28-170Z',q.a)+p('M8-150Q16-90 54 0L18 0Q12-90 8-150Z',q.b)+l('M-20-110Q-24-50-36-4M-4-110L-8-4','#ffffff30',2);
 else{const t=q.kind==='apron'?'#1d2c4a':q.kind==='coat'?'#33232b':q.b;
  s+=`<g class="la">${p(`M${X(-26)}-104L${X(-3)}-104L-5-8L${X(-25)}-8Z`,t)+p(`M${X(-32)} 0Q${X(-30)}-12-14-12L-3-12L-3 0Z`,'#140b10')}</g><g class="lb">${p(`M${X(3)}-104L${X(26)}-104L${X(25)}-8L5-8Z`,t)+p(`M${X(32)} 0Q${X(30)}-12 14-12L3-12L3 0Z`,'#140b10')}</g>`}
 const lng=q.kind==='coat'?-52:q.kind==='apron'?-60:-94;
 if(q.kind==='gown')s+=p('M-24-196Q0-184 24-196L30-150Q0-138-30-150Z',q.a)+l('M-24-192Q-40-160-34-122','#0000',1)+l('M-25-190Q-42-158-30-122',sk,11)+l('M25-190Q42-158 30-122',sk,11)+p('M-16-206L16-206L24-194Q0-184-24-194Z',sk)+c(0,-190,4,'#ffe9a8')+c(-8,-193,3,'#ffe9a8')+c(8,-193,3,'#ffe9a8');
 else{
  s+=l(`M${X(-32)}-184Q${X(-50)}-145 ${X(-40)}-106`,q.a,X(17))+l(`M${X(32)}-184Q${X(50)}-145 ${X(40)}-106`,q.a,X(17))+c(X(-40),-98,8,sk)+c(X(40),-98,8,sk);
  s+=p(`M${X(-34)}-196Q0-212 ${X(34)}-196L${X(q.kind==='coat'?42:33)} ${lng}L${X(q.kind==='coat'?-42:-33)} ${lng}Z`,q.a)+p(`M${X(12)}-203Q${X(28)}-202 ${X(34)}-196L${X(q.kind==='coat'?42:33)} ${lng}L${X(14)} ${lng}Z`,'#0002');
  if(q.kind==='suit')s+=p(`M${X(-13)}-203L0-140L${X(13)}-203Z`,'#fff4ee')+(q.v?p('M-5-198L5-198L3-190L7-160L0-150L-7-160L-3-190Z',q.v):'')+p(`M${X(-14)}-204L-1-136L${X(-24)}-176Z`,q.b)+p(`M${X(14)}-204L1-136L${X(24)}-176Z`,q.b)+c(0,-124,2.5,'#fff8')+c(0,-110,2.5,'#fff8');
  if(q.kind==='apron')s+=p('M-18-190L18-190L22-150L30-58L-30-58L-22-150Z','#fbf1ea')+r(-33,-146,66,6,'#e3cfc6')+l('M-10-96L10-96L8-78L-8-78Z','#d8c0b6',2);
  if(q.kind==='coat')s+=p('M-14-204L0-160L14-204Z','#f3e4da')+p('M-4-196L4-196L5-166L0-160L-5-166Z','#b3202f')+p('M-16-206L-2-154L-30-180Z','#0003')+p('M16-206L2-154L30-180Z','#0003')+r(-38,-132,76,9,'#0004')+r(-7,-134,14,13,'#e9c66b',2)+c(-10,-104,3,'#0006')+c(-10,-80,3,'#0006')}
 s+=r(-9,-218,18,18,sk)+p('M-9-212Q0-202 9-212L9-206Q0-198-9-206Z','#0002');
 if(id==='celeste')s+=p('M-30-236Q-34-276 0-278Q36-276 31-234Q34-206 26-198L-26-198Q-35-208-30-236Z',q.hair);
 if(id==='rosa')s+=c(0,-280,14,q.hair);
 s+=p('M-23-244Q-24-214 0-208Q24-214 23-244Q22-270 0-270Q-22-270-23-244Z',sk)+p('M8-269Q23-264 23-244Q24-216 4-208Q16-222 14-244Z','#0001')+o(-24,-240,4,7,sk)+o(24,-240,4,7,sk);
 s+=`<g class="blink">${o(-9,-243,4.6,3.6,'#fff')+o(9,-243,4.6,3.6,'#fff')+c(-8.6,-243,2.5,'#1c0f16')+c(9.4,-243,2.5,'#1c0f16')}</g>`+l('M-14-251Q-9-254-4-251M4-251Q9-254 14-251',id==='magnus'?'#a9a29e':q.hair,2.6)+l('M1-242L-2-233L2-232','#0004',1.8);
 s+=l('M-6-223Q0-220 7-224',q.lip||'#7a3a34',q.lip?3.4:2.4);
 if(id==='celeste')s+=p('M-26-240Q-26-274 4-272Q28-270 27-236Q22-258 2-262Q-14-262-26-240Z',q.hair)+c(-25,-230,3.4,'#ffe9a8')+c(25,-230,3.4,'#ffe9a8');
 if(id==='julian')s+=p('M-25-242Q-28-276 6-276Q28-272 25-244Q20-258 6-260Q-14-258-25-242Z',q.hair)+l('M-12-229Q-4-233 0-229Q4-233 12-229',q.hair,3.6);
 if(id==='imani')s+=p('M-25-246Q-34-282 0-284Q34-282 25-246Q18-262 0-262Q-18-262-25-246Z',q.hair)+`<g fill="none" stroke="#f3c64b" stroke-width="2.2"><circle cx="-9" cy="-242" r="8"/><circle cx="9" cy="-242" r="8"/><path d="M-1-243H1"/></g>`;
 if(id==='rosa')s+=p('M-25-242Q-27-275 0-275Q27-275 25-242Q16-262 0-264Q-16-262-25-242Z',q.hair)+l('M-22-264Q0-276 22-264','#e2343f',5);
 if(id==='theo')s+=[[-20,-262],[-10,-273],[3,-276],[15,-271],[22,-260],[-25,-250],[25,-249]].map(a=>c(...a,10,q.hair)).join('');
 if(id==='magnus')s+=p('M-25-238Q-26-200 0-194Q26-200 25-238Q16-224 0-228Q-16-224-25-238Z',q.hair)+l('M-6-219Q0-217 7-220','#8a4a44',2.4)+`<circle cx="9.5" cy="-243" r="8" fill="none" stroke="#f3c64b" stroke-width="2"/>`+l('M17-240L20-206','#f3c64b',1.4)+p('M-20-262Q0-272 18-264Q4-268-20-262Z','#fff5');
 if(me)s+=p('M-24-246L-24-254L24-254L24-246Q20-252 0-252Q-20-252-24-246Z',q.hair)+o(0,-256,38,7,'#0008')+o(0,-258,38,7,q.a)+p('M-24-259Q-26-290-8-288Q0-282 8-288Q26-290 24-259Z',q.a)+p('M-24-267L24-267L24-259L-24-259Z','#22101e');
 return s}
const face=id=>`<svg viewBox="-52 -296 104 116" aria-hidden="true">${person(id)}</svg>`;
const item=()=>`<svg viewBox="0 0 92 104" aria-hidden="true">${l('M56 62L76 86','#f6d9d5',11)+c(40,44,26,'#1f7a78')+`<circle cx="40" cy="44" r="26" fill="none" stroke="#f6d9d5" stroke-width="7"/>`+l('M27 38Q31 28 42 27','#fff9',4)}</svg>`;
