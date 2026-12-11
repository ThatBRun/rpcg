/* BM27 v3.6.0 — DYNASTY MODE, rebuilt: "Road to Commitment".
   A high school player career at a real Missouri school, grades 9–12, ending on Signing Day.
   - Create your player: name, number, position, archetype, height, starting skill points and your real school.
   - Every year: tryouts (Freshman / JV / Varsity), a real 24-game schedule against real opponents (your conference,
     a holiday tournament, area schools), practice + off-court choices before every game, energy, grades and injuries,
     your role and minutes from where you rank on the roster, full box scores and clutch "moments" in close games.
   - Postseason: your real MSHSAA district bracket, then sectionals, quarterfinals and the Final Four.
   - Awards (All-Conference, All-District, All-State, Player of the Year, Mr. Show-Me Basketball, McDonald's AA),
     point milestones, recruiting with real colleges (JUCO → blue bloods), star ratings and national rank,
     offers, official visits, commitments, decommitments, early signing and Signing Day.
   - Summers: AAU team, camps, training, growth spurts and optional transfers. */
(()=>{'use strict';
if(window.__BM27_V360__)return;window.__BM27_V360__=true;
const $=id=>document.getElementById(id);
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const R=Math.random;const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));const ri=(a,b)=>a+Math.floor(R()*(b-a+1));const pick=a=>a[Math.floor(R()*a.length)];
const gauss=()=>{let u=0,v=0;while(!u)u=R();while(!v)v=R();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
const eqid=(a,b)=>String(a)===String(b);
// ---------------- data ----------------
const A=['Finishing','Mid-Range','Three-Point','Free Throw','Ball Handle','Passing','Perimeter Defense','Interior Defense','Rebounding','Speed','Strength','Vertical','Stamina','Basketball IQ'];
const W={PG:{'Ball Handle':3,'Passing':3,'Three-Point':2,'Speed':2,'Basketball IQ':2,'Perimeter Defense':1.5,'Mid-Range':1,'Finishing':1,'Free Throw':1,'Stamina':1,'Vertical':.5,'Strength':.3,'Rebounding':.3,'Interior Defense':.2},
 SG:{'Three-Point':3,'Mid-Range':2,'Finishing':2,'Perimeter Defense':2,'Speed':1.5,'Ball Handle':1.5,'Free Throw':1,'Basketball IQ':1,'Passing':1,'Vertical':1,'Stamina':1,'Strength':.5,'Rebounding':.5,'Interior Defense':.3},
 SF:{'Finishing':2,'Three-Point':2,'Perimeter Defense':2,'Rebounding':1.5,'Mid-Range':1.5,'Vertical':1.5,'Speed':1,'Strength':1,'Basketball IQ':1,'Ball Handle':1,'Passing':1,'Stamina':1,'Free Throw':.7,'Interior Defense':1},
 PF:{'Rebounding':3,'Interior Defense':2.5,'Strength':2.5,'Finishing':2,'Vertical':1.5,'Mid-Range':1,'Basketball IQ':1,'Stamina':1,'Perimeter Defense':.7,'Three-Point':.7,'Free Throw':.7,'Passing':.7,'Speed':.7,'Ball Handle':.4},
 C:{'Interior Defense':3,'Rebounding':3,'Strength':3,'Finishing':2.5,'Vertical':1.5,'Basketball IQ':1,'Stamina':1,'Free Throw':.6,'Mid-Range':.5,'Passing':.6,'Speed':.4,'Perimeter Defense':.4,'Three-Point':.2,'Ball Handle':.2}};
const ARCH={PG:[['Floor General',{'Passing':9,'Basketball IQ':7,'Ball Handle':5}],['Scoring Guard',{'Three-Point':7,'Mid-Range':6,'Ball Handle':6}],['Lockdown Guard',{'Perimeter Defense':9,'Speed':6,'Stamina':5}]],
 SG:[['Sharpshooter',{'Three-Point':10,'Free Throw':7,'Mid-Range':4}],['Slasher',{'Finishing':9,'Vertical':6,'Speed':5}],['Two-Way Wing',{'Perimeter Defense':7,'Three-Point':6,'Stamina':4}]],
 SF:[['Two-Way Wing',{'Perimeter Defense':7,'Three-Point':6,'Stamina':4}],['Slasher',{'Finishing':9,'Vertical':6,'Speed':5}],['Point Forward',{'Passing':8,'Ball Handle':6,'Basketball IQ':5}]],
 PF:[['Glass Cleaner',{'Rebounding':10,'Strength':6,'Interior Defense':5}],['Stretch Four',{'Three-Point':8,'Mid-Range':6,'Rebounding':4}],['Athletic Finisher',{'Vertical':8,'Finishing':7,'Speed':4}]],
 C:[['Rim Protector',{'Interior Defense':10,'Vertical':6,'Rebounding':5}],['Post Scorer',{'Finishing':9,'Strength':7,'Mid-Range':3}],['Stretch Big',{'Three-Point':7,'Mid-Range':6,'Passing':4}]]};
const HEIGHT={PG:[68,74],SG:[71,76],SF:[74,79],PF:[76,81],C:[78,84]};
const GROUPS={shooting:['Three-Point','Mid-Range','Free Throw'],finishing:['Finishing','Vertical','Strength'],playmaking:['Ball Handle','Passing','Basketball IQ'],defense:['Perimeter Defense','Interior Defense','Rebounding'],athletic:['Speed','Vertical','Strength','Stamina'],film:['Basketball IQ','Passing','Perimeter Defense']};
const GROUPNAME={shooting:'🎯 Shooting',finishing:'💪 Finishing',playmaking:'🧠 Playmaking',defense:'🛡️ Defense',athletic:'⚡ Athletic',film:'🎬 Film Study'};
const ACTS={rest:['😴 Rest & recover','+energy'],gym:['🏋️ Extra gym time','+skills, −energy'],study:['📚 Study','+GPA'],team:['🤝 Team bonding','+chemistry, +coach trust'],social:['📱 Post highlights','+followers, −GPA']};
const FIRST=['Jalen','Marcus','Tyler','Caleb','Isaiah','Noah','Mason','Malik','Trey','Dylan','Jordan','Elijah','Cameron','Brandon','Derrick','Andre','Cole','Grant','Logan','Xavier','Jaden','Ty','Bryce','Darius','Evan','Gavin','Kobe','Landon','Micah','Nate','Owen','Quinn','Reggie','Seth','Tanner','Vince','Wyatt','Zion','Aiden','Blake','Chase','DeShawn','Jace','Kendrick','Luke','Omar','Parker','Rashad','Sam','Terrance'];
const LAST=['Johnson','Williams','Brown','Davis','Miller','Wilson','Moore','Taylor','Anderson','Thomas','Jackson','White','Harris','Martin','Thompson','Robinson','Clark','Lewis','Walker','Hall','Young','King','Wright','Hill','Green','Baker','Adams','Nelson','Carter','Mitchell','Turner','Phillips','Campbell','Parker','Evans','Edwards','Collins','Stewart','Morris','Reed','Cook','Bell','Murphy','Bailey','Cooper','Howard','Ward','Brooks','Gray','James'];
const COLLEGES={
 blue:{label:'Blue Blood',min:90,list:['Kansas','Kentucky','Duke','North Carolina','UConn','UCLA','Gonzaga','Houston','Purdue','Arizona','Villanova','Michigan State']},
 high:{label:'High-Major',min:85,list:['Missouri','Arkansas','Illinois','Kansas State','Iowa','Iowa State','Oklahoma State','Indiana','Baylor','Texas','Tennessee','Auburn','Alabama','Creighton','Marquette','Ohio State','Louisville','Florida','Nebraska','Wisconsin','Oklahoma','TCU','Texas Tech','Xavier']},
 mid:{label:'Mid-Major D1',min:80,list:['Saint Louis','Missouri State','Wichita State','Bradley','Drake','Murray State','Belmont','Northern Iowa','Illinois State','Southern Illinois','Tulsa','Oral Roberts','South Dakota State','Valparaiso','Evansville']},
 low:{label:'D1',min:75,list:['Southeast Missouri State','Kansas City','Lindenwood','SIU Edwardsville','Western Illinois','Little Rock','Omaha','Arkansas State','Eastern Illinois','Tennessee State','Northern Colorado','Denver']},
 d2:{label:'Division II',min:70,list:['Drury','Missouri Southern','Northwest Missouri State','Central Missouri','Truman State','Lincoln (MO)','Missouri Western','Southwest Baptist','Maryville','Rockhurst','William Jewell','Missouri S&T','Quincy','Emporia State','Washburn','Pittsburg State']},
 naia:{label:'NAIA',min:66,list:['Evangel','Park','Missouri Valley','Columbia College','Central Methodist','Hannibal-LaGrange','William Woods','Missouri Baptist','Culver-Stockton','College of the Ozarks','Graceland','MidAmerica Nazarene']},
 juco:{label:'JUCO',min:60,list:['State Fair CC','Three Rivers','Moberly Area CC','Mineral Area','Crowder','Jefferson College','Ozarks Tech','Metropolitan CC','East Central','St. Louis CC','North Central Missouri','Missouri State–West Plains']}};
const TIERS=['blue','high','mid','low','d2','naia','juco'];
// ---------------- state ----------------
let S=null,D=null,tab='home',view={};
const cur=()=>D;
function mo(){return (S?.teams||[]).filter(t=>t&&t.name&&!t.outOfState&&!t.nationalOnly&&!t.international&&!t.isInternational)}
function teamById(id){return (S?.teams||[]).find(t=>eqid(t.id,id))}
function str(r){return clamp(66+((Number(r)||70)-74)*1.3,48,82)}
function ovrOf(attrs,pos){const w=W[pos]||W.SF;let a=0,b=0;for(const k of A){const x=w[k]||.3;a+=(attrs[k]||40)*x;b+=x}return Math.round(a/b)}
const ovr=()=>ovrOf(D.p.attrs,D.p.pos);
const ht=i=>`${Math.floor(i/12)}'${i%12}"`;
const seasonLabel=()=>`${D.year.season}-${String(D.year.season+1).slice(2)}`;
const gradeName=g=>({9:'Freshman',10:'Sophomore',11:'Junior',12:'Senior'})[g]||'';
const classOf=()=>D.p.gradYear;
function log(t,kind=''){D.log.unshift({t,kind,d:D.date});D.log=D.log.slice(0,160)}
function save(){if(!S||!D)return;S.dynasty360=D;if(!D.p){try{persist()}catch{}return}D.p.ovr=ovr();S.dynastyPlayer={name:D.p.name,position:D.p.pos,grade:D.year?.grade||9,overall:D.p.ovr,committed:D.rec?.committed||null,school:D.p.schoolName};S.updatedAt=new Date().toISOString();try{persist()}catch{}try{localStorage.setItem('bm27_dynasty360_'+S.id,JSON.stringify(D))}catch{}}
// ---------------- player creation ----------------
function newPlayer(f){const pos=f.pos,arch=(ARCH[pos].find(a=>a[0]===f.arch)||ARCH[pos][0]);const attrs={};for(const k of A)attrs[k]=46+ri(-2,3);
  for(const [k,v] of Object.entries(arch[1]))attrs[k]+=v;const hb=(f.height-HEIGHT[pos][0])/(HEIGHT[pos][1]-HEIGHT[pos][0]);attrs.Rebounding+=Math.round(hb*4);attrs['Interior Defense']+=Math.round(hb*3);attrs.Speed-=Math.round(hb*3);
  for(const [g,n] of Object.entries(f.points||{}))for(const k of GROUPS[g])attrs[k]+=n*1.4;
  for(const k of A)attrs[k]=clamp(Math.round(attrs[k]*10)/10,30,80);
  const t=teamById(f.schoolId);const season=Number(S.season)||2026;
  return{name:f.name.trim()||'Prospect',num:f.num||23,pos,arch:arch[0],height:f.height,attrs,pot:ri(74,95),gpa:+(2.7+R()*.9).toFixed(2),energy:90,followers:ri(120,600),clutch:50,injury:null,schoolId:t.id,schoolName:t.name,gradYear:season+4,startSeason:season,career:{gp:0,pts:0,reb:0,ast:0,stl:0,blk:0}}}
// ---------------- roster ----------------
function mkMate(grade,mean){const pos=pick(['PG','SG','SF','PF','C','SG','SF']);return{id:'tm'+Math.random().toString(36).slice(2,9),name:pick(FIRST)+' '+pick(LAST),grade,pos,ovr:Math.round(clamp(mean+gauss()*5,40,90))}}
function buildRoster(t,old){const m=str(t.rating);const by={9:m-9,10:m-5,11:m-1.5,12:m+2};let mates=[];
  if(old){mates=old.filter(x=>x.grade<12).map(x=>({...x,grade:x.grade+1,ovr:Math.round(clamp(x.ovr+ri(2,6),40,92))}))}else for(const g of [10,11,12])for(let i=0;i<10;i++)mates.push(mkMate(g,by[g]));
  for(let i=0;i<12;i++)mates.push(mkMate(9,by[9]));return mates}
function levelOf(x){return x.level}
function assignLevels(){const y=D.year;const all=[...y.mates.map(x=>({...x,me:false})),{id:'me',name:D.p.name,grade:y.grade,pos:D.p.pos,ovr:ovr()+(y.tryoutBonus||0),me:true}];
  const sorted=all.slice().sort((a,b)=>b.ovr-a.ovr);const varsity=sorted.slice(0,13);const rest=sorted.slice(13);
  const jv=rest.filter(x=>x.grade>=10||x.ovr>=str(teamById(D.p.schoolId)?.rating)-6).slice(0,13);const fr=rest.filter(x=>!jv.includes(x)&&x.grade===9);
  for(const x of y.mates){x.level=varsity.some(v=>v.id===x.id)?'Varsity':jv.some(v=>v.id===x.id)?'JV':fr.some(v=>v.id===x.id)?'Freshman':'Cut'}
  y.level=varsity.some(x=>x.me)?'Varsity':jv.some(x=>x.me)?'JV':'Freshman';if(y.level==='Freshman'&&y.grade>9)y.level='JV'}
function levelRoster(){const y=D.year;const L=y.level;const r=y.mates.filter(x=>x.level===L).map(x=>({...x,score:x.ovr}));r.push({id:'me',me:true,name:D.p.name,grade:y.grade,pos:D.p.pos,ovr:ovr(),score:ovr()+(y.trust-50)*.12});return r.sort((a,b)=>b.score-a.score)}
function role(){const r=levelRoster();const i=r.findIndex(x=>x.me);return i<5?'Starter':i===5?'Sixth Man':i<9?'Rotation':i<12?'Bench':'Deep Bench'}
function teamStrength(){const r=levelRoster();const top=r.slice(0,8);let a=0,b=0;top.forEach((x,i)=>{const w=(i<5?1:.45)*(x.me?1.35:1);a+=x.ovr*w;b+=w});const lvl=D.year.level==='Varsity'?0:D.year.level==='JV'?-1:-2;return a/b+lvl}
// ---------------- schedule ----------------
function dateISO(y,m,d){return new Date(Date.UTC(y,m-1,d,18)).toISOString()}
function fmtD(iso){return new Date(iso).toLocaleDateString(undefined,{month:'short',day:'numeric',timeZone:'UTC'})}
function buildSchedule(){const y=D.year,me=teamById(D.p.schoolId),Y=y.season;const pool=mo().filter(t=>!eqid(t.id,me.id));const used=new Set();const games=[];
  const add=(t,type,date)=>{used.add(String(t.id));games.push({id:'g'+games.length,oppId:t.id,opp:t.name,type,date,home:R()<.5})};
  const conf=me.conference&&!/independent/i.test(me.conference)?pool.filter(t=>t.conference===me.conference):[];
  const dist=pool.filter(t=>Number(t.class)===Number(me.class)&&String(t.district)===String(me.district));
  const rival=(conf.length?conf:dist).slice().sort((a,b)=>(+b.rating||0)-(+a.rating||0))[0];
  const dates=[];for(let d=new Date(Date.UTC(Y,11,1,18));d<new Date(Date.UTC(Y+1,1,22,18));d=new Date(d.getTime()+864e5)){const wd=d.getUTCDay();const m=d.getUTCMonth(),dd=d.getUTCDate();if(m===11&&dd>=22)continue;if((wd===2||wd===5))dates.push(d.toISOString())}
  const holiday=[dateISO(Y,12,27),dateISO(Y,12,28),dateISO(Y,12,29)];
  const reg=dates.slice(0,21);
  const opps=[];if(rival)opps.push([rival,'Rivalry']);for(const t of conf.slice(0,8))if(t!==rival)opps.push([t,'Conference']);
  for(const t of dist.sort(()=>R()-.5))if(opps.length<14&&!opps.some(o=>o[0]===t))opps.push([t,'District']);
  const near=pool.filter(t=>Math.abs(Number(t.class)-Number(me.class))<=1&&!opps.some(o=>o[0]===t)).sort(()=>R()-.5);
  while(opps.length<20&&near.length)opps.push([near.pop(),'Non-Conference']);if(rival)opps.push([rival,'Rivalry']);
  opps.slice(0,21).forEach((o,i)=>add(o[0],o[1],reg[i]||reg.at(-1)));
  const tour=near.slice(0,3);tour.forEach((t,i)=>add(t,'Holiday Tournament',holiday[i]));
  games.sort((a,b)=>a.date.localeCompare(b.date));y.games=games;y.tourneyName=`${me.city||me.name} Holiday Classic`}
// ---------------- recruiting ----------------
function statScore(){const s=D.year?.stats;if(!s||!s.gp||D.year.level!=='Varsity')return 30;return clamp((s.pts/s.gp)*2+(s.reb/s.gp)+(s.ast/s.gp)*1.2,0,60)*1.6}
function composite(){const r=D.rec;const aw=Math.min(4,(D.awards||[]).filter(x=>x.season>=(D.year?.season||0)-2).reduce((a,x)=>a+(x.pts||0),0)*.4);const g=D.year?.grade||9;return Math.round((ovr()+(statScore()-40)*.06+(r.exposure-30)*.05+aw+(g>=11?.5:0))*10)/10}
function stars(c=composite()){return c>=92?5:c>=86?4:c>=80?3:c>=72?2:1}
function natRank(c=composite()){return Math.max(1,Math.round(Math.exp((101-c)/4.2)))}
function tierOf(name){return TIERS.find(k=>COLLEGES[k].list.includes(name))}
function addToBoard(name,why){const b=D.rec.board;if(b[name])return;const tier=tierOf(name);b[name]={name,tier,interest:ri(25,45),offer:false,visited:false,since:D.date};log(`📬 ${name} (${COLLEGES[tier].label}) started recruiting you${why?' — '+why:''}.`,'rec')}
function refreshBoard(){const c=composite();const b=D.rec.board;for(const k of TIERS){const T=COLLEGES[k];if(c>=T.min-3&&(k==='blue'||k==='high'||c-T.min<=8)){const have=Object.values(b).filter(x=>x.tier===k).length;const want=k==='blue'?Math.min(6,Math.floor((c-87)/1.2)):Math.min(5,2+Math.floor((c-T.min)/3));for(let i=have;i<want;i++){const n=pick(T.list.filter(x=>!b[x]));if(n)addToBoard(n)}}}}
function recruitTick(grade){const c=composite();const g=D.year.grade;for(const x of Object.values(D.rec.board)){const T=COLLEGES[x.tier];const fit=c-T.min;x.interest=clamp(x.interest+fit*.35+(grade==='A'?2:grade==='B'?1:grade==='F'?-1.5:0)+(R()-.45)*2,0,100);
    if(!x.offer&&g>=10&&x.interest>=80&&fit>=-1&&!D.rec.signed){x.offer=true;D.rec.offers=(D.rec.offers||0)+1;log(`🎉 SCHOLARSHIP OFFER from ${x.name}!`,'offer');toastIn(`🎉 Offer from ${x.name}`)}
    if(x.offer&&fit<-6&&!eqid(D.rec.committed,x.name)&&R()<.04){x.offer=false;log(`❌ ${x.name} pulled its offer.`,'rec')}}}
// ---------------- year flow ----------------
function startYear(grade,season,oldMates){const t=teamById(D.p.schoolId);D.year={grade,season,level:null,trust:grade===9?45:Math.max(45,(D.year?.trust||50)),chem:55,mates:buildRoster(t,oldMates),games:[],gi:0,stats:blank(),team:{w:0,l:0},practice:'shooting',act:'rest',tryDay:0,tryoutBonus:0,post:null,ineligible:0};
  D.phase='tryouts';D.date=dateISO(season,11,16);buildSchedule();log(`🏫 ${gradeName(grade)} year at ${D.p.schoolName} begins — tryouts start ${fmtD(D.date)}.`)}
const blank=()=>({gp:0,min:0,pts:0,reb:0,ast:0,stl:0,blk:0,tov:0,fgm:0,fga:0,tpm:0,tpa:0,ftm:0,fta:0,gs:0,dnp:0});
const TRY=[
 {t:'Day 1 — Conditioning. Coach runs sprints until someone quits.',o:[['Push through and finish first',['Stamina','Speed'],'work'],['Pace yourself, finish strong',['Basketball IQ','Stamina'],'iq'],['Encourage the guys falling behind',['Basketball IQ'],'lead']]},
 {t:'Day 2 — Scrimmage. You get the ball on the wing with the shot clock running down.',o:[['Attack the closeout',['Finishing','Ball Handle'],'score'],['Shoot it with confidence',['Three-Point','Mid-Range'],'score'],['Swing it to the open man',['Passing','Basketball IQ'],'team']]},
 {t:'Day 3 — Defense drills. Coach matches you up with the best returning player.',o:[['Get up in him full court',['Perimeter Defense','Speed'],'def'],['Wall up and take a charge',['Interior Defense','Strength'],'def'],['Talk and switch everything',['Basketball IQ','Perimeter Defense'],'iq']]}];
function tryout(i){const y=D.year;const d=TRY[y.tryDay];const [lab,keys]=d.o[i];const v=keys.reduce((a,k)=>a+D.p.attrs[k],0)/keys.length;const roll=v+gauss()*8;const good=roll>=58;y.tryoutBonus+=good?2.2:roll>=48?.8:-1;y.trust=clamp(y.trust+(good?4:1),0,100);
  log(`📝 Tryouts: “${lab}” — ${good?'coaches loved it':'it was just okay'}.`);y.tryDay++;if(y.tryDay>=3){assignLevels();y.role=role();D.phase='season';D.date=dateISO(y.season,11,22);
    const bump=y.level==='Varsity'&&y.grade===9?' A freshman on varsity!':'';log(`📋 ROSTER: ${y.level} • ${y.role}.${bump}`,'big');toastIn(`📋 You made ${y.level} — ${y.role}`);if(y.level==='Varsity'&&y.grade===9){D.p.followers+=800;D.rec.exposure+=6}}save();render()}
// ---------------- games ----------------
function practice(){const p=D.p,y=D.year;const potF=.5+(p.pot-60)/40;const eF=p.energy<35?.5:p.energy<60?.8:1;const gyms=y.act==='gym'?1.6:1;
  for(const k of GROUPS[y.practice]){const cap=p.pot+4;const near=p.attrs[k]>=cap?.15:p.attrs[k]>=cap-6?.55:1;p.attrs[k]=clamp(+(p.attrs[k]+.85*potF*eF*gyms*near).toFixed(2),20,99)}
  for(const k of A){const cap=p.pot+4;if(p.attrs[k]<cap)p.attrs[k]=clamp(+(p.attrs[k]+.07*potF*eF).toFixed(2),20,99)}
  if(y.act==='gym'){for(const k of A)p.attrs[k]=clamp(+(p.attrs[k]+.03*potF).toFixed(2),20,99)}
  p.energy=clamp(p.energy+14+(y.act==='rest'?22:y.act==='gym'?-14:0),0,100);
  p.gpa=clamp(+(p.gpa+(y.act==='study'?.06:y.act==='social'?-.03:-.008)+(3.1-p.gpa)*.01).toFixed(2),0,4);
  if(y.act==='team'){y.chem=clamp(y.chem+4,0,100);y.trust=clamp(y.trust+1.5,0,100)}
  if(y.act==='social'){p.followers+=Math.round(60+p.followers*.03+(D.rec.exposure||0)*3)}}
function boxFor(oppStr,usStr){const p=D.p,a=p.attrs,y=D.year;const rl=role();y.role=rl;
  const base={Starter:29,'Sixth Man':22,Rotation:15,Bench:7,'Deep Bench':2}[rl];let min=Math.round(clamp(base+gauss()*3.5,0,32));if(rl==='Deep Bench'&&R()<.6)min=0;if(rl==='Bench'&&R()<.25)min=0;
  if(min===0)return{min:0,pts:0,reb:0,ast:0,stl:0,blk:0,tov:0,fgm:0,fga:0,tpm:0,tpa:0,ftm:0,fta:0,dnp:true};
  const f=min/32,e=p.energy<35?.85:p.energy<60?.94:1,dif=(usStr-oppStr)*.004;
  const sc=(a.Finishing+a['Mid-Range']+a['Three-Point'])/3*.6+ovr()*.4;const usage=clamp(.12+(sc-55)/90+(rl==='Starter'?.05:0),.06,.42);
  const fga=Math.max(1,Math.round(f*(36*usage)*(.85+R()*.3)));const tshare=clamp((a['Three-Point']-40)/70+(p.pos==='C'?-.25:p.pos==='PF'?-.1:.05),.02,.65);const tpa=Math.round(fga*tshare*(.8+R()*.4));const twa=fga-tpa;
  const p2=clamp(.30+((a.Finishing+a['Mid-Range'])/2)/400+dif,.25,.72)*e,p3=clamp(.17+a['Three-Point']/430+dif,.1,.52)*e,pft=clamp(.42+a['Free Throw']/240,.4,.93);
  let fgm2=0,tpm=0;for(let i=0;i<twa;i++)if(R()<p2)fgm2++;for(let i=0;i<tpa;i++)if(R()<p3)tpm++;
  const fta=Math.round(f*((a.Finishing+a.Strength)/2-35)/7*(.6+R()*.8));let ftm=0;for(let i=0;i<fta;i++)if(R()<pft)ftm++;
  const reb=Math.max(0,Math.round(f*(a.Rebounding/11+(p.pos==='C'?3:p.pos==='PF'?2:0)+(p.height-74)*.15)*(.6+R()*.8)));
  const ast=Math.max(0,Math.round(f*(a.Passing/15+(p.pos==='PG'?2.5:0))*(.5+R())));const stl=Math.round(f*a['Perimeter Defense']/40*(R()*1.6));const blk=Math.round(f*((a['Interior Defense']+a.Vertical)/2-40)/18*(R()*1.6));const tov=Math.round(f*(2.6-a['Ball Handle']/50+usage*3)*R()*1.2);
  return{min,pts:fgm2*2+tpm*3+ftm,reb,ast,stl,blk,tov:Math.max(0,tov),fgm:fgm2+tpm,fga,tpm,tpa,ftm,fta}}
function gameScore(b){return b.pts+.4*b.fgm-.7*b.fga-.4*(b.fta-b.ftm)+.7*b.reb+.7*b.ast+b.stl+.7*b.blk-b.tov}
function letter(b){if(b.dnp)return'—';const g=gameScore(b)/Math.max(.6,b.min/32);return g>=20?'A+':g>=15?'A':g>=11?'B':g>=7?'C':g>=3?'D':'F'}
function nextGame(){const y=D.year;return y.games[y.gi]}
function bigGame(g){return /Rivalry|Conference|District|Sectional|Quarterfinal|Semifinal|Championship|Third/.test(g.type)}
function playGame(auto=false){const y=D.year,p=D.p,g=nextGame();if(!g||view.moment)return;practice();
  if(p.injury&&p.injury.games>0){p.injury.games--;return finish(g,{min:0,pts:0,reb:0,ast:0,stl:0,blk:0,tov:0,fgm:0,fga:0,tpm:0,tpa:0,ftm:0,fta:0,dnp:true,why:`Out — ${p.injury.what}`},null,auto)}
  if(p.injury&&p.injury.games<=0){log(`✅ Cleared to play after ${p.injury.what}.`);p.injury=null}
  if(y.ineligible>0){y.ineligible--;return finish(g,{min:0,pts:0,reb:0,ast:0,stl:0,blk:0,tov:0,fgm:0,fga:0,tpm:0,tpa:0,ftm:0,fta:0,dnp:true,why:'Academically ineligible'},null,auto)}
  const opp=teamById(g.oppId);const lvlAdj=y.level==='Varsity'?0:y.level==='JV'?-7:-12;const them=str(opp?.rating)+lvlAdj+(g.seedAdj||0);const us=teamStrength();
  const b=boxFor(them,us);const exp=y.role==='Starter'?10:y.role==='Sixth Man'?7:4;const impact=b.dnp?0:(gameScore(b)-exp)*.18;
  const diff=us-them+(g.home?1.2:-1.2)+impact+(y.chem-55)*.04;const pWin=1/(1+Math.exp(-diff/4.2));
  const close=Math.abs(pWin-.5)<.22;const momentOK=!b.dnp&&b.min>=14&&(bigGame(g)?R()<.55:R()<.2)&&close;
  if(momentOK&&!auto){view.moment=makeMoment(g,b,pWin);render();return}
  let win=R()<pWin;if(momentOK&&auto){const m=makeMoment(g,b,pWin);const o=m.opts[0];const ok=R()<o.p;win=ok?true:R()<.3;if(ok){b.pts+=m.kind==='three'?3:2;b.fgm++;b.fga++}}
  finish(g,b,win,auto)}
function makeMoment(g,b,pWin){const p=D.p,a=p.attrs;const kinds=pWin>=.5?['tied','up1def']:['down2','down3','tied'];const kind=pick(kinds);const sc=ri(48,62);
  const opt=(lab,keys,bonus=0)=>({lab,p:clamp(.22+(keys.reduce((s,k)=>s+a[k],0)/keys.length-50)/95+(p.clutch-50)/400+bonus,.08,.88),keys});
  const M={tied:{text:`Tied ${sc}–${sc}, 0:08 left. The ball is in your hands.`,opts:[opt('Drive to the rim',['Finishing','Speed']),opt('Pull-up jumper',['Mid-Range','Ball Handle']),opt('Kick it to the open shooter',['Passing','Basketball IQ'],-.05)]},
    down2:{text:`Down ${sc}–${sc+2}, 0:06 left. Coach calls your number.`,opts:[opt('Attack for the tie',['Finishing','Strength'],.04),opt('Step-back three for the win',['Three-Point'],-.12),opt('Draw the foul',['Free Throw','Ball Handle'],-.02)]},
    down3:{text:`Down ${sc}–${sc+3}, 0:05 left. You need a three.`,opts:[opt('Catch-and-shoot off a screen',['Three-Point','Basketball IQ'],-.04),opt('Deep pull-up from the logo',['Three-Point'],-.14),opt('Pump fake, draw contact on a three',['Free Throw','Three-Point'],-.16)]},
    up1def:{text:`Up ${sc+1}–${sc}, 0:07 left. They have the ball — get a stop.`,opts:[opt('Lock up their best scorer',['Perimeter Defense','Speed']),opt('Help and contest at the rim',['Interior Defense','Vertical']),opt('Jump the passing lane',['Perimeter Defense','Basketball IQ'],-.06)]}};
  return{g,b,pWin,kind:kind==='down3'?'three':kind,...M[kind]}}
function resolveMoment(i){const m=view.moment;view.moment=null;const o=m.opts[i];const ok=R()<o.p;let win;const b=m.b;
  if(m.kind==='up1def'){win=ok?true:R()<.25;D.p.clutch=clamp(D.p.clutch+(ok?4:-2),0,99);if(ok){b.stl+=/lane/.test(o.lab)?1:0;b.blk+=/rim/.test(o.lab)?1:0}}
  else if(m.kind==='three'){win=ok?R()<.62:false;if(ok){b.pts+=3;b.tpm++;b.tpa++;b.fgm++;b.fga++}else{b.tpa++;b.fga++}}
  else if(m.kind==='down2'){if(/three/.test(o.lab)){win=ok;if(ok){b.pts+=3;b.tpm++;b.tpa++;b.fgm++;b.fga++}else{b.fga++;b.tpa++}}else{win=ok?R()<.55:false;if(ok){b.pts+=2;b.fgm++;b.fga++}else b.fga++}}
  else{win=ok?true:R()<.45;if(ok&&!/Kick/.test(o.lab)){b.pts+=2;b.fgm++;b.fga++}else if(ok)b.ast++;else b.fga++}
  D.p.clutch=clamp(D.p.clutch+(ok?3:-1),0,99);const line=ok?`💥 CLUTCH! “${o.lab}” — it worked.`:`😬 “${o.lab}” didn't go your way.`;finish(m.g,b,win,false,line)}
function finish(g,b,win,auto,moment){const y=D.year,p=D.p;if(win===null){const opp=teamById(g.oppId);const us=teamStrength(),them=str(opp?.rating)+(y.level==='Varsity'?0:-8);win=R()<1/(1+Math.exp(-(us-them)/4.2))}
  const base=ri(46,62);const margin=Math.max(1,Math.round(Math.abs(gauss())*9)+(moment?0:1));const close=moment?ri(1,3):margin;const us=win?base+close:base,them=win?base:base+close;
  g.played=true;g.win=win;g.us=Math.max(us,b.pts+ri(10,30));g.them=win?Math.min(them,g.us-1):Math.max(them,g.us+1);g.box=b;g.grade=letter(b);g.moment=moment||null;g.level=y.level;
  y.team[win?'w':'l']++;y.gi++;D.date=g.date;
  const st=y.stats;if(!b.dnp){st.gp++;for(const k of ['min','pts','reb','ast','stl','blk','tov','fgm','fga','tpm','tpa','ftm','fta'])st[k]+=b[k]||0;if(y.role==='Starter')st.gs++;
    if(y.level==='Varsity'){const before=p.career.pts;for(const k of ['pts','reb','ast','stl','blk'])p.career[k]+=b[k]||0;p.career.gp++;for(const m of [1000,1500,2000,2500])if(before<m&&p.career.pts>=m){log(`🏀 ${m}-POINT CLUB! ${p.name} passes ${m} career varsity points.`,'big');D.awards.push({season:y.season,name:`${m}-Point Club`,pts:m>=2000?2:1})}}}else st.dnp++;
  const gr=g.grade;y.trust=clamp(y.trust+({'A+':4,A:3,B:1.5,C:0,D:-1.5,F:-3,'—':0}[gr]||0)+(win?.5:-.3),0,100);p.energy=clamp(p.energy-(b.min||0)*.45,0,100);
  if(!b.dnp&&R()<.006+Math.max(0,45-p.energy)*.0025){const inj=pick([['sprained ankle',2],['jammed finger',1],['tweaked hamstring',3],['bruised knee',1],['concussion protocol',2]]);p.injury={what:inj[0],games:inj[1]};log(`🩹 Injury: ${inj[0]} — out about ${inj[1]} game${inj[1]>1?'s':''}.`,'bad')}
  if(p.gpa<2&&!y.ineligible&&R()<.5){y.ineligible=2;y.trust=clamp(y.trust-6,0,100);log(`📉 GPA ${p.gpa.toFixed(2)} — academically ineligible for the next 2 games.`,'bad')}
  if(!b.dnp)for(const k of pick([['Finishing','Mid-Range'],['Three-Point','Free Throw'],['Passing','Ball Handle'],['Rebounding','Interior Defense'],['Basketball IQ','Perimeter Defense']]))p.attrs[k]=clamp(+(p.attrs[k]+.12).toFixed(2),20,99);
  if(win&&bigGame(g)&&!b.dnp)p.followers+=Math.round(30+b.pts*6);if(g.grade==='A+')p.followers+=Math.round(200+p.followers*.02);
  const line=b.dnp?`${b.why||'DNP — coach’s decision'}`:`${b.pts} PTS • ${b.reb} REB • ${b.ast} AST • ${b.fgm}/${b.fga} FG${b.tpa?` • ${b.tpm}/${b.tpa} 3PT`:''} (${g.grade})`;
  log(`${win?'✅':'❌'} ${g.post?g.type+' — ':''}${win?'W':'L'} ${g.us}–${g.them} ${g.home?'vs':'@'} ${g.opp}: ${line}`,win?'win':'loss');if(moment)log(moment,'moment');
  recruitTick(gr);if(y.gi%4===0)refreshBoard();
  // call-up
  if(y.level!=='Varsity'&&!g.post&&y.gi<y.games.length-2){const v=y.mates.filter(x=>x.level==='Varsity').sort((a,b)=>b.ovr-a.ovr);if(v.length&&ovr()+(y.trust-50)*.1>=v[Math.min(8,v.length-1)].ovr){const was=y.level;y.level='Varsity';log(`⬆️ CALLED UP TO VARSITY! Coach liked what he saw on ${was==='JV'?'JV':'the freshman team'}.`,'big');toastIn('⬆️ Called up to Varsity!');D.rec.exposure+=3}}
  y.role=role();
  if(g.post)postAdvance(g,win);else if(y.gi>=y.games.length&&!y.post)startPost();
  save();if(!auto)render()}
function simRest(){let n=0;while(D.phase==='season'&&nextGame()&&!nextGame().post&&n<40){playGame(true);n++}save();render()}
// ---------------- postseason ----------------
function startPost(){const y=D.year,me=teamById(D.p.schoolId);y.post={stage:'District',alive:true,history:[],result:null};
  if(y.level!=='Varsity'){// you're not on varsity — the varsity plays on without you
    const us=teamStrengthVarsity();const r=simulatePostVarsity(us);y.post.alive=false;y.post.result=r;log(`🏟️ Varsity postseason (you're on ${y.level}): ${r}.`);return toSummary()}
  const field=mo().filter(t=>Number(t.class)===Number(me.class)&&String(t.district)===String(me.district));const teams=field.map(t=>({id:t.id,name:t.name,s:eqid(t.id,me.id)?teamStrength():str(t.rating)+gauss()*1.5})).sort((a,b)=>b.s-a.s);
  y.post.district=teams.map((t,i)=>({...t,seed:i+1}));const mySeed=y.post.district.find(t=>eqid(t.id,me.id))?.seed||1;y.post.seed=mySeed;y.post.size=teams.length;
  log(`🏟️ Class ${me.class} District ${me.district} tournament: ${teams.length} teams — you're the #${mySeed} seed.`,'big');
  y.post.dr=0;queueDistrict()}
function teamStrengthVarsity(){const v=D.year.mates.filter(x=>x.level==='Varsity').sort((a,b)=>b.ovr-a.ovr).slice(0,8);return v.reduce((a,x)=>a+x.ovr,0)/Math.max(1,v.length)}
function simulatePostVarsity(us){const me=teamById(D.p.schoolId);const field=mo().filter(t=>Number(t.class)===Number(me.class)&&!eqid(t.id,me.id)).sort((a,b)=>(+b.rating||0)-(+a.rating||0));const steps=['District semifinal','District final','Sectional','Quarterfinal','Semifinal','Championship'];const tops=[40,24,16,10,6,3];for(const st of steps){const i=steps.indexOf(st);const o=field[ri(0,Math.min(field.length-1,tops[i]))];const them=str(o?.rating)+2;if(R()>1/(1+Math.exp(-(us-them)/4.2)))return`lost in the ${st}`}return`won the Class ${me.class} STATE CHAMPIONSHIP`}
function queueDistrict(){const y=D.year,P=y.post;const field=P.district;// bracket: seeds paired 1vN … with byes
  const rounds=Math.ceil(Math.log2(field.length));const size=2**rounds;const alive=P.alive;const r=P.dr;const remaining=P.remaining||field.slice();
  if(remaining.length===1){return districtDone(remaining[0])}
  // build this round's pairs
  const cur=remaining.slice().sort((a,b)=>a.seed-b.seed);const byes=r===0?size-cur.length:0;const play=cur.slice(byes);const adv=cur.slice(0,byes);const pairs=[];for(let i=0;i<play.length/2;i++)pairs.push([play[i],play[play.length-1-i]]);
  const roundName=remaining.length<=2?'District Championship':remaining.length<=4?'District Semifinal':'District Quarterfinal';
  const myPair=pairs.find(p=>p.some(t=>eqid(t.id,D.p.schoolId)));const next=adv.slice();
  for(const p of pairs){if(p===myPair)continue;const [a,b]=p;next.push(R()<1/(1+Math.exp(-(a.s-b.s)/4.2))?a:b)}
  P.pending=next;P.round=roundName;
  if(myPair){const opp=myPair.find(t=>!eqid(t.id,D.p.schoolId));const d=new Date(Date.UTC(y.season+1,1,26+r*3,18)).toISOString();y.games.push({id:'p'+y.games.length,oppId:opp.id,opp:opp.name,type:roundName,date:d,home:myPair[0].seed<myPair[1].seed?eqid(myPair[0].id,D.p.schoolId):!eqid(myPair[0].id,D.p.schoolId),post:'district',seedAdj:(opp.s-str(teamById(opp.id)?.rating))});}
  else{P.remaining=next;P.dr++;queueDistrict()}}
function districtDone(champ){const y=D.year,P=y.post;if(eqid(champ.id,D.p.schoolId)){y.post.districtChamp=true;D.awards.push({season:y.season,name:`Class ${teamById(D.p.schoolId).class} District ${teamById(D.p.schoolId).district} Champions`,pts:1,team:true});log(`🏆 DISTRICT CHAMPIONS!`,'big');toastIn('🏆 District Champions!');P.stage='State';P.si=0;return queueState()}
  P.alive=false;P.result=`lost in the district tournament`;toSummary()}
function queueState(){const y=D.year,P=y.post,me=teamById(D.p.schoolId);const stages=['Sectional','Quarterfinal','Semifinal','Championship'];const st=stages[P.si];if(!st)return;
  const others=mo().filter(t=>Number(t.class)===Number(me.class)&&String(t.district)!==String(me.district)&&!(P.beaten||[]).includes(String(t.id)));
  const byD={};for(const t of others){const k=String(t.district);(byD[k]=byD[k]||[]).push(t)}const champs=Object.values(byD).map(ts=>ts.sort((a,b)=>(+b.rating||0)+gauss()*2-(+a.rating||0))[0]).sort((a,b)=>(+b.rating||0)-(+a.rating||0));
  const opp=P.si<2?pick(champs.slice(P.si===0?4:2,P.si===0?12:8))||champs[0]:pick(champs.slice(0,4))||champs[0];if(!opp)return toSummary();(P.beaten=P.beaten||[]).push(String(opp.id));
  const dates=[dateISO(y.season+1,3,7),dateISO(y.season+1,3,14),dateISO(y.season+1,3,20),dateISO(y.season+1,3,21)];const site=st==='Semifinal'||st==='Championship'?' (Final Four, Springfield)':'';
  y.games.push({id:'p'+y.games.length,oppId:opp.id,opp:opp.name,type:st+site,date:dates[P.si],home:P.si<2?R()<.5:false,post:'state',seedAdj:2+P.si})}
function postAdvance(g,win){const y=D.year,P=y.post;P.history.push({type:g.type,opp:g.opp,win,score:`${g.us}-${g.them}`});
  if(g.post==='district'){if(!win){P.alive=false;P.result=`lost in the ${g.type}`;return toSummary()}const me=P.district.find(t=>eqid(t.id,D.p.schoolId));P.remaining=[...P.pending,me];P.dr++;return queueDistrict()}
  if(g.post==='third'){P.result=win?'finished 3rd in the state':'finished 4th in the state';D.awards.push({season:y.season,name:`Class ${teamById(D.p.schoolId).class} ${win?'Third':'Fourth'} Place`,pts:win?2:1,team:true});return toSummary()}
  if(!win){if(/Semifinal/.test(g.type)){P.result='lost in the state semifinal';const me=teamById(D.p.schoolId);const opp=mo().filter(t=>Number(t.class)===Number(me.class)&&!(P.beaten||[]).includes(String(t.id))&&!eqid(t.id,me.id)).sort((a,b)=>(+b.rating||0)-(+a.rating||0))[ri(0,3)];y.games.push({id:'p'+y.games.length,oppId:opp.id,opp:opp.name,type:'Third Place Game (Final Four, Springfield)',date:dateISO(y.season+1,3,21),home:false,post:'third',seedAdj:3});return}
    P.alive=false;P.result=`lost in the state ${g.type.replace(/ \(.*/,'').toLowerCase()}`;if(/Championship/.test(g.type)){P.result='STATE RUNNER-UP';D.awards.push({season:y.season,name:`Class ${teamById(D.p.schoolId).class} State Runner-Up`,pts:3,team:true})}return toSummary()}
  if(/Championship/.test(g.type)){P.result=`won the Class ${teamById(D.p.schoolId).class} STATE CHAMPIONSHIP`;D.awards.push({season:y.season,name:`🏆 Class ${teamById(D.p.schoolId).class} STATE CHAMPIONS`,pts:5,team:true});D.p.followers+=5000;D.rec.exposure+=8;log('🏆🏆 STATE CHAMPIONS! 🏆🏆','big');toastIn('🏆 STATE CHAMPIONS!');return toSummary()}
  P.si++;queueState()}
// ---------------- season end, awards, summer ----------------
function toSummary(){const y=D.year,p=D.p,st=y.stats,gp=Math.max(1,st.gp);const ppg=st.pts/gp,rpg=st.reb/gp,apg=st.ast/gp;const me=teamById(p.schoolId);const pct=y.team.w/Math.max(1,y.team.w+y.team.l);const aw=[];const add=(name,pts)=>{aw.push(name);D.awards.push({season:y.season,name,pts})};
  if(y.level==='Varsity'&&st.gp>=10){const o=ovr();const conf=me.conference&&!/independent/i.test(me.conference)?me.conference:null;
    if(conf){if(ppg>=22&&pct>=.6)add(`${conf} Player of the Year`,3);if(ppg>=15||(ppg>=11&&rpg+apg>=10))add(`All-${conf} 1st Team`,1);else if(ppg>=10)add(`All-${conf} 2nd Team`,0)}
    if(ppg>=14)add(`All-District (Class ${me.class} District ${me.district})`,1);
    if(ppg>=20&&o>=74)add(`Class ${me.class} All-State 1st Team`,3);else if(ppg>=16&&o>=69)add(`Class ${me.class} All-State 2nd Team`,2);else if(ppg>=13&&o>=66)add(`Class ${me.class} All-State Honorable Mention`,1);
    if(ppg>=24&&o>=80&&y.post?.districtChamp)add(`Class ${me.class} Player of the Year`,4);
    if(y.grade===12){const c=composite();if(c>=90&&ppg>=22)add('🏅 Mr. Show-Me Basketball',5);if(c>=91.5)add("McDonald's All-American",4);else if(c>=89.5)add('Jordan Brand Classic selection',3)}
    if(y.grade===9&&ppg>=10)add('Freshman of the Year (area)',1)}
  else if(y.level!=='Varsity'&&st.gp>=8&&ppg>=12)add(`${y.level} team MVP`,0);
  const row={season:y.season,grade:y.grade,level:y.level,role:y.role,school:p.schoolName,gp:st.gp,gs:st.gs,ppg:+ppg.toFixed(1),rpg:+rpg.toFixed(1),apg:+apg.toFixed(1),spg:+(st.stl/gp).toFixed(1),bpg:+(st.blk/gp).toFixed(1),fg:st.fga?Math.round(st.fgm/st.fga*1000)/10:0,tp:st.tpa?Math.round(st.tpm/st.tpa*1000)/10:0,ft:st.fta?Math.round(st.ftm/st.fta*1000)/10:0,record:`${y.team.w}-${y.team.l}`,post:y.post?.result||'—',awards:aw,ovr:ovr(),stars:stars(),gpa:p.gpa};
  D.history.push(row);D.phase='summary';D.date=dateISO(y.season+1,3,28);refreshBoard();for(const x of Object.values(D.rec.board))x.interest=clamp(x.interest+aw.length*3,0,100);
  log(`📊 ${seasonLabel()} final: ${row.record} (${row.post}). You averaged ${row.ppg} PPG, ${row.rpg} RPG, ${row.apg} APG.${aw.length?' Awards: '+aw.join(', ')+'.':''}`,'big');save();render()}
function toSummer(){if(D.year.grade>=12&&D.rec.signed){D.phase='done';log(`🎓 Graduated from ${D.p.schoolName}. Next stop: ${D.rec.signed}.`,'big');save();return render()}if(D.year.grade>=12){D.phase='signing';D.date=dateISO(D.year.season+1,4,15);log('✍️ It’s Signing Day season. Make your decision.','big');save();return render()}
  D.phase='summer';D.summer={aau:null,camp:null,focus:'shooting',transfer:null,done:false};D.date=dateISO(D.year.season+1,6,1);save();render()}
function aauOptions(){const c=composite(),s=stars();return[{id:'local',name:'Show-Me Select (local AAU)',need:0,exp:5,txt:'Close to home, guaranteed minutes.'},{id:'regional',name:'Gateway Elite (regional circuit)',need:68,exp:12,txt:'Plays the big Midwest events — college coaches in the stands.'},{id:'shoe',name:'Midwest Select (national shoe circuit)',need:76,exp:24,txt:'The national circuit. Huge exposure if you can earn minutes.'}].map(o=>({...o,ok:c>=o.need||s>=4}))}
function finishSummer(){const p=D.p,sm=D.summer;const potF=.5+(p.pot-60)/40;
  const a=aauOptions().find(x=>x.id===sm.aau)||aauOptions()[0];let exp=a.exp;if(a.id==='shoe'&&ovr()<80&&R()<.35){exp=Math.round(exp*.45);log(`🏀 ${a.name}: tough summer — you came off the bench behind national recruits.`)}else log(`🏀 Summer with ${a.name} — ${exp>=20?'you turned heads on the national circuit':'solid summer'}.`);
  D.rec.exposure=clamp(D.rec.exposure+exp,0,100);
  for(const k of GROUPS[sm.focus])p.attrs[k]=clamp(+(p.attrs[k]+3.5*potF).toFixed(2),20,99);for(const k of A)p.attrs[k]=clamp(+(p.attrs[k]+.8*potF).toFixed(2),20,99);
  if(sm.camp==='skills'){for(const k of GROUPS[sm.focus])p.attrs[k]=clamp(+(p.attrs[k]+1.6*potF).toFixed(2),20,99);log('🏕️ Skills academy — big gains in your focus area.')}
  else if(sm.camp&&D.rec.board[sm.camp]){D.rec.board[sm.camp].interest=clamp(D.rec.board[sm.camp].interest+22,0,100);log(`🏕️ Camped at ${sm.camp} — their staff loved you.`)}
  else{p.energy=100;log('🏖️ Took some time to rest and recover.')}
  for(const k of ['Speed','Strength','Vertical','Stamina'])p.attrs[k]=clamp(+(p.attrs[k]+ri(1,3)*potF).toFixed(2),20,99);
  const g=D.year.grade;const grow=g===9?ri(0,3):g===10?ri(0,2):ri(0,1);if(grow){p.height+=grow;p.attrs.Rebounding+=grow*1.2;p.attrs['Interior Defense']+=grow;log(`📏 Growth spurt! You're now ${ht(p.height)}.`,'big')}
  if(sm.transfer&&!eqid(sm.transfer,p.schoolId)){const t=teamById(sm.transfer);const old=p.schoolName;p.schoolId=t.id;p.schoolName=t.name;log(`🔁 Transferred from ${old} to ${t.name}.`,'big');D.year.mates=null;D.year.trust=45}
  p.energy=100;p.injury=null;const oldMates=D.year.mates;refreshBoard();startYear(g+1,D.year.season+1,oldMates);save();render()}
// ---------------- commitment & signing ----------------
function commitTo(name){const x=D.rec.board[name];if(!x?.offer||D.rec.signed)return;const prev=D.rec.committed;D.rec.committed=name;if(prev){D.rec.decommits=(D.rec.decommits||0)+1;log(`↩️ Decommitted from ${prev}.`,'bad')}log(`🤝 COMMITTED to ${name}!`,'big');toastIn(`🤝 Committed to ${name}`);D.p.followers+=1500;save();render()}
function decommit(){if(!D.rec.committed||D.rec.signed)return;log(`↩️ Decommitted from ${D.rec.committed}. Recruitment reopened.`,'bad');D.rec.board[D.rec.committed].interest-=25;D.rec.committed=null;D.rec.decommits=(D.rec.decommits||0)+1;save();render()}
function visit(name){const x=D.rec.board[name];const used=Object.values(D.rec.board).filter(v=>v.visited).length;if(!x||x.visited||used>=5||D.year.grade<12)return;x.visited=true;x.interest=clamp(x.interest+20,0,100);const fit=composite()-COLLEGES[x.tier].min;log(`✈️ Official visit to ${name}.`);if(!x.offer&&fit>=-3&&x.interest>=70){x.offer=true;log(`🎉 ${name} offered you on your official visit!`,'offer')}save();render()}
function sign(name,how){D.rec.signed=name;D.rec.committed=name;D.rec.how=how;log(`✍️ SIGNED with ${name}${how?' — '+how:''}!`,'big');if(D.phase==='signing'){D.phase='done';D.date=dateISO(D.year.season+1,4,15)}save();render()}
function legacy(){const h=D.history;const aw=D.awards.reduce((a,x)=>a+(x.pts||0),0);const t=D.rec.signed?COLLEGES[tierOf(D.rec.signed)]?.min||55:50;return Math.round(ovr()*.5+aw*2+D.p.career.pts/60+t*.3+(stars()*3))}
// ---------------- UI ----------------
function toastIn(m){try{toast(m)}catch{}}
const bar=(v,max=100,cls='')=>`<div class="d6-bar ${cls}"><i style="width:${clamp(v/max*100,0,100)}%"></i></div>`;
function header(){const p=D.p,y=D.year;const st='★'.repeat(stars())+'<i>'+'★'.repeat(5-stars())+'</i>';
  return`<div class="d6-top"><button class="d6-back" id="d6Exit">← SAVES</button><div class="d6-id"><div class="d6-num">${esc(p.num)}</div><div><small>DYNASTY • ROAD TO COMMITMENT • CLASS OF ${classOf()}</small><h1>${esc(p.name)}</h1><p>${esc(p.pos)} • ${ht(p.height)} • ${esc(p.arch)} • ${esc(p.schoolName)}${y?` • ${gradeName(y.grade)}${y.level?' • '+y.level+(D.phase==='season'?' • '+y.role:''):''}`:''}</p></div></div>
   <div class="d6-badges"><div><b>${ovr()}</b><span>OVR</span></div><div><b class="d6-stars">${st}</b><span>${natRank()<=2000?'#'+natRank()+' NATL':'UNRANKED'}</span></div><div><b>${fmtD(D.date)}</b><span>${y?seasonLabel():''}</span></div></div></div>`}
function tabs(){const T=[['home','HOME'],['schedule','SCHEDULE'],['team','TEAM'],['player','PLAYER'],['recruiting','RECRUITING'],['career','CAREER']];return`<div class="d6-tabs">${T.map(([k,l])=>`<button data-tab="${k}" class="${tab===k?'on':''}">${l}${k==='recruiting'&&D.rec?` <em>${Object.values(D.rec.board).filter(x=>x.offer).length||''}</em>`:''}</button>`).join('')}</div>`}
function render(){const r=$('dyn360');if(!r||!D)return;
  if(D.phase==='create'){r.innerHTML=createUI();wireCreate();return}
  let body='';try{body=tab==='home'?homeUI():tab==='schedule'?scheduleUI():tab==='team'?teamUI():tab==='player'?playerUI():tab==='recruiting'?recruitUI():careerUI()}catch(e){console.error(e);body=`<div class="d6-card">Something went wrong drawing this page: ${esc(e.message)}</div>`}
  r.innerHTML=header()+tabs()+`<main class="d6-main">${body}</main>`+(view.moment?momentUI():'');wire()}
function createUI(){const f=view.f=view.f||{name:'',num:23,pos:'SG',arch:'Sharpshooter',height:74,schoolId:null,points:{shooting:0,finishing:0,playmaking:0,defense:0,athletic:0}};const left=20-Object.values(f.points).reduce((a,b)=>a+b,0);
  const schools=mo().slice().sort((a,b)=>a.name.localeCompare(b.name));const sel=f.schoolId?teamById(f.schoolId):null;
  const preview=S&&sel?ovrOf((()=>{const a={};for(const k of A)a[k]=44;for(const [k,v] of Object.entries((ARCH[f.pos].find(x=>x[0]===f.arch)||ARCH[f.pos][0])[1]))a[k]+=v;for(const [g,n] of Object.entries(f.points))for(const k of GROUPS[g])a[k]+=n*1.4;return a})(),f.pos):'—';
  return`<div class="d6-top"><button class="d6-back" id="d6Exit">← SAVES</button><div class="d6-id"><div><small>DYNASTY MODE</small><h1>CREATE YOUR PLAYER</h1><p>Four years. One shot at a scholarship. Earn everything.</p></div></div></div>
  <main class="d6-main d6-create"><div class="d6-card"><h3>WHO ARE YOU?</h3><div class="d6-form"><label>Name<input id="cfName" maxlength="28" value="${esc(f.name)}" placeholder="First Last"></label><label>Jersey #<input id="cfNum" type="number" min="0" max="99" value="${esc(f.num)}"></label>
     <label>Position<div class="d6-chips">${Object.keys(W).map(p=>`<button type="button" data-pos="${p}" class="${f.pos===p?'on':''}">${p}</button>`).join('')}</div></label>
     <label>Archetype<div class="d6-chips">${ARCH[f.pos].map(a=>`<button type="button" data-arch="${esc(a[0])}" class="${f.arch===a[0]?'on':''}" title="${Object.keys(a[1]).join(', ')}">${esc(a[0])}</button>`).join('')}</div></label>
     <label>Height: <b>${ht(f.height)}</b><input id="cfH" type="range" min="${HEIGHT[f.pos][0]}" max="${HEIGHT[f.pos][1]}" value="${f.height}"></label></div></div>
   <div class="d6-card"><h3>SKILL POINTS <em>${left} left</em></h3>${Object.keys(f.points).map(g=>`<div class="d6-pt"><span>${GROUPNAME[g]}</span><button type="button" data-m="${g}">−</button><b>${f.points[g]}</b><button type="button" data-p="${g}">+</button></div>`).join('')}<p class="d6-muted">Starting overall: <b>${preview}</b> — most freshmen start in the 50s and 60s. Your hidden potential decides how high you can climb.</p></div>
   <div class="d6-card"><h3>YOUR SCHOOL</h3><input id="cfSchool" list="cfSchools" placeholder="Search any MSHSAA school…" value="${esc(sel?.name||'')}"><datalist id="cfSchools">${schools.map(t=>`<option value="${esc(t.name)}">`).join('')}</datalist>
     ${sel?`<p>Class ${esc(sel.class)} • District ${esc(sel.district)}${sel.conference?' • '+esc(sel.conference):''} • Program strength <b>${Math.round(str(sel.rating))}</b></p><p class="d6-muted">Strong programs mean tougher roster spots but more wins and exposure. Smaller schools mean early minutes.</p>`:'<p class="d6-muted">Pick the real school you’ll play for.</p>'}
     <button class="d6-go" id="cfGo" ${sel&&f.name.trim()&&left>=0?'':'disabled'}>START MY CAREER →</button></div></main>`}
function wireCreate(){const f=view.f;$('d6Exit').onclick=exit;const rr=()=>render();
  $('cfName').oninput=e=>{f.name=e.target.value;$('cfGo').disabled=!(f.schoolId&&f.name.trim())};$('cfNum').onchange=e=>{f.num=clamp(+e.target.value||0,0,99)};
  document.querySelectorAll('[data-pos]').forEach(b=>b.onclick=()=>{f.pos=b.dataset.pos;f.arch=ARCH[f.pos][0][0];f.height=Math.round((HEIGHT[f.pos][0]+HEIGHT[f.pos][1])/2);rr()});
  document.querySelectorAll('[data-arch]').forEach(b=>b.onclick=()=>{f.arch=b.dataset.arch;rr()});$('cfH').oninput=e=>{f.height=+e.target.value;e.target.previousElementSibling.textContent=ht(f.height)};$('cfH').onchange=rr;
  const left=()=>20-Object.values(f.points).reduce((a,b)=>a+b,0);
  document.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{if(left()>0&&f.points[b.dataset.p]<10){f.points[b.dataset.p]++;rr()}});document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{if(f.points[b.dataset.m]>0){f.points[b.dataset.m]--;rr()}});
  $('cfSchool').onchange=e=>{const t=mo().find(t=>t.name===e.target.value)||mo().find(t=>t.name.toLowerCase()===e.target.value.trim().toLowerCase());f.schoolId=t?.id||null;rr()};
  $('cfGo').onclick=()=>{if(!f.schoolId||!f.name.trim())return;D=fresh();D.p=newPlayer(f);D.date=dateISO(D.p.startSeason,8,15);log(`🏀 ${D.p.name} (${D.p.pos}, ${ht(D.p.height)}) enrolls at ${D.p.schoolName}. Class of ${D.p.gradYear}.`,'big');refreshBoard();startYear(9,D.p.startSeason,null);view.f=null;tab='home';save();render()}}
