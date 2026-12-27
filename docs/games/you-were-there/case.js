/* ---------- the case ---------- */
const TR={celeste:['rose','hard','left'],julian:['smoke','soft','left'],imani:['soap','hard','left'],rosa:['soap','soft','right'],theo:['rose','soft','right'],magnus:['smoke','hard','right']};
const LOOK={
 celeste:'Rose perfume, expensive and a lot of it. Heels that click on every board. She lights the candle with her left hand.',
 julian:'His jacket reeks of cigar smoke. Rubber-soled tennis shoes under a dinner suit, silent on the floor. He deals cards left-handed.',
 imani:'Clean hands and a strong smell of carbolic soap. Steel-tipped walking shoes that ring on stone. Her watch is on her right wrist, so she writes with her left.',
 rosa:'She smells of kitchen soap. Felt slippers that make no sound at all. She holds the ladle in her right hand.',
 theo:'Rose hair oil, enough to turn heads. Canvas shoes, no sound when he walks. Ink stains on the fingers of his right hand.',
 magnus:'Pipe smoke clings to his beard. Hard leather heels that crack like a judge’s gavel. He signs things with his right hand.'};
const SC={rose:'roses',smoke:'tobacco smoke',soap:'strong soap'};
const WP={
 candle:{n:'Silver candlestick',k:'blunt',t:'a flake of white candle wax'},pend:{n:'Clock pendulum',k:'blunt',t:'a smear of clock oil'},poker:{n:'Fire poker',k:'blunt',t:'a dusting of soot'},
 ice:{n:'Ice pick',k:'sharp',t:'a sticky spot of lemon juice'},knife:{n:'Pruning knife',k:'sharp',t:'a crumb of potting soil'},pin:{n:'Steel hatpin',k:'sharp',t:'a trace of face powder'}};
const RT={door:'Through the door, with the spare key',window:'In from the garden, by the window',passage:'Through the hidden passage'};
const AL={
 celeste:{say:'“Upstairs in the bedroom, hunting for candles. It was black as tar up there.”',where:'bedroom',ok:'The candle drawer is wide open and one candle is burned a third of the way down. That is about six minutes of light. Someone really did stand here.',no:'Celeste says she got a candle from here. The drawer is stuck shut with old varnish, and every candle inside is brand new.'},
 julian:{say:'“In the library, on the telephone with a friend. Ask the operator.”',where:'library',ok:'You ring the operator. She has a call from this line starting 9:38 and ending 9:47. The caller never stopped talking.',no:'You ring the operator. She has a call from this line starting 9:38. The caller hung up at 9:39, before the lights went out.'},
 imani:{say:'“In the conservatory, getting some air. I never left it.”',where:'conservatory',ok:'The recording thermometer draws a line all night. The temperature dips once at 9:38, when the door opened, and then stays flat until 9:50.',no:'The recording thermometer draws a line all night. The temperature dips at 9:38, and dips again at 9:41. Someone went out in the dark.'},
 rosa:{say:'“In my kitchen, stirring the sauce. You leave that sauce, you lose that sauce.”',where:'kitchen',ok:'The sauce is smooth as silk. It would have caught within a minute if nobody was stirring it.',no:'The sauce is burned solid to the bottom of the pan. Nobody stirred it for a good long while.'},
 theo:{say:'“I stayed at the dinner table and kept writing in my notebook. In the dark, yes. Habit.”',where:'dining',ok:'Theo’s notebook. At 9:40 the neat lines turn into a huge, crooked scrawl that runs on for two pages. He really was writing blind.',no:'Theo’s notebook. The last neat line is marked 9:39. After that there is nothing. No scrawl, not even a dot.'},
 magnus:{say:'“At the fuse box in the foyer, trying to get the lights back. You’re welcome.”',where:'foyer',ok:'Six burned matches lie under the fuse box and there are fresh thumbprints in the dust. Somebody worked hard at this in the dark.',no:'An unbroken cobweb stretches right across the fuse box door. Nobody has opened this tonight.'}};