function fresh(){return{v:360,phase:'create',p:null,year:null,history:[],awards:[],log:[],rec:{board:{},exposure:20,committed:null,signed:null,decommits:0},date:new Date().toISOString()}}
function statLine(s){const g=Math.max(1,s.gp);return`${(s.pts/g).toFixed(1)} PPG • ${(s.reb/g).toFixed(1)} RPG • ${(s.ast/g).toFixed(1)} APG`}
function homeUI(){const y=D.year,p=D.p;let main='';
  if(D.phase==='tryouts'){const d=TRY[y.tryDay];main=`<div class="d6-card d6-hero"><small>TRYOUTS • ${gradeName(y.grade).toUpperCase()} YEAR</small><h2>${esc(d.t)}</h2><div class="d6-choices">${d.o.map((o,i)=>`<button data-try="${i}">${esc(o[0])}<span>${o[1].join(' + ')}</span></button>`).join('')}</div><p class="d6-muted">Day ${y.tryDay+1} of 3. Varsity has 13 spots — returning players and upperclassmen are fighting for them too.</p></div>`}
  else if(D.phase==='season'){const g=nextGame();const opp=g&&teamById(g.oppId);
    main=g?`<div class="d6-card d6-hero"><small>${esc(g.type.toUpperCase())} • ${fmtD(g.date)} • ${y.level.toUpperCase()}</small><h2>${g.home?'vs':'@'} ${esc(g.opp)}</h2><p>${opp?`Class ${esc(opp.class)} • ${opp.wins!=null?'':''}Strength ${Math.round(str(opp.rating)+(y.level==='Varsity'?0:y.level==='JV'?-7:-12))} vs your ${Math.round(teamStrength())}`:''}${p.injury?` • <b class="d6-bad">Injured: ${esc(p.injury.what)}</b>`:''}${y.ineligible?' • <b class="d6-bad">Ineligible</b>':''}</p>
      <h4>BEFORE THE GAME — PRACTICE FOCUS</h4><div class="d6-chips">${Object.keys(GROUPS).map(k=>`<button data-prac="${k}" class="${y.practice===k?'on':''}">${GROUPNAME[k]}</button>`).join('')}</div>
      <h4>OFF THE COURT</h4><div class="d6-chips">${Object.entries(ACTS).map(([k,[l,t]])=>`<button data-act="${k}" class="${y.act===k?'on':''}" title="${t}">${l}</button>`).join('')}</div>
      <div class="d6-row"><button class="d6-go" id="d6Play">PLAY GAME ▶</button>${g.post?'':`<button class="d6-sec" id="d6Sim">SIM REST OF REGULAR SEASON</button>`}</div></div>`:`<div class="d6-card"><p>Waiting on the bracket…</p></div>`}
  else if(D.phase==='summary'){const h=D.history.at(-1);main=`<div class="d6-card d6-hero"><small>${seasonLabel()} SEASON COMPLETE</small><h2>${esc(h.record)} — ${esc(h.post)}</h2><p>${h.level} • ${h.gp} games (${h.gs} starts) • ${h.ppg} PPG • ${h.rpg} RPG • ${h.apg} APG • ${h.fg}% FG • ${h.tp}% 3PT</p>${h.awards.length?`<div class="d6-awards">${h.awards.map(a=>`<span>🏅 ${esc(a)}</span>`).join('')}</div>`:'<p class="d6-muted">No individual awards this year.</p>'}<p>Now ${ovr()} OVR • ${'★'.repeat(stars())} • ${natRank()<=2000?'#'+natRank()+' nationally':'not yet ranked nationally'} in the Class of ${classOf()}</p><button class="d6-go" id="d6Next">${y.grade>=12?'SIGNING DAY →':'ON TO THE SUMMER →'}</button></div>`}
  else if(D.phase==='summer'){const sm=D.summer;const board=Object.values(D.rec.board).sort((a,b)=>b.interest-a.interest);const tr=mo().slice().sort((a,b)=>a.name.localeCompare(b.name));
    main=`<div class="d6-card d6-hero"><small>SUMMER BEFORE ${gradeName(y.grade+1).toUpperCase()} YEAR</small><h2>Make it count.</h2>
      <h4>AAU TEAM</h4><div class="d6-choices">${aauOptions().map(o=>`<button data-aau="${o.id}" class="${sm.aau===o.id?'on':''}" ${o.ok?'':'disabled'}>${esc(o.name)}<span>${esc(o.txt)}${o.ok?'':' (needs a bigger recruiting profile)'}</span></button>`).join('')}</div>
      <h4>CAMP</h4><div class="d6-chips"><button data-camp="skills" class="${sm.camp==='skills'?'on':''}">🏕️ Skills academy</button><button data-camp="rest" class="${sm.camp==='rest'?'on':''}">🏖️ Rest</button>${board.slice(0,6).map(x=>`<button data-camp="${esc(x.name)}" class="${sm.camp===x.name?'on':''}">🎓 ${esc(x.name)} camp</button>`).join('')}</div>
      <h4>TRAINING FOCUS</h4><div class="d6-chips">${Object.keys(GROUPS).map(k=>`<button data-sfocus="${k}" class="${sm.focus===k?'on':''}">${GROUPNAME[k]}</button>`).join('')}</div>
      <h4>TRANSFER (OPTIONAL)</h4><select id="d6Tr"><option value="">Stay at ${esc(p.schoolName)}</option>${tr.filter(t=>!eqid(t.id,p.schoolId)).map(t=>`<option value="${esc(t.id)}" ${eqid(sm.transfer,t.id)?'selected':''}>${esc(t.name)} (C${esc(t.class)} • ${Math.round(str(t.rating))})</option>`).join('')}</select>
      <div class="d6-row"><button class="d6-go" id="d6Summer" ${sm.aau&&sm.camp?'':'disabled'}>START ${gradeName(y.grade+1).toUpperCase()} YEAR →</button></div></div>`}
  else if(D.phase==='signing'){const offers=Object.values(D.rec.board).filter(x=>x.offer).sort((a,b)=>TIERS.indexOf(a.tier)-TIERS.indexOf(b.tier));const c=D.rec.committed;
    main=`<div class="d6-card d6-hero"><small>NATIONAL SIGNING DAY • ${fmtD(D.date)}</small><h2>${c?`Sign with ${esc(c)}?`:'Where are you headed?'}</h2>
      ${c?`<div class="d6-row"><button class="d6-go" data-sign="${esc(c)}">✍️ SIGN WITH ${esc(c.toUpperCase())}</button></div>`:''}
      ${offers.length?`<h4>YOUR OFFERS</h4><div class="d6-choices">${offers.map(x=>`<button data-sign="${esc(x.name)}">${esc(x.name)}<span>${COLLEGES[x.tier].label}</span></button>`).join('')}</div>`:'<p>No scholarship offers came through.</p>'}
      <h4>OTHER PATHS</h4><div class="d6-choices"><button data-path="juco">JUCO route<span>Play two years at ${esc(pick(COLLEGES.juco.list))} and try again</span></button><button data-path="walkon">Preferred walk-on<span>Earn a roster spot at a D1 school</span></button><button data-path="prep">Prep school year<span>One more year to develop</span></button></div></div>`}
  else if(D.phase==='done'){const h=D.history;main=`<div class="d6-card d6-hero d6-final"><small>CAREER COMPLETE • CLASS OF ${classOf()}</small><h2>✍️ ${esc(D.p.name)} — ${esc(D.rec.signed||'Undecided')}</h2><p>${esc(D.rec.how||COLLEGES[tierOf(D.rec.signed)]?.label||'')}</p>
      <div class="d6-stats"><div><b>${D.p.career.pts}</b><span>CAREER PTS</span></div><div><b>${D.p.career.reb}</b><span>REB</span></div><div><b>${D.p.career.ast}</b><span>AST</span></div><div><b>${ovr()}</b><span>FINAL OVR</span></div><div><b>${'★'.repeat(stars())}</b><span>${natRank()<=2000?'#'+natRank()+' NATL':'UNRANKED'}</span></div><div><b>${legacy()}</b><span>LEGACY</span></div></div>
      <div class="d6-awards">${D.awards.map(a=>`<span>${a.team?'🏆':'🏅'} ${esc(a.name)} <i>${a.season}-${String(a.season+1).slice(2)}</i></span>`).join('')||'<span>No awards</span>'}</div><button class="d6-sec" id="d6New">START A NEW CAREER</button></div>`}
  const s=y?.stats;const side=`<div class="d6-card"><h4>STATUS</h4><label>Energy ${Math.round(p.energy)}${bar(p.energy,100,p.energy<40?'low':'')}</label><label>Coach trust ${Math.round(y?.trust||0)}${bar(y?.trust||0)}</label><label>Team chemistry ${Math.round(y?.chem||0)}${bar(y?.chem||0)}</label><label>GPA <b class="${p.gpa<2.2?'d6-bad':''}">${p.gpa.toFixed(2)}</b></label><label>Followers <b>${p.followers.toLocaleString()}</b></label><label>Clutch <b>${Math.round(p.clutch)}</b></label></div>
   ${y&&D.phase!=='done'?`<div class="d6-card"><h4>${seasonLabel()} • ${y.team.w}-${y.team.l}</h4>${s.gp?`<p>${statLine(s)}</p><p class="d6-muted">${s.gp} GP • ${s.gs} GS • ${s.fga?Math.round(s.fgm/s.fga*100):0}% FG • ${s.tpa?Math.round(s.tpm/s.tpa*100):0}% 3PT</p>`:'<p class="d6-muted">No games yet.</p>'}</div>`:''}
   <div class="d6-card"><h4>RECRUITING</h4><p>${D.rec.committed?`🤝 Committed: <b>${esc(D.rec.committed)}</b>`:`${Object.values(D.rec.board).filter(x=>x.offer).length} offers • ${Object.keys(D.rec.board).length} schools interested`}</p><button class="d6-sec" data-tab="recruiting">OPEN RECRUITING</button></div>`;
  return`<div class="d6-grid"><div>${main}<div class="d6-card"><h4>LATEST</h4><div class="d6-log">${D.log.slice(0,14).map(l=>`<p class="${l.kind}">${esc(l.t)}</p>`).join('')}</div></div></div><div>${side}</div></div>`}
function momentUI(){const m=view.moment;return`<div class="d6-modal"><div class="d6-mbox"><small>⏱️ KEY MOMENT • ${esc(m.g.type.toUpperCase())} ${m.g.home?'vs':'@'} ${esc(m.g.opp.toUpperCase())}</small><h2>${esc(m.text)}</h2><div class="d6-choices">${m.opts.map((o,i)=>`<button data-mo="${i}">${esc(o.lab)}<span>${o.keys.join(' + ')} • ${Math.round(o.p*100)}% chance</span></button>`).join('')}</div></div></div>`}
function scheduleUI(){const y=D.year;if(!y)return'';return`<div class="d6-card"><h3>${seasonLabel()} ${esc(D.p.schoolName)} • ${y.level||'Tryouts'}</h3><div class="d6-table"><table><thead><tr><th>Date</th><th>Opponent</th><th>Type</th><th>Result</th><th>Your line</th><th></th></tr></thead><tbody>${y.games.map((g,i)=>`<tr class="${i===y.gi&&D.phase==='season'?'next':''}"><td>${fmtD(g.date)}</td><td>${g.home?'vs':'@'} ${esc(g.opp)}</td><td>${esc(g.type)}</td><td>${g.played?`<b class="${g.win?'d6-good':'d6-bad'}">${g.win?'W':'L'} ${g.us}-${g.them}</b>`:'—'}</td><td>${g.played?(g.box.dnp?esc(g.box.why||'DNP'):`${g.box.pts}p ${g.box.reb}r ${g.box.ast}a • ${g.box.min} min`):''}</td><td>${g.played?`<b class="d6-gr">${g.grade}</b>`:''}</td></tr>`).join('')}</tbody></table></div>${y.post?.district?`<h4>DISTRICT FIELD</h4><p class="d6-muted">${y.post.district.map(t=>`#${t.seed} ${esc(t.name)}`).join(' • ')}</p>`:''}</div>`}
function teamUI(){const y=D.year;if(!y)return'';const lv=['Varsity','JV','Freshman'];const me={id:'me',me:true,name:D.p.name,grade:y.grade,pos:D.p.pos,ovr:ovr(),level:y.level};const all=[...y.mates,me];
  return`<div class="d6-grid3">${lv.map(L=>{const r=all.filter(x=>(x.me?y.level:x.level)===L).sort((a,b)=>b.ovr-a.ovr);return`<div class="d6-card"><h3>${L} <em>${r.length}</em></h3>${y.level?'':'<p class="d6-muted">Rosters are set after tryouts.</p>'}${r.map((x,i)=>`<div class="d6-pl ${x.me?'me':''}"><b>${i+1}</b><span>${esc(x.name)}${x.me?' (YOU)':''}</span><em>${esc(x.pos)} • ${gradeName(x.grade).slice(0,2)}.</em><i>${x.ovr}</i></div>`).join('')}</div>`}).join('')}</div>`}