const SE={
 celeste:{it:'two steamer tickets, one way, hidden in a packed suitcase',ask:'“Yes, I was leaving him. Tomorrow. Edmund found out, and swore I’d go without a penny.”',alt:'“All right! I was hiding my suitcase before Edmund could see it. I was leaving him, not killing him.”',why:'Edmund had found the tickets, and he was going to leave her with nothing.'},
 julian:{it:'a stack of gambling debts folded inside a book',ask:'“I owe some very unfriendly people. Edmund said he’d pay. Then tonight he said he wouldn’t.”',alt:'“Fine. I was in the dining room pocketing the silver spoons. I’m a thief and a disgrace, but that’s all.”',why:'Edmund had refused to pay his debts, and the people he owed were coming.'},
 imani:{it:'a half-burned letter about a patient who died',ask:'“A patient died, years ago. My mistake. Edmund kept the proof and never let me forget it.”',alt:'“I went to the kitchen to burn a letter in the stove. An old mistake of mine. I’m not proud of it.”',why:'Edmund had been blackmailing her for years over a patient who died.'},
 rosa:{it:'a birth certificate naming Edmund as Rosa’s father',ask:'“He was my father. Eleven years I cooked his dinner, and he never once said it out loud.”',alt:'“I was upstairs looking for a paper with my name on it. He was my father. I wanted the proof, that’s all.”',why:'Edmund was her father, and tonight he told her he would never admit it.'},
 theo:{it:'a newspaper press card hidden under a chair cushion',ask:'“I’m no biographer. I’m a reporter. His clocks were built by children, and I was going to print it.”',alt:'“I was photographing his account books. I’m a reporter, not a biographer. And definitely not a murderer.”',why:'Edmund had caught him, and was about to destroy the story and Theo along with it.'},
 magnus:{it:'two different versions of Edmund’s will',ask:'“A clerical matter. All right, I borrowed from the estate. I fully intended to put it back.”',alt:'“I was swapping a page of the will. A crime, certainly. But a paperwork crime.”',why:'He had been stealing from the estate, and Edmund was going to the police in the morning.'}};
const ED={celeste:'“He built four thousand clocks and never once came to dinner on time.”',julian:'“My big brother. He counted everything. Minutes, pennies, favours.”',imani:'“He had a strong heart. I checked it on Tuesday. So this was no natural death, Detective.”',rosa:'“He liked his eggs soft and his people scared.”',theo:'“A great man, on paper. I’ve seen the paper.”',magnus:'“A client of thirty years. He invited you tonight himself, you know. He said he needed a detective at the table.”'};
const GO={celeste:'“Ask Magnus what he carries in that briefcase in the foyer. He never lets go of it.”',julian:'“Our cook was poking around in Celeste’s jewellery box last week. Just saying.”',imani:'“Julian hides things inside library books. He’s done it since he was a boy.”',rosa:'“The doctor was at my stove tonight. She doesn’t even cook.”',theo:'“There’s a suitcase behind the ferns in the conservatory. And honestly? I’d ask about you, Detective. You were there too.”',magnus:'“That young writer keeps fiddling with his chair cushion. Nobody is that uncomfortable.”'};
const cap=s=>s[0].toUpperCase()+s.slice(1);
const mul=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const DF=[{n:'Rookie',d:'One innocent guest is lying. Plenty of time.',c:5,l:1,s:15},{n:'Detective',d:'Two innocent guests are lying. You can’t check everything before dawn.',c:10,l:2,s:25},{n:'Legend',d:'Three innocent guests are lying, and half of them already blame you.',c:12,l:3,s:40}];
let S=null,pref={skin:1,coat:0,name:'',df:0,solved:0,played:0,best:0};
const K='ywt1';
function load(){try{const d=JSON.parse(localStorage.getItem(K)||'{}');Object.assign(pref,d.pref);S=d.S||null}catch(e){}}
function save(){try{localStorage.setItem(K,JSON.stringify({pref,S}))}catch(e){}}
function deal(seed,df){
 const R=mul(seed),pick=a=>a[Math.floor(R()*a.length)],shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const k=pick(IDS),w=pick(Object.keys(WP)),rt=pick(Object.keys(RT)),oth=shuf(IDS.filter(i=>i!==k)),liars=oth.slice(0,DF[df].l);
 const dec=pick(Object.keys(WP).filter(i=>WP[i].k!==WP[w].k)),fr=Object.keys(RT).filter(i=>i!==rt);
 const RX={door:'“The spare study key never left its hook tonight. I saw it there myself, before and after.”',window:'“That study window? Painted shut since the spring. Nobody is getting in that way.”',passage:'“People talk about a secret passage. If there is one, it hasn’t been opened in twenty years. Look at the dust.”'};
 const same=Object.keys(WP).filter(i=>i!==w&&i!==dec);
 const hints=shuf([RX[fr[0]],RX[fr[1]],`“I’d forget the ${WP[same[0]].n.toLowerCase()}. I was looking right at it when the lights came back.”`,`“It wasn’t the ${WP[dec].n.toLowerCase()}. That was cleaned this afternoon, I saw it done.”`,`“I’d forget the ${WP[same[1]].n.toLowerCase()}. It hasn’t been moved all day.”`]);
 return{seed,df,k,w,rt,liars,dec,hints,h:0,time:1320,sus:DF[df].s,room:'study',x:300,f:{},sen:{},ask:{},st:{},mark:{},heard:[],ev:{}}}
const lies=i=>i===S.k||S.liars.includes(i);