function playerUI(){const p=D.p;const pr=p.pot>=90?'Elite':p.pot>=84?'High':p.pot>=78?'Solid':'Limited';return`<div class="d6-grid"><div class="d6-card"><h3>ATTRIBUTES <em>${ovr()} OVR</em></h3><div class="d6-attrs">${A.map(k=>`<div><span>${k}</span>${bar(p.attrs[k],99,p.attrs[k]>=80?'hi':'')}<b>${Math.floor(p.attrs[k])}</b></div>`).join('')}</div></div>
  <div><div class="d6-card"><h3>PROFILE</h3><p>${esc(p.pos)} • ${ht(p.height)} • ${esc(p.arch)} • #${esc(p.num)}</p><p>Potential: <b>${pr}</b> <span class="d6-muted">(scouts' read)</span></p><p>Hometown school: ${esc(p.schoolName)}</p><p>Class of ${classOf()}</p></div>
   <div class="d6-card"><h3>OVR BY YEAR</h3>${D.history.length?D.history.map(h=>`<p>${h.season}-${String(h.season+1).slice(2)} (${gradeName(h.grade)}): <b>${h.ovr}</b> • ${'★'.repeat(h.stars)}</p>`).join(''):'<p class="d6-muted">Finish a season to see your growth.</p>'}</div></div></div>`}
function recruitUI(){const r=D.rec;const c=composite();const b=Object.values(r.board).sort((a,b)=>(b.offer-a.offer)||(TIERS.indexOf(a.tier)-TIERS.indexOf(b.tier))||(b.interest-a.interest));const visits=b.filter(x=>x.visited).length;const sr=Math.max(1,Math.round(natRank()/28));
  return`<div class="d6-grid"><div class="d6-card"><h3>RECRUITING BOARD</h3>${r.committed?`<p>🤝 Committed to <b>${esc(r.committed)}</b>${r.signed?' • ✍️ SIGNED':` <button class="d6-sec" id="d6Dec">DECOMMIT</button>${D.year?.grade===12&&!r.signed?` <button class="d6-go" data-sign="${esc(r.committed)}" data-early="1">SIGN EARLY (NLI)</button>`:''}`}</p>`:''}
   ${b.length?b.map(x=>`<div class="d6-col"><div><b>${esc(x.name)}</b><span>${COLLEGES[x.tier].label}${x.offer?' • <b class="d6-good">OFFERED</b>':''}${x.visited?' • visited':''}</span>${bar(x.interest,100,x.interest>=80?'hi':'')}</div><div class="d6-cb">${x.offer&&!eqid(r.committed,x.name)&&!r.signed?`<button class="d6-go" data-commit="${esc(x.name)}">COMMIT</button>`:''}${D.year?.grade===12&&!x.visited&&visits<5&&!r.signed?`<button class="d6-sec" data-visit="${esc(x.name)}">OFFICIAL VISIT</button>`:''}</div></div>`).join(''):'<p class="d6-muted">No colleges are following you yet. Play well, get on varsity and get exposure.</p>'}
   ${D.year?.grade===12?`<p class="d6-muted">Official visits used: ${visits}/5.</p>`:'<p class="d6-muted">Offers can start your sophomore year. Official visits open your senior year.</p>'}</div>
   <div><div class="d6-card"><h3>YOUR PROFILE</h3><div class="d6-stats"><div><b>${'★'.repeat(stars())}</b><span>RATING</span></div><div><b>${natRank()<=2000?'#'+natRank():'NR'}</b><span>NATIONAL</span></div><div><b>${natRank()<=2000?'#'+sr:'NR'}</b><span>MISSOURI</span></div><div><b>${c.toFixed(1)}</b><span>COMPOSITE</span></div></div><label>Exposure ${Math.round(r.exposure)}${bar(r.exposure)}</label><p class="d6-muted">Composite = your overall + varsity production + exposure (AAU, big wins) + awards. Each level of school has a bar you need to clear before they offer.</p>
   ${TIERS.slice().reverse().map(k=>`<p class="d6-tier ${c>=COLLEGES[k].min?'ok':''}">${c>=COLLEGES[k].min?'✅':'⬜'} ${COLLEGES[k].label} <em>${COLLEGES[k].min}+</em></p>`).join('')}</div></div></div>`}
function careerUI(){const h=D.history;const t=D.p.career;return`<div class="d6-card"><h3>CAREER</h3><div class="d6-stats"><div><b>${t.gp}</b><span>VARSITY GP</span></div><div><b>${t.pts}</b><span>PTS</span></div><div><b>${t.reb}</b><span>REB</span></div><div><b>${t.ast}</b><span>AST</span></div><div><b>${t.stl}</b><span>STL</span></div><div><b>${t.blk}</b><span>BLK</span></div></div>
  <div class="d6-table"><table><thead><tr><th>Season</th><th>Yr</th><th>Team</th><th>GP</th><th>PPG</th><th>RPG</th><th>APG</th><th>FG%</th><th>3P%</th><th>Record</th><th>Postseason</th></tr></thead><tbody>${h.map(x=>`<tr><td>${x.season}-${String(x.season+1).slice(2)}</td><td>${gradeName(x.grade).slice(0,2)}.</td><td>${esc(x.level)}${x.school!==D.p.schoolName?' • '+esc(x.school):''}</td><td>${x.gp}</td><td>${x.ppg}</td><td>${x.rpg}</td><td>${x.apg}</td><td>${x.fg}</td><td>${x.tp}</td><td>${x.record}</td><td>${esc(x.post)}</td></tr>`).join('')||'<tr><td colspan="11">Season in progress.</td></tr>'}</tbody></table></div></div>
  <div class="d6-card"><h3>TROPHY CASE</h3><div class="d6-awards">${D.awards.map(a=>`<span>${a.team?'🏆':'🏅'} ${esc(a.name)} <i>${a.season}-${String(a.season+1).slice(2)}</i></span>`).join('')||'<span>Empty — for now.</span>'}</div></div>
  <div class="d6-card"><h3>FULL LOG</h3><div class="d6-log">${D.log.map(l=>`<p class="${l.kind}">${esc(l.t)}</p>`).join('')}</div></div>`}
function wire(){const r=$('dyn360');$('d6Exit').onclick=exit;r.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render();r.scrollTop=0});
  r.querySelectorAll('[data-try]').forEach(b=>b.onclick=()=>tryout(+b.dataset.try));
  r.querySelectorAll('[data-prac]').forEach(b=>b.onclick=()=>{D.year.practice=b.dataset.prac;save();render()});r.querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>{D.year.act=b.dataset.act;save();render()});
  $('d6Play')&&($('d6Play').onclick=()=>playGame(false));$('d6Sim')&&($('d6Sim').onclick=simRest);
  r.querySelectorAll('[data-mo]').forEach(b=>b.onclick=()=>resolveMoment(+b.dataset.mo));
  $('d6Next')&&($('d6Next').onclick=toSummer);
  r.querySelectorAll('[data-aau]').forEach(b=>b.onclick=()=>{D.summer.aau=b.dataset.aau;render()});r.querySelectorAll('[data-camp]').forEach(b=>b.onclick=()=>{D.summer.camp=b.dataset.camp;render()});r.querySelectorAll('[data-sfocus]').forEach(b=>b.onclick=()=>{D.summer.focus=b.dataset.sfocus;render()});
  $('d6Tr')&&($('d6Tr').onchange=e=>{D.summer.transfer=e.target.value||null});$('d6Summer')&&($('d6Summer').onclick=finishSummer);
  r.querySelectorAll('[data-commit]').forEach(b=>b.onclick=()=>commitTo(b.dataset.commit));$('d6Dec')&&($('d6Dec').onclick=decommit);r.querySelectorAll('[data-visit]').forEach(b=>b.onclick=()=>visit(b.dataset.visit));
  r.querySelectorAll('[data-sign]').forEach(b=>b.onclick=()=>{if(confirm(`Sign your National Letter of Intent with ${b.dataset.sign}? This is final.`))sign(b.dataset.sign,b.dataset.early?'early signing period':'')});
  r.querySelectorAll('[data-path]').forEach(b=>b.onclick=()=>{const k=b.dataset.path;if(k==='juco')sign(pick(COLLEGES.juco.list),'JUCO route');else if(k==='walkon')sign(pick([...COLLEGES.low.list,...COLLEGES.mid.list]),'preferred walk-on');else sign('Prep school (post-grad year)','prep school')});
  $('d6New')&&($('d6New').onclick=()=>{if(!confirm('Start a brand-new player in this save? Your finished career stays in the log only.'))return;D=fresh();tab='home';save();render()})}
function exit(){save();$('dyn360')?.classList.add('hidden');$('sportsShell')?.classList.remove('hidden');document.body.classList.remove('rd-in-game');window.BM27V240?.renderPortal?.('dynasty')}
// ---------------- open / migrate ----------------
function migrate(old){const d=fresh();if(!old||!S)return d;const t=mo().find(x=>eqid(x.id,S.schoolId))||mo()[0];if(!t)return d;const pos=W[old.position]?old.position:'SG';
  d.p=newPlayer({name:old.name||'Prospect',num:23,pos,arch:ARCH[pos][0][0],height:Math.round((HEIGHT[pos][0]+HEIGHT[pos][1])/2),schoolId:t.id,points:{}});
  if(old.attrs)for(const k of A)if(Number.isFinite(+old.attrs[k]))d.p.attrs[k]=clamp(+old.attrs[k],30,95);const g=clamp(Number(old.grade)||9,9,12);d.p.gradYear=d.p.startSeason+(12-g)+1;
  D=d;D.date=dateISO(d.p.startSeason,8,15);log(`🔄 Your Road to Commitment career moved to the new Dynasty mode — ${gradeName(g)} year at ${t.name}.`,'big');if(old.committed)log(`(Old career: committed to ${old.committed}.)`);refreshBoard();startYear(g,d.p.startSeason,null);return D}
function open(s){S=s;try{if(typeof current!=='undefined'&&current!==s)current=s}catch{}
  D=s.dynasty360||null;if(!D){try{D=JSON.parse(localStorage.getItem('bm27_dynasty360_'+s.id)||'null')}catch{D=null}}
  if(!D){const old=s.dynastyPlayer&&s.dynastyPlayer.attrs?s.dynastyPlayer:null;D=old&&old.phase&&old.phase!=='graduated'?migrate(old):fresh()}
  tab='home';view={};let r=$('dyn360');if(!r){r=document.createElement('section');r.id='dyn360';document.body.appendChild(r)}
  $('dyn249')?.classList.add('hidden');$('sportsShell')?.classList.add('hidden');$('rdModePortal')?.classList.add('hidden');$('launcher')?.classList.add('hidden');r.classList.remove('hidden');document.body.classList.add('rd-in-game');save();render();r.scrollTop=0}
window.BM27Dynasty249={open};window.BM27Dynasty360={open,state:()=>D,play:()=>playGame(true),simRest,tryout,toSummer,finishSummer,commitTo,sign,composite,_d:()=>D};
})();
