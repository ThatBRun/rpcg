(()=>{var tn={music_chase:[.35,38.24474],music_menu:[.35,50.87633],music_stealth1:[.35,37.27308],music_stealth2:[.35,33.45345],music_stealth3:[.35,40.35],music_home:[.35,49.58077],music_drama:[.35,62.28549]};var Br=class i{constructor(t){this.s=t.map(e=>({t:e[0],x0:e[1],y0:e[2],z0:e[3],x1:e[4],y1:e[5],z1:e[6],p:e[0]===2?e.slice(7):null,on:!0,q:0})),this.g=new Map,this.stamp=0,this.dyn=[],this.tmp=[];for(let e of this.s){e.t===1&&(e.cx=(e.x0+e.x1)/2,e.cy=(e.y0+e.y1)/2,e.r=(e.x1-e.x0)/2);for(let n=Math.floor(e.x0/420);n<=Math.floor(e.x1/420);n++)for(let s=Math.floor(e.y0/420);s<=Math.floor(e.y1/420);s++){let r=n*8192+s,a=this.g.get(r);a||this.g.set(r,a=[]),a.push(e)}}}add(t){return t.t=0,t.on=!0,t.q=0,this.dyn.push(t),t}near(t,e,n,s){let r=this.tmp;r.length=0;let a=++this.stamp;for(let o=Math.floor(t/420);o<=Math.floor(n/420);o++)for(let l=Math.floor(e/420);l<=Math.floor(s/420);l++){let c=this.g.get(o*8192+l);if(c)for(let h of c)h.q!==a&&(h.q=a,h.x1>=t&&h.x0<=n&&h.y1>=e&&h.y0<=s&&r.push(h))}for(let o of this.dyn)o.on&&o.x1>=t&&o.x0<=n&&o.y1>=e&&o.y0<=s&&r.push(o);return r}static circle(t,e,n,s){if(t.t===1)return(e-t.cx)**2+(n-t.cy)**2<(s+t.r)**2;let r=e-Math.max(t.x0,Math.min(t.x1,e)),a=n-Math.max(t.y0,Math.min(t.y1,n));return r*r+a*a<s*s}static top(t,e,n){if(t.t!==2)return t.z1;let s=t.p;return s[2]-((Math.max(t.x0,Math.min(t.x1,e))-s[0])*s[3]+(Math.max(t.y0,Math.min(t.y1,n))-s[1])*s[4])/s[5]}floor(t,e,n,s,r){let a=-1e9,o=null;for(let l of this.near(t-n,e-n,t+n,e+n)){if(l.t===2){if(t<l.x0||t>l.x1||e<l.y0||e>l.y1)continue;let c=l.p,h=i.top(l,t,e);if(h<l.z0+40)continue;h<=s&&h>=r&&h>a&&(a=h,o=l);continue}l.z1<=s&&l.z1>=r&&l.z1>a&&i.circle(l,t,e,n)&&(a=l.z1,o=l)}return o?{z:a,b:o}:null}ceil(t,e,n,s){let r=1e9;for(let a of this.near(t-n,e-n,t+n,e+n))a.t!==2&&a.z0>=s&&a.z0<r&&i.circle(a,t,e,n)&&(r=a.z0);return r}room(t,e,n,s,r){for(let a of this.near(t-n,e-n,t+n,e+n))if(a.t!==2?a.z1>s&&a.z0<r&&i.circle(a,t,e,n):t>a.x0&&t<a.x1&&e>a.y0&&e<a.y1&&i.top(a,t,e)>s+5)return!1;return!0}push(t,e,n,s){let r=null;for(let a=0;a<3;a++){let o=!1;for(let l of this.near(t.x-e,t.y-e,t.x+e,t.y+e)){if(l.t===2||l.z1<=n||l.z0>=s)continue;let c,h,u;if(l.t===1){c=t.x-l.cx,h=t.y-l.cy;let d=Math.hypot(c,h)||1;if(u=e+l.r-d,c/=d,h/=d,u<=0)continue}else{let d=Math.max(l.x0,Math.min(l.x1,t.x)),m=Math.max(l.y0,Math.min(l.y1,t.y));c=t.x-d,h=t.y-m;let p=Math.hypot(c,h);if(p>=e)continue;if(p>1e-4)c/=p,h/=p,u=e-p;else{let _=[t.x-l.x0,l.x1-t.x,t.y-l.y0,l.y1-t.y],f=0;for(let g=1;g<4;g++)_[g]<_[f]&&(f=g);c=f===0?-1:f===1?1:0,h=f===2?-1:f===3?1:0,u=_[f]+e}}t.x+=c*(u+.01),t.y+=h*(u+.01),o=!0,r=r||[],r.push(c,h)}if(!o)break}return r}ray(t,e,n,s,r,a,o){let l=s-t,c=r-e,h=a-n,u=1,d=null,m=null;for(let p of this.near(Math.min(t,s),Math.min(e,r),Math.max(t,s),Math.max(e,r))){if(p===o)continue;if(p.t===2){let T=p.p,S=(x,b,C)=>(x-T[0])*T[3]+(b-T[1])*T[4]+(C-T[2])*T[5],E=S(t,e,n),w=S(s,r,a);if(E>0&&w<0){let x=E/(E-w),b=t+l*x,C=e+c*x;x<u&&b>=p.x0&&b<=p.x1&&C>=p.y0&&C<=p.y1&&(u=x,d=[T[3],T[4],T[5]],m=p)}continue}if(p.t===1){let T=t-p.cx,S=e-p.cy,E=l*l+c*c,w=T*l+S*c,x=T*T+S*S-p.r*p.r;if(E>1e-6){let b=w*w-E*x;if(b>0){let C=(-w-Math.sqrt(b))/E,A=n+h*C;if(C>0&&C<u&&A>p.z0&&A<p.z1){u=C;let N=T+l*C,D=S+c*C,P=Math.hypot(N,D);d=[N/P,D/P,0],m=p}}}if(h<0&&n>p.z1){let b=(p.z1-n)/h;b>0&&b<u&&(T+l*b)**2+(S+c*b)**2<p.r*p.r&&(u=b,d=[0,0,1],m=p)}continue}let _=0,f=u,g=-1,M=!1;for(let T=0;T<3;T++){let S=T===0?t:T===1?e:n,E=T===0?l:T===1?c:h,w=T===0?p.x0:T===1?p.y0:p.z0,x=T===0?p.x1:T===1?p.y1:p.z1;if(Math.abs(E)<1e-9){if(S<w||S>x){M=!0;break}continue}let b=(w-S)/E,C=(x-S)/E;if(b>C){let A=b;b=C,C=A}if(b>_&&(_=b,g=T),C<f&&(f=C),_>f){M=!0;break}}if(!M){if(g<0){f>0&&(u=0,d=[0,0,0],m=p);continue}_<u&&(u=_,d=[g===0?-Math.sign(l):0,g===1?-Math.sign(c):0,g===2?-Math.sign(h):0],m=p)}}return d?{t:u,n:d,b:m}:null}},ae=(i,t,e)=>i<t?t:i>e?e:i,ce=(i,t,e)=>i+(t-i)*e,cl=(i,t,e)=>(e=ae((e-i)/(t-i),0,1),e*e*(3-2*e));function ti(i,t,e,n,s){let r=2/Math.max(n,.01),a=i[t]-e,o=t+"V",l=(i[o]+r*a)*s,c=Math.exp(-r*s);i[o]=(i[o]-r*l)*c,i[t]=e+(a+l)*c}var _t={walk:450,sprint:750,crouch:250,rate:900,acc:1800,stop:1400,airStop:400,jump:500,g:1176,coyote:.12,buffer:.12,R:34,H:192,CH:110,slide0:950,slideMin:550,slideEnd:300,slideSlow:600,slideMax:1400,wjUp:560,wjAway:550,wallReach:40,ledgeMin:90,ledgeMax:225,ledgeReach:45,hang:175,climb:.6,step:45},kr=class{constructor(t){this.w=t,this.x=this.y=this.z=0,this.vx=this.vy=this.vz=0,this.yaw=this.pitch=0,this.st="normal",this.ground=!1,this.was=!0,this.crouched=!1,this.sprinting=!1,this.max=_t.walk,this.maxC=_t.crouch,this.air=0,this.coy=!1,this.buf=0,this.fallV=0,this.grabCd=0,this.lock=0,this.lastN=[0,0],this.base=null,this.n=[0,0,1],this.cam={drop:0,dropV:0,dip:0,dipV:0,step:0,stepV:0,fov:0,fovV:0,tilt:0,tiltV:0,hx:0,hxV:0,hy:0,hyV:0,hz:0,hzV:0},this.lastFeet=0,this.wasG2=!1,this.ev=[],this.bob=0}get h(){return this.crouched?_t.CH:_t.H}get cz(){return this.z+this.h/2}get speed(){return Math.hypot(this.vx,this.vy)}place(t,e,n,s){this.x=t,this.y=e,this.z=n,this.vx=this.vy=this.vz=0,this.yaw=s,this.pitch=0,this.st="normal",this.ground=!1,this.was=!1,this.fallV=0,this.coy=!1,this.base=null,this.cam.step=0,this.lock=0,this.grabCd=0}eye(){let t=this.cam;return this.z+162-t.drop-t.dip-t.step}tick(t,e){this.grabCd=Math.max(0,this.grabCd-e),this.lock>0&&(this.lock-=e,this.ground&&(this.lock=0));let n=Math.cos(this.yaw),s=Math.sin(this.yaw),r=n*t.my-s*t.mx,a=s*t.my+n*t.mx,o=Math.min(1,Math.hypot(r,a));if(o>.001){let l=Math.hypot(r,a);r/=l,a/=l}else r=a=o=0;this.ax=r,this.ay=a,this.mag=o,this.st==="hang"?this.hang(t,e):this.st==="climb"?this.climb(e):this.move(t,e,r,a,o,n,s),this.camera(e)}move(t,e,n,s,r,a,o){let l=this.st==="slide",c=this.w,h=!1;if(t.jumpP&&this.ground&&!l&&!this.crouched?(this.vz=_t.jump,this.ground=!1,this.base=null,this.coy=!1,this.ev.push("jump"),h=!0,this.air=0):t.jumpP&&this.ground&&!l&&this.crouched&&c.room(this.x,this.y,_t.R-1,this.z+3,this.z+_t.H)&&(this.crouched=!1,this.vz=_t.jump,this.ground=!1,this.base=null,this.coy=!1,this.ev.push("jump"),h=!0,this.air=0),this.ground&&!l){let u=n*a+s*o>.3;this.sprinting=t.sprint&&u&&!t.crouch&&!this.crouched;let d=(m,p,_)=>m<p?Math.min(p,m+_):Math.max(p,m-_);if(this.max=d(this.max,this.sprinting?_t.sprint:_t.walk,_t.rate*e),this.maxC=d(this.maxC,_t.crouch,_t.rate*e),t.crouchP&&this.speed>=_t.slideMin){let m=this.speed;this.sd=[this.vx/m,this.vy/m],this.ss=m,this.boost=m<_t.slide0,this.sprinting=!1,this.crouched=!0,this.st="slide",this.ev.push("slide")}}if(this.st==="slide")this.slide(t,e,n,s,l);else{let u=(this.crouched?this.maxC:this.max)*r,d=this.speed;if(this.ground){if(r===0||d>u*1.01){let m=(3*d+_t.stop)*e,p=d>0?Math.max(r?Math.min(u,d):0,d-m)/d:0;this.vx*=p,this.vy*=p}if(r){let m=this.speed,p=Math.min(e*6,1);this.vx-=(this.vx-n*m)*p,this.vy-=(this.vy-s*m)*p;let _=Math.max(u,this.speed);this.vx+=n*_t.acc*e,this.vy+=s*_t.acc*e;let f=this.speed;f>_&&(this.vx*=_/f,this.vy*=_/f)}}else if(!h){let m=this.lock>0?.05:.5,p=this.lock>0?0:_t.airStop;if(r){let _=Math.max(this.max*r,d);this.vx+=n*_t.acc*m*e,this.vy+=s*_t.acc*m*e;let f=this.speed;f>_&&(this.vx*=_/f,this.vy*=_/f)}else if(d>0){let _=Math.max(0,d-p*e)/d;this.vx*=_,this.vy*=_}}}if(this.travel(e,t),this.st==="slide"){this.was=this.ground;return}if(this.ground){if(this.air=0,this.lastN=[0,0],!this.was&&(this.cam.dipV+=ae(this.fallV*.4,0,450),this.ev.push(["land",this.fallV]),this.buf>0&&!this.crouched)){this.buf=0,this.vz=_t.jump,this.ground=!1,this.base=null,this.coy=!1,this.was=!1,this.ev.push("jump");return}this.fallV=0,this.buf=0}else if(this.was&&(this.coy=this.vz<=0,this.air=0),this.air+=e,this.fallV=Math.max(0,-this.vz),this.buf=Math.max(0,this.buf-e),t.jumpP&&!h)this.coy&&this.air<=_t.coyote?(this.coy=!1,this.vz=_t.jump,this.ev.push("jump")):this.wallJump()||(this.buf=_t.buffer);else if(!t.crouch&&this.grab(a,o)){this.was=!1;return}t.crouch?this.crouched||(this.ground||(this.z+=(_t.H-_t.CH)/2),this.crouched=!0):this.crouched&&c.room(this.x,this.y,_t.R-1,this.z+3,this.z+_t.H)&&(this.crouched=!1),this.was=this.ground}slide(t,e,n,s,r){let a=()=>{this.maxC=Math.max(_t.crouch,this.ss),this.max=Math.max(_t.sprint,this.ss),this.st="normal",this.ev.push("slideEnd")};if(!this.ground){a(),this.coy=!0,this.air=0;return}if(r&&this.speed<this.ss*.5){a();return}if(t.jumpP&&this.w.room(this.x,this.y,_t.R-1,this.z+3,this.z+_t.H)){let c=Math.min(this.ss,_t.slide0);a(),this.crouched=!1,this.vx=this.sd[0]*c,this.vy=this.sd[1]*c,this.vz=_t.jump,this.ground=!1,this.base=null,this.coy=!1,this.was=!1,this.ev.push("jump");return}if(!t.crouch){a();return}let o=this.n,l=(o[0]*this.sd[0]+o[1]*this.sd[1])*o[2];if(this.boost?(this.ss+=1400*e,this.boost=this.ss<_t.slide0):this.ss+=(l*_t.g*1.5-_t.slideSlow)*e,this.ss=Math.min(this.ss,_t.slideMax),this.ss<_t.slideEnd){a();return}if(this.mag>.1&&n*this.sd[0]+s*this.sd[1]>0){let c=this.sd[0]*s-this.sd[1]*n,h=Math.min(Math.abs(Math.asin(ae(c,-1,1))),.785*e)*Math.sign(c),[u,d]=this.sd;this.sd=[u*Math.cos(h)-d*Math.sin(h),u*Math.sin(h)+d*Math.cos(h)]}this.vx=this.sd[0]*this.ss,this.vy=this.sd[1]*this.ss}travel(t){let e=this.w,n=_t.R;this.base&&this.base.vel&&(this.x+=this.base.vel[0],this.y+=this.base.vel[1],this.ground&&(this.z+=this.base.vel[2]));let s=t,r=this.speed,a=Math.max(1,Math.ceil(r*t/14)),o=t/a;for(let l=0;l<a;l++){let c=this.x,h=this.y;this.x+=this.vx*o,this.y+=this.vy*o;let u=this.ground?_t.step:14,d=e.push(this,n,this.z+u,this.z+this.h-1);if(d)for(let m=0;m<d.length;m+=2){let p=this.vx*d[m]+this.vy*d[m+1];p<0&&(this.vx-=d[m]*p,this.vy-=d[m+1]*p)}if(this.ground){let m=e.floor(this.x,this.y,20,this.z+_t.step,this.z-_t.step);m&&m.z>this.z+2&&!e.room(this.x,this.y,n-2,m.z+_t.step,m.z+this.h-1)?(this.x=c,this.y=h):m?(this.z=m.z,this.set(m)):this.crouched&&this.st!=="slide"&&e.room(this.x,this.y,n-1,this.z+3,this.z+_t.H)?(this.x=c,this.y=h,this.vx=this.vy=0):(this.ground=!1,this.vz=0,this.base=null)}}if(!this.ground){this.vz-=_t.g*t;let l=this.z+this.vz*t;if(this.vz>0){let c=e.ceil(this.x,this.y,n*.8,this.z+this.h-20);l+this.h>c-1&&(l=Math.max(this.z,c-1-this.h),this.vz=0)}else{let c=e.floor(this.x,this.y,20,this.z+14,l);c&&e.room(this.x,this.y,20,c.z+15,c.z+this.h-1)&&(l=c.z,this.set(c),this.ground=!0,this.vz=0)}this.z=l}}set(t){this.base=t.b,this.n=t.b.t===2?t.b.p.slice(3):[0,0,1]}wallJump(){let t=this.w,e=this.cz,n=_t.R+_t.wallReach,s=null;for(let l=0;l<12;l++){let c=this.yaw+l*Math.PI/6,h=t.ray(this.x,this.y,e,this.x+Math.cos(c)*n,this.y+Math.sin(c)*n,e);h&&Math.abs(h.n[2])<.2&&(h.n[0]||h.n[1])&&(!s||h.t<s.t)&&(s=h)}if(!s)return!1;let[r,a]=s.n;if(r*this.lastN[0]+a*this.lastN[1]>.9)return!1;this.lastN=[r,a],this.coy=!1,this.grabCd=.2,this.buf=0,this.max=Math.max(_t.sprint,_t.wjAway),this.lock=.35;let o=this.vx*r+this.vy*a;return this.vx=(this.vx-r*o)*.7+r*_t.wjAway,this.vy=(this.vy-a*o)*.7+a*_t.wjAway,this.vz=_t.wjUp,this.ev.push("walljump"),!0}grab(t,e){if(this.grabCd>0||this.crouched||this.vz>100)return!1;let n=this.w,s=_t.R,r=this.z,a=r+_t.ledgeMin-10,o=s+_t.ledgeReach,l=n.ray(this.x,this.y,a,this.x+t*o,this.y+e*o,a);if(!l||Math.abs(l.n[2])>.2||l.t===0)return!1;let[c,h]=l.n;if(-(t*c+e*h)<.5)return!1;let u=this.x+t*o*l.t,d=this.y+e*o*l.t,m=u-c*15,p=d-h*15,_=n.ray(m,p,r+_t.ledgeMax,m,p,r+_t.ledgeMin);if(!_||_.t===0||_.n[2]<.7)return!1;let f=r+_t.ledgeMax+(_t.ledgeMin-_t.ledgeMax)*_.t,g=u+c*(s+3),M=d+h*(s+3),T=u-c*(s+8),S=d-h*(s+8);if(!n.room(T,S,s-1,f+4,f+_t.H)||!n.room(g,M,s-1,f+4,f+_t.H))return!1;let E=f-_t.hang;return n.room(g,M,s-1,E+1,E+_t.H-1)||(E=r),this.hp=[g,M,E],this.ce=[T,S,f+3],this.ledge=[u,d,f,c,h],this.hv={x:this.x,xV:this.vx,y:this.y,yV:this.vy,z:this.z,zV:this.vz},this.sprinting=!1,this.buf=0,this.fallV=0,this.lastN=[0,0],this.vx=this.vy=this.vz=0,this.st="hang",this.hangT=0,this.ev.push("grab"),!0}hang(t,e){let n=this.hv;ti(n,"x",this.hp[0],.12,e),ti(n,"y",this.hp[1],.12,e),ti(n,"z",this.hp[2],.12,e),this.x=n.x,this.y=n.y,this.z=n.z,this.hangT+=e;let s=this.mag>.5&&-(this.ax*this.ledge[3]+this.ay*this.ledge[4])>.5;t.jumpP||t.autoClimb&&s&&this.hangT>.22?(this.cs=[this.x,this.y,this.z],this.ca=0,this.st="climb",this.ev.push("climb")):t.crouchP&&(this.grabCd=.5,this.coy=!1,this.was=!1,this.ground=!1,this.st="normal")}climb(t){this.ca=Math.min(1,this.ca+t/(this.climbT||_t.climb));let e=cl(0,.75,this.ca),n=cl(.45,1,this.ca),s=this.cs,r=this.ce;if(this.x=ce(s[0],r[0],n),this.y=ce(s[1],r[1],n),this.z=ce(s[2],r[2],e),this.ca>=1){this.was=!0,this.coy=!1,this.ground=!0,this.base=null,this.vz=0;let a=-this.ledge[3],o=-this.ledge[4];this.ax*a+this.ay*o>.3&&(this.vx=a*_t.walk*.6,this.vy=o*_t.walk*.6),this.st="normal"}}camera(t){let e=this.cam;if(ti(e,"drop",this.crouched?70:0,.14,t),ti(e,"dip",0,.16,t),this.ground&&this.wasG2){let n=this.z-this.lastFeet;Math.abs(n)>this.speed*t*1.1+2&&(e.step=ae(e.step+n,-60,60))}this.lastFeet=this.z,this.wasG2=this.ground,ti(e,"step",0,.1,t),ti(e,"fov",this.sprinting||this.st==="slide"?1:0,.25,t),ti(e,"tilt",this.st==="slide"?1:0,.2,t)}};var Mn=i=>"$"+Math.round(i).toLocaleString("en-US"),zn=Math.PI/180,Cd=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1],i[2]-t[2]),qs=Math.random;function Id(i,t,e,n){let s=[t[0]-i[0],t[1]-i[1],t[2]-i[2]],r=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],a=[i[0]-e[0],i[1]-e[1],i[2]-e[2]],o=(f,g)=>f[0]*g[0]+f[1]*g[1]+f[2]*g[2],l=o(s,s),c=o(r,r),h=o(r,a),u=o(s,a),d=o(s,r),m=l*c-d*d,p=m>1e-6?ae((d*h-u*c)/m,0,1):0,_=(d*p+h)/c;return _<0?(_=0,p=ae(-u/l,0,1)):_>1&&(_=1,p=ae((d-u)/l,0,1)),Math.hypot(i[0]+s[0]*p-e[0]-r[0]*_,i[1]+s[1]*p-e[1]-r[1]*_,i[2]+s[2]*p-e[2]-r[2]*_)}var ts=class{constructor(t,e,n={}){this.lv=t,this.index=e,this.touch=!!n.touch,this.test=!!n.test,this.out=n.out||{},this.up=n.up||{},this.home=!!n.home;let s=n.carry||{};this.w=new Br(t.solids),this.p=new kr(this.w),this.time=0,this.phase="playing",this.heat=0,this.seen=0,this.hasPrize=!1,this.escapeLeft=0,this.loot=0,this.lootTotal=0,this.spottedN=0,this.caughtN=0,this.trips=0,this.falls=0,this.run=0,this.keys=new Set,this.msg="",this.who="",this.msgLeft=0,this.intro=5,this.chased=!1,this.focus=null,this.use=0,this.latch=!1,this.lastTrip=-10,this.why="",this.fade=0,this.stepD=0,this.took=[],this.items=[],this.guards=[],this.cams=[],this.lasers=[],this.movers=[],this.zones=[];for(let r of t.ents){let a=r.p.slice(),o=r.yaw*zn;if(r.cls==="PlayerStart")this.start=[a[0],a[1],a[2]-100,o];else if(r.cls==="Director")this.escape=(r._escape_time||90)*(this.up.scanner?1.25:1);else if(r.cls==="Loot"){let l={k:"loot",p:a,yaw:o,name:r._loot_name,value:r._value||0,prize:!!r._prize,key:r._key_id,shape:r._shape,tape:r._tape||0,hold:(r._prize?1.2:0)*(this.up.hands?.5:1)};l.prize&&(this.prizeHere=!0),this.items.push(l),l.key||(this.lootTotal+=l.value)}else if(r.cls==="Door"){let l=r._size,c={k:"door",p:a,size:l,key:r._key_id,sealed:!!r._opens_with_prize,open:!1,slide:0,hold:0};c.b=this.w.add({x0:a[0]-l[0]/2,x1:a[0]+l[0]/2,y0:a[1]-l[1]/2,y1:a[1]+l[1]/2,z0:a[2]-l[2]/2,z1:a[2]+l[2]/2}),this.items.push(c)}else if(r.cls==="Switch")this.items.push({k:"switch",p:a,yaw:o,group:r._group,used:!1,hold:this.up.hands?.3:.8});else if(r.cls==="Guard")this.guards.push({home:[a[0],a[1],a[2]-98,o],x:a[0],y:a[1],z:a[2]-98,yaw:o,vx:0,vy:0,patrol:r._patrol,view:r._view_distance||1300,half:32,mode:"patrol",sus:0,i:0,dir:1,wait:0,lost:0,stuck:0,step:0,side:1,goal:null,sp:0,walk:0});else if(r.cls==="Camera")this.cams.push({p:a,yaw:o,sweep:(r._sweep_angle||45)*zn,time:r._sweep_time||7,down:28*zn,view:r._view_distance||1300,half:22,group:r._group,on:!0,lock:0,clock:0,beep:0,locked:!1,a:0});else if(r.cls==="Laser")this.lasers.push({l:r.l,p:a,e:r._end_offset,group:r._group,on:!0,beam:!0,ont:r._on_time??1.5,off:r._off_time||0,ph:r._phase||0,mv:r._sweep||null,mt:r._sweep_time||7,b:a.slice()});else if(r.cls==="Mover"){let l=r._size,c={l:r.l,base:a.slice(),p:a,size:l,yaw:o,mv:r._move_offset,time:r._move_time||8,ph:r._phase||0,scenery:!!r._scenery,mat:r._material||"MI_Steel",clock:0,vel:[0,0,0]};c.scenery||(c.b=this.w.add({}),c.b.vel=c.vel,this.box(c)),this.movers.push(c)}else r.cls==="Zone"&&this.zones.push({kind:r._kind,p:a,h:r._half_size,tip:r._tip||"",at:r._respawn_at,ry:(r._respawn_yaw||0)*zn,yaw:o,used:!1,nag:0})}this.p.place(...this.start),this.cp=this.start.slice(),this.cpLeft=0,this.prog=0,this.base={loot:s.loot||0,total:s.total||0},this.loot=s.loot||0,this.lootTotal+=s.total||0,this.spottedN=s.spotted||0,this.caughtN=s.caught||0,this.trips=s.trips||0,this.run=s.run||0,s.prize&&(this.hasPrize=!0,this.escapeLeft=this.cpLeft=this.escape),this.up.grip&&(this.p.climbT=.36)}carry(){return{loot:this.loot,total:this.lootTotal,spotted:this.spottedN,caught:this.caughtN,trips:this.trips,run:this.run,prize:this.hasPrize}}snapshot(){return{cp:this.cp,cpLeft:this.cpLeft,prog:this.cpProg||0,i:this.items.map(t=>t.gone||t.open||t.used?1:0).join(""),z:this.zones.map(t=>t.used?1:0).join(""),keys:[...this.keys],c:this.carry()}}restore(t){this.items.forEach((n,s)=>{t.i[s]==="1"&&(n.k==="loot"?n.gone=!0:n.k==="door"?(n.open=!0,n.slide=1,n.dz=-n.size[2]-4,n.b.on=!1):(n.used=!0,this.cut(n)))}),this.zones.forEach((n,s)=>{t.z[s]==="1"&&(n.used=!0)}),this.keys=new Set(t.keys),this.cp=t.cp,this.cpLeft=t.cpLeft,this.prog=this.cpProg=t.prog;let e=t.c;this.loot=e.loot,this.spottedN=e.spotted,this.caughtN=e.caught,this.trips=e.trips,this.run=e.run,this.hasPrize=e.prize,this.p.place(...this.cp),this.hasPrize&&(this.escapeLeft=Math.max(this.cpLeft,this.escape*.35))}box(t){let e=t.b,n=t.size,s=t.p;e.x0=s[0]-n[0]/2,e.x1=s[0]+n[0]/2,e.y0=s[1]-n[1]/2,e.y1=s[1]+n[1]/2,e.z0=s[2]-n[2]/2,e.z1=s[2]+n[2]/2}sfx(t,e=1,n=1,s=null){this.out.sfx&&this.out.sfx(t,e,n,s)}say(t,e=4){let n=/^([A-Z]{3,8})\|(.*)$/s.exec(t);this.who=n?n[1]:"",this.msg=n?n[2]:t,this.msgLeft=n?2.6+this.msg.length*.062:e,n&&this.out.radio&&this.out.radio(n[1],n[2])}tick(t,e){if(this.phase!=="playing")return;let n=this.p;this.time+=e,this.run+=e,this.intro=Math.max(0,this.intro-e),this.intro<=0&&(this.msgLeft=Math.max(0,this.msgLeft-e)),this.seen=Math.max(0,this.seen-e),this.fade=Math.max(0,this.fade-e/.6),this.seen<=0&&(this.heat=Math.max(0,this.heat-(this.up.cool?.11:.05)*e));for(let s of this.movers){s.clock+=e;let r=(s.clock+s.ph)/Math.max(s.time,.1),a=s.scenery?r-Math.floor(r):ae((.5-.5*Math.cos(r*2*Math.PI))*1.16-.08,0,1);for(let o=0;o<3;o++){let l=s.base[o]+s.mv[o]*a;s.vel[o]=l-s.p[o],s.p[o]=l}s.b&&this.box(s)}for(let s of this.items)if(s.k==="door"&&(!s.open&&s.sealed&&this.hasPrize&&(s.open=!0,this.sfx("door",1,1,s.p)),s.open&&s.slide<1)){s.slide=Math.min(1,s.slide+e/.8);let r=s.slide,a=(s.size[2]+4)*r*r*(3-2*r);s.dz=-a,s.b.z0=s.p[2]-s.size[2]/2-a,s.b.z1=s.p[2]+s.size[2]/2-a,r>=1&&(s.b.on=!1)}n.tick(t,e),this.sounds(e),!n.ground&&n.vz<-1150&&n.z<this.cp[2]-900&&(this.falls++,n.place(...this.cp),this.fade=1,this.sfx("fall"));for(let s of this.lasers)if(s.mv){let r=.5-.5*Math.cos(this.time/s.mt*2*Math.PI);for(let a=0;a<3;a++)s.p[a]=s.b[a]+s.mv[a]*r}if(this.hasPrize){let s=Math.ceil(this.escapeLeft);this.escapeLeft=Math.max(0,this.escapeLeft-e);let r=Math.ceil(this.escapeLeft);if(s!==r&&r<=10&&this.sfx("tick",.8,r<=3?1.3:1),this.escapeLeft<=0&&(this.bust("Time ran out. They sealed the exits."),this.phase!=="playing"))return}this.chased=!1;for(let s of this.guards){if(this.guard(s,e),this.phase!=="playing")return;s.mode==="chase"&&(this.chased=!0)}for(let s of this.cams)if(this.cam(s,e),this.phase!=="playing")return;this.beams(e),this.phase==="playing"&&(this.zone(e),this.phase==="playing"&&this.interact(t,e))}sounds(t){let e=this.p;for(let n of e.ev){let s=Array.isArray(n)?n[0]:n;s==="land"?(this.sfx("land",ae(n[1]/900,.2,1)),this.stepD=0):s!=="slideEnd"&&this.sfx(s,{jump:.5,slide:.7,grab:.8,climb:.7,walljump:.7}[s]||1),this.out.move&&this.out.move(s)}e.ev.length=0,e.ground&&e.st==="normal"&&e.speed>60&&(this.stepD+=e.speed*t,this.stepD>(e.sprinting?235:e.crouched?130:170)&&(this.stepD=0,this.sfx("step"+(1+Math.floor(qs()*4)),e.sprinting?.55:e.crouched?.1:.3,.92+qs()*.16)))}addHeat(t){this.phase!=="playing"||this.test||(this.seen=1.5,this.heat=ae(this.heat+t,0,1),this.heat>=1&&this.bust("Too much heat. They swarmed the building."))}spotted(){this.spottedN++,this.say("SPOTTED! Break their line of sight!",3),this.sfx("spotted"),this.out.buzz&&this.out.buzz(60)}noise(t,e){for(let n of this.guards)Cd([n.x,n.y,n.z+98],t)<e&&this.hear(n,t)}bust(t){this.phase!=="playing"||this.test||(this.phase="busted",this.why=t,this.caughtN++,this.out.alarm&&this.out.alarm(!1),this.sfx("busted"),this.out.phase&&this.out.phase("busted"))}retry(){this.p.place(...this.cp),this.p.crouched=!1;for(let t of this.guards)[t.x,t.y,t.z,t.yaw]=t.home,t.mode="patrol",t.sus=t.i=t.wait=t.vx=t.vy=t.stuck=0,t.dir=1;this.heat=this.seen=0,this.escapeLeft=Math.max(this.cpLeft,this.escape*.35),this.prog=this.cpProg||0,this.phase="playing",this.latch=!0,this.hasPrize&&this.out.alarm&&this.out.alarm(!0)}sees(t,e,n,s,r,a,o,l){let c=this.p,h=c.h/2,u=c.z+h,d=c.x-t,m=c.y-e,p=u-n,_=Math.hypot(d,m,p);return this.d=_,_>o||(s*d+r*m+a*p)/_<Math.cos(l*zn)?!1:!this.w.ray(t,e,n,c.x,c.y,u+h*.75)||!this.w.ray(t,e,n,c.x,c.y,u)}hear(t,e){(t.mode==="patrol"||t.mode==="search")&&(t.mode==="patrol"&&this.sfx("huh",1,1,[t.x,t.y,t.z+98]),t.mode="investigate",t.goal=e.slice(),t.stuck=0)}walk(t,e,n,s){let r=e[0]-t.x,a=e[1]-t.y,o=Math.hypot(r,a);if(o<60)return t.want=0,!0;r/=o,a/=o;let l=this.w,c=Math.min(o,90+n*.12),h=t.z+46,u=t.z+110,d=r,m=a;for(let E of[0,30,-30,60,-60,90,-90,125,-125]){let w=E*t.side*zn,x=Math.cos(w),b=Math.sin(w),C=r*x-a*b,A=r*b+a*x,N=!0;for(let D=12;D<=c&&N;D+=24)N=l.room(t.x+C*D,t.y+A*D,33,h,u)&&!!l.floor(t.x+C*Math.min(D,60),t.y+A*Math.min(D,60),15,t.z+46,t.z-46);if(N){d=C,m=A;break}}let p=1200*s,_=d*n-t.vx,f=m*n-t.vy,g=Math.hypot(_,f)||1,M=Math.min(1,p/g);t.vx+=_*M,t.vy+=f*M,t.want=1;let T=Math.hypot(t.vx,t.vy);t.stuck=t.real!==void 0&&t.real<n*.25?t.stuck+s:0,t.stuck>.8&&t.stuck%.8<s&&(t.side*=-1);let S=Math.atan2(m,d)-t.yaw;return S-=2*Math.PI*Math.round(S/(2*Math.PI)),t.yaw+=ae(S,-300*zn*s,300*zn*s),t.step+=T*s,t.step>(n>300?190:95)&&(t.step=0,this.sfx(qs()<.5?"guardstep1":"guardstep2",n>300?.9:.5,.92+qs()*.14,[t.x,t.y,t.z+20])),!1}guard(t,e){let n=this.p,s=t.z+164,r=Math.cos(t.yaw),a=Math.sin(t.yaw),o=n.crouched,l=!1;if(Math.abs(n.x-t.x)+Math.abs(n.y-t.y)>6500&&t.mode==="patrol")return;let h=Math.hypot(n.x-t.x,n.y-t.y,n.cz-s);if(t.want=0,!this.test){let p=t.mode==="chase";l=this.sees(t.x,t.y,s,r,a,0,t.view*(o?.7:1)*(p?1.3:1),p?70:t.half),!l&&!o&&h<170&&(l=this.sees(t.x,t.y,s,(n.x-t.x)/h,(n.y-t.y)/h,(n.cz-s)/h,200,180)),!l&&t.mode==="patrol"&&h<(this.up.quiet?300:620)&&n.speed>620&&Math.abs(n.z-t.z)<220&&this.hear(t,[n.x,n.y,n.cz])}if(l?t.sus+=e/ce(.4,1.7,ae(h/t.view,0,1))*(o?.6:1)*(this.up.dark?.7:1):t.mode!=="chase"&&(t.sus-=e*.3),t.sus=ae(t.sus,0,1),t.see=l,t.sus>=1&&t.mode!=="chase"?(t.mode="chase",t.lost=t.stuck=0,t.goal=[n.x,n.y,n.cz],this.spotted()):t.sus>.4&&t.mode==="patrol"&&this.hear(t,[n.x,n.y,n.cz]),t.mode==="patrol")t.wait>0?(t.wait-=e,t.yaw+=40*zn*Math.sin(t.wait*2.5)*e):t.patrol.length&&(this.walk(t,t.patrol[t.i],170,e)||t.stuck>5)&&(t.stuck=0,t.wait=1.4,t.patrol.length>1&&(t.patrol[t.i+t.dir]||(t.dir*=-1),t.i+=t.dir));else if(t.mode==="investigate")l&&(t.goal=[n.x,n.y,n.cz]),(this.walk(t,t.goal,255,e)||t.stuck>2.5)&&(t.mode="search",t.wait=3);else if(t.mode==="chase"){if(l){if(t.goal=[n.x,n.y,n.cz],t.lost=0,this.addHeat(.07*e),this.phase!=="playing")return}else t.lost+=e;if(this.walk(t,t.goal,590,e),Math.hypot(n.x-t.x,n.y-t.y)<95&&Math.abs(n.cz-t.z-98)<120&&(this.bust("A guard grabbed you."),this.phase!=="playing"))return;t.lost>3.5&&(t.mode="search",t.wait=4,t.sus=.6,this.sfx("huh",1,.85,[t.x,t.y,t.z+98]))}else t.wait-=e,t.yaw+=110*zn*Math.sin(t.wait*1.8)*e,t.wait<=0&&(t.mode="patrol",t.stuck=0);if(!t.want){let p=Math.hypot(t.vx,t.vy),_=p>0?Math.max(0,p-1800*e)/p:0;t.vx*=_,t.vy*=_}let u=t.x,d=t.y;t.x+=t.vx*e,t.y+=t.vy*e,this.w.push(t,34,t.z+45,t.z+190);let m=this.w.floor(t.x,t.y,15,t.z+46,t.z-46);m?t.z+=(m.z-t.z)*Math.min(1,e*14):(t.x=u,t.y=d,t.vx=t.vy=0),t.real=Math.hypot(t.x-u,t.y-d)/e,t.walk+=t.real*e}cam(t,e){if(!t.on)return;let n=this.p;if(Math.abs(n.x-t.p[0])+Math.abs(n.y-t.p[1])>5e3){t.clock+=e,t.a=t.sweep*Math.sin(t.clock/t.time*2*Math.PI);return}let s=t.yaw+t.a,r=Math.cos(t.down),a=Math.cos(s)*r,o=Math.sin(s)*r,l=-Math.sin(t.down),c=!this.test&&this.sees(t.p[0]+a*36,t.p[1]+o*36,t.p[2]+l*36,a,o,l,t.view,t.half);c||(t.clock+=e,t.a=t.sweep*Math.sin(t.clock/t.time*2*Math.PI)),t.lock=ae(t.lock+(c?e/(this.up.jam?1.5:.8):-e/1.5),0,1),t.beep-=e,c&&t.beep<=0&&(t.beep=t.lock>=1?.18:.35,this.sfx("camera_beep",1,t.lock>=1?1.35:1,t.p)),t.lock>=1?(t.locked||(t.locked=!0,this.spotted(),this.noise([n.x,n.y,n.cz],2500)),c&&this.addHeat(.28*e)):t.lock<=0&&(t.locked=!1)}beams(){let t=this.p,e=Math.max(1,t.h/2-_t.R),n=t.cz,s=[t.x,t.y,n-e],r=[t.x,t.y,n+e],a=_t.R*.8;for(let o of this.lasers){if(o.beam=o.on&&(o.off<=0||(this.time+o.ph)%(o.ont+o.off)<o.ont),!o.beam)continue;let l=o.p,c=o.e;if(!(t.x<Math.min(l[0],l[0]+c[0])-40||t.x>Math.max(l[0],l[0]+c[0])+40||t.y<Math.min(l[1],l[1]+c[1])-40||t.y>Math.max(l[1],l[1]+c[1])+40)&&!(Id(l,[l[0]+c[0],l[1]+c[1],l[2]+c[2]],s,r)>a||this.time-this.lastTrip<1.2)){if(this.lastTrip=this.time,this.trips++,this.test)return;this.say("Laser tripped!",2),this.sfx("laser"),this.out.buzz&&this.out.buzz(40),this.noise([t.x,t.y,n],2500),this.addHeat(.34);return}}}zone(t){let e=this.p,n=[e.x,e.y,e.cz];for(let s of this.zones)if(s.nag=Math.max(0,s.nag-t),!(s.used||Math.abs(n[0]-s.p[0])>s.h[0]||Math.abs(n[1]-s.p[1])>s.h[1]||Math.abs(n[2]-s.p[2])>s.h[2])){if(s.kind==="PIT"){this.falls++,s.at?e.place(s.at[0],s.at[1],s.at[2]-96,s.ry):e.place(...this.cp),this.fade=1,this.sfx("fall");return}if(s.kind==="CHECKPOINT"){s.used=!0;let r=this.w.floor(s.p[0],s.p[1],20,s.p[2],s.p[2]-250);this.cp=[s.p[0],s.p[1],r?r.z+2:s.p[2]-76,s.yaw],this.cpLeft=this.escapeLeft,this.cpProg=this.prog,this.out.saved&&this.out.saved(),s.tip&&this.say(this.words(s.tip),7)}else if(this.hasPrize||!this.prizeHere&&s.kind==="NEXT"){s.used=!0,s.kind==="NEXT"?(this.phase="next",this.out.alarm&&this.out.alarm(!1),this.sfx("door",.8),this.out.phase&&this.out.phase("next")):this.win();return}else s.nag<=0&&(s.nag=4,this.say("You can't leave without the prize.",3))}}words(t){return this.touch?hl(t):t}win(){this.phase="won",this.out.alarm&&this.out.alarm(!1),this.sfx("win"),this.out.phase&&this.out.phase("won")}stars(){return 1+(this.clean()?1:0)+(this.loot>=this.lootTotal?1:0)}clean(){return!this.spottedN&&!this.caughtN&&!this.trips}prompt(t){if(t.k==="station")return typeof t.ask=="function"?t.ask():t.ask;if(t.tape)return"Take the old tape";if(t.k==="loot"){let n=t.name.replace(/^The /,"");return n==="Untitled"?"Take the painting":t.key?`Take the ${n}`:`Steal the ${n} (${Mn(t.value)})`}if(t.k==="switch")return"Cut the power";if(t.sealed)return"Sealed. Steal the prize first";let e=this.need(t);return e.length?t.key==="CROWN"?"Locked. It needs the Golden Crown":t.key.includes("+")?`Locked. You have ${2-e.length} of 2 keycards`:"Locked. Find the keycard":"Open the door"}need(t){return t.key?t.key.split("+").filter(e=>!this.keys.has(e)):[]}guide(){let t=this.lv.route,e=this.p;if(!t||!t.length)return null;let n=(r,a)=>Math.abs(r.x-e.x)<a&&Math.abs(r.y-e.y)<a&&Math.hypot(r.x-e.x,r.y-e.y)<a;for(let r=Math.min(t.length-1,this.prog+9);r>=this.prog;r--)if(n(t[r],r===this.prog?260:190)){let a=r;if(t[r].use){let o=this.items.find(l=>Math.hypot(l.p[0]-t[r].look[0],l.p[1]-t[r].look[1])<60);if(o&&!(o.gone||o.open||o.used)){if(o.k==="door"&&this.need(o).length){let l=this.items.find(c=>c.key===this.need(o)[0]&&c.k==="loot");if(l){let c=t.findIndex(h=>h.use&&Math.hypot(l.p[0]-h.look[0],l.p[1]-h.look[1])<60);if(c>=0){let h=c;for(;h>0&&!/ hub$/.test(t[h].n)&&c-h<26;)h--;return this.prog=h,t[h]}}}return this.prog=r,{x:t[r].look[0],y:t[r].look[1]}}}this.prog=Math.min(t.length-1,a+1);break}let s=t[this.prog];for(let r=1;r<3&&t[this.prog+r]&&n(s,700)&&!s.use;r++)s=t[this.prog+r];return s}interact(t,e){let n=this.p,s=n.eye(),r=Math.cos(n.pitch),a=[Math.cos(n.yaw)*r,Math.sin(n.yaw)*r,Math.sin(n.pitch)],o=null,l=this.touch?.42:.55;for(let c of this.items){if(c.gone||c.open||c.used)continue;let h=c.p[0]-n.x,u=c.p[1]-n.y,d=c.p[2]-s,m=Math.hypot(h,u,d);if(m>270)continue;let p=(h*a[0]+u*a[1]+d*a[2])/m;if(p<=l)continue;let _=this.w.ray(n.x,n.y,s,...c.p,c.b);_&&(1-_.t)*m>30||(o=c,l=p)}if(o!==this.focus&&(this.focus=o,this.use=0),this.ask=o?this.prompt(o):"",!t.use){this.latch=!1,this.use=0;return}!o||this.latch||(this.use+=e/Math.max(.01,o.hold),this.use>=1&&(this.latch=!0,this.use=0,this.act(o)))}cut(t){for(let e of this.lasers)e.group&&e.group===t.group&&(e.on=!1);for(let e of this.cams)e.group&&e.group===t.group&&(e.on=!1)}act(t){if(t.k==="station"){t.act&&t.act(t);return}if(t.k==="loot"){if(t.gone=!0,t.tape){this.say("One of Rook's tapes. Play it at home base.",4),this.sfx("keycard"),this.out.tape&&this.out.tape(t.tape);return}if(t.key){this.keys.add(t.key),this.say(`Got the ${t.name}`,3),this.sfx("keycard");return}this.loot+=t.value,this.say(`${t.name}  +${Mn(t.value)}`,2.5),this.out.buzz&&this.out.buzz(15),t.prize?(this.hasPrize=!0,this.escapeLeft=this.cpLeft=this.escape,this.out.prize&&this.out.prize(t),this.say("You've got it! The alarm is going off. GET OUT!",5),this.sfx("prize"),this.out.alarm&&this.out.alarm(!0)):this.sfx("pickup",.8,.96+qs()*.1)}else if(t.k==="door"){if(t.sealed||this.need(t).length){this.sfx("denied");return}t.open=!0,this.sfx("door",1,1,t.p)}else t.used=!0,this.cut(t),this.say("Power cut. The way is clear.",3),this.sfx("powerdown")}},Pd=[[/HOLD SHIFT TO SPRINT/,"PUSH THE STICK ALL THE WAY TO SPRINT"],[/JUMP AT A LEDGE TO GRAB IT\nSPACE AGAIN TO CLIMB/,`JUMP AT A LEDGE TO GRAB IT
KEEP PUSHING FORWARD TO CLIMB`],[/SPRINT \+ CTRL TO SLIDE UNDER/,"SPRINT, THEN TAP CROUCH TO SLIDE"],[/JUMP, THEN SPACE NEXT TO THE WALL/,"JUMP, THEN JUMP AGAIN AT THE WALL"],[/CTRL TO CRAWL/,"TAP CROUCH TO CRAWL"],[/CRAWL {2}CTRL/,"TAP CROUCH TO CRAWL"],[/Hold SHIFT to sprint, and CTRL while sprinting to slide/,"Push the stick all the way to sprint. Tap CROUCH while sprinting to slide"],[/hold CTRL to sneak/,"tap CROUCH to sneak"],[/sneak with CTRL/,"tap CROUCH to sneak"],[/If you have to pass close, hold CTRL to sneak/,"If you have to pass close, tap CROUCH to sneak"],[/press E to steal it/,"tap STEAL"],[/Hold E to take/,"Hold STEAL to take"]];function hl(i){for(let[t,e]of Pd)i=i.replace(t,e);return i}var Ph=0,Gl=1,Lh=2;var yr=1,Nh=2,Is=3,Ri=0,Ge=1,Ye=2,Hi=0,Ps=1,Ls=2,Hl=3,Vl=4,Dh=5;var Vi=100,Uh=101,Fh=102,Oh=103,Bh=104,kh=200,zh=201,Gh=202,Hh=203,Wl=204,Xl=205,Vh=206,Wh=207,Xh=208,qh=209,Yh=210,$h=211,Zh=212,Jh=213,Kh=214,ga=0,xa=1,_a=2,ys=3,ya=4,va=5,Ma=6,ba=7,ql=0,jh=1,Qh=2,Zn=0,Yl=1,$l=2,Zl=3,Jl=4,Kl=5,jl=6,Ql=7;var tc=300,hi=301,Ci=302,vr=303,Mr=304,Sa=1e3,Vn=1001,wa=1002,pe=1003,Za=1004;var ec=1005;var ke=1006,tu=1007;var Wi=1008;var un=1009,nc=1010,ic=1011,Ns=1012,Ja=1013,Fn=1014,nn=1015,On=1016,Ka=1017,ja=1018,Xi=1020,sc=35902,rc=35899,ac=1021,oc=1022,dn=1023,Xn=1026,Jn=1027,lc=1028,Qa=1029,Ii=1030,to=1031;var eo=1033,br=33776,Sr=33777,wr=33778,Tr=33779,no=35840,io=35841,so=35842,ro=35843,ao=36196,oo=37492,lo=37496,co=37488,ho=37489,Er=37490,uo=37491,fo=37808,po=37809,mo=37810,go=37811,xo=37812,_o=37813,yo=37814,vo=37815,Mo=37816,bo=37817,So=37818,wo=37819,To=37820,Eo=37821,Ao=36492,Ro=36494,Co=36495,Io=36283,Po=36284,Ar=36285,Lo=36286;var tr=2300,Ta=2301,pa=2302,Ul=2303,Fl=2400,Ol=2401,Bl=2402;var eu=3200;var cc=0,nu=1,fn="",ln="srgb",ki="srgb-linear",er="linear",ne="srgb";var ma=7680;var iu=519,su=512,ru=513,au=514,hc=515,ou=516,lu=517,uc=518,dc=519,fc=35044;var qi="300 es",Sn=2e3,nr=2001;function Ld(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Nd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Nd.Float16Array=Float16Array);function Dd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cu(){let i=ir("canvas");return i.style.display="block",i}var sh={},vs=null;function sr(...i){let t="THREE."+i.shift();vs?vs("log",t,...i):console.log(t,...i)}function hu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ut(...i){i=hu(i);let t="THREE."+i.shift();if(vs)vs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function It(...i){i=hu(i);let t="THREE."+i.shift();if(vs)vs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Wn(...i){let t=i.join(" ");t in sh||(sh[t]=!0,Ut(...i))}function uu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var du={[ga]:ga,[_a]:Ma,[ya]:ya,[ys]:va,[xa]:xa,[Ma]:_a,[ba]:ba,[va]:ys},qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ul=Math.PI/180,Ea=180/Math.PI;function Yi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xe[i&255]+Xe[i>>8&255]+Xe[i>>16&255]+Xe[i>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]).toLowerCase()}function $t(i,t,e){return Math.max(t,Math.min(e,i))}function Ud(i,t){return(i%t+t)%t}function dl(i,t,e){return(1-e)*i+e*t}function No(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Do(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Do(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function pu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Do(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var _c=class _c{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_c.prototype.isVector2=!0;var Ft=_c,Yn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],m=r[a+1],p=r[a+2],_=r[a+3];if(u!==_||l!==d||c!==m||h!==p){let f=l*d+c*m+h*p+u*_;f<0&&(d=-d,m=-m,p=-p,_=-_,f=-f);let g=1-o;if(f<.9995){let M=Math.acos(f),T=Math.sin(M);g=Math.sin(g*M)/T,o=Math.sin(o*M)/T,l=l*g+d*o,c=c*g+m*o,h=h*g+p*o,u=u*g+_*o}else{l=l*g+d*o,c=c*g+m*o,h=h*g+p*o,u=u*g+_*o;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],m=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*m-c*d,t[e+1]=l*p+h*d+c*u-o*m,t[e+2]=c*p+h*m+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),m=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*m*p,this._y=c*m*u-d*h*p,this._z=c*h*p+d*m*u,this._w=c*h*u-d*m*p;break;case"YXZ":this._x=d*h*u+c*m*p,this._y=c*m*u-d*h*p,this._z=c*h*p-d*m*u,this._w=c*h*u+d*m*p;break;case"ZXY":this._x=d*h*u-c*m*p,this._y=c*m*u+d*h*p,this._z=c*h*p+d*m*u,this._w=c*h*u-d*m*p;break;case"ZYX":this._x=d*h*u-c*m*p,this._y=c*m*u+d*h*p,this._z=c*h*p-d*m*u,this._w=c*h*u+d*m*p;break;case"YZX":this._x=d*h*u+c*m*p,this._y=c*m*u+d*h*p,this._z=c*h*p-d*m*u,this._w=c*h*u-d*m*p;break;case"XZY":this._x=d*h*u-c*m*p,this._y=c*m*u-d*h*p,this._z=c*h*p+d*m*u,this._w=c*h*u+d*m*p;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>u){let m=2*Math.sqrt(1+n-o-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>u){let m=2*Math.sqrt(1+o-n-u);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},yc=class yc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fl.copy(this).projectOnVector(t),this.sub(fl)}reflect(t){return this.sub(fl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};yc.prototype.isVector3=!0;var F=yc,fl=new F,rh=new Yn,vc=class vc{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],m=n[5],p=n[8],_=s[0],f=s[3],g=s[6],M=s[1],T=s[4],S=s[7],E=s[2],w=s[5],x=s[8];return r[0]=a*_+o*M+l*E,r[3]=a*f+o*T+l*w,r[6]=a*g+o*S+l*x,r[1]=c*_+h*M+u*E,r[4]=c*f+h*T+u*w,r[7]=c*g+h*S+u*x,r[2]=d*_+m*M+p*E,r[5]=d*f+m*T+p*w,r[8]=d*g+m*S+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,m=c*r-a*l,p=e*u+n*d+s*m;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=m*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pl.makeScale(t,e)),this}rotate(t){return Wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pl.makeRotation(-t)),this}translate(t,e){return Wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};vc.prototype.isMatrix3=!0;var Ot=vc,pl=new Ot,ah=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oh=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fd(){let i={enabled:!0,workingColorSpace:ki,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ne&&(s.r=ai(s.r),s.g=ai(s.g),s.b=ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ne&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fn?er:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ki]:{primaries:t,whitePoint:n,transfer:er,toXYZ:ah,fromXYZ:oh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:n,transfer:ne,toXYZ:ah,fromXYZ:oh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}var Yt=Fd();function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var es,Aa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{es===void 0&&(es=ir("canvas")),es.width=t.width,es.height=t.height;let s=es.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=es}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ir("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ai(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ai(e[n]/255)*255):e[n]=ai(e[n]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Od=0,Ms=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Yi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ml(s[a].image)):r.push(ml(s[a]))}else r=ml(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ml(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Aa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}var Bd=0,gl=new F,ze=class i extends qn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Vn,s=Vn,r=ke,a=Wi,o=dn,l=un,c=i.DEFAULT_ANISOTROPY,h=fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Yi(),this.name="",this.source=new Ms(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gl).x}get height(){return this.source.getSize(gl).y}get depth(){return this.source.getSize(gl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sa:t.x=t.x-Math.floor(t.x);break;case Vn:t.x=t.x<0?0:1;break;case wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sa:t.y=t.y-Math.floor(t.y);break;case Vn:t.y=t.y<0?0:1;break;case wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=tc;ze.DEFAULT_ANISOTROPY=1;var Mc=class Mc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=$t(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],m=l[5],p=l[9],_=l[2],f=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+f)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,S=(m+1)/2,E=(g+1)/2,w=(h+d)/4,x=(u+_)/4,b=(p+f)/4;return T>S&&T>E?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=w/n,r=x/n):S>E?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=w/s,r=b/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=b/r),this.set(n,s,r,e),this}let M=Math.sqrt((f-p)*(f-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(f-p)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((c+m+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Mc.prototype.isVector4=!0;var ie=Mc,Ra=class extends qn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ze({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ms(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends Ra{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},rr=class extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pe,this.minFilter=pe,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ca=class extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pe,this.minFilter=pe,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var $a=class $a{constructor(t,e,n,s,r,a,o,l,c,h,u,d,m,p,_,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,m,p,_,f)}set(t,e,n,s,r,a,o,l,c,h,u,d,m,p,_,f){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=m,g[7]=p,g[11]=_,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $a().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ns.setFromMatrixColumn(t,0).length(),r=1/ns.setFromMatrixColumn(t,1).length(),a=1/ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,m=a*u,p=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=m+p*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=p+m*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,m=l*u,p=c*h,_=c*u;e[0]=d+_*o,e[4]=p*o-m,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=m*o-p,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,m=l*u,p=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=p+m*o,e[1]=m+p*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,m=a*u,p=o*h,_=o*u;e[0]=l*h,e[4]=p*c-m,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=m*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,m=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=p*u+m,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*u+p,e[10]=d-_*u}else if(t.order==="XZY"){let d=a*l,m=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=m*u-p,e[2]=p*u-m,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kd,t,zd)}lookAt(t,e,n){let s=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),gi.crossVectors(n,an),gi.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),gi.crossVectors(n,an)),gi.normalize(),zr.crossVectors(an,gi),s[0]=gi.x,s[4]=zr.x,s[8]=an.x,s[1]=gi.y,s[5]=zr.y,s[9]=an.y,s[2]=gi.z,s[6]=zr.z,s[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],m=n[13],p=n[2],_=n[6],f=n[10],g=n[14],M=n[3],T=n[7],S=n[11],E=n[15],w=s[0],x=s[4],b=s[8],C=s[12],A=s[1],N=s[5],D=s[9],P=s[13],O=s[2],H=s[6],X=s[10],B=s[14],K=s[3],W=s[7],j=s[11],xt=s[15];return r[0]=a*w+o*A+l*O+c*K,r[4]=a*x+o*N+l*H+c*W,r[8]=a*b+o*D+l*X+c*j,r[12]=a*C+o*P+l*B+c*xt,r[1]=h*w+u*A+d*O+m*K,r[5]=h*x+u*N+d*H+m*W,r[9]=h*b+u*D+d*X+m*j,r[13]=h*C+u*P+d*B+m*xt,r[2]=p*w+_*A+f*O+g*K,r[6]=p*x+_*N+f*H+g*W,r[10]=p*b+_*D+f*X+g*j,r[14]=p*C+_*P+f*B+g*xt,r[3]=M*w+T*A+S*O+E*K,r[7]=M*x+T*N+S*H+E*W,r[11]=M*b+T*D+S*X+E*j,r[15]=M*C+T*P+S*B+E*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],m=t[14],p=t[3],_=t[7],f=t[11],g=t[15],M=l*m-c*d,T=o*m-c*u,S=o*d-l*u,E=a*m-c*h,w=a*d-l*h,x=a*u-o*h;return e*(_*M-f*T+g*S)-n*(p*M-f*E+g*w)+s*(p*T-_*E+g*x)-r*(p*S-_*w+f*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],m=t[11],p=t[12],_=t[13],f=t[14],g=t[15],M=e*o-n*a,T=e*l-s*a,S=e*c-r*a,E=n*l-s*o,w=n*c-r*o,x=s*c-r*l,b=h*_-u*p,C=h*f-d*p,A=h*g-m*p,N=u*f-d*_,D=u*g-m*_,P=d*g-m*f,O=M*P-T*D+S*N+E*A-w*C+x*b;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/O;return t[0]=(o*P-l*D+c*N)*H,t[1]=(s*D-n*P-r*N)*H,t[2]=(_*x-f*w+g*E)*H,t[3]=(d*w-u*x-m*E)*H,t[4]=(l*A-a*P-c*C)*H,t[5]=(e*P-s*A+r*C)*H,t[6]=(f*S-p*x-g*T)*H,t[7]=(h*x-d*S+m*T)*H,t[8]=(a*D-o*A+c*b)*H,t[9]=(n*A-e*D-r*b)*H,t[10]=(p*w-_*S+g*M)*H,t[11]=(u*S-h*w-m*M)*H,t[12]=(o*C-a*N-l*b)*H,t[13]=(e*N-n*C+s*b)*H,t[14]=(_*T-p*E-f*M)*H,t[15]=(h*E-u*T+d*M)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,m=r*h,p=r*u,_=a*h,f=a*u,g=o*u,M=l*c,T=l*h,S=l*u,E=n.x,w=n.y,x=n.z;return s[0]=(1-(_+g))*E,s[1]=(m+S)*E,s[2]=(p-T)*E,s[3]=0,s[4]=(m-S)*w,s[5]=(1-(d+g))*w,s[6]=(f+M)*w,s[7]=0,s[8]=(p+T)*x,s[9]=(f-M)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ns.set(s[0],s[1],s[2]).length(),o=ns.set(s[4],s[5],s[6]).length(),l=ns.set(s[8],s[9],s[10]).length();r<0&&(a=-a),In.copy(this);let c=1/a,h=1/o,u=1/l;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=u,In.elements[9]*=u,In.elements[10]*=u,e.setFromRotationMatrix(In),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Sn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),m=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===Sn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===nr)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Sn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),m=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===Sn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===nr)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};$a.prototype.isMatrix4=!0;var Me=$a,ns=new F,In=new Me,kd=new F(0,0,0),zd=new F(1,1,1),gi=new F,zr=new F,an=new F,lh=new Me,ch=new Yn,vi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ch.setFromEuler(this),this.setFromQuaternion(ch,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vi.DEFAULT_ORDER="XYZ";var ar=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gd=0,hh=new F,is=new Yn,ei=new Me,Gr=new F,Ys=new F,Hd=new F,Vd=new Yn,uh=new F(1,0,0),dh=new F(0,1,0),fh=new F(0,0,1),ph={type:"added"},Wd={type:"removed"},ss={type:"childadded",child:null},xl={type:"childremoved",child:null},_l=!0,yl=!0,Un=class i extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new vi,n=new Yn,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new Ot}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=_l,this.matrixWorldAutoUpdate=yl,this.matrixWorldNeedsUpdate=!1,this.layers=new ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.multiply(is),this}rotateOnWorldAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.premultiply(is),this}rotateX(t){return this.rotateOnAxis(uh,t)}rotateY(t){return this.rotateOnAxis(dh,t)}rotateZ(t){return this.rotateOnAxis(fh,t)}translateOnAxis(t,e){return hh.copy(t).applyQuaternion(this.quaternion),this.position.add(hh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uh,t)}translateY(t){return this.translateOnAxis(dh,t)}translateZ(t){return this.translateOnAxis(fh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Gr.copy(t):Gr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(Ys,Gr,this.up):ei.lookAt(Gr,Ys,this.up),this.quaternion.setFromRotationMatrix(ei),s&&(ei.extractRotation(s.matrixWorld),is.setFromRotationMatrix(ei),this.quaternion.premultiply(is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(It("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ph),ss.child=t,this.dispatchEvent(ss),ss.child=null):It("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wd),xl.child=t,this.dispatchEvent(xl),xl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ph),ss.child=t,this.dispatchEvent(ss),ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,t,Hd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,Vd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),m=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_l}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_l=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yl=t}};Un.DEFAULT_UP=new F(0,1,0);var he=class extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xd={type:"move"},bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new he,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new he,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new he,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let f=e.getJointPose(_,n),g=this._getHandJoint(c,_);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,p=.005;c.inputState.pinching&&d>m+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new he;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pn={h:0,s:0,l:0},Di={h:0,s:0,l:0};function vl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Yt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Yt.workingColorSpace){if(t=Ud(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=vl(a,r,t+1/3),this.g=vl(a,r,t),this.b=vl(a,r,t-1/3)}return Yt.colorSpaceToWorking(this,s),this}setStyle(t,e=ln){function n(r){r!==void 0&&parseFloat(r)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let n=mu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}copyLinearToSRGB(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return Yt.workingToColorSpace(qe.copy(this),t),Math.round($t(qe.r*255,0,255))*65536+Math.round($t(qe.g*255,0,255))*256+Math.round($t(qe.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.workingToColorSpace(qe.copy(this),e);let n=qe.r,s=qe.g,r=qe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Yt.workingColorSpace){return Yt.workingToColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=ln){Yt.workingToColorSpace(qe.copy(this),t);let e=qe.r,n=qe.g,s=qe.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pn),this.setHSL(Pn.h+t,Pn.s+e,Pn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pn),t.getHSL(Di),Pn.s===0&&(Pn.h=Di.h),Di.s===0&&(Di.h=Pn.h);let n=dl(Pn.h,Di.h,e),s=dl(Pn.s,Di.s,e),r=dl(Pn.l,Di.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qe=new Kt;Kt.NAMES=mu;var or=class extends Un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ln=new F,ni=new F,Ml=new F,ii=new F,rs=new F,as=new F,mh=new F,bl=new F,Sl=new F,wl=new F,Tl=new ie,El=new ie,Al=new ie,Ss=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ln.subVectors(t,e),s.cross(Ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ln.subVectors(s,e),ni.subVectors(n,e),Ml.subVectors(t,e);let a=Ln.dot(Ln),o=Ln.dot(ni),l=Ln.dot(Ml),c=ni.dot(ni),h=ni.dot(Ml),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,m=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-m-p,p,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ii.x),l.addScaledVector(a,ii.y),l.addScaledVector(o,ii.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Tl.setScalar(0),El.setScalar(0),Al.setScalar(0),Tl.fromBufferAttribute(t,e),El.fromBufferAttribute(t,n),Al.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Tl,r.x),a.addScaledVector(El,r.y),a.addScaledVector(Al,r.z),a}static isFrontFacing(t,e,n,s){return Ln.subVectors(n,e),ni.subVectors(t,e),Ln.cross(ni).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Ln.cross(ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;rs.subVectors(s,n),as.subVectors(r,n),bl.subVectors(t,n);let l=rs.dot(bl),c=as.dot(bl);if(l<=0&&c<=0)return e.copy(n);Sl.subVectors(t,s);let h=rs.dot(Sl),u=as.dot(Sl);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(rs,a);wl.subVectors(t,r);let m=rs.dot(wl),p=as.dot(wl);if(p>=0&&m<=p)return e.copy(r);let _=m*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(as,o);let f=h*p-m*u;if(f<=0&&u-h>=0&&m-p>=0)return mh.subVectors(r,s),o=(u-h)/(u-h+(m-p)),e.copy(s).addScaledVector(mh,o);let g=1/(f+_+d);return a=_*g,o=d*g,e.copy(n).addScaledVector(rs,a).addScaledVector(as,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mi=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Nn):Nn.fromBufferAttribute(r,a),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Hr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hr.copy(n.boundingBox)),Hr.applyMatrix4(t.matrixWorld),this.union(Hr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter($s),Vr.subVectors(this.max,$s),os.subVectors(t.a,$s),ls.subVectors(t.b,$s),cs.subVectors(t.c,$s),!Rl(qd,os,ls,cs,Vr)))return!1;xi.subVectors(ls,os),_i.subVectors(cs,ls),Ui.subVectors(os,cs);let e=[0,-xi.z,xi.y,0,-_i.z,_i.y,0,-Ui.z,Ui.y,xi.z,0,-xi.x,_i.z,0,-_i.x,Ui.z,0,-Ui.x,-xi.y,xi.x,0,-_i.y,_i.x,0,-Ui.y,Ui.x,0];return Rl(e,os,ls,cs,Vr)?(Wr.crossVectors(xi,_i),e=[Wr.x,Wr.y,Wr.z],Rl(e,os,ls,cs,Vr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},si=[new F,new F,new F,new F,new F,new F,new F,new F],Nn=new F,Hr=new Mi,os=new F,ls=new F,cs=new F,xi=new F,_i=new F,Ui=new F,$s=new F,Vr=new F,Wr=new F,Fi=new F,qd=[1,0,0,0,1,0,0,0,1];function Rl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Fi.fromArray(i,r);let o=s.x*Math.abs(Fi.x)+s.y*Math.abs(Fi.y)+s.z*Math.abs(Fi.z),l=t.dot(Fi),c=e.dot(Fi),h=n.dot(Fi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Re=new F,Xr=new Ft,Yd=0,Be=class extends qn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fc,this.updateRanges=[],this.gpuType=nn,this.version=0,this._normalizationScale=t!==void 0?Do(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xr.fromBufferAttribute(this,e),Xr.applyMatrix3(t),this.setXY(e,Xr.x,Xr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):fu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pu(t,this.array)}};var lr=class extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var cr=class extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Zt=class extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}},$d=new Mi,Zs=new F,Cl=new F,bi=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):$d.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zs.subVectors(t,this.center);let e=Zs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Zs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zs.copy(t.center).add(Cl)),this.expandByPoint(Zs.copy(t.center).sub(Cl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Zd=0,bn=new Me,Il=new Un,hs=new F,on=new Mi,Js=new Mi,Gn=new F,qr=new F,Yr=new F,Ce=class i extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ld(t)?cr:lr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ot().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,n){return bn.makeTranslation(t,e,n),this.applyMatrix4(bn),this}scale(t,e,n){return bn.makeScale(t,e,n),this.applyMatrix4(bn),this}lookAt(t){return Il.lookAt(t),Il.updateMatrix(),this.applyMatrix4(Il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Zt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){It("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(qr.addVectors(this.boundingBox.min,on.min),Yr.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(qr),this.boundingBox.expandByPoint(Yr)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&It('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){It("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Js.setFromBufferAttribute(o),this.morphTargetsRelative?(qr.addVectors(on.min,Js.min),Yr.addVectors(on.max,Js.max),on.expandByPoint(qr),on.expandByPoint(Yr)):(on.expandByPoint(Js.min),on.expandByPoint(Js.max))}on.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Gn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Gn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Gn.fromBufferAttribute(o,c),l&&(hs.fromBufferAttribute(t,c),Gn.add(hs)),s=Math.max(s,n.distanceToSquared(Gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&It('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){It("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Be(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new F,l[C]=new F;let h=new F,u=new F,d=new F,m=new Ft,p=new Ft,_=new Ft,f=new F,g=new F;function M(C,A,N){c[C]=c[A]=c[N]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,N),m.fromBufferAttribute(r,C),p.fromBufferAttribute(r,A),_.fromBufferAttribute(r,N),u.sub(h),d.sub(h),p.sub(m),_.sub(m);let D=1/(p.x*_.y-_.x*p.y);isFinite(D)&&(f.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(D),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(D),o[C].add(f),o[A].add(f),o[N].add(f),l[C].add(g),l[A].add(g),l[N].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let C=0,A=T.length;C<A;++C){let N=T[C],D=N.start,P=N.count;for(let O=D,H=Math.min(t.count,D+P);O<H;O+=3)M(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let S=new F,E=new F,w=new F,x=new F;function b(C){w.fromBufferAttribute(s,C),x.copy(w);let A=o[C];S.copy(A),S.sub(w.multiplyScalar(w.dot(A))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),E.crossVectors(x,A);let D=E.dot(l[C])<0?-1:1;a.setXYZW(C,S.x,S.y,S.z,D)}for(let C=0,A=n.count;C<A;++C)c[C]&&b(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let d=0,m=t.count;d<m;d+=3){let p=t.getX(d+0),_=t.getX(d+1),f=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,f),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Gn.fromBufferAttribute(t,e),Gn.normalize(),t.setXYZ(e,Gn.x,Gn.y,Gn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),m=0,p=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*h;for(let g=0;g<h;g++)d[p++]=c[m++]}return new Be(d,h,u)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],m=t(d,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ws=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=fc,this.updateRanges=[],this.version=0,this.uuid=Yi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=gh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=gh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function gh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Yi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Je=new F,zi=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Do(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){sr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){sr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):fu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pu(t,this.data.array)}},Pl=new F,Jd=new F,Kd=new Ot,Dn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Pl.subVectors(n,e).cross(Jd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Pl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Kd.getNormalMatrix(t),s=this.coplanarPoint(Pl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},jd=0,Si=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Yi(),this.name="",this.type="Material",this.blending=Ps,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wl,this.blendDst=Xl,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=iu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ma,this.stencilZFail=ma,this.stencilZPass=ma,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Dn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ts=class extends Si{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},us,Ks=new F,ds=new F,fs=new F,ps=new Ft,js=new Ft,gu=new Me,$r=new F,Qs=new F,Zr=new F,xh=new Ft,Ll=new Ft,_h=new Ft,hr=class extends Un{constructor(t=new Ts){if(super(),this.isSprite=!0,this.type="Sprite",us===void 0){us=new Ce;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ws(e,5);us.setIndex([0,1,2,0,2,3]),us.setAttribute("position",new zi(n,3,0,!1)),us.setAttribute("uv",new zi(n,2,3,!1))}this.geometry=us,this.material=t,this.center=new Ft(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&It('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ds.setFromMatrixScale(this.matrixWorld),gu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),fs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ds.multiplyScalar(-fs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Jr($r.set(-.5,-.5,0),fs,a,ds,s,r),Jr(Qs.set(.5,-.5,0),fs,a,ds,s,r),Jr(Zr.set(.5,.5,0),fs,a,ds,s,r),xh.set(0,0),Ll.set(1,0),_h.set(1,1);let o=t.ray.intersectTriangle($r,Qs,Zr,!1,Ks);if(o===null&&(Jr(Qs.set(-.5,.5,0),fs,a,ds,s,r),Ll.set(0,1),o=t.ray.intersectTriangle($r,Zr,Qs,!1,Ks),o===null))return;let l=t.ray.origin.distanceTo(Ks);l<t.near||l>t.far||e.push({distance:l,point:Ks.clone(),uv:Ss.getInterpolation(Ks,$r,Qs,Zr,xh,Ll,_h,new Ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Jr(i,t,e,n,s,r){ps.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(js.x=r*ps.x-s*ps.y,js.y=s*ps.x+r*ps.y):js.copy(ps),i.copy(t),i.x+=js.x,i.y+=js.y,i.applyMatrix4(gu)}var ri=new F,Nl=new F,Kr=new F,jr=new F,Ia=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ri.copy(this.origin).addScaledVector(this.direction,e),ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Nl.copy(t).add(e).multiplyScalar(.5),Kr.copy(e).sub(t).normalize(),jr.copy(this.origin).sub(Nl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Kr),o=jr.dot(this.direction),l=-jr.dot(Kr),c=jr.lengthSq(),h=Math.abs(1-a*a),u,d,m,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,m=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Nl).addScaledVector(Kr,d),m}intersectSphere(t,e){if(t.radius<0)return null;ri.subVectors(t.center,this.origin);let n=ri.dot(this.direction),s=ri.dot(ri)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ri)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,m=t.z-a.z,p=e.x-a.x,_=e.y-a.y,f=e.z-a.z,g=n.x-a.x,M=n.y-a.y,T=n.z-a.z,S=Math.abs(l),E=Math.abs(c),w=Math.abs(h),x,b,C,A,N,D,P,O,H,X,B,K;if(S>=E&&S>=w?(C=l,D=u,H=p,K=g,l>=0?(x=c,b=h,A=d,N=m,P=_,O=f,X=M,B=T):(x=h,b=c,A=m,N=d,P=f,O=_,X=T,B=M)):E>=w?(C=c,D=d,H=_,K=M,c>=0?(x=h,b=l,A=m,N=u,P=f,O=p,X=T,B=g):(x=l,b=h,A=u,N=m,P=p,O=f,X=g,B=T)):(C=h,D=m,H=f,K=T,h>=0?(x=l,b=c,A=u,N=d,P=p,O=_,X=g,B=M):(x=c,b=l,A=d,N=u,P=_,O=p,X=M,B=g)),C===0)return null;let W=x/C,j=b/C,xt=1/C,vt=A-W*D,Wt=N-j*D,Z=P-W*H,pt=O-j*H,bt=X-W*K,Ct=B-j*K,mt=bt*pt-Ct*Z,kt=vt*Ct-Wt*bt,Ee=Z*Wt-pt*vt;if(s){if(mt<0||kt<0||Ee<0)return null}else if((mt<0||kt<0||Ee<0)&&(mt>0||kt>0||Ee>0))return null;let Pt=mt+kt+Ee;if(Pt===0)return null;let re=xt*(mt*D+kt*H+Ee*K);return(Pt>0?re<0:re>0)?null:this.at(re/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oi=class extends Si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},yh=new Me,Oi=new Ia,Qr=new bi,vh=new F,ta=new F,ea=new F,na=new F,Mh=new F,bh=new F,Sh=new F,ia=new Ft,sa=new Ft,ra=new Ft,Dl=new ie,aa=new ie,wh=new F,oa=new F,Te=class extends Un{constructor(t=new Ce,e=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){aa.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Dl.fromBufferAttribute(a[c],e),o?aa.addScaledVector(Dl,u):aa.addScaledVector(Dl.sub(n),u))}n.add(aa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere),Qr.applyMatrix4(r),Oi.copy(t.ray).recast(t.near),!(Qr.containsPoint(Oi.origin)===!1&&(Oi.intersectSphere(Qr,vh)===null||Oi.origin.distanceToSquared(vh)>(t.far-t.near)**2))&&(yh.copy(r).invert(),Oi.copy(t.ray).applyMatrix4(yh),!(n.boundingBox!==null&&Oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Oi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let f=d[p],g=a[f.materialIndex],M=Math.max(f.start,m.start),T=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let S=M,E=T;S<E;S+=3){let w=o.getX(S),x=o.getX(S+1),b=o.getX(S+2);s=la(this,g,t,n,c,h,u,w,x,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let p=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let f=p,g=_;f<g;f+=3){let M=o.getX(f),T=o.getX(f+1),S=o.getX(f+2);s=la(this,a,t,n,c,h,u,M,T,S),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let f=d[p],g=a[f.materialIndex],M=Math.max(f.start,m.start),T=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let S=M,E=T;S<E;S+=3){let w=S,x=S+1,b=S+2;s=la(this,g,t,n,c,h,u,w,x,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let p=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let f=p,g=_;f<g;f+=3){let M=f,T=f+1,S=f+2;s=la(this,a,t,n,c,h,u,M,T,S),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function Qd(i,t,e,n,s,r,a,o){let l;if(t.side===Ge?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ri,o),l===null)return null;oa.copy(o),oa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(oa);return c<e.near||c>e.far?null:{distance:c,point:oa.clone(),object:i}}function la(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ta),i.getVertexAttribute("position",l,ea),i.getVertexAttribute("position",c,na);let h=Qd(i,t,e,n,ta,ea,na,wh);if(h){let u=new F;Ss.getBarycoord(wh,ta,ea,na,u),s&&(i.getVertexAttribute("uv",o,ia),i.getVertexAttribute("uv",l,sa),i.getVertexAttribute("uv",c,ra),h.uv=new Ft().addScaledVector(ia,u.x).addScaledVector(sa,u.y).addScaledVector(ra,u.z)),r&&(i.getVertexAttribute("uv1",o,ia),i.getVertexAttribute("uv1",l,sa),i.getVertexAttribute("uv1",c,ra),h.uv1=new Ft().addScaledVector(ia,u.x).addScaledVector(sa,u.y).addScaledVector(ra,u.z)),a&&(i.getVertexAttribute("normal",o,Mh),i.getVertexAttribute("normal",l,bh),i.getVertexAttribute("normal",c,Sh),h.normal=new F().addScaledVector(Mh,u.x).addScaledVector(bh,u.y).addScaledVector(Sh,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};Ss.getNormal(ta,ea,na,d.normal),h.face=d,h.barycoord=u}return h}var Es=class extends ze{constructor(t=null,e=1,n=1,s,r,a,o,l,c=pe,h=pe,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bi=new bi,tf=new Ft(.5,.5),ca=new F,Gi=class{constructor(t=new Dn,e=new Dn,n=new Dn,s=new Dn,r=new Dn,a=new Dn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Sn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],m=r[7],p=r[8],_=r[9],f=r[10],g=r[11],M=r[12],T=r[13],S=r[14],E=r[15];if(s[0].setComponents(c-a,m-h,g-p,E-M).normalize(),s[1].setComponents(c+a,m+h,g+p,E+M).normalize(),s[2].setComponents(c+o,m+u,g+_,E+T).normalize(),s[3].setComponents(c-o,m-u,g-_,E-T).normalize(),n)s[4].setComponents(l,d,f,S).normalize(),s[5].setComponents(c-l,m-d,g-f,E-S).normalize();else if(s[4].setComponents(c-l,m-d,g-f,E-S).normalize(),e===Sn)s[5].setComponents(c+l,m+d,g+f,E+S).normalize();else if(e===nr)s[5].setComponents(l,d,f,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(t){Bi.center.set(0,0,0);let e=tf.distanceTo(t.center);return Bi.radius=.7071067811865476+e,Bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ca.x=s.normal.x>0?t.max.x:t.min.x,ca.y=s.normal.y>0?t.max.y:t.min.y,ca.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ca)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Th=new Me,Pa=class i{constructor(){this.coordinateSystem=Sn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Th.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Gi),n[s].setFromProjectionMatrix(Th,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Gi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ur=class extends ze{constructor(t=[],e=hi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},li=class extends ze{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ci=class extends ze{constructor(t,e,n=Fn,s,r,a,o=pe,l=pe,c,h=Xn,u=1){if(h!==Xn&&h!==Jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ms(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},dr=class extends ci{constructor(t,e=Fn,n=hi,s,r,a=pe,o=pe,l,c=Xn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},fr=class extends ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},wi=class i extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,m=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(u,2));function p(_,f,g,M,T,S,E,w,x,b,C){let A=S/x,N=E/b,D=S/2,P=E/2,O=w/2,H=x+1,X=b+1,B=0,K=0,W=new F;for(let j=0;j<X;j++){let xt=j*N-P;for(let vt=0;vt<H;vt++){let Wt=vt*A-D;W[_]=Wt*M,W[f]=xt*T,W[g]=O,c.push(W.x,W.y,W.z),W[_]=0,W[f]=0,W[g]=w>0?1:-1,h.push(W.x,W.y,W.z),u.push(vt/x),u.push(1-j/b),B+=1}}for(let j=0;j<b;j++)for(let xt=0;xt<x;xt++){let vt=d+xt+H*j,Wt=d+xt+H*(j+1),Z=d+(xt+1)+H*(j+1),pt=d+(xt+1)+H*j;l.push(vt,Wt,pt),l.push(Wt,Z,pt),K+=6}o.addGroup(m,K,C),m+=K,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},pr=class i extends Ce{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,m=2*u+d,p=n*2+r,_=s+1,f=new F,g=new F;for(let M=0;M<=p;M++){let T=0,S=0,E=0,w=0;if(M<=n){let C=M/n,A=C*Math.PI/2;S=-h-t*Math.cos(A),E=t*Math.sin(A),w=-t*Math.cos(A),T=C*u}else if(M<=n+r){let C=(M-n)/r;S=-h+C*e,E=t,w=0,T=u+C*d}else{let C=(M-n-r)/n,A=C*Math.PI/2;S=h+t*Math.sin(A),E=t*Math.cos(A),w=t*Math.sin(A),T=u+d+C*u}let x=Math.max(0,Math.min(1,T/m)),b=0;M===0?b=-.5/s:M===p&&(b=.5/s);for(let C=0;C<=s;C++){let A=C/s,N=A*Math.PI*2,D=Math.sin(N),P=Math.cos(N);g.x=-E*P,g.y=S,g.z=E*D,o.push(g.x,g.y,g.z),f.set(-E*P,w,E*D),f.normalize(),l.push(f.x,f.y,f.z),c.push(A+b,x)}if(M>0){let C=(M-1)*_;for(let A=0;A<s;A++){let N=C+A,D=C+A+1,P=M*_+A,O=M*_+A+1;a.push(N,D,P),a.push(D,O,P)}}}this.setIndex(a),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(l,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var As=class i extends Ce{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],m=[],p=0,_=[],f=n/2,g=0;M(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(m,2));function M(){let S=new F,E=new F,w=0,x=(e-t)/n;for(let b=0;b<=r;b++){let C=[],A=b/r,N=A*(e-t)+t;for(let D=0;D<=s;D++){let P=D/s,O=P*l+o,H=Math.sin(O),X=Math.cos(O);E.x=N*H,E.y=-A*n+f,E.z=N*X,u.push(E.x,E.y,E.z),S.set(H,x,X).normalize(),d.push(S.x,S.y,S.z),m.push(P,1-A),C.push(p++)}_.push(C)}for(let b=0;b<s;b++)for(let C=0;C<r;C++){let A=_[C][b],N=_[C+1][b],D=_[C+1][b+1],P=_[C][b+1];(t>0||C!==0)&&(h.push(A,N,P),w+=3),(e>0||C!==r-1)&&(h.push(N,D,P),w+=3)}c.addGroup(g,w,0),g+=w}function T(S){let E=p,w=new Ft,x=new F,b=0,C=S===!0?t:e,A=S===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,f*A,0),d.push(0,A,0),m.push(.5,.5),p++;let N=p;for(let D=0;D<=s;D++){let O=D/s*l+o,H=Math.cos(O),X=Math.sin(O);x.x=C*X,x.y=f*A,x.z=C*H,u.push(x.x,x.y,x.z),d.push(0,A,0),w.x=H*.5+.5,w.y=X*.5*A+.5,m.push(w.x,w.y),p++}for(let D=0;D<s;D++){let P=E+D,O=N+D;S===!0?h.push(O,O+1,P):h.push(O+1,O,P),b+=3}c.addGroup(g,b,S===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},mr=class i extends As{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},La=class i extends Ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let T=new F,S=new F,E=new F;for(let w=0;w<e.length;w+=3)m(e[w+0],T),m(e[w+1],S),m(e[w+2],E),l(T,S,E,M)}function l(M,T,S,E){let w=E+1,x=[];for(let b=0;b<=w;b++){x[b]=[];let C=M.clone().lerp(S,b/w),A=T.clone().lerp(S,b/w),N=w-b;for(let D=0;D<=N;D++)D===0&&b===w?x[b][D]=C:x[b][D]=C.clone().lerp(A,D/N)}for(let b=0;b<w;b++)for(let C=0;C<2*(w-b)-1;C++){let A=Math.floor(C/2);C%2===0?(d(x[b][A+1]),d(x[b+1][A]),d(x[b][A])):(d(x[b][A+1]),d(x[b+1][A+1]),d(x[b+1][A]))}}function c(M){let T=new F;for(let S=0;S<r.length;S+=3)T.x=r[S+0],T.y=r[S+1],T.z=r[S+2],T.normalize().multiplyScalar(M),r[S+0]=T.x,r[S+1]=T.y,r[S+2]=T.z}function h(){let M=new F;for(let T=0;T<r.length;T+=3){M.x=r[T+0],M.y=r[T+1],M.z=r[T+2];let S=f(M)/2/Math.PI+.5,E=g(M)/Math.PI+.5;a.push(S,1-E)}p(),u()}function u(){for(let M=0;M<a.length;M+=6){let T=a[M+0],S=a[M+2],E=a[M+4],w=Math.max(T,S,E),x=Math.min(T,S,E);w>.9&&x<.1&&(T<.2&&(a[M+0]+=1),S<.2&&(a[M+2]+=1),E<.2&&(a[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function m(M,T){let S=M*3;T.x=t[S+0],T.y=t[S+1],T.z=t[S+2]}function p(){let M=new F,T=new F,S=new F,E=new F,w=new Ft,x=new Ft,b=new Ft;for(let C=0,A=0;C<r.length;C+=9,A+=6){M.set(r[C+0],r[C+1],r[C+2]),T.set(r[C+3],r[C+4],r[C+5]),S.set(r[C+6],r[C+7],r[C+8]),w.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),b.set(a[A+4],a[A+5]),E.copy(M).add(T).add(S).divideScalar(3);let N=f(E);_(w,A+0,M,N),_(x,A+2,T,N),_(b,A+4,S,N)}}function _(M,T,S,E){E<0&&M.x===1&&(a[T]=M.x-1),S.x===0&&S.z===0&&(a[T]=E/2/Math.PI+.5)}function f(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var gr=class i extends La{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},$n=class i extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,m=[],p=[],_=[],f=[];for(let g=0;g<h;g++){let M=g*d-a;for(let T=0;T<c;T++){let S=T*u-r;p.push(S,-M,0),_.push(0,0,1),f.push(T/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){let T=M+c*g,S=M+c*(g+1),E=M+1+c*(g+1),w=M+1+c*g;m.push(T,S,w),m.push(S,E,w)}this.setIndex(m),this.setAttribute("position",new Zt(p,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Rs=class i extends Ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new F,d=new F,m=[],p=[],_=[],f=[];for(let g=0;g<=n;g++){let M=[],T=g/n,S=a+T*o,E=t*Math.cos(S),w=Math.sqrt(t*t-E*E),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let C=b/e,A=s+C*r;u.x=-w*Math.cos(A),u.y=E,u.z=w*Math.sin(A),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),f.push(C+x,1-T),M.push(c++)}h.push(M)}for(let g=0;g<n;g++)for(let M=0;M<e;M++){let T=h[g][M+1],S=h[g][M],E=h[g+1][M],w=h[g+1][M+1];(g!==0||a>0)&&m.push(T,S,w),(g!==n-1||l<Math.PI)&&m.push(S,E,w)}this.setIndex(m),this.setAttribute("position",new Zt(p,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function $i(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Eh(s))s.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Eh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function $e(i){let t={};for(let e=0;e<i.length;e++){let n=$i(i[e]);for(let s in n)t[s]=n[s]}return t}function Eh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ef(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function pc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}var xu={clone:$i,merge:$e},nf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends Si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nf,this.fragmentShader=sf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$i(t.uniforms),this.uniformsGroups=ef(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Kt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ie().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Me().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Na=class extends en{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Da=class extends Si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=eu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ua=class extends Si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ms(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ha(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ti=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fa=class extends Ti{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fl,endingEnd:Fl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ol:r=t,o=2*e-n;break;case Bl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ol:a=t,l=2*n-e;break;case Bl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,p=(n-e)/(s-e),_=p*p,f=_*p,g=-d*f+2*d*_-d*p,M=(1+d)*f+(-1.5-2*d)*_+(-.5+d)*p+1,T=(-1-m)*f+(1.5+m)*_+.5*p,S=m*f-m*_;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+M*a[c+E]+T*a[l+E]+S*a[u+E];return r}},Oa=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Ba=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ka=class extends Ti{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),_=1-p;for(let f=0;f!==o;++f)r[f]=a[c+f]*_+a[l+f]*p;return r}let d=o*2,m=t-1;for(let p=0;p!==o;++p){let _=a[c+p],f=a[l+p],g=m*d+p*2,M=u[g],T=u[g+1],S=t*d+p*2,E=h[S],w=h[S+1],x=af(n,e,M,E,s);r[p]=_u(x,_,T,w,f)}return r}};function _u(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function rf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function af(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=_u(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=rf(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var hn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ms(e,this.TimeBufferType),this.values=ms(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ms(t.times,Array),values:ms(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ha(t.settings)&&(n.settings={inTangents:ms(t.settings.inTangents,Array),outTangents:ms(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Oa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ka(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case tr:e=this.InterpolantFactoryMethodDiscrete;break;case Ta:e=this.InterpolantFactoryMethodLinear;break;case pa:e=this.InterpolantFactoryMethodSmooth;break;case Ul:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ut("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tr;case this.InterpolantFactoryMethodLinear:return Ta;case this.InterpolantFactoryMethodSmooth:return pa;case this.InterpolantFactoryMethodBezier:return Ul}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ha(this.settings)&&(Ah(this.settings.inTangents,t),Ah(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ha(this.settings)&&(Rh(this.settings.inTangents,t),Rh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(It("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(It("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){It("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){It("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Dd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){It("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===pa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,m=u+n;for(let p=0;p!==n;++p){let _=e[u+p];if(_!==e[d+p]||_!==e[m+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let m=0;m!==n;++m)e[d+m]=e[u+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ha(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ah(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Rh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}hn.prototype.ValueTypeName="";hn.prototype.TimeBufferType=Float32Array;hn.prototype.ValueBufferType=Float32Array;hn.prototype.DefaultInterpolation=Ta;var Ei=class extends hn{constructor(t,e,n){super(t,e,n)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=tr;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends hn{constructor(t,e,n,s){super(t,e,n,s)}};za.prototype.ValueTypeName="color";var Ga=class extends hn{constructor(t,e,n,s){super(t,e,n,s)}};Ga.prototype.ValueTypeName="number";var Ha=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Yn.slerpFlat(r,0,a,c-o,a,c,l);return r}},xr=class extends hn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ha(this.times,this.values,this.getValueSize(),t)}};xr.prototype.ValueTypeName="quaternion";xr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends hn{constructor(t,e,n){super(t,e,n)}};Ai.prototype.ValueTypeName="string";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=tr;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends hn{constructor(t,e,n,s){super(t,e,n,s)}};Va.prototype.ValueTypeName="vector";var Wa=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let m=c[u],p=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yu=new Wa,Xa=class{constructor(t){this.manager=t!==void 0?t:yu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Xa.DEFAULT_MATERIAL_NAME="__DEFAULT";var ua=new F,da=new Yn,Hn=new F,_r=class extends Un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ua,da,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ua,da,Hn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ua,da,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ua,da,Hn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},yi=new F,Ch=new Ft,Ih=new Ft,Ke=class extends _r{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ea*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ul*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ea*2*Math.atan(Math.tan(ul*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yi.x,yi.y).multiplyScalar(-t/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-t/yi.z)}getViewSize(t,e){return this.getViewBounds(t,Ch,Ih),e.subVectors(Ih,Ch)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ul*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var qa=class extends _r{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var gs=-90,xs=1,Cs=class extends Un{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ke(gs,xs,t,e);s.layers=this.layers,this.add(s);let r=new Ke(gs,xs,t,e);r.layers=this.layers,this.add(r);let a=new Ke(gs,xs,t,e);a.layers=this.layers,this.add(a);let o=new Ke(gs,xs,t,e);o.layers=this.layers,this.add(o);let l=new Ke(gs,xs,t,e);l.layers=this.layers,this.add(l);let c=new Ke(gs,xs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,m),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ya=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var mc="\\[\\]\\.:\\/",of=new RegExp("["+mc+"]","g"),gc="[^"+mc+"]",lf="[^"+mc.replace("\\.","")+"]",cf=/((?:WC+[\/:])*)/.source.replace("WC",gc),hf=/(WCOD+)?/.source.replace("WCOD",lf),uf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gc),df=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gc),ff=new RegExp("^"+cf+hf+uf+df+"$"),pf=["material","materials","bones","map"],fa=["__proto__","constructor","prototype"],kl=class{constructor(t,e,n){let s=n||fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},fe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(of,"")}static parseTrackName(t){let e=ff.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);pf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(fa.includes(n)||fa.includes(e.objectIndex)||fa.includes(s)||fa.includes(r)){It("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){It("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){It("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){It("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){It("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){It("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){It("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){It("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;It("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){It("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fe.Composite=kl;fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fe.prototype.GetterByBindingType=[fe.prototype._getValue_direct,fe.prototype._getValue_array,fe.prototype._getValue_arrayElement,fe.prototype._getValue_toArray];fe.prototype.SetterByBindingTypeAndVersioning=[[fe.prototype._setValue_direct,fe.prototype._setValue_direct_setNeedsUpdate,fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_array,fe.prototype._setValue_array_setNeedsUpdate,fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_arrayElement,fe.prototype._setValue_arrayElement_setNeedsUpdate,fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_fromArray,fe.prototype._setValue_fromArray_setNeedsUpdate,fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dx=new Float32Array(1);var bc=class bc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};bc.prototype.isMatrix2=!0;var zl=bc;function xc(i,t,e,n){let s=mf(n);switch(e){case ac:return i*t;case lc:return i*t/s.components*s.byteLength;case Qa:return i*t/s.components*s.byteLength;case Ii:return i*t*2/s.components*s.byteLength;case to:return i*t*2/s.components*s.byteLength;case oc:return i*t*3/s.components*s.byteLength;case dn:return i*t*4/s.components*s.byteLength;case eo:return i*t*4/s.components*s.byteLength;case br:case Sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wr:case Tr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case io:case ro:return Math.max(i,16)*Math.max(t,8)/4;case no:case so:return Math.max(i,8)*Math.max(t,8)/2;case ao:case oo:case co:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case lo:case Er:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case po:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case mo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case go:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case _o:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case yo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case vo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case bo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case So:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case wo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case To:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Eo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ao:case Ro:case Co:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Io:case Po:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ar:case Lo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mf(i){switch(i){case un:case nc:return{byteLength:1,components:1};case Ns:case ic:case On:return{byteLength:2,components:1};case Ka:case ja:return{byteLength:2,components:4};case Fn:case Ja:case nn:return{byteLength:4,components:1};case sc:case rc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Gu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function xf(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let m=0;for(let p=1;p<d.length;p++){let _=d[m],f=d[p];f.start<=_.start+_.count+1?_.count=Math.max(_.count,f.start+f.count-_.start):(++m,d[m]=f)}d.length=m+1;for(let p=0,_=d.length;p<_;p++){let f=d[p];i.bufferSubData(h,f.start*u.BYTES_PER_ELEMENT,u,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var _f=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,vf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Tf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ef=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Af=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,If=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Pf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Lf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Of=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Gf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Hf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Vf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yf="gl_FragColor = linearToOutputTexel( gl_FragColor );",$f=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Jf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Kf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,jf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,tp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ep=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,np=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ip=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,rp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ap=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,op=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,cp=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,hp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,up=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,mp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,gp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,xp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_p=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,vp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ep=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ap=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ip=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pp=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Np=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Dp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Up=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Fp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Gp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Yp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$p=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,em=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,nm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,im=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,rm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,am=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,om=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,um=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,dm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_m=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,wm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Tm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Em=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Im=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Pm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Lm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Um=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Fm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Om=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Bm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,km=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Hm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,qm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ym=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$m=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Zm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Jm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ht={alphahash_fragment:_f,alphahash_pars_fragment:yf,alphamap_fragment:vf,alphamap_pars_fragment:Mf,alphatest_fragment:bf,alphatest_pars_fragment:Sf,aomap_fragment:wf,aomap_pars_fragment:Tf,batching_pars_vertex:Ef,batching_vertex:Af,begin_vertex:Rf,beginnormal_vertex:Cf,bsdfs:If,iridescence_fragment:Pf,bumpmap_pars_fragment:Lf,clipping_planes_fragment:Nf,clipping_planes_pars_fragment:Df,clipping_planes_pars_vertex:Uf,clipping_planes_vertex:Ff,color_fragment:Of,color_pars_fragment:Bf,color_pars_vertex:kf,color_vertex:zf,common:Gf,defaultnormal_vertex:Hf,displacementmap_pars_vertex:Vf,displacementmap_vertex:Wf,emissivemap_fragment:Xf,emissivemap_pars_fragment:qf,colorspace_fragment:Yf,colorspace_pars_fragment:$f,envmap_fragment:Zf,envmap_common_pars_fragment:Jf,envmap_pars_fragment:Kf,envmap_pars_vertex:jf,envmap_physical_pars_fragment:cp,envmap_vertex:Qf,fog_vertex:tp,fog_pars_vertex:ep,fog_fragment:np,fog_pars_fragment:ip,gradientmap_pars_fragment:sp,lightmap_pars_fragment:rp,lights_lambert_fragment:ap,lights_lambert_pars_fragment:op,lights_pars_begin:lp,lights_toon_fragment:hp,lights_toon_pars_fragment:up,lights_phong_fragment:dp,lights_phong_pars_fragment:fp,lights_physical_fragment:pp,lights_physical_pars_fragment:mp,lights_fragment_begin:gp,lights_fragment_maps:xp,lights_fragment_end:_p,lightprobes_pars_fragment:yp,logdepthbuf_fragment:vp,logdepthbuf_pars_fragment:Mp,logdepthbuf_pars_vertex:bp,logdepthbuf_vertex:Sp,map_fragment:wp,map_pars_fragment:Tp,map_particle_fragment:Ep,map_particle_pars_fragment:Ap,metalnessmap_fragment:Rp,metalnessmap_pars_fragment:Cp,morphinstance_vertex:Ip,morphcolor_vertex:Pp,morphnormal_vertex:Lp,morphtarget_pars_vertex:Np,morphtarget_vertex:Dp,normal_fragment_begin:Up,normal_fragment_maps:Fp,normal_pars_fragment:Op,normal_pars_vertex:Bp,normal_vertex:kp,normalmap_pars_fragment:zp,clearcoat_normal_fragment_begin:Gp,clearcoat_normal_fragment_maps:Hp,clearcoat_pars_fragment:Vp,iridescence_pars_fragment:Wp,opaque_fragment:Xp,packing:qp,premultiplied_alpha_fragment:Yp,project_vertex:$p,dithering_fragment:Zp,dithering_pars_fragment:Jp,roughnessmap_fragment:Kp,roughnessmap_pars_fragment:jp,shadowmap_pars_fragment:Qp,shadowmap_pars_vertex:tm,shadowmap_vertex:em,shadowmask_pars_fragment:nm,skinbase_vertex:im,skinning_pars_vertex:sm,skinning_vertex:rm,skinnormal_vertex:am,specularmap_fragment:om,specularmap_pars_fragment:lm,tonemapping_fragment:cm,tonemapping_pars_fragment:hm,transmission_fragment:um,transmission_pars_fragment:dm,uv_pars_fragment:fm,uv_pars_vertex:pm,uv_vertex:mm,worldpos_vertex:gm,background_vert:xm,background_frag:_m,backgroundCube_vert:ym,backgroundCube_frag:vm,cube_vert:Mm,cube_frag:bm,depth_vert:Sm,depth_frag:wm,distance_vert:Tm,distance_frag:Em,equirect_vert:Am,equirect_frag:Rm,linedashed_vert:Cm,linedashed_frag:Im,meshbasic_vert:Pm,meshbasic_frag:Lm,meshlambert_vert:Nm,meshlambert_frag:Dm,meshmatcap_vert:Um,meshmatcap_frag:Fm,meshnormal_vert:Om,meshnormal_frag:Bm,meshphong_vert:km,meshphong_frag:zm,meshphysical_vert:Gm,meshphysical_frag:Hm,meshtoon_vert:Vm,meshtoon_frag:Wm,points_vert:Xm,points_frag:qm,shadow_vert:Ym,shadow_frag:$m,sprite_vert:Zm,sprite_frag:Jm},Ir=class extends cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ur(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new wi(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:$i(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:Hi});r.uniforms.tEquirect.value=e;let a=new Te(s,r),o=e.minFilter;return e.minFilter===Wi&&(e.minFilter=ke),new Cs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Oo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Cs(1,10,null),this._boxMesh=new Te(new wi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===hi||t.mapping===Ci?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Bo(i,t,e){return new Ir(i,{minFilter:Wi,generateMipmaps:t,type:On,colorSpace:ki,depthBuffer:e})}function Us(i,t,e){return new en({name:i,uniforms:t,vertexShader:Ht.cube_vert,fragmentShader:e,side:Ge,blending:Hi,depthTest:!1,depthWrite:!1})}function vu(i){return Us(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Mu(i){return Us(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Km=256,bu=256,jm=512,Tc=class{constructor(t){this._cubeMapGenerator=new Oo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(No(6/r),16),Km),o=Math.min(2*a,bu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Bo(a,!1,!1),n.texture.minFilter=ke);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Qm());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===hi||t.mapping===Ci?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(No(s),bu),jm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Bo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Qm(){return Us("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ft={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},jn={basic:{uniforms:$e([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:$e([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Kt(0)},envMapIntensity:{value:1}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:$e([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:$e([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:$e([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Kt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:$e([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:$e([ft.points,ft.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:$e([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:$e([ft.common,ft.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:$e([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:$e([ft.sprite,ft.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distance:{uniforms:$e([ft.common,ft.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distance_vert,fragmentShader:Ht.distance_frag},shadow:{uniforms:$e([ft.lights,ft.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};jn.physical={uniforms:$e([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};var Uo={r:0,b:0,g:0},t0=new Me,Hu=new Ot;Hu.set(-1,0,0,0,1,0,0,0,1);function e0(i,t,e,n,s,r){let a=new Kt(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,m=new WeakMap,p=null;function _(E){let w=E.isScene===!0?E.background:null;if(w&&w.isTexture){let x=w.mapping;(x===hi||x===Ci||x===vr||x===Mr)&&E.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=f(E):w=t.get(w)}return w}function f(E){let w=E.background,x=m.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},m.set(E,x));let b=E.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==b){let C=w.image;if(!(C&&(w.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new Tc(i)),x.renderTarget=p.fromTexture(w,b,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function g(E){let w=!1,x=_(E);x===null?T(a,o):x&&x.isColor&&(T(x,1),w=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(E,w){let x=_(w);x&&x.isCubeTexture?(c===void 0&&(c=new Te(new wi(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:$i(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(t0.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Hu),c.material.toneMapped=Yt.getTransfer(x.colorSpace)!==ne,(h!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Te(new $n(2,2),new en({name:"BackgroundMaterial",uniforms:$i(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Yt.getTransfer(x.colorSpace)!==ne,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function T(E,w){E.getRGB(Uo,pc(i)),e.buffers.color.setClear(Uo.r,Uo.g,Uo.b,w,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,w=1){a.set(E),o=w,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,T(a,o)},render:g,addToRenderList:M,dispose:S}}function n0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(N,D,P,O,H){let X=!1,B=u(N,O,P,D);r!==B&&(r=B,c(r.object)),X=m(N,O,P,H),X&&p(N,O,P,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,S(N,D,P,O),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function u(N,D,P,O){let H=O.wireframe===!0,X=n[D.id];X===void 0&&(X={},n[D.id]=X);let B=N.isInstancedMesh===!0?N.id:0,K=X[B];K===void 0&&(K={},X[B]=K);let W=K[P.id];W===void 0&&(W={},K[P.id]=W);let j=W[H];return j===void 0&&(j=d(l()),W[H]=j),j}function d(N){let D=[],P=[],O=[];for(let H=0;H<e;H++)D[H]=0,P[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:P,attributeDivisors:O,object:N,attributes:{},index:null}}function m(N,D,P,O){let H=r.attributes,X=D.attributes,B=0,K=P.getAttributes();for(let W in K)if(K[W].location>=0){let xt=H[W],vt=X[W];if(vt===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(vt=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(vt=N.instanceColor)),xt===void 0||xt.attribute!==vt||vt&&xt.data!==vt.data)return!0;B++}return r.attributesNum!==B||r.index!==O}function p(N,D,P,O){let H={},X=D.attributes,B=0,K=P.getAttributes();for(let W in K)if(K[W].location>=0){let xt=X[W];xt===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(xt=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(xt=N.instanceColor));let vt={};vt.attribute=xt,xt&&xt.data&&(vt.data=xt.data),H[W]=vt,B++}r.attributes=H,r.attributesNum=B,r.index=O}function _(){let N=r.newAttributes;for(let D=0,P=N.length;D<P;D++)N[D]=0}function f(N){g(N,0)}function g(N,D){let P=r.newAttributes,O=r.enabledAttributes,H=r.attributeDivisors;P[N]=1,O[N]===0&&(i.enableVertexAttribArray(N),O[N]=1),H[N]!==D&&(i.vertexAttribDivisor(N,D),H[N]=D)}function M(){let N=r.newAttributes,D=r.enabledAttributes;for(let P=0,O=D.length;P<O;P++)D[P]!==N[P]&&(i.disableVertexAttribArray(P),D[P]=0)}function T(N,D,P,O,H,X,B){B===!0?i.vertexAttribIPointer(N,D,P,H,X):i.vertexAttribPointer(N,D,P,O,H,X)}function S(N,D,P,O){_();let H=O.attributes,X=P.getAttributes(),B=D.defaultAttributeValues;for(let K in X){let W=X[K];if(W.location>=0){let j=H[K];if(j===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(j=N.instanceColor)),j!==void 0){let xt=j.normalized,vt=j.itemSize,Wt=t.get(j);if(Wt===void 0)continue;let Z=Wt.buffer,pt=Wt.type,bt=Wt.bytesPerElement,Ct=pt===i.INT||pt===i.UNSIGNED_INT||j.gpuType===Ja;if(j.isInterleavedBufferAttribute){let mt=j.data,kt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,Ee=j.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Pt=0;Pt<W.locationSize;Pt++)g(W.location+Pt,mt.meshPerAttribute);N.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Pt=0;Pt<W.locationSize;Pt++)f(W.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Pt=0;Pt<W.locationSize;Pt++)T(W.location+Pt,vt/W.locationSize,pt,xt,kt*bt,(Ee+vt/W.locationSize*Pt)*bt,Ct)}else{if(j.isInstancedBufferAttribute){for(let mt=0;mt<W.locationSize;mt++)g(W.location+mt,j.meshPerAttribute);N.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let mt=0;mt<W.locationSize;mt++)f(W.location+mt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let mt=0;mt<W.locationSize;mt++)T(W.location+mt,vt/W.locationSize,pt,xt,vt*bt,vt/W.locationSize*mt*bt,Ct)}}else if(B!==void 0){let xt=B[K];if(xt!==void 0)switch(xt.length){case 2:i.vertexAttrib2fv(W.location,xt);break;case 3:i.vertexAttrib3fv(W.location,xt);break;case 4:i.vertexAttrib4fv(W.location,xt);break;default:i.vertexAttrib1fv(W.location,xt)}}}}M()}function E(){C();for(let N in n){let D=n[N];for(let P in D){let O=D[P];for(let H in O){let X=O[H];for(let B in X)h(X[B].object),delete X[B];delete O[H]}}delete n[N]}}function w(N){if(n[N.id]===void 0)return;let D=n[N.id];for(let P in D){let O=D[P];for(let H in O){let X=O[H];for(let B in X)h(X[B].object),delete X[B];delete O[H]}}delete n[N.id]}function x(N){for(let D in n){let P=n[D];for(let O in P){let H=P[O];if(H[N.id]===void 0)continue;let X=H[N.id];for(let B in X)h(X[B].object),delete X[B];delete H[N.id]}}}function b(N){for(let D in n){let P=n[D],O=N.isInstancedMesh===!0?N.id:0,H=P[O];if(H!==void 0){for(let X in H){let B=H[X];for(let K in B)h(B[K].object),delete B[K];delete H[X]}delete P[O],Object.keys(P).length===0&&delete n[D]}}}function C(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:f,disableUnusedAttributes:M}}function i0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let m=0;m<h;m++)d+=c[m];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function s0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==dn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===On&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==un&&x!==nn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ut("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:S,maxSamples:E,samples:w}}function r0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Dn,o=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||n!==0||s;return s=d,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,m){let p=u.clippingPlanes,_=u.clipIntersection,f=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!f)r?h(null):c();else{let M=r?0:n,T=M*4,S=g.clippingState||null;l.value=S,S=h(p,d,T,m);for(let E=0;E!==T;++E)S[E]=e[E];g.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,m,p){let _=u!==null?u.length:0,f=null;if(_!==0){if(f=l.value,p!==!0||f===null){let g=m+_*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(f===null||f.length<g)&&(f=new Float32Array(g));for(let T=0,S=m;T!==_;++T,S+=4)a.copy(u[T]).applyMatrix4(M,o),a.normal.toArray(f,S),f[S+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,f}}var Su=256,a0=3,o0=20,Vu=256,Wu=16,l0=3,c0=new F,h0=new Kt,ko=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Oo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=c0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,m=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(h0));let f=new Cs(n,s,h);return f.position.copy(o),f.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=m,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Su,No(t))}_fromTexture(t,e){t.mapping===hi||t.mapping===Ci?this._setSize(t.image.length===0?Su:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Bo(t,!1,!1),n=Math.log2(t)-a0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=u0(),this._integrationMaterial=d0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Wu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-l0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Vu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=f0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function u0(){return Us("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function d0(){return Us("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function f0(){return Us("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${o0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function p0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,m=!1){return d==null?null:m?a(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===vr||m===Mr)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new Ir(p.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,p=m===vr||m===Mr,_=m===hi||m===Ci;if(p||_){let f=e.get(d),g=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new ko(i)),f=p?n.fromEquirectangular(d,f):n.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),f.texture;if(f!==void 0)return f.texture;{let M=d.image;return p&&M&&M.height>0||_&&M&&l(M)?(n===null&&(n=new ko(i)),f=p?n.fromEquirectangular(d):n.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),d.addEventListener("dispose",h),f.texture):null}}}return d}function o(d,m){return m===vr?d.mapping=hi:m===Mr&&(d.mapping=Ci),d}function l(d){let m=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&m++;return m===p}function c(d){let m=d.target;m.removeEventListener("dispose",c);let p=t.get(m);p!==void 0&&(t.delete(m),p.dispose())}function h(d){let m=d.target;m.removeEventListener("dispose",h);let p=e.get(m);p!==void 0&&(e.delete(m),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function m0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Wn("WebGLRenderer: "+n+" extension not supported."),s}}}function g0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let f in p.attributes)t.remove(p.attributes[f]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let f in _)t.update(_[f],i.ARRAY_BUFFER)}function u(p){let _=p.index,f=p.attributes.position,g=0;if(f===void 0)return;let M=_!==null?_.count:f.count-1,T=f.count>=65535?cr:lr,S=new T(Math.ceil(M/3)*6,1),E=S.array;if(_!==null){let x=_.array;g=_.version;for(let b=0,C=0;b<M;b+=3){let A=x[b+0],N=x[b+1],D=x[b+2];E[C++]=A,E[C++]=N,E[C++]=N,E[C++]=D,E[C++]=D,E[C++]=A}}else{g=f.version;for(let x=0,b=0;x<M;x+=3){let C=x+0,A=x+1,N=x+2;E[b++]=C,E[b++]=A,E[b++]=A,E[b++]=N,E[b++]=N,E[b++]=C}}S.version=g;let w=r.get(p);w&&t.remove(w),r.set(p,S)}function d(p){let _=r.get(p);if(_){let f=p.index;f!==null&&_.version<f.version&&u(p)}else u(p);return r.get(p)}function m(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:m}}function x0(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,u*a,m),e.update(d,n,m))}function h(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,m);let _=0;for(let f=0;f<m;f++)_+=d[f];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function _0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:It("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function y0(i,t,e){let n=new WeakMap,s=new ie;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let C=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],T=0;m===!0&&(T=1),p===!0&&(T=2),_===!0&&(T=3);let S=o.attributes.position.count*T,E=1;S>t.maxTextureSize&&(E=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let w=new Float32Array(S*E*4*u),x=new rr(w,S,E,u);x.type=nn,x.needsUpdate=!0;let b=T*4;for(let A=0;A<u;A++){let N=f[A],D=g[A],P=M[A],O=S*E*4*A;for(let H=0;H<N.count;H++){let X=H*b;m===!0&&(s.fromBufferAttribute(N,H),w[O+X+0]=s.x,w[O+X+1]=s.y,w[O+X+2]=s.z,w[O+X+3]=0),p===!0&&(s.fromBufferAttribute(D,H),w[O+X+4]=s.x,w[O+X+5]=s.y,w[O+X+6]=s.z,w[O+X+7]=0),_===!0&&(s.fromBufferAttribute(P,H),w[O+X+8]=s.x,w[O+X+9]=s.y,w[O+X+10]=s.z,w[O+X+11]=P.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new Ft(S,E)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];let p=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function v0(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var M0={[Yl]:"LINEAR_TONE_MAPPING",[$l]:"REINHARD_TONE_MAPPING",[Zl]:"CINEON_TONE_MAPPING",[Jl]:"ACES_FILMIC_TONE_MAPPING",[jl]:"AGX_TONE_MAPPING",[Ql]:"NEUTRAL_TONE_MAPPING",[Kl]:"CUSTOM_TONE_MAPPING"};function b0(i,t,e,n,s,r){let a=new cn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ce;h.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let u=new Na({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Te(h,u),m=new qa(-1,1,1,-1,0,1),p=null,_=null,f=!1,g,M=null,T=[],S=!1,E=performance.now();this.setSize=function(w,x){a.setSize(w,x),o!==null&&o.setSize(w,x),l!==null&&l.setSize(w,x);for(let b=0;b<T.length;b++){let C=T[b];C.setSize&&C.setSize(w,x)}},this.setEffects=function(w){T=w,S=T.length>0&&T[0].isRenderPass===!0;let x=a.width,b=a.height;T.length>0&&o===null&&(o=new cn(x,b,{type:On,depthBuffer:!1,stencilBuffer:!1}),l=new cn(x,b,{type:On,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&T.some(A=>A.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new ci(x,b),r===!0&&(c.format=Jn,c.type=Xi)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let A=0;A<T.length;A++){let N=T[A];N.setSize&&N.setSize(x,b),C&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(w,x){if(f||w.toneMapping===Zn&&T.length===0)return!1;if(M=x,x!==null){let b=x.width,C=x.height;(a.width!==b||a.height!==C)&&this.setSize(b,C)}return S===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=Zn,!0},this.hasRenderPass=function(){return S},this.end=function(w){w.toneMapping=g,f=!0;let x=performance.now(),b=(x-E)/1e3;E=x;let C=a,A=o;for(let N=0;N<T.length;N++){let D=T[N];D.enabled!==!1&&(D.render(w,A,C,b),D.needsSwap!==!1&&(C=A,A=A===o?l:o))}if(p!==w.outputColorSpace||_!==w.toneMapping){p=w.outputColorSpace,_=w.toneMapping,u.defines={},Yt.getTransfer(p)===ne&&(u.defines.SRGB_TRANSFER="");let N=M0[_];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,w.setRenderTarget(M),w.render(d,m),M=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Xu=new ze,qu=new ci(1,1),Yu=new dr(1),$u=new rr,Zu=new Ca,Ju=new ur,wu=[],Tu=[],Eu=new Float32Array(16),Au=new Float32Array(9),Ru=new Float32Array(4);function Fs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=wu[s];if(r===void 0&&(r=new Float32Array(s),wu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function De(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Go(i,t){let e=Tu[t];e===void 0&&(e=new Int32Array(t),Tu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function S0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function w0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),De(e,t)}}function T0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),De(e,t)}}function E0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),De(e,t)}}function A0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Ne(e,n))return;Ru.set(n),i.uniformMatrix2fv(this.addr,!1,Ru),De(e,n)}}function R0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Ne(e,n))return;Au.set(n),i.uniformMatrix3fv(this.addr,!1,Au),De(e,n)}}function C0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Ne(e,n))return;Eu.set(n),i.uniformMatrix4fv(this.addr,!1,Eu),De(e,n)}}function I0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function P0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),De(e,t)}}function L0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),De(e,t)}}function N0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),De(e,t)}}function D0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function U0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),De(e,t)}}function F0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),De(e,t)}}function O0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),De(e,t)}}function Ho(i){return i.version===0&&(i.compareFunction=dc,i.needsUpdate=!0),i}function B0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ho(qu):r=Xu,e.setTexture2D(t||r,s)}function k0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Zu,s)}function z0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ho(Yu):r=Ju,e.setTextureCube(t||r,s)}function G0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||$u,s)}function H0(i){switch(i){case 5126:return S0;case 35664:return w0;case 35665:return T0;case 35666:return E0;case 35674:return A0;case 35675:return R0;case 35676:return C0;case 5124:case 35670:return I0;case 35667:case 35671:return P0;case 35668:case 35672:return L0;case 35669:case 35673:return N0;case 5125:return D0;case 36294:return U0;case 36295:return F0;case 36296:return O0;case 35678:case 36198:case 36298:case 36306:case 35682:return B0;case 35679:case 36299:case 36307:return k0;case 35680:case 36300:case 36308:case 36293:return z0;case 36289:case 36303:case 36311:case 36292:return G0}}function V0(i,t){i.uniform1fv(this.addr,t)}function W0(i,t){let e=Fs(t,this.size,2);i.uniform2fv(this.addr,e)}function X0(i,t){let e=Fs(t,this.size,3);i.uniform3fv(this.addr,e)}function q0(i,t){let e=Fs(t,this.size,4);i.uniform4fv(this.addr,e)}function Y0(i,t){let e=Fs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function $0(i,t){let e=Fs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Z0(i,t){let e=Fs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function J0(i,t){i.uniform1iv(this.addr,t)}function K0(i,t){i.uniform2iv(this.addr,t)}function j0(i,t){i.uniform3iv(this.addr,t)}function Q0(i,t){i.uniform4iv(this.addr,t)}function tg(i,t){i.uniform1uiv(this.addr,t)}function eg(i,t){i.uniform2uiv(this.addr,t)}function ng(i,t){i.uniform3uiv(this.addr,t)}function ig(i,t){i.uniform4uiv(this.addr,t)}function sg(i,t,e){let n=this.cache,s=t.length,r=Go(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),De(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ho(qu):a=Xu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function rg(i,t,e){let n=this.cache,s=t.length,r=Go(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Zu,r[a])}function ag(i,t,e){let n=this.cache,s=t.length,r=Go(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),De(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ho(Yu):a=Ju;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function og(i,t,e){let n=this.cache,s=t.length,r=Go(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||$u,r[a])}function lg(i){switch(i){case 5126:return V0;case 35664:return W0;case 35665:return X0;case 35666:return q0;case 35674:return Y0;case 35675:return $0;case 35676:return Z0;case 5124:case 35670:return J0;case 35667:case 35671:return K0;case 35668:case 35672:return j0;case 35669:case 35673:return Q0;case 5125:return tg;case 36294:return eg;case 36295:return ng;case 36296:return ig;case 35678:case 36198:case 36298:case 36306:case 35682:return sg;case 35679:case 36299:case 36307:return rg;case 35680:case 36300:case 36308:case 36293:return ag;case 36289:case 36303:case 36311:case 36292:return og}}var Ec=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=H0(e.type)}},Ac=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lg(e.type)}},Rc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Sc=/(\w+)(\])?(\[|\.)?/g;function Cu(i,t){i.seq.push(t),i.map[t.id]=t}function cg(i,t,e){let n=i.name,s=n.length;for(Sc.lastIndex=0;;){let r=Sc.exec(n),a=Sc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Cu(e,c===void 0?new Ec(o,i,t):new Ac(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Rc(o),Cu(e,u)),e=u}}}var Ds=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);cg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Iu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var hg=37297,ug=0;function dg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Pu=new Ot;function fg(i){Yt._getMatrix(Pu,Yt.workingColorSpace,i);let t=`mat3( ${Pu.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(i)){case er:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Lu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+dg(i.getShaderSource(t),o)}else return r}function pg(i,t){let e=fg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var mg={[Yl]:"Linear",[$l]:"Reinhard",[Zl]:"Cineon",[Jl]:"ACESFilmic",[jl]:"AgX",[Ql]:"Neutral",[Kl]:"Custom"};function gg(i,t){let e=mg[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fo=new F;function xg(){Yt.getLuminanceCoefficients(Fo);let i=Fo.x.toFixed(4),t=Fo.y.toFixed(4),e=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _g(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cr).join(`
`)}function yg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Cr(i){return i!==""}function Nu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Du(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Mg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cc(i){return i.replace(Mg,bg)}function bg(i,t){let e=Ht[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Cc(e)}var Sg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uu(i){return i.replace(Sg,wg)}function wg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Tg={[yr]:"SHADOWMAP_TYPE_PCF",[Is]:"SHADOWMAP_TYPE_VSM"};function Eg(i){return Tg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ag={[Ci]:"ENVMAP_MODE_REFRACTION"};function Rg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ag[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Cg={[ql]:"ENVMAP_BLENDING_MULTIPLY",[jh]:"ENVMAP_BLENDING_MIX",[Qh]:"ENVMAP_BLENDING_ADD"};function Ig(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Cg[i.combine]||"ENVMAP_BLENDING_NONE"}function Pg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Eg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Rg(e),u=Ig(e),d=_g(e),m=yg(r),p=s.createProgram(),_,f,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Cr).join(`
`),_.length>0&&(_+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Cr).join(`
`),f.length>0&&(f+=`
`)):(_=[Fu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cr).join(`
`),f=[Fu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zn?"#define TONE_MAPPING":"",e.toneMapping!==Zn?Ht.tonemapping_pars_fragment:"",e.toneMapping!==Zn?gg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,pg("linearToOutputTexel",e.outputColorSpace),xg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Cr).join(`
`)),a=Cc(a),a=Nu(a,e),a=Du(a,e),o=Cc(o),o=Nu(o,e),o=Du(o,e),a=Uu(a),o=Uu(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,f=["#define varying in",e.glslVersion===qi?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qi?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=g+_+a,T=g+f+o,S=Iu(s,s.VERTEX_SHADER,M),E=Iu(s,s.FRAGMENT_SHADER,T);s.attachShader(p,S),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(A){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(S)||"",P=s.getShaderInfoLog(E)||"",O=N.trim(),H=D.trim(),X=P.trim(),B=!0,K=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,E);else{let W=Lu(s,S,"vertex"),j=Lu(s,E,"fragment");It("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+W+`
`+j)}else O!==""?Ut("WebGLProgram: Program Info Log:",O):(H===""||X==="")&&(K=!1);K&&(A.diagnostics={runnable:B,programLog:O,vertexShader:{log:H,prefix:_},fragmentShader:{log:X,prefix:f}})}s.deleteShader(S),s.deleteShader(E),x=new Ds(s,p),b=vg(s,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,hg)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ug++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=E,this}var Lg=0,Ic=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Pc(t),e.set(t,n)),n}},Pc=class{constructor(t){this.id=Lg++,this.code=t,this.usedTimes=0}};function Ng(i){return i===Ii||i===Er||i===Ar}function Dg(i,t,e,n,s,r){let a=new ar,o=new Ic,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,b,C,A,N,D){let P=A.fog,O=N.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=t.get(x.envMap||H,X),K=d[x.type],W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&Ut("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let j=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,xt=j!==void 0?j.length:0,vt=0;O.morphAttributes.position!==void 0&&(vt=1),O.morphAttributes.normal!==void 0&&(vt=2),O.morphAttributes.color!==void 0&&(vt=3);let Wt,Z,pt,bt;if(K){let dt=jn[K];Wt=dt.vertexShader,Z=dt.fragmentShader}else{Wt=x.vertexShader,Z=x.fragmentShader;let dt=o.getVertexShaderStage(x),Gt=o.getFragmentShaderStage(x);o.update(x,dt,Gt),pt=dt.id,bt=Gt.id}let Ct=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),kt=N.isInstancedMesh===!0,Ee=N.isBatchedMesh===!0,Pt=!!x.map,re=!!x.matcap,xe=!!B,Xt=xe&&B.isPMREMTexture===!0,Fe=!!x.aoMap,Se=!!x.lightMap,xn=!!x.bumpMap&&x.wireframe===!1,_e=!!x.normalMap,An=!!x.displacementMap,Oe=!!x.emissiveMap,rn=!!x.metalnessMap,_n=!!x.roughnessMap,yn=x.anisotropy>0,U=x.clearcoat>0,vn=x.diffuseRoughness>0,ye=x.dispersion>0,ve=x.retroreflectivity>0,at=x.iridescence>0,Pe=x.sheen>0,Lt=x.transmission>0,Bt=yn&&!!x.anisotropyMap,R=U&&!!x.clearcoatMap,y=U&&!!x.clearcoatNormalMap,k=U&&!!x.clearcoatRoughnessMap,tt=vn&&!!x.diffuseRoughnessMap,J=at&&!!x.iridescenceMap,st=at&&!!x.iridescenceThicknessMap,ot=Pe&&!!x.sheenColorMap,Y=Pe&&!!x.sheenRoughnessMap,$=!!x.specularMap,rt=!!x.specularColorMap,Mt=!!x.specularIntensityMap,I=Lt&&!!x.transmissionMap,q=Lt&&!!x.thicknessMap,et=!!x.gradientMap,it=!!x.alphaMap,ht=x.alphaTest>0,ut=!!x.alphaHash,Nt=!!x.extensions,nt=Zn;x.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(nt=i.toneMapping);let zt=Xt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Et={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:Wt,fragmentShader:Z,defines:x.defines,customVertexShaderID:pt,customFragmentShaderID:bt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:Ee,batchingColor:Ee&&N._colorsTexture!==null,instancing:kt,instancingColor:kt&&N.instanceColor!==null,instancingMorph:kt&&N.morphTexture!==null,outputColorSpace:Ct===null?i.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:Yt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Pt,matcap:re,envMap:xe,envMapMode:xe&&B.mapping,envMapPMREM:Xt,envMapMaxLod:Xt?zt.length-1:null,envMapSize:Xt?zt[0].width:null,aoMap:Fe,lightMap:Se,bumpMap:xn,normalMap:_e,displacementMap:An,emissiveMap:Oe,normalMapObjectSpace:_e&&x.normalMapType===nu,normalMapTangentSpace:_e&&x.normalMapType===cc,packedNormalMap:_e&&x.normalMapType===cc&&Ng(x.normalMap.format),metalnessMap:rn,roughnessMap:_n,anisotropy:yn,anisotropyMap:Bt,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:y,clearcoatRoughnessMap:k,diffuseRoughness:vn,diffuseRoughnessMap:tt,dispersion:ye,retroreflection:ve,iridescence:at,iridescenceMap:J,iridescenceThicknessMap:st,sheen:Pe,sheenColorMap:ot,sheenRoughnessMap:Y,specularMap:$,specularColorMap:rt,specularIntensityMap:Mt,transmission:Lt,transmissionMap:I,thicknessMap:q,gradientMap:et,opaque:x.transparent===!1&&x.blending===Ps&&x.alphaToCoverage===!1,alphaMap:it,alphaTest:ht,alphaHash:ut,combine:x.combine,mapUv:Pt&&m(x.map.channel),aoMapUv:Fe&&m(x.aoMap.channel),lightMapUv:Se&&m(x.lightMap.channel),bumpMapUv:xn&&m(x.bumpMap.channel),normalMapUv:_e&&m(x.normalMap.channel),displacementMapUv:An&&m(x.displacementMap.channel),emissiveMapUv:Oe&&m(x.emissiveMap.channel),metalnessMapUv:rn&&m(x.metalnessMap.channel),roughnessMapUv:_n&&m(x.roughnessMap.channel),anisotropyMapUv:Bt&&m(x.anisotropyMap.channel),clearcoatMapUv:R&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&m(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&m(x.diffuseRoughnessMap.channel),iridescenceMapUv:J&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:st&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:Y&&m(x.sheenRoughnessMap.channel),specularMapUv:$&&m(x.specularMap.channel),specularColorMapUv:rt&&m(x.specularColorMap.channel),specularIntensityMapUv:Mt&&m(x.specularIntensityMap.channel),transmissionMapUv:I&&m(x.transmissionMap.channel),thicknessMapUv:q&&m(x.thicknessMap.channel),alphaMapUv:it&&m(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(_e||yn),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!O.attributes.uv&&(Pt||it),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&_e===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:vt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(dt=>dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:Pt&&x.map.isVideoTexture===!0&&Yt.getTransfer(x.map.colorSpace)===ne,decodeVideoTextureEmissive:Oe&&x.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(x.emissiveMap.colorSpace)===ne,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ye,flipSided:x.side===Ge,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Nt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&x.extensions.multiDraw===!0||Ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)b.push(C),b.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(f(b,x),g(b,x)),b.push(x.customProgramCacheKey),b.join()}function f(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function g(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function M(x){let b=d[x.type],C;if(b){let A=jn[b];C=xu.clone(A.uniforms)}else C=x.uniforms;return C}function T(x,b){let C=h.get(b);return C!==void 0?++C.usedTimes:(C=new Pg(i,b,x,s),c.push(C),h.set(b,C)),C}function S(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:M,acquireProgram:T,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:w}}function Ug(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Fg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ou(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function o(d,m,p,_,f,g){let M=i[t];return M===void 0?(M={id:d.id,object:d,geometry:m,material:p,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:f,group:g},i[t]=M):(M.id=d.id,M.object=d,M.geometry=m,M.material=p,M.materialVariant=a(d),M.groupOrder=_,M.renderOrder=d.renderOrder,M.z=f,M.group=g),t++,M}function l(d,m,p,_,f,g,M){M.reversedDepth===!0&&(f=-f);let T=o(d,m,p,_,f,g);p.transmission>0?n.push(T):p.transparent===!0?s.push(T):e.push(T)}function c(d,m,p,_,f,g){let M=o(d,m,p,_,f,g);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):e.unshift(M)}function h(d,m){e.length>1&&e.sort(d||Fg),n.length>1&&n.sort(m||Ou),s.length>1&&s.sort(m||Ou)}function u(){for(let d=t,m=i.length;d<m;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Og(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Bu,i.set(n,[a])):s>=r.length?(a=new Bu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Bg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Kt};break;case"SpotLight":e={position:new F,direction:new F,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function kg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var zg=0;function Gg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Hg(i){let t=new Bg,e=kg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new Me,a=new Me;function o(c){let h=0,u=0,d=0,m=0,p=0,_=0,f=0,g=0,M=0,T=0,S=0,E=0,w=0,x=0,b=0,C=0;c.sort(Gg);for(let N=0,D=c.length;N<D;N++){let P=c[N],O=P.color,H=P.intensity,X=P.distance,B=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ii?B=P.shadow.map.texture:B=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=O.r*H,u+=O.g*H,d+=O.b*H;else if(P.isSunLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,j=e.get(P);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=j,n.sunShadowMap[p]=B;let xt=W.getViewportCount();for(let vt=0;vt<xt;vt++)n.sunShadowMatrix[_+vt]=W.getMatrix(vt),n.sunShadowCascade[_+vt]=W._cascadeData[vt];_+=xt,p++}n.sun[m]=K,m++}else if(P.isDirectionalLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,j=e.get(P);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.directionalShadow[f]=j,n.directionalShadowMap[f]=B,n.directionalShadowMatrix[f]=P.shadow.matrix,E++}n.directional[f]=K,f++}else if(P.isSpotLight){let K=t.get(P);K.position.setFromMatrixPosition(P.matrixWorld),K.color.copy(O).multiplyScalar(H),K.distance=X,K.coneCos=Math.cos(P.angle),K.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),K.decay=P.decay,n.spot[M]=K;let W=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,W.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[M]=W.matrix,P.castShadow){let j=e.get(P);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.spotShadow[M]=j,n.spotShadowMap[M]=B,x++}M++}else if(P.isRectAreaLight){let K=t.get(P);K.color.copy(O).multiplyScalar(H),K.halfWidth.set(P.width*.5,0,0),K.halfHeight.set(0,P.height*.5,0),n.rectArea[T]=K,T++}else if(P.isPointLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),K.distance=P.distance,K.decay=P.decay,P.castShadow){let W=P.shadow,j=e.get(P);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,j.shadowCameraNear=W.camera.near,j.shadowCameraFar=W.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=P.shadow.matrix,w++}n.point[g]=K,g++}else if(P.isHemisphereLight){let K=t.get(P);K.skyColor.copy(P.color).multiplyScalar(H),K.groundColor.copy(P.groundColor).multiplyScalar(H),n.hemi[S]=K,S++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.sunLength!==m||A.directionalLength!==f||A.pointLength!==g||A.spotLength!==M||A.rectAreaLength!==T||A.hemiLength!==S||A.numSunShadows!==p||A.numDirectionalShadows!==E||A.numPointShadows!==w||A.numSpotShadows!==x||A.numSpotMaps!==b)&&(n.sun.length=m,n.directional.length=f,n.spot.length=M,n.rectArea.length=T,n.point.length=g,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-C,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=C,A.sunLength=m,A.directionalLength=f,A.pointLength=g,A.spotLength=M,A.rectAreaLength=T,A.hemiLength=S,A.numSunShadows=p,A.numDirectionalShadows=E,A.numPointShadows=w,A.numSpotShadows=x,A.numSpotMaps=b,n.version=zg++)}function l(c,h){let u=0,d=0,m=0,p=0,_=0,f=0,g=h.matrixWorldInverse;for(let M=0,T=c.length;M<T;M++){let S=c[M];if(S.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(g),u++}else if(S.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(S.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(S.isRectAreaLight){let E=n.rectArea[_];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let E=n.point[m];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),m++}else if(S.isHemisphereLight){let E=n.hemi[f];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(g),f++}}}return{setup:o,setupView:l,state:n}}function ku(i){let t=new Hg(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Vg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ku(i),t.set(s,[o])):r>=a.length?(o=new ku(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Wg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,qg=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Yg=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],zu=new Me,Rr=new F,wc=new F;function $g(i,t,e){let n=new Gi,s=new Ft,r=new Ft,a=new ie,o=new Da,l=new Ua,c={},h=e.maxTextureSize,u={[Ri]:Ge,[Ge]:Ri,[Ye]:Ye},d=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:Wg,fragmentShader:Xg}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let p=new Ce;p.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Te(p,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yr;let g=this.type;this.render=function(w,x,b){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;this.type===Nh&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yr);let C=i.getRenderTarget(),A=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Hi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let P=g!==this.type;P&&x.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(H=>H.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,H=w.length;O<H;O++){let X=w[O],B=X.shadow;if(B===void 0){Ut("WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let K=B.getFrameExtents();s.multiply(K),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,B.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=W,B.map===null||P===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Is){if(X.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new cn(s.x,s.y,{format:Ii,type:On,minFilter:ke,magFilter:ke,generateMipmaps:!1}),B.map.texture.name=X.name+".shadowMap",B.map.depthTexture=new ci(s.x,s.y,nn),B.map.depthTexture.name=X.name+".shadowMapDepth",B.map.depthTexture.format=Xn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=pe,B.map.depthTexture.magFilter=pe}else X.isPointLight?(B.map=new Ir(s.x),B.map.depthTexture=new dr(s.x,Fn)):(B.map=new cn(s.x,s.y),B.map.depthTexture=new ci(s.x,s.y,Fn)),B.map.depthTexture.name=X.name+".shadowMap",B.map.depthTexture.format=Xn,this.type===yr?(B.map.depthTexture.compareFunction=W?uc:hc,B.map.depthTexture.minFilter=ke,B.map.depthTexture.magFilter=ke):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=pe,B.map.depthTexture.magFilter=pe);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let j=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();X.isPointLight!==!0&&B.updateMatrices(X,b);let xt=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let vt=0;vt<j;vt++){let Wt=B.getCamera(vt);if(X.isPointLight){let Z=B.camera,pt=B.matrix,bt=X.distance||Z.far;bt!==Z.far&&(Z.far=bt,Z.updateProjectionMatrix()),Rr.setFromMatrixPosition(X.matrixWorld),Z.position.copy(Rr),wc.copy(Z.position),wc.add(qg[vt]),Z.up.copy(Yg[vt]),Z.lookAt(wc),Z.updateMatrixWorld(),pt.makeTranslation(-Rr.x,-Rr.y,-Rr.z),zu.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),B._frustum.setFromProjectionMatrix(zu,Z.coordinateSystem,Z.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,vt),i.clear();else{vt===0&&(i.setRenderTarget(B.map),i.clear());let Z=B.getViewport(vt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),D.viewport(a)}n=B.getFrustum(vt),S(x,b,Wt,X,xt,this.type)}B.isPointLightShadow!==!0&&this.type===Is&&M(B,b),B.needsUpdate=!1}g=this.type,f.needsUpdate=!1,i.setRenderTarget(C,A,N)};function M(w,x){let b=t.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null?w.mapPass=new cn(s.x,s.y,{format:Ii,type:On}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,b,d,_,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value.set(w.map.width,w.map.height),m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,b,m,_,null)}function T(w,x,b,C){let A=null,N=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)A=N;else if(A=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=A.uuid,P=x.uuid,O=c[D];O===void 0&&(O={},c[D]=O);let H=O[P];H===void 0&&(H=A.clone(),O[P]=H,x.addEventListener("dispose",E)),A=H}if(A.visible=x.visible,A.wireframe=x.wireframe,C===Is?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=i.properties.get(A);D.light=b}return A}function S(w,x,b,C,A,N){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===Is)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let O=t.update(w),H=w.material;if(Array.isArray(H)){let X=O.groups;for(let B=0,K=X.length;B<K;B++){let W=X[B],j=H[W.materialIndex];if(j&&j.visible){let xt=T(w,j,C,N);w.onBeforeShadow(i,w,x,b,O,xt,W),i.renderBufferDirect(b,null,O,xt,w,W),w.onAfterShadow(i,w,x,b,O,xt,W)}}}else if(H.visible){let X=T(w,H,C,N);w.onBeforeShadow(i,w,x,b,O,X,null),i.renderBufferDirect(b,null,O,X,w,null),w.onAfterShadow(i,w,x,b,O,X,null)}}let P=w.children;for(let O=0,H=P.length;O<H;O++)S(P[O],x,b,C,A,N)}function E(w){w.target.removeEventListener("dispose",E);for(let b in c){let C=c[b],A=w.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function Zg(i,t){function e(){let I=!1,q=new ie,et=null,it=new ie(0,0,0,0);return{setMask:function(ht){et!==ht&&!I&&(i.colorMask(ht,ht,ht,ht),et=ht)},setLocked:function(ht){I=ht},setClear:function(ht,ut,Nt,nt,zt){zt===!0&&(ht*=nt,ut*=nt,Nt*=nt),q.set(ht,ut,Nt,nt),it.equals(q)===!1&&(i.clearColor(ht,ut,Nt,nt),it.copy(q))},reset:function(){I=!1,et=null,it.set(-1,0,0,0)}}}function n(){let I=!1,q=!1,et=null,it=null,ht=null;return{setReversed:function(ut){if(q!==ut){let Nt=t.get("EXT_clip_control");ut?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),q=ut;let nt=ht;ht=null,this.setClear(nt)}},getReversed:function(){return q},setTest:function(ut){ut?mt(i.DEPTH_TEST):kt(i.DEPTH_TEST)},setMask:function(ut){et!==ut&&!I&&(i.depthMask(ut),et=ut)},setFunc:function(ut){if(q&&(ut=du[ut]),it!==ut){switch(ut){case ga:i.depthFunc(i.NEVER);break;case xa:i.depthFunc(i.ALWAYS);break;case _a:i.depthFunc(i.LESS);break;case ys:i.depthFunc(i.LEQUAL);break;case ya:i.depthFunc(i.EQUAL);break;case va:i.depthFunc(i.GEQUAL);break;case Ma:i.depthFunc(i.GREATER);break;case ba:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=ut}},setLocked:function(ut){I=ut},setClear:function(ut){ht!==ut&&(ht=ut,q&&(ut=1-ut),i.clearDepth(ut))},reset:function(){I=!1,et=null,it=null,ht=null,q=!1}}}function s(){let I=!1,q=null,et=null,it=null,ht=null,ut=null,Nt=null,nt=null,zt=null;return{setTest:function(Et){I||(Et?mt(i.STENCIL_TEST):kt(i.STENCIL_TEST))},setMask:function(Et){q!==Et&&!I&&(i.stencilMask(Et),q=Et)},setFunc:function(Et,dt,Gt){(et!==Et||it!==dt||ht!==Gt)&&(i.stencilFunc(Et,dt,Gt),et=Et,it=dt,ht=Gt)},setOp:function(Et,dt,Gt){(ut!==Et||Nt!==dt||nt!==Gt)&&(i.stencilOp(Et,dt,Gt),ut=Et,Nt=dt,nt=Gt)},setLocked:function(Et){I=Et},setClear:function(Et){zt!==Et&&(i.clearStencil(Et),zt=Et)},reset:function(){I=!1,q=null,et=null,it=null,ht=null,ut=null,Nt=null,nt=null,zt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},m=new WeakMap,p=[],_=null,f=!1,g=null,M=null,T=null,S=null,E=null,w=null,x=null,b=new Kt(0,0,0),C=0,A=!1,N=null,D=null,P=null,O=null,H=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,K=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=K>=2);let j=null,xt={},vt=i.getParameter(i.SCISSOR_BOX),Wt=i.getParameter(i.VIEWPORT),Z=new ie().fromArray(vt),pt=new ie().fromArray(Wt);function bt(I,q,et,it){let ht=new Uint8Array(4),ut=i.createTexture();i.bindTexture(I,ut),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<et;Nt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(q+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return ut}let Ct={};Ct[i.TEXTURE_2D]=bt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ct[i.TEXTURE_CUBE_MAP]=bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[i.TEXTURE_2D_ARRAY]=bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ct[i.TEXTURE_3D]=bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(i.DEPTH_TEST),a.setFunc(ys),_e(!1),An(Gl),mt(i.CULL_FACE),Se(Hi);function mt(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function kt(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Ee(I,q){return I===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===q&&d[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),d[i.DRAW_FRAMEBUFFER]=q,d[i.READ_FRAMEBUFFER]=q,!0):d[I]===q?!1:(i.bindFramebuffer(I,q),d[I]=q,!0)}function Pt(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),d[I]||null}function re(I,q){let et=p,it=!1;if(I){et=m.get(q),et===void 0&&(et=[],m.set(q,et));let ht=I.textures;if(et.length!==ht.length||et[0]!==i.COLOR_ATTACHMENT0){for(let ut=0,Nt=ht.length;ut<Nt;ut++)et[ut]=i.COLOR_ATTACHMENT0+ut;et.length=ht.length,it=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,it=!0);it&&i.drawBuffers(et)}function xe(I){return _!==I?(i.useProgram(I),_=I,!0):!1}let Xt={[Vi]:i.FUNC_ADD,[Uh]:i.FUNC_SUBTRACT,[Fh]:i.FUNC_REVERSE_SUBTRACT};Xt[Oh]=i.MIN,Xt[Bh]=i.MAX;let Fe={[kh]:i.ZERO,[zh]:i.ONE,[Gh]:i.SRC_COLOR,[Wl]:i.SRC_ALPHA,[Yh]:i.SRC_ALPHA_SATURATE,[Xh]:i.DST_COLOR,[Vh]:i.DST_ALPHA,[Hh]:i.ONE_MINUS_SRC_COLOR,[Xl]:i.ONE_MINUS_SRC_ALPHA,[qh]:i.ONE_MINUS_DST_COLOR,[Wh]:i.ONE_MINUS_DST_ALPHA,[$h]:i.CONSTANT_COLOR,[Zh]:i.ONE_MINUS_CONSTANT_COLOR,[Jh]:i.CONSTANT_ALPHA,[Kh]:i.ONE_MINUS_CONSTANT_ALPHA};function Se(I,q,et,it,ht,ut,Nt,nt,zt,Et){if(I===Hi){f===!0&&(kt(i.BLEND),f=!1);return}if(f===!1&&(mt(i.BLEND),f=!0),I!==Dh){if(I!==g||Et!==A){if((M!==Vi||E!==Vi)&&(i.blendEquation(i.FUNC_ADD),M=Vi,E=Vi),Et)switch(I){case Ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ls:i.blendFunc(i.ONE,i.ONE);break;case Hl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:It("WebGLState: Invalid blending: ",I);break}else switch(I){case Ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Hl:It("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vl:It("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:It("WebGLState: Invalid blending: ",I);break}T=null,S=null,w=null,x=null,b.set(0,0,0),C=0,g=I,A=Et}return}ht=ht||q,ut=ut||et,Nt=Nt||it,(q!==M||ht!==E)&&(i.blendEquationSeparate(Xt[q],Xt[ht]),M=q,E=ht),(et!==T||it!==S||ut!==w||Nt!==x)&&(i.blendFuncSeparate(Fe[et],Fe[it],Fe[ut],Fe[Nt]),T=et,S=it,w=ut,x=Nt),(nt.equals(b)===!1||zt!==C)&&(i.blendColor(nt.r,nt.g,nt.b,zt),b.copy(nt),C=zt),g=I,A=!1}function xn(I,q){I.side===Ye?kt(i.CULL_FACE):mt(i.CULL_FACE);let et=I.side===Ge;q&&(et=!et),_e(et),I.blending===Ps&&I.transparent===!1?Se(Hi):Se(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let it=I.stencilWrite;o.setTest(it),it&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),rn(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(I){N!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),N=I)}function An(I){I!==Ph?(mt(i.CULL_FACE),I!==D&&(I===Gl?i.cullFace(i.BACK):I===Lh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):kt(i.CULL_FACE),D=I}function Oe(I){I!==P&&(B&&i.lineWidth(I),P=I)}function rn(I,q,et){I?(mt(i.POLYGON_OFFSET_FILL),(O!==q||H!==et)&&(O=q,H=et,a.getReversed()&&(q=-q,et=-et),i.polygonOffset(q,et))):kt(i.POLYGON_OFFSET_FILL)}function _n(I){I?mt(i.SCISSOR_TEST):kt(i.SCISSOR_TEST)}function yn(I){I===void 0&&(I=i.TEXTURE0+X-1),j!==I&&(i.activeTexture(I),j=I)}function U(I,q,et){et===void 0&&(j===null?et=i.TEXTURE0+X-1:et=j);let it=xt[et];it===void 0&&(it={type:void 0,texture:void 0},xt[et]=it),(it.type!==I||it.texture!==q)&&(j!==et&&(i.activeTexture(et),j=et),i.bindTexture(I,q||Ct[I]),it.type=I,it.texture=q)}function vn(){let I=xt[j];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ye(){try{i.compressedTexImage2D(...arguments)}catch(I){It("WebGLState:",I)}}function ve(){try{i.compressedTexImage3D(...arguments)}catch(I){It("WebGLState:",I)}}function at(){try{i.texSubImage2D(...arguments)}catch(I){It("WebGLState:",I)}}function Pe(){try{i.texSubImage3D(...arguments)}catch(I){It("WebGLState:",I)}}function Lt(){try{i.compressedTexSubImage2D(...arguments)}catch(I){It("WebGLState:",I)}}function Bt(){try{i.compressedTexSubImage3D(...arguments)}catch(I){It("WebGLState:",I)}}function R(){try{i.texStorage2D(...arguments)}catch(I){It("WebGLState:",I)}}function y(){try{i.texStorage3D(...arguments)}catch(I){It("WebGLState:",I)}}function k(){try{i.texImage2D(...arguments)}catch(I){It("WebGLState:",I)}}function tt(){try{i.texImage3D(...arguments)}catch(I){It("WebGLState:",I)}}function J(I){return u[I]!==void 0?u[I]:i.getParameter(I)}function st(I,q){u[I]!==q&&(i.pixelStorei(I,q),u[I]=q)}function ot(I){Z.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Z.copy(I))}function Y(I){pt.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),pt.copy(I))}function $(I,q){let et=c.get(q);et===void 0&&(et=new WeakMap,c.set(q,et));let it=et.get(I);it===void 0&&(it=i.getUniformBlockIndex(q,I.name),i.uniformBlockBinding(q,it,it),et.set(I,it))}function rt(I,q,et){let ht=c.get(q).get(I);l[ht]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,ht,et),l[ht]=et)}function Mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,xt={},d={},l={},m=new WeakMap,p=[],_=null,f=!1,g=null,M=null,T=null,S=null,E=null,w=null,x=null,b=new Kt(0,0,0),C=0,A=!1,N=null,D=null,P=null,O=null,H=null,Z.set(0,0,i.canvas.width,i.canvas.height),pt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:kt,bindFramebuffer:Ee,getBoundFramebuffer:Pt,drawBuffers:re,useProgram:xe,setBlending:Se,setMaterial:xn,setFlipSided:_e,setCullFace:An,setLineWidth:Oe,setPolygonOffset:rn,setScissorTest:_n,activeTexture:yn,bindTexture:U,unbindTexture:vn,compressedTexImage2D:ye,compressedTexImage3D:ve,texImage2D:k,texImage3D:tt,pixelStorei:st,getParameter:J,updateUBOMapping:$,uniformBlockBinding:rt,texStorage2D:R,texStorage3D:y,texSubImage2D:at,texSubImage3D:Pe,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Bt,scissor:ot,viewport:Y,reset:Mt}}function Jg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ft,h=new WeakMap,u=new Set,d,m=new WeakMap,p=new Set,_=new FinalizationRegistry(R=>p.delete(R)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,y){return f?new OffscreenCanvas(R,y):ir("canvas")}function M(R,y,k){let tt=1,J=Bt(R);if((J.width>k||J.height>k)&&(tt=k/Math.max(J.width,J.height)),tt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let st=Math.floor(tt*J.width),ot=Math.floor(tt*J.height);d===void 0&&(d=g(st,ot));let Y=y?g(st,ot):d;return Y.width=st,Y.height=ot,Y.getContext("2d").drawImage(R,0,0,st,ot),Ut("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+st+"x"+ot+")."),Y}else return"data"in R&&Ut("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),R;return R}function T(R){return R.type===nn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function S(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(R,y,k,tt,J,st=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ot;tt&&(ot=t.get("EXT_texture_norm16"),ot||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=y;if(y===i.RED&&(k===i.FLOAT&&(Y=i.R32F),k===i.HALF_FLOAT&&(Y=i.R16F),k===i.UNSIGNED_BYTE&&(Y=i.R8),k===i.UNSIGNED_SHORT&&ot&&(Y=ot.R16_EXT),k===i.SHORT&&ot&&(Y=ot.R16_SNORM_EXT)),y===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.R8UI),k===i.UNSIGNED_SHORT&&(Y=i.R16UI),k===i.UNSIGNED_INT&&(Y=i.R32UI),k===i.BYTE&&(Y=i.R8I),k===i.SHORT&&(Y=i.R16I),k===i.INT&&(Y=i.R32I)),y===i.RG&&(k===i.FLOAT&&(Y=i.RG32F),k===i.HALF_FLOAT&&(Y=i.RG16F),k===i.UNSIGNED_BYTE&&(Y=i.RG8),k===i.UNSIGNED_SHORT&&ot&&(Y=ot.RG16_EXT),k===i.SHORT&&ot&&(Y=ot.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RG8UI),k===i.UNSIGNED_SHORT&&(Y=i.RG16UI),k===i.UNSIGNED_INT&&(Y=i.RG32UI),k===i.BYTE&&(Y=i.RG8I),k===i.SHORT&&(Y=i.RG16I),k===i.INT&&(Y=i.RG32I)),y===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),k===i.UNSIGNED_INT&&(Y=i.RGB32UI),k===i.BYTE&&(Y=i.RGB8I),k===i.SHORT&&(Y=i.RGB16I),k===i.INT&&(Y=i.RGB32I)),y===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),k===i.UNSIGNED_INT&&(Y=i.RGBA32UI),k===i.BYTE&&(Y=i.RGBA8I),k===i.SHORT&&(Y=i.RGBA16I),k===i.INT&&(Y=i.RGBA32I)),y===i.RGB&&(k===i.UNSIGNED_SHORT&&ot&&(Y=ot.RGB16_EXT),k===i.SHORT&&ot&&(Y=ot.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),y===i.RGBA){let $=st?er:Yt.getTransfer(J);k===i.FLOAT&&(Y=i.RGBA32F),k===i.HALF_FLOAT&&(Y=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Y=$===ne?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&ot&&(Y=ot.RGBA16_EXT),k===i.SHORT&&ot&&(Y=ot.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function x(R,y){let k;return R?y===null||y===Fn||y===Xi?k=i.DEPTH24_STENCIL8:y===nn?k=i.DEPTH32F_STENCIL8:y===Ns&&(k=i.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Fn||y===Xi?k=i.DEPTH_COMPONENT24:y===nn?k=i.DEPTH_COMPONENT32F:y===Ns&&(k=i.DEPTH_COMPONENT16),k}function b(R,y){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==pe&&R.minFilter!==ke?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function C(R){let y=new WeakRef(R);n.get(R).__ref=y,p.add(y),_.register(R,y,y)}function A(R){let y=n.get(R).__ref;y!==void 0&&(p.delete(y),_.unregister(y))}function N(R){P(R.target)}function D(R){O(R.target)}function P(R){R.removeEventListener("dispose",N),A(R),X(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function O(R){R.removeEventListener("dispose",D),A(R),K(R)}function H(){for(let R of p){let y=R.deref();y!==void 0&&(y.isRenderTarget===!0?O(y):P(y))}p.clear(),u.clear()}function X(R){let y=n.get(R);if(y.__webglInit===void 0)return;let k=R.source,tt=m.get(k);if(tt){let J=tt[y.__cacheKey];J.usedTimes--,J.usedTimes===0&&B(R),Object.keys(tt).length===0&&m.delete(k)}n.remove(R)}function B(R){let y=n.get(R);i.deleteTexture(y.__webglTexture);let k=R.source,tt=m.get(k);delete tt[y.__cacheKey],a.memory.textures--}function K(R){let y=n.get(R);y.__depthDisposeCallback&&y.__depthDisposeCallback();let k=R.depthTexture;if(k&&k.renderTarget===R&&P(k),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(y.__webglFramebuffer[J]))for(let st=0;st<y.__webglFramebuffer[J].length;st++)i.deleteFramebuffer(y.__webglFramebuffer[J][st]);else i.deleteFramebuffer(y.__webglFramebuffer[J]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[J])}else{if(Array.isArray(y.__webglFramebuffer))for(let J=0;J<y.__webglFramebuffer.length;J++)i.deleteFramebuffer(y.__webglFramebuffer[J]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let J=0;J<y.__webglColorRenderbuffer.length;J++)y.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[J]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let tt=R.textures;for(let J=0,st=tt.length;J<st;J++){let ot=n.get(tt[J]);ot.__webglTexture&&(i.deleteTexture(ot.__webglTexture),a.memory.textures--),n.remove(tt[J])}n.remove(R)}let W=0;function j(){W=0}function xt(){return W}function vt(R){W=R}function Wt(){let R=W;return R>=s.maxTextures&&Ut("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,R}function Z(R){let y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.mipmapsAutoUpdate),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function pt(R,y){let k=n.get(R);if(R.isVideoTexture&&Pe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){let tt=R.image;if(tt===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{Se(k,R,y);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+y)}function bt(R,y){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){Se(k,R,y);return}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+y)}function Ct(R,y){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){Se(k,R,y);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+y)}function mt(R,y){let k=n.get(R);if(R.version>0&&k.__version!==R.version){xn(k,R,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+y)}let kt={[Sa]:i.REPEAT,[Vn]:i.CLAMP_TO_EDGE,[wa]:i.MIRRORED_REPEAT},Ee={[pe]:i.NEAREST,[Za]:i.NEAREST_MIPMAP_NEAREST,[ec]:i.NEAREST_MIPMAP_LINEAR,[ke]:i.LINEAR,[tu]:i.LINEAR_MIPMAP_NEAREST,[Wi]:i.LINEAR_MIPMAP_LINEAR},Pt={[su]:i.NEVER,[dc]:i.ALWAYS,[ru]:i.LESS,[hc]:i.LEQUAL,[au]:i.EQUAL,[uc]:i.GEQUAL,[ou]:i.GREATER,[lu]:i.NOTEQUAL};function re(R,y){let k=y.magFilter,tt=y.minFilter;if(y.type===nn&&y.format!==Xn&&y.format!==Jn&&t.has("OES_texture_float_linear")===!1&&((k!==pe||tt!==pe&&tt!==Za)&&Wn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=pe,tt=tt!==pe&&tt!==ke&&y.mipmaps.length>0?Za:pe),i.texParameteri(R,i.TEXTURE_WRAP_S,kt[y.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,kt[y.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,kt[y.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Ee[k]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Ee[tt]),y.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Pt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===pe||y.minFilter!==ec&&y.minFilter!==Wi||y.type===nn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function xe(R,y){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",N),C(y));let tt=y.source,J=m.get(tt);J===void 0&&(J={},m.set(tt,J));let st=Z(y);if(st!==R.__cacheKey){J[st]===void 0&&(J[st]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),J[st].usedTimes++;let ot=J[R.__cacheKey];ot!==void 0&&(J[R.__cacheKey].usedTimes--,ot.usedTimes===0&&B(y)),R.__cacheKey=st,R.__webglTexture=J[st].texture}return k}function Xt(R,y,k){return Math.floor(Math.floor(R/k)/y)}function Fe(R,y,k,tt){let st=R.updateRanges;if(st.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,k,tt,y.data);else{st.sort((Mt,I)=>Mt.start-I.start);let ot=0;for(let Mt=1;Mt<st.length;Mt++){let I=st[ot],q=st[Mt],et=I.start+I.count,it=Xt(q.start,y.width,4),ht=Xt(I.start,y.width,4);q.start<=et+1&&it===ht&&Xt(q.start+q.count-1,y.width,4)===it?I.count=Math.max(I.count,q.start+q.count-I.start):(++ot,st[ot]=q)}st.length=ot+1;let Y=e.getParameter(i.UNPACK_ROW_LENGTH),$=e.getParameter(i.UNPACK_SKIP_PIXELS),rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Mt=0,I=st.length;Mt<I;Mt++){let q=st[Mt],et=Math.floor(q.start/4),it=Math.ceil(q.count/4),ht=et%y.width,ut=Math.floor(et/y.width),Nt=it,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,ut),e.texSubImage2D(i.TEXTURE_2D,0,ht,ut,Nt,nt,k,tt,y.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Y),e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,rt)}}function Se(R,y,k){let tt=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(tt=i.TEXTURE_3D);let J=xe(R,y),st=y.source;e.bindTexture(tt,R.__webglTexture,i.TEXTURE0+k);let ot=n.get(st);if(st.version!==ot.__version||J===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let nt=Yt.getPrimaries(Yt.workingColorSpace),zt=y.colorSpace===fn?null:Yt.getPrimaries(y.colorSpace),Et=y.colorSpace===fn||nt===zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let $=M(y.image,!1,s.maxTextureSize);$=Lt(y,$);let rt=r.convert(y.format,y.colorSpace),Mt=r.convert(y.type),I=w(y.internalFormat,rt,Mt,y.normalized,y.colorSpace,y.isVideoTexture);re(tt,y);let q,et=y.mipmaps,it=y.isVideoTexture!==!0,ht=ot.__version===void 0||J===!0,ut=st.dataReady,Nt=b(y,$);if(y.isDepthTexture)I=x(y.format===Jn,y.type),ht&&(it?e.texStorage2D(i.TEXTURE_2D,1,I,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,I,$.width,$.height,0,rt,Mt,null));else if(y.isDataTexture)if(et.length>0){it&&ht&&e.texStorage2D(i.TEXTURE_2D,Nt,I,et[0].width,et[0].height);for(let nt=0,zt=et.length;nt<zt;nt++)q=et[nt],it?ut&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,q.width,q.height,rt,Mt,q.data):e.texImage2D(i.TEXTURE_2D,nt,I,q.width,q.height,0,rt,Mt,q.data);y.generateMipmaps=!1}else it?(ht&&e.texStorage2D(i.TEXTURE_2D,Nt,I,$.width,$.height),ut&&Fe(y,$,rt,Mt)):e.texImage2D(i.TEXTURE_2D,0,I,$.width,$.height,0,rt,Mt,$.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){it&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,I,et[0].width,et[0].height,$.depth);for(let nt=0,zt=et.length;nt<zt;nt++)if(q=et[nt],y.format!==dn)if(rt!==null)if(it){if(ut)if(y.layerUpdates.size>0){let Et=xc(q.width,q.height,y.format,y.type);for(let dt of y.layerUpdates){let Gt=q.data.subarray(dt*Et/q.data.BYTES_PER_ELEMENT,(dt+1)*Et/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,dt,q.width,q.height,1,rt,Gt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,q.width,q.height,$.depth,rt,q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,I,q.width,q.height,$.depth,0,q.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,q.width,q.height,$.depth,rt,Mt,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,I,q.width,q.height,$.depth,0,rt,Mt,q.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{it&&ht&&e.texStorage2D(i.TEXTURE_2D,Nt,I,et[0].width,et[0].height);for(let nt=0,zt=et.length;nt<zt;nt++)q=et[nt],y.format!==dn?rt!==null?it?ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,q.width,q.height,rt,q.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,I,q.width,q.height,0,q.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?ut&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,q.width,q.height,rt,Mt,q.data):e.texImage2D(i.TEXTURE_2D,nt,I,q.width,q.height,0,rt,Mt,q.data)}else if(y.isDataArrayTexture)if(it){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,I,$.width,$.height,$.depth),ut)if(y.layerUpdates.size>0){let nt=xc($.width,$.height,y.format,y.type);for(let zt of y.layerUpdates){let Et=$.data.subarray(zt*nt/$.data.BYTES_PER_ELEMENT,(zt+1)*nt/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,zt,$.width,$.height,1,rt,Mt,Et)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,rt,Mt,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,I,$.width,$.height,$.depth,0,rt,Mt,$.data);else if(y.isData3DTexture)it?(ht&&e.texStorage3D(i.TEXTURE_3D,Nt,I,$.width,$.height,$.depth),ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,rt,Mt,$.data)):e.texImage3D(i.TEXTURE_3D,0,I,$.width,$.height,$.depth,0,rt,Mt,$.data);else if(y.isFramebufferTexture){if(ht)if(it)e.texStorage2D(i.TEXTURE_2D,Nt,I,$.width,$.height);else{let nt=$.width,zt=$.height;for(let Et=0;Et<Nt;Et++)e.texImage2D(i.TEXTURE_2D,Et,I,nt,zt,0,rt,Mt,null),nt>>=1,zt>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let nt=i.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==nt){nt.appendChild($),u.add(y),nt.onpaint=Gt=>{let Ae=Gt.changedElements;for(let Rn of u)Ae.includes(Rn.image)&&(Rn.needsUpdate=!0)},nt.requestPaint();return}let zt;try{zt=nt.getElementImageDefaultSize($)}catch(Gt){if(Gt.name!=="InvalidStateError")throw Gt;nt.requestPaint();return}let Et=Math.ceil(zt.width),dt=Math.ceil(zt.height);if(Et===0||dt===0)return;(ht||R.__width!==Et||R.__height!==dt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Et,dt,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Et,R.__height=dt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:Et,height:dt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(it&&ht){let nt=Bt(et[0]);e.texStorage2D(i.TEXTURE_2D,Nt,I,nt.width,nt.height)}for(let nt=0,zt=et.length;nt<zt;nt++)q=et[nt],it?ut&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,rt,Mt,q):e.texImage2D(i.TEXTURE_2D,nt,I,rt,Mt,q);y.generateMipmaps=!1}else if(it){if(ht){let nt=Bt($);e.texStorage2D(i.TEXTURE_2D,Nt,I,nt.width,nt.height)}ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt,Mt,$)}else e.texImage2D(i.TEXTURE_2D,0,I,rt,Mt,$);T(y)&&y.mipmapsAutoUpdate===!0&&S(tt),ot.__version=st.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function xn(R,y,k){if(y.image.length!==6)return;let tt=xe(R,y),J=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+k);let st=n.get(J);if(J.version!==st.__version||tt===!0){e.activeTexture(i.TEXTURE0+k);let ot=Yt.getPrimaries(Yt.workingColorSpace),Y=y.colorSpace===fn?null:Yt.getPrimaries(y.colorSpace),$=y.colorSpace===fn||ot===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let rt=y.isCompressedTexture||y.image[0].isCompressedTexture,Mt=y.image[0]&&y.image[0].isDataTexture,I=[];for(let dt=0;dt<6;dt++)!rt&&!Mt?I[dt]=M(y.image[dt],!0,s.maxCubemapSize):I[dt]=Mt?y.image[dt].image:y.image[dt],I[dt]=Lt(y,I[dt]);let q=I[0],et=r.convert(y.format,y.colorSpace),it=r.convert(y.type),ht=w(y.internalFormat,et,it,y.normalized,y.colorSpace),ut=y.isVideoTexture!==!0,Nt=st.__version===void 0||tt===!0,nt=J.dataReady,zt=b(y,q);re(i.TEXTURE_CUBE_MAP,y);let Et;if(y.isDepthTexture){if(ht=x(y.format===Jn,y.type),Nt)if(ut)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ht,q.width,q.height);else for(let dt=0;dt<6;dt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ht,q.width,q.height,0,et,it,null)}else if(rt){ut&&Nt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,ht,q.width,q.height);for(let dt=0;dt<6;dt++){Et=I[dt].mipmaps;for(let Gt=0;Gt<Et.length;Gt++){let Ae=Et[Gt];y.format!==dn?et!==null?ut?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Gt,0,0,Ae.width,Ae.height,et,Ae.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Gt,ht,Ae.width,Ae.height,0,Ae.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ut?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Gt,0,0,Ae.width,Ae.height,et,it,Ae.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Gt,ht,Ae.width,Ae.height,0,et,it,Ae.data)}}}else{if(Et=y.mipmaps,ut&&Nt){Et.length>0&&zt++;let dt=Bt(I[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,ht,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(Mt){ut?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,I[dt].width,I[dt].height,et,it,I[dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ht,I[dt].width,I[dt].height,0,et,it,I[dt].data);for(let Gt=0;Gt<Et.length;Gt++){let Rn=Et[Gt].image[dt].image;ut?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Gt+1,0,0,Rn.width,Rn.height,et,it,Rn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Gt+1,ht,Rn.width,Rn.height,0,et,it,Rn.data)}}else{ut?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,et,it,I[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ht,et,it,I[dt]);for(let Gt=0;Gt<Et.length;Gt++){let Ae=Et[Gt];ut?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Gt+1,0,0,et,it,Ae.image[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Gt+1,ht,et,it,Ae.image[dt])}}}T(y)&&y.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),st.__version=J.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function _e(R,y,k,tt,J,st){let ot=r.convert(k.format,k.colorSpace),Y=r.convert(k.type),$=w(k.internalFormat,ot,Y,k.normalized,k.colorSpace),rt=n.get(y),Mt=n.get(k);if(Mt.__renderTarget=y,!rt.__hasExternalTextures){let I=Math.max(1,y.width>>st),q=Math.max(1,y.height>>st);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,st,$,I,q,y.depth,0,ot,Y,null):e.texImage2D(J,st,$,I,q,0,ot,Y,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),at(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,J,Mt.__webglTexture,0,ve(y)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,J,Mt.__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function An(R,y,k){if(i.bindRenderbuffer(i.RENDERBUFFER,R),y.depthBuffer){let tt=y.depthTexture,J=tt&&tt.isDepthTexture?tt.type:null,st=x(y.stencilBuffer,J),ot=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;at(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve(y),st,y.width,y.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve(y),st,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,st,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,R)}else{let tt=y.textures;for(let J=0;J<tt.length;J++){let st=tt[J],ot=r.convert(st.format,st.colorSpace),Y=r.convert(st.type),$=w(st.internalFormat,ot,Y,st.normalized,st.colorSpace);at(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve(y),$,y.width,y.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve(y),$,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,$,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Oe(R,y,k){let tt=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(y.depthTexture);J.__renderTarget=y;let st=tt?y.depthTexture.image[0]:y.depthTexture.image;(!J.__webglTexture||st.width!==y.width||st.height!==y.height)&&(st.width=y.width,st.height=y.height,y.depthTexture.needsUpdate=!0),tt?mt(y.depthTexture,0):pt(y.depthTexture,0);let ot=J.__webglTexture,Y=ve(y),$=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,rt=y.depthTexture.format===Jn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Xn)at(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,$,ot,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,rt,$,ot,0);else if(y.depthTexture.format===Jn)at(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,$,ot,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,rt,$,ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rn(R){let y=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){let tt=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),tt){let J=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,tt.removeEventListener("dispose",J)};tt.addEventListener("dispose",J),y.__depthDisposeCallback=J}y.__boundDepthTexture=tt}if(R.depthTexture&&!y.__autoAllocateDepthBuffer)if(k)for(let tt=0;tt<6;tt++)Oe(y.__webglFramebuffer[tt],R,tt);else R.texture.mipmaps.length>0?Oe(y.__webglFramebuffer[0],R,0):Oe(y.__webglFramebuffer,R,0);else if(k){y.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[tt]),y.__webglDepthbuffer[tt]===void 0)y.__webglDepthbuffer[tt]=i.createRenderbuffer(),An(y.__webglDepthbuffer[tt],R,!1);else{let J=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=y.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,st)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),An(y.__webglDepthbuffer,R,!1);else{let J=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,st)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _n(R,y,k){let tt=n.get(R);y!==void 0&&_e(tt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&rn(R)}function yn(R){let y=R.texture,k=n.get(R),tt=n.get(y);R.addEventListener("dispose",D),C(R);let J=R.textures,st=R.isWebGLCubeRenderTarget===!0,ot=J.length>1;if(ot||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=y.version,a.memory.textures++),st){k.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(y.mipmaps.length>0){k.__webglFramebuffer[Y]=[];for(let $=0;$<y.mipmaps.length;$++)k.__webglFramebuffer[Y][$]=i.createFramebuffer()}else k.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(y.mipmaps.length>0){k.__webglFramebuffer=[];for(let Y=0;Y<y.mipmaps.length;Y++)k.__webglFramebuffer[Y]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ot)for(let Y=0,$=J.length;Y<$;Y++){let rt=n.get(J[Y]);rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&at(R)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Y=0;Y<J.length;Y++){let $=J[Y];k.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[Y]);let rt=r.convert($.format,$.colorSpace),Mt=r.convert($.type),I=w($.internalFormat,rt,Mt,$.normalized,$.colorSpace,R.isXRRenderTarget===!0),q=ve(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,I,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,k.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),An(k.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),re(i.TEXTURE_CUBE_MAP,y);for(let Y=0;Y<6;Y++)if(y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)_e(k.__webglFramebuffer[Y][$],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,$);else _e(k.__webglFramebuffer[Y],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);T(y)?S(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(ot){for(let Y=0,$=J.length;Y<$;Y++){let rt=J[Y],Mt=n.get(rt),I=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(I=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(I,Mt.__webglTexture),re(I,rt),_e(k.__webglFramebuffer,R,rt,i.COLOR_ATTACHMENT0+Y,I,0),T(rt)&&S(I)}e.unbindTexture()}else{let Y=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Y=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Y,tt.__webglTexture),re(Y,y),y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)_e(k.__webglFramebuffer[$],R,y,i.COLOR_ATTACHMENT0,Y,$);else _e(k.__webglFramebuffer,R,y,i.COLOR_ATTACHMENT0,Y,0);T(y)?S(Y):y.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&rn(R)}function U(R){let y=R.textures;for(let k=0,tt=y.length;k<tt;k++){let J=y[k];if(T(J)&&J.mipmapsAutoUpdate===!0){let st=E(R),ot=n.get(J).__webglTexture;e.bindTexture(st,ot),S(st),e.unbindTexture()}}}let vn=[];function ye(R){if(R.samples>0){if(at(R)===!1){let y=R.textures,k=R.width,tt=R.height,J=i.COLOR_BUFFER_BIT,st=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=n.get(R),Y=y.length>1;if(Y)for(let rt=0;rt<y.length;rt++)e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let rt=0;rt<y.length;rt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ot.__webglColorRenderbuffer[rt]);let Mt=n.get(y[rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Mt,0)}i.blitFramebuffer(0,0,k,tt,0,0,k,tt,J,i.NEAREST),l===!0&&(vn.length=0,vn.push(i.COLOR_ATTACHMENT0+rt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&vn.push(st),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let rt=0;rt<y.length;rt++){e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,ot.__webglColorRenderbuffer[rt]);let Mt=n.get(y[rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,Mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function ve(R){return Math.min(s.maxSamples,R.samples)}function at(R){let y=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Pe(R){let y=a.render.frame;h.get(R)!==y&&(h.set(R,y),R.update())}function Lt(R,y){let k=R.colorSpace,tt=R.format,J=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==ki&&k!==fn&&(Yt.getTransfer(k)===ne?(tt!==dn||J!==un)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):It("WebGLTextures: Unsupported texture color space:",k)),y}function Bt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Wt,this.resetTextureUnits=j,this.getTextureUnits=xt,this.setTextureUnits=vt,this.setTexture2D=pt,this.setTexture2DArray=bt,this.setTexture3D=Ct,this.setTextureCube=mt,this.rebindTextures=_n,this.setupRenderTarget=yn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=rn,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=at,this.dispose=H}function Kg(i,t){function e(n,s=fn){let r,a=Yt.getTransfer(s);if(n===un)return i.UNSIGNED_BYTE;if(n===Ka)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nc)return i.BYTE;if(n===ic)return i.SHORT;if(n===Ns)return i.UNSIGNED_SHORT;if(n===Ja)return i.INT;if(n===Fn)return i.UNSIGNED_INT;if(n===nn)return i.FLOAT;if(n===On)return i.HALF_FLOAT;if(n===ac)return i.ALPHA;if(n===oc)return i.RGB;if(n===dn)return i.RGBA;if(n===Xn)return i.DEPTH_COMPONENT;if(n===Jn)return i.DEPTH_STENCIL;if(n===lc)return i.RED;if(n===Qa)return i.RED_INTEGER;if(n===Ii)return i.RG;if(n===to)return i.RG_INTEGER;if(n===eo)return i.RGBA_INTEGER;if(n===br||n===Sr||n===wr||n===Tr)if(a===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===no||n===io||n===so||n===ro)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===no)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===io)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===so)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ro)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ao||n===oo||n===lo||n===co||n===ho||n===Er||n===uo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ao||n===oo)return a===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===lo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===co)return r.COMPRESSED_R11_EAC;if(n===ho)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Er)return r.COMPRESSED_RG11_EAC;if(n===uo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===fo||n===po||n===mo||n===go||n===xo||n===_o||n===yo||n===vo||n===Mo||n===bo||n===So||n===wo||n===To||n===Eo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===po)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===go)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_o)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===So)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===To)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Eo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ao||n===Ro||n===Co)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ao)return a===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ro)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Co)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Io||n===Po||n===Ar||n===Lo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Io)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Po)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ar)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var jg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Lc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new fr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new en({vertexShader:jg,fragmentShader:Qg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new $n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nc=class extends qn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,m=null,p=null,_=typeof XRWebGLBinding<"u",f=new Lc,g={},M=e.getContextAttributes(),T=null,S=null,E=[],w=[],x=new Ft,b=null,C=null,A=new Ke;A.viewport=new ie;let N=new Ke;N.viewport=new ie;let D=[A,N],P=new Ya,O=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let pt=E[Z];return pt===void 0&&(pt=new bs,E[Z]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(Z){let pt=E[Z];return pt===void 0&&(pt=new bs,E[Z]=pt),pt.getGripSpace()},this.getHand=function(Z){let pt=E[Z];return pt===void 0&&(pt=new bs,E[Z]=pt),pt.getHandSpace()};function X(Z){let pt=w.indexOf(Z.inputSource);if(pt===-1)return;let bt=E[pt];bt!==void 0&&(bt.update(Z.inputSource,Z.frame,c||a),bt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",K);for(let Z=0;Z<E.length;Z++){let pt=w[Z];pt!==null&&(w[Z]=null,E[Z].disconnect(pt))}O=null,H=null,f.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(T),m=null,d=null,u=null,s=null,S=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),C!==null){let Z=C.camera;Z.fov=C.fov,Z.zoom=C.zoom,Z.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",B),s.addEventListener("inputsourceschange",K),M.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Ct=null,mt=null;M.depth&&(mt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=M.stencil?Jn:Xn,Ct=M.stencil?Xi:Fn);let kt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(kt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new cn(d.textureWidth,d.textureHeight,{format:dn,type:un,depthTexture:new ci(d.textureWidth,d.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let bt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new cn(m.framebufferWidth,m.framebufferHeight,{format:dn,type:un,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function K(Z){for(let pt=0;pt<Z.removed.length;pt++){let bt=Z.removed[pt],Ct=w.indexOf(bt);Ct>=0&&(w[Ct]=null,E[Ct].disconnect(bt))}for(let pt=0;pt<Z.added.length;pt++){let bt=Z.added[pt],Ct=w.indexOf(bt);if(Ct===-1){for(let kt=0;kt<E.length;kt++)if(kt>=w.length){w.push(bt),Ct=kt;break}else if(w[kt]===null){w[kt]=bt,Ct=kt;break}if(Ct===-1)break}let mt=E[Ct];mt&&mt.connect(bt)}}function W(Z,pt){pt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(pt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let pt=Z.near,bt=Z.far;f.texture!==null&&(f.depthNear>0&&(pt=f.depthNear),f.depthFar>0&&(bt=f.depthFar)),P.near=N.near=A.near=pt,P.far=N.far=A.far=bt,(O!==P.near||H!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),O=P.near,H=P.far),P.layers.mask=Z.layers.mask|6,A.layers.mask=P.layers.mask&-5,N.layers.mask=P.layers.mask&-3;let Ct=Z.parent,mt=P.cameras;W(P,Ct);for(let kt=0;kt<mt.length;kt++)W(mt[kt],Ct);P.projectionMatrix.copy(A.projectionMatrix),P.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&Z.isPerspectiveCamera&&(C={camera:Z,fov:Z.fov,zoom:Z.zoom}),j(Z,P,Ct)};function j(Z,pt,bt){bt===null?Z.matrix.copy(pt.matrixWorld):(Z.matrix.copy(bt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(pt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(pt.projectionMatrix),Z.projectionMatrixInverse.copy(pt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ea*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(P)},this.getCameraTexture=function(Z){return g[Z]};let xt=null;function vt(Z,pt){if(h=pt.getViewerPose(c||a),p=pt,h!==null){let bt=h.views;m!==null&&(t.setRenderTargetFramebuffer(S,m.framebuffer),t.setRenderTarget(S));let Ct=!1;bt.length!==P.cameras.length&&(P.cameras.length=0,Ct=!0);for(let Pt=0;Pt<bt.length;Pt++){let re=bt[Pt],xe=null;if(m!==null)xe=m.getViewport(re);else{let Fe=u.getViewSubImage(d,re);xe=Fe.viewport,Pt===0&&(t.setRenderTargetTextures(S,Fe.colorTexture,Fe.depthStencilTexture),t.setRenderTarget(S))}let Xt=D[Pt];Xt===void 0&&(Xt=new Ke,Xt.layers.enable(Pt),Xt.viewport=new ie,D[Pt]=Xt),Xt.matrix.fromArray(re.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(re.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(xe.x,xe.y,xe.width,xe.height),Pt===0&&(P.matrix.copy(Xt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ct===!0&&P.cameras.push(Xt)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let Pt=u.getDepthInformation(bt[0]);Pt&&Pt.isValid&&Pt.texture&&f.init(Pt,s.renderState)}if(mt&&mt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let Pt=0;Pt<bt.length;Pt++){let re=bt[Pt].camera;if(re){let xe=g[re];xe||(xe=new fr,g[re]=xe);let Xt=u.getCameraImage(re);xe.sourceTexture=Xt}}}}for(let bt=0;bt<E.length;bt++){let Ct=w[bt],mt=E[bt];Ct!==null&&mt!==void 0&&mt.update(Ct,pt,c||a)}xt&&xt(Z,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),p=null}let Wt=new Gu;Wt.setAnimationLoop(vt),this.setAnimationLoop=function(Z){xt=Z},this.dispose=function(){}}},tx=new Me,Ku=new Ot;Ku.set(-1,0,0,0,1,0,0,0,1);function ex(i,t){function e(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function n(f,g){g.color.getRGB(f.fogColor.value,pc(i)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function s(f,g,M,T,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(f,g):g.isMeshLambertMaterial?(r(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(f,g),u(f,g)):g.isMeshPhongMaterial?(r(f,g),h(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(f,g),d(f,g),g.isMeshPhysicalMaterial&&m(f,g,S)):g.isMeshMatcapMaterial?(r(f,g),p(f,g)):g.isMeshDepthMaterial?r(f,g):g.isMeshDistanceMaterial?(r(f,g),_(f,g)):g.isMeshNormalMaterial?r(f,g):g.isLineBasicMaterial?(a(f,g),g.isLineDashedMaterial&&o(f,g)):g.isPointsMaterial?l(f,g,M,T):g.isSpriteMaterial?c(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,e(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===Ge&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,e(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===Ge&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,e(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,e(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);let M=t.get(g),T=M.envMap,S=M.envMapRotation;T&&(f.envMap.value=T,f.envMapRotation.value.setFromMatrix4(tx.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Ku),f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,f.aoMapTransform))}function a(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform))}function o(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function l(f,g,M,T){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*M,f.scale.value=T*.5,g.map&&(f.map.value=g.map,e(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function c(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function h(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function u(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function d(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function m(f,g,M){f.ior.value=g.ior,g.diffuseRoughness>0&&(f.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ge&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.retroreflectivity>0&&(f.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,f.specularIntensityMapTransform))}function p(f,g){g.matcap&&(f.matcap.value=g.matcap)}function _(f,g){let M=t.get(g).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function nx(i,t,e,n){let s={},r={};function a(M,T){let S=T.program;n.uniformBlockBinding(M,S,s[M.id])}function o(M,T){let S=s[M.id];S===void 0&&(p(M),S=l(M),s[M.id]=S,M.addEventListener("dispose",f));let E=T.program;n.updateUBOMapping(M,E);let w=t.render.frame;r[M.id]!==w&&(c(M),r[M.id]=w)}function l(M){let T=i.createBuffer(),S=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,S,E),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(M){let T=s[M.id],S=M.uniforms,E=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let w=0,x=S.length;w<x;w++){let b=S[w];if(Array.isArray(b))for(let C=0,A=b.length;C<A;C++)h(b[C],w,C,E);else h(b,w,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,T,S,E){if(d(M,T,S,E)===!0){let w=M.__offset,x=M.value;if(Array.isArray(x)){let b=0;for(let C=0;C<x.length;C++){let A=x[C],N=_(A,!0);u(A,M.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,M.__data)}}function u(M,T,S){typeof M=="number"||typeof M=="boolean"?T[S]=M:M.isMatrix3?(T[S]=M.elements[0],T[S+1]=M.elements[1],T[S+2]=M.elements[2],T[S+3]=0,T[S+4]=M.elements[3],T[S+5]=M.elements[4],T[S+6]=M.elements[5],T[S+7]=0,T[S+8]=M.elements[6],T[S+9]=M.elements[7],T[S+10]=M.elements[8],T[S+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-S),S):M.toArray(T,S)}function d(M,T,S,E){let w=M.value,x=T+"_"+S;if(Array.isArray(w)){E[x]===void 0&&(E[x]=[]);let b=E[x],C=!1;for(let A=0;A<w.length;A++)m(w[A],b,A)===!0&&(C=!0);return C}return m(w,E,x)}function m(M,T,S){if(T[S]===void 0)return typeof M=="number"||typeof M=="boolean"?T[S]=M:ArrayBuffer.isView(M)?T[S]=M.slice():T[S]=M.clone(),!0;{let E=T[S];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return T[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(E.equals(M)===!1)return E.copy(M),!0}}return!1}function p(M){let T=M.uniforms,S=0,E=16;for(let x=0,b=T.length;x<b;x++){let C=Array.isArray(T[x])?T[x]:[T[x]];for(let A=0,N=C.length;A<N;A++){let D=C[A],P=Array.isArray(D.value)?D.value:[D.value],O=Array.isArray(T[x])||Array.isArray(D.value),H=S;for(let B=0,K=P.length;B<K;B++){let W=P[B],j=_(W,O),xt=S%E,vt=xt%j.boundary,Wt=xt+vt;S+=vt,Wt!==0&&E-Wt<j.storage&&(S+=E-Wt),B===0&&(H=S),S+=j.storage}let X=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new X((S-H)/Float32Array.BYTES_PER_ELEMENT),D.__offset=H}}let w=S%E;return w>0&&(S+=E-w),M.__size=S,M.__cache={},this}function _(M,T){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function f(M){let T=M.target;T.removeEventListener("dispose",f),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:g}}var ix=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Kn=null;function sx(){return Kn===null&&(Kn=new Es(ix,16,16,Ii,On),Kn.name="DFG_LUT",Kn.minFilter=ke,Kn.magFilter=ke,Kn.wrapS=Vn,Kn.wrapT=Vn,Kn.generateMipmaps=!1,Kn.needsUpdate=!0),Kn}var zo=class{constructor(t={}){let{canvas:e=cu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:m=un}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=m,f=new Set([eo,to,Qa]),g=new Set([un,Fn,Ns,Xi,Ka,ja]),M=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,w=null,x=[],b=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,N=!1,D=null,P=null,O=null,H=null;this._outputColorSpace=ln;let X=0,B=0,K=null,W=-1,j=null,xt=new ie,vt=new ie,Wt=null,Z=new Kt(0),pt=0,bt=e.width,Ct=e.height,mt=1,kt=null,Ee=null,Pt=new ie(0,0,bt,Ct),re=new ie(0,0,bt,Ct),xe=!1,Xt=new Gi,Fe=new Pa,Se=!1,xn=!1,_e=new Me,An=new F,Oe=new ie,rn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_n=!1;function yn(){return K===null?mt:1}let U=n;function vn(v,L){return e.getContext(v,L)}let ye,ve,at,Pe,Lt,Bt,R,y,k,tt,J,st,ot,Y,$,rt,Mt,I,q,et,it,ht,ut;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",dt,!1),U===null){let L="webgl2";if(U=vn(L,v),U===null)throw vn(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Nt()}catch(v){throw e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),It("WebGLRenderer: "+v.message),v}function Nt(){ye=new m0(U),ye.init(),it=new Kg(U,ye),ve=new s0(U,ye,t,it),at=new Zg(U,ye),ve.reversedDepthBuffer&&d&&at.buffers.depth.setReversed(!0),P=U.createFramebuffer(),O=U.createFramebuffer(),H=U.createFramebuffer(),Pe=new _0(U),Lt=new Ug,Bt=new Jg(U,ye,at,Lt,ve,it,Pe),R=new p0(A),y=new xf(U),ht=new n0(U,y),k=new g0(U,y,Pe,ht),tt=new v0(U,k,y,ht,Pe),I=new y0(U,ve,Bt),$=new r0(Lt),J=new Dg(A,R,ye,ve,ht,$),st=new ex(A,Lt),ot=new Og,Y=new Vg(ye),Mt=new e0(A,R,at,tt,p,l),rt=new $g(A,tt,ve),ut=new nx(U,Pe,ve,at),q=new i0(U,ye,Pe),et=new x0(U,ye,Pe),Pe.programs=J.programs,A.capabilities=ve,A.extensions=ye,A.properties=Lt,A.renderLists=ot,A.shadowMap=rt,A.state=at,A.info=Pe}_!==un&&(C=new b0(_,e.width,e.height,o,s,r));let nt=new Nc(A,U);this.xr=nt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let v=ye.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=ye.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(v){v===void 0||v===mt||(mt=v,this.setSize(bt,Ct,!1))},this.getSize=function(v){return v.set(bt,Ct)},this.setSize=function(v,L,V=!0){if(nt.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=v,Ct=L,e.width=Math.floor(v*mt),e.height=Math.floor(L*mt),V===!0&&(e.style.width=v+"px",e.style.height=L+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,v,L)},this.getDrawingBufferSize=function(v){return v.set(bt*mt,Ct*mt).floor()},this.setDrawingBufferSize=function(v,L,V){bt=v,Ct=L,mt=V,e.width=Math.floor(v*V),e.height=Math.floor(L*V),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,v,L)},this.setEffects=function(v){if(_===un){It("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let L=0;L<v.length;L++)if(v[L].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(xt)},this.getViewport=function(v){return v.copy(Pt)},this.setViewport=function(v,L,V,z){v.isVector4?Pt.set(v.x,v.y,v.z,v.w):Pt.set(v,L,V,z),at.viewport(xt.copy(Pt).multiplyScalar(yn()).round())},this.getScissor=function(v){return v.copy(re)},this.setScissor=function(v,L,V,z){v.isVector4?re.set(v.x,v.y,v.z,v.w):re.set(v,L,V,z),at.scissor(vt.copy(re).multiplyScalar(yn()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(v){at.setScissorTest(xe=v)},this.setOpaqueSort=function(v){kt=v},this.setTransparentSort=function(v){Ee=v},this.getClearColor=function(v){return v.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(v=!0,L=!0,V=!0){let z=0;if(v){let G=!1;if(K!==null){let lt=K.texture.format;G=f.has(lt)}if(G){let lt=K.texture.type,St=g.has(lt),ct=Mt.getClearColor(),gt=Mt.getClearAlpha(),Rt=ct.r,Dt=ct.g,qt=ct.b;St?(M[0]=Rt,M[1]=Dt,M[2]=qt,M[3]=gt,U.clearBufferuiv(U.COLOR,0,M)):(T[0]=Rt,T[1]=Dt,T[2]=qt,T[3]=gt,U.clearBufferiv(U.COLOR,0,T))}else z|=U.COLOR_BUFFER_BIT}L&&(z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),D=v},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),C!==null&&C.dispose(),Mt.dispose(),ot.dispose(),Y.dispose(),Bt.dispose(),Lt.dispose(),R.dispose(),tt.dispose(),k.dispose(),ht.dispose(),ut.dispose(),J.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",$c),nt.removeEventListener("sessionend",Zc),Pi.stop()};function zt(v){v.preventDefault(),sr("WebGLRenderer: Context Lost."),N=!0}function Et(){sr("WebGLRenderer: Context Restored."),N=!1;let v=Pe.autoReset,L=rt.enabled,V=rt.autoUpdate,z=rt.needsUpdate,G=rt.type;Nt(),Pe.autoReset=v,rt.enabled=L,rt.autoUpdate=V,rt.needsUpdate=z,rt.type=G}function dt(v){It("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Gt(v){let L=v.target;L.removeEventListener("dispose",Gt),Ae(L)}function Ae(v){Rn(v),Lt.remove(v)}function Rn(v){let L=Lt.get(v).programs;L!==void 0&&(L.forEach(function(V){J.releaseProgram(V)}),(v.isShaderMaterial||v.isNodeMaterial)&&J.releaseShaderCache(v))}this.renderBufferDirect=function(v,L,V,z,G,lt){L===null&&(L=rn);let St=G.isMesh&&G.matrixWorld.determinantAffine()<0,ct=Td(v,L,V,z,G);at.setMaterial(z,St);let gt=V.index,Rt=1;if(z.wireframe===!0){if(gt=k.getWireframeAttribute(V),gt===void 0)return;Rt=2}let Dt=V.drawRange,qt=V.attributes.position,Tt=Dt.start*Rt,Vt=(Dt.start+Dt.count)*Rt;lt!==null&&(Tt=Math.max(Tt,lt.start*Rt),Vt=Math.min(Vt,(lt.start+lt.count)*Rt)),gt!==null?(Tt=Math.max(Tt,0),Vt=Math.min(Vt,gt.count)):qt!=null&&(Tt=Math.max(Tt,0),Vt=Math.min(Vt,qt.count));let we=Vt-Tt;if(we<0||we===1/0)return;ht.setup(G,z,ct,V,gt);let le,oe=q;if(gt!==null&&(le=y.get(gt),oe=et,oe.setIndex(le)),G.isMesh)z.wireframe===!0?(at.setLineWidth(z.wireframeLinewidth*yn()),oe.setMode(U.LINES)):oe.setMode(U.TRIANGLES);else if(G.isLine){let Ve=z.linewidth;Ve===void 0&&(Ve=1),at.setLineWidth(Ve*yn()),G.isLineSegments?oe.setMode(U.LINES):G.isLineLoop?oe.setMode(U.LINE_LOOP):oe.setMode(U.LINE_STRIP)}else G.isPoints?oe.setMode(U.POINTS):G.isSprite&&oe.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))oe.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ve=G._multiDrawStarts,wt=G._multiDrawCounts,Ze=G._multiDrawCount,te=gt?y.get(gt).bytesPerElement:1,Li=Lt.get(z).currentProgram.getUniforms();for(let We=0;We<Ze;We++)Li.setValue(U,"_gl_DrawID",We),oe.render(Ve[We]/te,wt[We])}else if(G.isInstancedMesh)oe.renderInstances(Tt,we,G.count);else if(V.isInstancedBufferGeometry){let Ve=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,wt=Math.min(V.instanceCount,Ve);oe.renderInstances(Tt,we,wt)}else oe.render(Tt,we)};function Yc(v,L,V,z){D!==null&&v.isNodeMaterial&&D.setObject(z,v),Se===!0&&$.setState(v,V,!1),v.transparent===!0&&v.side===Ye&&v.forceSinglePass===!1?(v.side=Ge,v.needsUpdate=!0,Xs(v,L,z),v.side=Ri,v.needsUpdate=!0,Xs(v,L,z),v.side=Ye):Xs(v,L,z)}this.compile=function(v,L,V=null){V===null&&(V=v),D!==null&&D.renderStart(v,L,V),w=Y.get(V),w.init(L),b.push(w),V.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),v!==V&&v.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),xn=this.localClippingEnabled,Se=$.init(this.clippingPlanes,xn),Se===!0&&$.setGlobalState(this.clippingPlanes,L),D!==null&&rt.render(w.state.shadowsArray,V,L);let z=new Set;return v.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let lt=G.material;if(lt)if(Array.isArray(lt))for(let St=0;St<lt.length;St++){let ct=lt[St];Yc(ct,V,L,G),z.add(ct)}else Yc(lt,V,L,G),z.add(lt)}),w=b.pop(),D!==null&&D.renderEnd(),z},this.compileAsync=function(v,L,V=null){let z=this.compile(v,L,V);return new Promise(G=>{function lt(){if(z.forEach(function(St){let gt=Lt.get(St).currentProgram;(gt===void 0||gt.isReady())&&z.delete(St)}),z.size===0){G(v);return}setTimeout(lt,10)}ye.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let ol=null;function Sd(v){ol&&ol(v)}function $c(){Pi.stop()}function Zc(){Pi.start()}let Pi=new Gu;Pi.setAnimationLoop(Sd),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(v){ol=v,nt.setAnimationLoop(v),v===null?Pi.stop():Pi.start()},nt.addEventListener("sessionstart",$c),nt.addEventListener("sessionend",Zc),this.render=function(v,L){if(L!==void 0&&L.isCamera!==!0){It("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;D!==null&&D.renderStart(v,L);let V=nt.enabled===!0&&nt.isPresenting===!0,z=C!==null&&(K===null||V)&&C.begin(A,K);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(L),L=nt.getCamera()),v.isScene===!0&&v.onBeforeRender(A,v,L,K),w=Y.get(v,b.length),w.init(L),w.state.textureUnits=Bt.getTextureUnits(),b.push(w),_e.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Fe.setFromArrayCamera(L):Xt.setFromProjectionMatrix(_e,Sn,L.reversedDepth),xn=this.localClippingEnabled,Se=$.init(this.clippingPlanes,xn),E=ot.get(v,x.length),E.init(),x.push(E),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let St=A.xr.getDepthSensingMesh();St!==null&&ll(St,L,-1/0,A.sortObjects)}ll(v,L,0,A.sortObjects),E.finish(),D!==null&&D.updateLights(w.state.lightsArray),A.sortObjects===!0&&E.sort(kt,Ee),_n=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,_n&&Mt.addToRenderList(E,v),this.info.autoReset===!0&&this.info.reset(),Se===!0&&$.beginShadows();let G=w.state.shadowsArray;if(rt.render(G,v,L),Se===!0&&$.endShadows(),(z&&C.hasRenderPass())===!1){let St=E.opaque,ct=E.transmissive;if(w.setupLights(),L.isArrayCamera){let gt=L.cameras;if(ct.length>0)for(let Rt=0,Dt=gt.length;Rt<Dt;Rt++){let qt=gt[Rt];Kc(St,ct,v,qt)}_n&&Mt.render(v);for(let Rt=0,Dt=gt.length;Rt<Dt;Rt++){let qt=gt[Rt];Jc(E,v,qt,qt.viewport)}}else ct.length>0&&Kc(St,ct,v,L),_n&&Mt.render(v),Jc(E,v,L)}K!==null&&B===0&&(Bt.updateMultisampleRenderTarget(K),Bt.updateRenderTargetMipmap(K)),z&&C.end(A),v.isScene===!0&&v.onAfterRender(A,v,L),ht.resetDefaultState(),W=-1,j=null,b.pop(),b.length>0?(w=b[b.length-1],Bt.setTextureUnits(w.state.textureUnits),Se===!0&&$.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,D!==null&&D.renderEnd()};function ll(v,L,V,z){if(v.visible===!1)return;if(v.layers.test(L.layers)){if(v.isGroup)V=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(L);else if(v.isLight)w.pushLight(v),v.castShadow&&w.pushShadow(v);else if(v.isSprite){let St=L.isArrayCamera?Fe:Xt;if(!v.frustumCulled||v.intersectsFrustum(St)){z&&Oe.setFromMatrixPosition(v.matrixWorld).applyMatrix4(_e);let ct=tt.update(v),gt=v.material;gt.visible&&E.push(v,ct,gt,V,Oe.z,null,L)}}else if(v.isMesh||v.isLine||v.isPoints){let St=L.isArrayCamera?Fe:Xt;if(!v.frustumCulled||v.intersectsFrustum(St)){let ct=tt.update(v),gt=v.material;if(z&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Oe.copy(v.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Oe.copy(ct.boundingSphere.center)),Oe.applyMatrix4(v.matrixWorld).applyMatrix4(_e)),Array.isArray(gt)){let Rt=ct.groups;for(let Dt=0,qt=Rt.length;Dt<qt;Dt++){let Tt=Rt[Dt],Vt=gt[Tt.materialIndex];Vt&&Vt.visible&&E.push(v,ct,Vt,V,Oe.z,Tt,L)}}else gt.visible&&E.push(v,ct,gt,V,Oe.z,null,L)}}}let lt=v.children;for(let St=0,ct=lt.length;St<ct;St++)ll(lt[St],L,V,z)}function Jc(v,L,V,z){let{opaque:G,transmissive:lt,transparent:St}=v;w.setupLightsView(V),Se===!0&&$.setGlobalState(A.clippingPlanes,V),z&&at.viewport(xt.copy(z)),G.length>0&&Fr(G,L,V),lt.length>0&&Fr(lt,L,V),St.length>0&&Fr(St,L,V),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Kc(v,L,V,z){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[z.id]===void 0){let Tt=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[z.id]=new cn(1,1,{generateMipmaps:!0,type:Tt?On:un,minFilter:Wi,samples:Math.max(4,ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Yt.workingColorSpace})}let lt=w.state.transmissionRenderTarget[z.id],St=z.viewport||xt;lt.setSize(St.z*A.transmissionResolutionScale,St.w*A.transmissionResolutionScale);let ct=A.getRenderTarget(),gt=A.getActiveCubeFace(),Rt=A.getActiveMipmapLevel();A.setRenderTarget(lt),A.getClearColor(Z),pt=A.getClearAlpha(),pt<1&&A.setClearColor(16777215,.5),A.clear(),_n&&Mt.render(V);let Dt=A.toneMapping;A.toneMapping=Zn;let qt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),w.setupLightsView(z),Se===!0&&$.setGlobalState(A.clippingPlanes,z),Fr(v,V,z),Bt.updateMultisampleRenderTarget(lt),Bt.updateRenderTargetMipmap(lt),ye.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let Vt=0,we=L.length;Vt<we;Vt++){let le=L[Vt],{object:oe,geometry:Ve,material:wt,group:Ze}=le;if(wt.side===Ye&&oe.layers.test(z.layers)){let te=wt.side;wt.side=Ge,wt.needsUpdate=!0,jc(oe,V,z,Ve,wt,Ze),wt.side=te,wt.needsUpdate=!0,Tt=!0}}Tt===!0&&(Bt.updateMultisampleRenderTarget(lt),Bt.updateRenderTargetMipmap(lt))}A.setRenderTarget(ct,gt,Rt),A.setClearColor(Z,pt),qt!==void 0&&(z.viewport=qt),A.toneMapping=Dt}function Fr(v,L,V){let z=L.isScene===!0?L.overrideMaterial:null;for(let G=0,lt=v.length;G<lt;G++){let St=v[G],{object:ct,geometry:gt,group:Rt}=St,Dt=St.material;Dt.allowOverride===!0&&z!==null&&(Dt=z),ct.layers.test(V.layers)&&jc(ct,L,V,gt,Dt,Rt)}}function jc(v,L,V,z,G,lt){D!==null&&G.isNodeMaterial&&D.setObject(v,G),v.onBeforeRender(A,L,V,z,G,lt),v.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),G.onBeforeRender(A,L,V,z,v,lt),G.transparent===!0&&G.side===Ye&&G.forceSinglePass===!1?(G.side=Ge,G.needsUpdate=!0,A.renderBufferDirect(V,L,z,G,v,lt),G.side=Ri,G.needsUpdate=!0,A.renderBufferDirect(V,L,z,G,v,lt),G.side=Ye):A.renderBufferDirect(V,L,z,G,v,lt),v.onAfterRender(A,L,V,z,G,lt)}function Qc(v){let L=0;for(let V of v)V.texture!==null&&L++;return L}function Xs(v,L,V){L.isScene!==!0&&(L=rn);let z=Lt.get(v),G=w.state.lights,lt=w.state.shadowsArray,St=G.state.version,ct=J.getParameters(v,G.state,lt,L,V,w.state.lightProbeGridArray),gt=J.getProgramCacheKey(ct),Rt=z.programs;z.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,z.fog=L.fog;let Dt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;z.envMap=R.get(v.envMap||z.environment,Dt),z.envMapRotation=z.environment!==null&&v.envMap===null?L.environmentRotation:v.envMapRotation,Rt===void 0&&(v.addEventListener("dispose",Gt),Rt=new Map,z.programs=Rt,z.programVariants=new Map);let qt=Rt.get(gt);if(qt!==void 0){if(z.currentProgram===qt&&z.lightsStateVersion===St)return eh(v,ct),qt}else ct.uniforms=J.getUniforms(v),D!==null&&v.isNodeMaterial&&D.build(v,V,ct),v.onBeforeCompile(ct,A),qt=J.acquireProgram(ct,gt),Rt.set(gt,qt),z.uniforms=ct.uniforms;let Tt=z.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Tt.clippingPlanes=$.uniform),eh(v,ct),z.needsLights=Ad(v),z.lightsStateVersion=St,z.needsLights&&(Tt.ambientLightColor.value=G.state.ambient,Tt.sunLights.value=G.state.sun,Tt.sunLightShadows.value=G.state.sunShadow,Tt.directionalLights.value=G.state.directional,Tt.directionalLightShadows.value=G.state.directionalShadow,Tt.spotLights.value=G.state.spot,Tt.spotLightShadows.value=G.state.spotShadow,Tt.rectAreaLights.value=G.state.rectArea,Tt.ltc_1.value=G.state.rectAreaLTC1,Tt.ltc_2.value=G.state.rectAreaLTC2,Tt.pointLights.value=G.state.point,Tt.pointLightShadows.value=G.state.pointShadow,Tt.hemisphereLights.value=G.state.hemi,Tt.sunShadowMatrix.value=G.state.sunShadowMatrix,Tt.sunShadowCascade.value=G.state.sunShadowCascade,Tt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Tt.spotLightMatrix.value=G.state.spotLightMatrix,Tt.spotLightMap.value=G.state.spotLightMap,Tt.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=Qc(w.state.lightProbeGridArray),z.currentProgram=qt,z.uniformsList=null,qt}function wd(v,L,V,z,G){let lt=Lt.get(v),St=lt.currentProgram.id+","+z+","+G,ct=lt.programVariants.get(St);return ct===void 0?(ct=Xs(v,L,V),lt.programVariants.set(St,ct)):(lt.currentProgram=ct,lt.uniformsList=null,lt.outputColorSpace=z,lt.toneMapping=G),ct}function th(v){if(v.uniformsList===null){let L=v.currentProgram.getUniforms();v.uniformsList=Ds.seqWithValue(L.seq,v.uniforms)}return v.uniformsList}function eh(v,L){let V=Lt.get(v);V.outputColorSpace=L.outputColorSpace,V.batching=L.batching,V.batchingColor=L.batchingColor,V.instancing=L.instancing,V.instancingColor=L.instancingColor,V.instancingMorph=L.instancingMorph,V.skinning=L.skinning,V.morphTargets=L.morphTargets,V.morphNormals=L.morphNormals,V.morphColors=L.morphColors,V.morphTargetsCount=L.morphTargetsCount,V.numClippingPlanes=L.numClippingPlanes,V.numIntersection=L.numClipIntersection,V.vertexAlphas=L.vertexAlphas,V.vertexTangents=L.vertexTangents,V.toneMapping=L.toneMapping}function Td(v,L,V,z,G){L.isScene!==!0&&(L=rn),Bt.resetTextureUnits();let lt=L.fog,St=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?L.environment:null,ct=K===null?A.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Yt.workingColorSpace,gt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Rt=R.get(z.envMap||St,gt),Dt=z.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,qt=!!V.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Tt=!!V.morphAttributes.position,Vt=!!V.morphAttributes.normal,we=!!V.morphAttributes.color,le=Zn;z.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(le=A.toneMapping);let oe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ve=oe!==void 0?oe.length:0,wt=Lt.get(z),Ze=w.state.lights;if(Se===!0&&(xn===!0||v!==j)){let de=v===j&&z.id===W;$.setState(z,v,de)}let te=!1,Li=!1;z.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==Ze.state.version||G.isBatchedMesh&&wt.batching===!1||!G.isBatchedMesh&&wt.batching===!0||G.isBatchedMesh&&wt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&wt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&wt.instancing===!1||!G.isInstancedMesh&&wt.instancing===!0||G.isSkinnedMesh&&wt.skinning===!1||!G.isSkinnedMesh&&wt.skinning===!0||G.isInstancedMesh&&wt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&wt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&wt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&wt.instancingMorph===!1&&G.morphTexture!==null||wt.envMap!==Rt||z.fog===!0&&wt.fog!==lt||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==$.numPlanes||wt.numIntersection!==$.numIntersection)||wt.vertexAlphas!==Dt||wt.vertexTangents!==qt||wt.morphTargets!==Tt||wt.morphNormals!==Vt||wt.morphColors!==we||wt.morphTargetsCount!==Ve||wt.numLightProbeGrids!==Qc(w.state.lightProbeGridArray)?te=!0:(wt.outputColorSpace!==ct||wt.toneMapping!==le)&&(Li=!0):(te=!0,wt.__version=z.version);let We=wt.currentProgram;(te===!0||Li===!0)&&(We=Li===!0?wd(z,L,G,ct,le):Xs(z,L,G),D&&z.isNodeMaterial&&D.onUpdateProgram(z,We,wt));let Or=!1,mi=!1,Ni=!1,Qt=We.getUniforms(),Ue=wt.uniforms;if(at.useProgram(We.program)&&(Or=!0,mi=!0,Ni=!0),z.id!==W&&(W=z.id,mi=!0),Or||j!==v){at.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Qt.setValue(U,"projectionMatrix",v.projectionMatrix),Qt.setValue(U,"viewMatrix",v.matrixWorldInverse);let Le=Qt.map.cameraPosition;Le!==void 0&&Le.setValue(U,An.setFromMatrixPosition(v.matrixWorld)),ve.logarithmicDepthBuffer&&Qt.setValue(U,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Qt.setValue(U,"isOrthographic",v.isOrthographicCamera===!0),j!==v&&(j=v,mi=!0,Ni=!0)}if(wt.needsLights&&(Ze.state.sunShadowMap.length>0&&Qt.setValue(U,"sunShadowMap",Ze.state.sunShadowMap,Bt),Ze.state.directionalShadowMap.length>0&&Qt.setValue(U,"directionalShadowMap",Ze.state.directionalShadowMap,Bt),Ze.state.spotShadowMap.length>0&&Qt.setValue(U,"spotShadowMap",Ze.state.spotShadowMap,Bt),Ze.state.pointShadowMap.length>0&&Qt.setValue(U,"pointShadowMap",Ze.state.pointShadowMap,Bt)),G.isSkinnedMesh){Qt.setOptional(U,G,"bindMatrix"),Qt.setOptional(U,G,"bindMatrixInverse");let de=G.skeleton;de&&(de.boneTexture===null&&de.computeBoneTexture(),Qt.setValue(U,"boneTexture",de.boneTexture,Bt))}G.isBatchedMesh&&(Qt.setOptional(U,G,"batchingTexture"),Qt.setValue(U,"batchingTexture",G._matricesTexture,Bt),Qt.setOptional(U,G,"batchingIdTexture"),Qt.setValue(U,"batchingIdTexture",G._indirectTexture,Bt),Qt.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&Qt.setValue(U,"batchingColorTexture",G._colorsTexture,Bt));let Cn=V.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&I.update(G,V,We),(mi||wt.receiveShadow!==G.receiveShadow)&&(wt.receiveShadow=G.receiveShadow,Qt.setValue(U,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&L.environment!==null&&(Ue.envMapIntensity.value=L.environmentIntensity),Ue.dfgLUT!==void 0&&(Ue.dfgLUT.value=sx()),mi){if(Qt.setValue(U,"toneMappingExposure",A.toneMappingExposure),wt.needsLights&&Ed(Ue,Ni),lt&&z.fog===!0&&st.refreshFogUniforms(Ue,lt),st.refreshMaterialUniforms(Ue,z,mt,Ct,w.state.transmissionRenderTarget[v.id]),wt.needsLights&&wt.numLightProbeGrids>0){let de=S,Le=0;for(let kn of w.state.lightProbeGridArray)kn.texture!==null&&(de.textures[Le]=kn.texture,de.min[Le]=kn.boundingBox.min,de.max[Le]=kn.boundingBox.max,de.resolution[Le]=kn.resolution,de.intensity[Le]=kn.intensity,Le++);for(let kn in de)de[kn].length=Le;Ue.probesSH.value=de.textures,Ue.probesMin.value=de.min,Ue.probesMax.value=de.max,Ue.probesResolution.value=de.resolution,Ue.probesIntensity.value=de.intensity}Ds.upload(U,th(wt),Ue,Bt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ds.upload(U,th(wt),Ue,Bt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Qt.setValue(U,"center",G.center),Qt.setValue(U,"modelViewMatrix",G.modelViewMatrix),Qt.setValue(U,"normalMatrix",G.normalMatrix),Qt.setValue(U,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){let de=z.uniformsGroups;for(let Le=0,kn=de.length;Le<kn;Le++){let ih=de[Le];ut.update(ih,We),ut.bind(ih,We)}}return We}function Ed(v,L){v.ambientLightColor.needsUpdate=L,v.sunLights.needsUpdate=L,v.sunLightShadows.needsUpdate=L,v.directionalLights.needsUpdate=L,v.directionalLightShadows.needsUpdate=L,v.pointLights.needsUpdate=L,v.pointLightShadows.needsUpdate=L,v.spotLights.needsUpdate=L,v.spotLightShadows.needsUpdate=L,v.rectAreaLights.needsUpdate=L,v.hemisphereLights.needsUpdate=L}function Ad(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(v,L,V){let z=Lt.get(v);z.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Lt.get(v.texture).__webglTexture=L,Lt.get(v.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:V,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,L){let V=Lt.get(v);V.__webglFramebuffer=L,V.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(v,L=0,V=0){K=v,X=L,B=V;let z=null,G=!1,lt=!1;if(v){let ct=Lt.get(v);if(ct.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(U.FRAMEBUFFER,ct.__webglFramebuffer),xt.copy(v.viewport),vt.copy(v.scissor),Wt=v.scissorTest,at.viewport(xt),at.scissor(vt),at.setScissorTest(Wt),W=-1;return}else if(ct.__webglFramebuffer===void 0)Bt.setupRenderTarget(v);else if(ct.__hasExternalTextures)Bt.rebindTextures(v,Lt.get(v.texture).__webglTexture,Lt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Dt=v.depthTexture;if(ct.__boundDepthTexture!==Dt){if(Dt!==null&&Lt.has(Dt)&&(v.width!==Dt.image.width||v.height!==Dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(v)}}let gt=v.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(lt=!0);let Rt=Lt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Rt[L])?z=Rt[L][V]:z=Rt[L],G=!0):v.samples>0&&Bt.useMultisampledRTT(v)===!1?z=Lt.get(v).__webglMultisampledFramebuffer:Array.isArray(Rt)?z=Rt[V]:z=Rt,xt.copy(v.viewport),vt.copy(v.scissor),Wt=v.scissorTest}else xt.copy(Pt).multiplyScalar(mt).round(),vt.copy(re).multiplyScalar(mt).round(),Wt=xe;if(V!==0&&(z=P),at.bindFramebuffer(U.FRAMEBUFFER,z)&&at.drawBuffers(v,z),at.viewport(xt),at.scissor(vt),at.setScissorTest(Wt),G){let ct=Lt.get(v.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+L,ct.__webglTexture,V)}else if(lt){let ct=L;for(let gt=0;gt<v.textures.length;gt++){let Rt=Lt.get(v.textures[gt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+gt,Rt.__webglTexture,V,ct)}}else if(v!==null&&V!==0){let ct=Lt.get(v.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ct.__webglTexture,V)}W=-1};function nh(v){let L=Lt.get(v);return(L.__readFormat!==v.format||L.__readType!==v.type)&&(L.__readFormat=v.format,L.__readType=v.type,L.__formatReadable=ve.textureFormatReadable(v.format),L.__typeReadable=ve.textureTypeReadable(v.type)),L}this.readRenderTargetPixels=function(v,L,V,z,G,lt,St,ct=0){if(!(v&&v.isWebGLRenderTarget)){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=Lt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&St!==void 0&&(gt=gt[St]),Array.isArray(gt)&&(gt=gt[0]),gt){let Rt=at.getBoundFramebuffer(U.READ_FRAMEBUFFER);at.bindFramebuffer(U.READ_FRAMEBUFFER,gt);try{let Dt=v.textures[ct],qt=Dt.format,Tt=Dt.type;v.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ct);let Vt=nh(Dt);if(Vt.__formatReadable===!1){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Vt.__typeReadable===!1){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=v.width-z&&V>=0&&V<=v.height-G&&U.readPixels(L,V,z,G,it.convert(qt),it.convert(Tt),lt)}finally{at.bindFramebuffer(U.READ_FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(v,L,V,z,G,lt,St,ct=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=Lt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&St!==void 0&&(gt=gt[St]),Array.isArray(gt)&&(gt=gt[0]),gt)if(L>=0&&L<=v.width-z&&V>=0&&V<=v.height-G){let Rt=at.getBoundFramebuffer(U.READ_FRAMEBUFFER);at.bindFramebuffer(U.READ_FRAMEBUFFER,gt);let Dt=v.textures[ct],qt=Dt.format,Tt=Dt.type;v.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ct);let Vt=nh(Dt);if(Vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let we=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,we),U.bufferData(U.PIXEL_PACK_BUFFER,lt.byteLength,U.STREAM_READ),U.readPixels(L,V,z,G,it.convert(qt),it.convert(Tt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),at.bindFramebuffer(U.READ_FRAMEBUFFER,Rt);let le=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await uu(U,le,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,we),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,lt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(we),U.deleteSync(le),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,L=null,V=0){let z=Math.pow(2,-V),G=Math.floor(v.image.width*z),lt=Math.floor(v.image.height*z),St=L!==null?L.x:0,ct=L!==null?L.y:0;Bt.setTexture2D(v,0),at.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,V,0,0,St,ct,G,lt),at.unbindTexture()},this.copyTextureToTexture=function(v,L,V=null,z=null,G=0,lt=0){let St,ct,gt,Rt,Dt,qt,Tt,Vt,we,le=v.isCompressedTexture?v.mipmaps[lt]:v.image;if(V!==null)St=V.max.x-V.min.x,ct=V.max.y-V.min.y,gt=V.isBox3?V.max.z-V.min.z:1,Rt=V.min.x,Dt=V.min.y,qt=V.isBox3?V.min.z:0;else{let Qt=Math.pow(2,-G);St=Math.floor(v.width*Qt),ct=Math.floor(v.height*Qt),v.isDataArrayTexture?gt=le.depth:v.isData3DTexture?gt=Math.floor(le.depth*Qt):gt=1,Rt=0,Dt=0,qt=0}z!==null?(Tt=z.x,Vt=z.y,we=z.z):(Tt=0,Vt=0,we=0);let oe=it.convert(L.format),Ve=it.convert(L.type),wt;L.isData3DTexture?(Bt.setTexture3D(L,0),wt=U.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Bt.setTexture2DArray(L,0),wt=U.TEXTURE_2D_ARRAY):(Bt.setTexture2D(L,0),wt=U.TEXTURE_2D),at.activeTexture(U.TEXTURE0),at.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,L.flipY),at.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),at.pixelStorei(U.UNPACK_ALIGNMENT,L.unpackAlignment);let Ze=at.getParameter(U.UNPACK_ROW_LENGTH),te=at.getParameter(U.UNPACK_IMAGE_HEIGHT),Li=at.getParameter(U.UNPACK_SKIP_PIXELS),We=at.getParameter(U.UNPACK_SKIP_ROWS),Or=at.getParameter(U.UNPACK_SKIP_IMAGES);at.pixelStorei(U.UNPACK_ROW_LENGTH,le.width),at.pixelStorei(U.UNPACK_IMAGE_HEIGHT,le.height),at.pixelStorei(U.UNPACK_SKIP_PIXELS,Rt),at.pixelStorei(U.UNPACK_SKIP_ROWS,Dt),at.pixelStorei(U.UNPACK_SKIP_IMAGES,qt);let mi=v.isDataArrayTexture||v.isData3DTexture,Ni=L.isDataArrayTexture||L.isData3DTexture;if(v.isDepthTexture){let Qt=Lt.get(v),Ue=Lt.get(L),Cn=Lt.get(Qt.__renderTarget),de=Lt.get(Ue.__renderTarget);at.bindFramebuffer(U.READ_FRAMEBUFFER,Cn.__webglFramebuffer),at.bindFramebuffer(U.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let Le=0;Le<gt;Le++)mi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lt.get(v).__webglTexture,G,qt+Le),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lt.get(L).__webglTexture,lt,we+Le)),U.blitFramebuffer(Rt,Dt,Rt+St,Dt+ct,Tt,Vt,Tt+St,Vt+ct,U.DEPTH_BUFFER_BIT,U.NEAREST);at.bindFramebuffer(U.READ_FRAMEBUFFER,null),at.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||v.isRenderTargetTexture||Lt.has(v)){let Qt=Lt.get(v),Ue=Lt.get(L);at.bindFramebuffer(U.READ_FRAMEBUFFER,O),at.bindFramebuffer(U.DRAW_FRAMEBUFFER,H);for(let Cn=0;Cn<gt;Cn++)mi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Qt.__webglTexture,G,qt+Cn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Qt.__webglTexture,G),Ni?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ue.__webglTexture,lt,we+Cn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ue.__webglTexture,lt),G!==0?U.blitFramebuffer(Rt,Dt,Rt+St,Dt+ct,Tt,Vt,Tt+St,Vt+ct,U.COLOR_BUFFER_BIT,U.NEAREST):Ni?U.copyTexSubImage3D(wt,lt,Tt,Vt,we+Cn,Rt,Dt,St,ct):U.copyTexSubImage2D(wt,lt,Tt,Vt,Rt,Dt,St,ct);at.bindFramebuffer(U.READ_FRAMEBUFFER,null),at.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ni?v.isDataTexture||v.isData3DTexture?U.texSubImage3D(wt,lt,Tt,Vt,we,St,ct,gt,oe,Ve,le.data):L.isCompressedArrayTexture?U.compressedTexSubImage3D(wt,lt,Tt,Vt,we,le.width,le.height,gt,oe,le.data):U.texSubImage3D(wt,lt,Tt,Vt,we,St,ct,gt,oe,Ve,le):v.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,lt,Tt,Vt,St,ct,oe,Ve,le.data):v.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,lt,Tt,Vt,le.width,le.height,oe,le.data):U.texSubImage2D(U.TEXTURE_2D,lt,Tt,Vt,St,ct,oe,Ve,le);at.pixelStorei(U.UNPACK_ROW_LENGTH,Ze),at.pixelStorei(U.UNPACK_IMAGE_HEIGHT,te),at.pixelStorei(U.UNPACK_SKIP_PIXELS,Li),at.pixelStorei(U.UNPACK_SKIP_ROWS,We),at.pixelStorei(U.UNPACK_SKIP_IMAGES,Or),lt===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&U.generateMipmap(wt),at.unbindTexture()},this.initRenderTarget=function(v){Lt.get(v).__webglFramebuffer===void 0&&Bt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Bt.setTextureCube(v,0):v.isData3DTexture?Bt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Bt.setTexture2DArray(v,0):Bt.setTexture2D(v,0),at.unbindTexture()},this.resetState=function(){X=0,B=0,K=null,at.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}};var Vo={idle:{l:[0,0],k:[.03,.03],s:[.04,.04],o:[.1,.1],e:[.22,.22],i:[0,0]},talk:{l:[0,0],k:[.03,.03],s:[.05,.5],o:[.1,.16],e:[.3,1.35],i:[0,.1]},talk2:{l:[0,0],k:[.03,.03],s:[.42,.5],o:[.14,.14],e:[1.1,1.2],i:[.1,.1]},cross:{l:[0,.06],k:[.03,.1],s:[.62,.66],o:[.05,.05],e:[1.62,1.55],i:[1.05,1.1]},pocket:{l:[.05,0],k:[.12,.02],s:[-.12,-.12],o:[.22,.22],e:[.62,.62],i:[.35,.35]},behind:{l:[0,0],k:[.02,.02],s:[-.45,-.45],o:[.16,.16],e:[.55,.55],i:[.75,.75]},sit:{l:[1.5,1.45],k:[1.5,1.42],s:[.35,.4],o:[.08,.08],e:[.75,.7],i:[.2,.2]},type:{l:[0,0],k:[.03,.03],s:[.7,.7],o:[.05,.05],e:[.95,.95],i:[.15,.15]}};function Qu(i,t){let e=new he,n=(C,...A)=>i.boxG(C,...A),s="MI_Black",r=t.h||1,a=t.coat,o=t.legs,l=t.skin,c=new he,h=new he,u=new he;e.add(c),c.add(h),c.position.z=92,h.position.z=6,u.position.set(1,0,70),h.add(u);let d=[n(a,25,38,54,"pill",0,0,26),n(a,22,45,17,"pill",-1,0,46),n(t.shirt,5,15,40,"box",11.2,0,28),n(l,10.5,10.5,15,"cyl",0,0,56)];for(let C of[-1,1])d.push(n(a,5,7,36,"box",12,C*8.5,31));t.scarf&&d.push(n(t.scarf,19,22,9,"pill",0,0,53),n(t.scarf,4,7,24,"box",12,5,40)),t.style==="hood"&&d.push(n(a,17,27,15,"ball",-9,0,52)),h.add(i.mesh(d));let m=[n(o,23,34,22,"pill",0,0,0),n(s,24.5,33,5,"cyl",0,0,8)];t.long&&m.push(n(a,27,39,50,"pill",-2,0,-20)),c.add(i.mesh(m));let p=[n(l,18.5,15.5,22.5,"ball",0,0,0),n(l,13,12,11,"ball",2,0,-7),n(l,4.4,3.2,5.4,"ball",9.6,0,-1.6)];for(let C of[-1,1])p.push(n("MI_White",2.6,4.1,2.7,"ball",8.1,C*3.7,1.8),n(s,1.6,1.9,2,"ball",9.1,C*3.6,1.8),n(t.hair,1.6,4.8,1,"box",8.8,C*3.8,5),n(l,3,2,5,"ball",0,C*7.9,0));let _=t.hair,f=t.style;if(f==="hood"&&p.push(n(_,20,17,14,"ball",-1.2,0,6.6),n(_,7,13,6,"ball",6,1.5,9),n(_,8,16,16,"ball",-5.5,0,0)),f==="puff"&&p.push(n(_,24,25,20,"ball",-2.5,0,9),n(_,13,13,12,"ball",-8,-8,3),n(_,13,13,12,"ball",-8,8,3)),f==="cap"&&p.push(n(_,20,17,15,"ball",-1.5,0,4),n(a,21,18.5,11,"ball",-.8,0,8.5),n(a,12,13,1.8,"box",11,0,6.6)),f==="bun"&&p.push(n(_,20.5,17.4,17,"ball",-1.4,0,4.6),n(_,10,10,10,"ball",-11,0,9)),f==="slick"&&p.push(n(_,20.4,16.8,14,"ball",-2,0,5.8)),f==="short"&&p.push(n(_,20.2,17,15,"ball",-1.6,0,5.2)),f==="beard"&&p.push(n(_,20,16.8,13,"ball",-2.2,0,6),n(_,12,13,9.5,"ball",3.4,0,-8.6),n(_,3,7,2,"ball",9.4,0,-4.6)),t.glasses)for(let C of[-1,1])p.push(n(s,1.2,6,5,"box",10,C*3.9,1.8),n("MI_GlowScreen",.6,4.8,3.8,"box",10.8,C*3.9,1.8));u.add(i.mesh(p));let g=i.mesh(n("MI_Lip",1.6,5,1.3,"ball"));g.position.set(f==="beard"?9.7:9,0,-6.2),u.add(g);let M=[-1,1].map(C=>{let A=i.mesh(n(l,3.2,4.8,3.3,"ball"));return A.position.set(8.2,C*3.7,1.9),A.visible=!1,u.add(A),A}),T=(C,A,N,D,P,O)=>{let H=new he,X=new he;return H.add(i.mesh(n(C,N,N,D+N*.7,"pill",0,0,-D/2))),X.position.z=-D,X.add(i.mesh([n(A,N*.84,N*.84,P+N*.4,"pill",0,0,-P/2),...O(P)])),H.add(X),H.k=X,H},S=C=>[n(l,6.4,8.4,9,"ball",0,0,-C-4),n(l,4.6,6.8,7,"ball",1,0,-C-10),n(l,3,3,6,"ball",3.6,0,-C-5)],E=C=>[n(s,26,10.4,9,"box",5.5,0,-C-2),n(s,9,10.4,6,"ball",18,0,-C-3)],w=[-1,1].map(C=>{let A=T(o,o,14.5,43,41,E);return A.position.set(0,C*9.4,-3),c.add(A),A}),x=[-1,1].map(C=>{let A=T(a,a,11,29,25,S);return A.position.set(-1,C*24,47),h.add(A),A});return e.scale.setScalar(r),{g:e,hips:c,chest:h,head:u,mouth:g,lids:M,legs:w,arms:x,c:t,anim:"idle",talk:0,t:Math.random()*9,cur:null,yaw:0,look:null,hy:0,hp:0,walk:0,tk:0,var:0}}function td(i,t){i.t+=t;let e=i.t,n=i.v>5,s=Vo[i.anim]||Vo.idle;i.talk>0&&(i.anim==="idle"||i.anim==="pocket")&&!n&&(s=i.var%2?Vo.talk2:Vo.talk),i.talk=Math.max(0,i.talk-t),i.cur||(i.cur=JSON.parse(JSON.stringify(s)));let r=1-Math.exp(-t*5.5),a=i.cur;for(let p in s)for(let _ of[0,1])a[p][_]=ce(a[p][_],s[p][_],r);let o=i.anim==="sit"?1:0,l=Math.sin(e*1.7)*.014,c=i.talk>0?1:0;i.g1=ce(i.g1||0,c,r);let h=0;n&&(i.walk+=i.v*t/36,h=Math.sin(i.walk)*.5),i.legs.forEach((p,_)=>{let f=_?1:-1;p.rotation.y=-a.l[_]-h*f,p.k.rotation.y=a.k[_]+(n?Math.max(0,Math.cos(i.walk)*f)*.7:0)}),i.arms.forEach((p,_)=>{let f=_?1:-1;p.rotation.set(-f*a.o[_],-a.s[_]+h*f*.8-i.g1*Math.sin(e*5.1+_*2)*.1,0,"ZXY"),p.rotation.x=f*a.o[_],p.k.rotation.set(0,-a.e[_]-i.g1*Math.sin(e*6.3+_)*.12,-f*a.i[_],"ZYX")}),i.hips.position.z=ce(92,50,i.sit=ce(i.sit||0,o,r))+Math.sin(e*1.7)*.3+(n?Math.abs(Math.cos(i.walk))*2.4:0),i.hips.rotation.x=Math.sin(e*.43)*.014,i.chest.rotation.y=l+.02+(i.anim==="type"?.16:0),i.chest.rotation.z=Math.sin(e*.31)*.03;let u=Math.sin(e*.37)*.08,d=0;i.look&&(u=Math.atan2(i.look[1]-i.y,i.look[0]-i.x)-i.yaw,u-=2*Math.PI*Math.round(u/(2*Math.PI)),u=ae(u,-1.05,1.05)),i.hy=ce(i.hy,u,r*.7),i.head.rotation.set(0,d+i.g1*(Math.sin(e*7.3)*.035+Math.sin(e*3.1)*.04)+(i.anim==="type"?.22:0),i.hy,"ZYX"),i.mouth.scale.set(1,1-i.g1*.22+Math.sin(e*9)*.1*i.g1,1+i.g1*(1.6+1.5*Math.sin(e*17)*Math.sin(e*6.1)));let m=(e+i.c.pitch*7)%3.7<.11;for(let p of i.lids)p.visible=m}var Bn={wren:{name:"Wren",col:"#ff8a5c",pitch:1.12,skin:"MI_SkinC",hair:"MI_HairBlack",style:"hood",coat:"MI_Hood",shirt:"MI_SuitGrey",legs:"MI_Black",scarf:"MI_CoatRed",h:.95},dez:{name:"Dez",col:"#4fd8d8",pitch:1.3,skin:"MI_SkinB",hair:"MI_HairTeal",style:"puff",coat:"MI_CoatMust",shirt:"MI_White",legs:"MI_CoatNavy",glasses:1,h:.92},marlo:{name:"Marlo",col:"#ff6b5e",pitch:.86,skin:"MI_SkinD",hair:"MI_HairRed",style:"cap",coat:"MI_CoatRed",shirt:"MI_White",legs:"MI_Asphalt",h:1.06},odette:{name:"Odette",col:"#b9c4ff",pitch:1,skin:"MI_SkinA",hair:"MI_HairGrey",style:"bun",coat:"MI_CoatNavy",shirt:"MI_White",legs:"MI_Black",long:1,scarf:"MI_Gold",h:.97},rook:{name:"Rook",col:"#c9d08a",pitch:.72,skin:"MI_SkinC",hair:"MI_HairGrey",style:"beard",coat:"MI_CoatOlive",shirt:"MI_SuitGrey",legs:"MI_Black",long:1,h:1.04},sable:{name:"Sable",col:"#f0ead8",pitch:.66,skin:"MI_SkinD",hair:"MI_HairGrey",style:"slick",coat:"MI_SuitWhite",shirt:"MI_Black",legs:"MI_SuitWhite",h:1.03},hall:{name:"Halloran",col:"#9fb0c8",pitch:.78,skin:"MI_SkinA",hair:"MI_HairBlack",style:"short",coat:"MI_SuitGrey",shirt:"MI_White",legs:"MI_SuitGrey",h:1.07}},Wo=Object.fromEntries(Object.entries(Bn).map(([i,t])=>[t.name.toUpperCase(),i])),mn=[{t:"The Museum",d:"A blank postcard. An address, a time, and a drawing of an emerald.",prize:"Museum Emerald",acts:[["0a","Rooftops"],["0b","City Museum"],["0c","The Dead Line",1]],mus:["music_stealth1","music_stealth1","music_chase"]},{t:"Diamond District",d:"The emerald's twin is in a private vault under the old arcade.",prize:"Midnight Sapphire",acts:[["1a","Sixteen Roofs"],["1b","The Arcade"],["1c","The Vault Level"],["1d","Up and Out",1]],mus:["music_stealth1","music_stealth2","music_stealth2","music_chase"]},{t:"First City Bank",d:"Bearer bonds. The numbers on them matter more than the money.",prize:"Bearer Bonds",acts:[["2a","Office Hours"],["2b","Records"],["2c","The Deep Vault"],["2d","Storm Drain",1]],mus:["music_stealth2","music_stealth2","music_stealth3","music_chase"]},{t:"Dockside",d:"A smuggled statue, in a warehouse that does not exist.",prize:"Smuggled Statue",acts:[["3a","The Yard"],["3b","Warehouse Nine"],["3c","Cold Storage"],["3d","End of the Pier",1]],mus:["music_stealth1","music_stealth2","music_stealth3","music_chase"]},{t:"The Midnight Freight",d:"Everyone Sable owns gets paid from one train. So does someone you know.",prize:"The Payroll",acts:[["4a","Thirty Cars"],["4b","Mail Cars"],["4c","Payroll"],["4d","The Tunnel",1]],mus:["music_stealth2","music_stealth2","music_stealth3","music_chase"]},{t:"Skyline Tower",d:"Sable's home. The plans you need are inside a globe on his shelf.",prize:"Architect's Globe",acts:[["5a","Lower Floors"],["5b","The Atrium"],["5c","Penthouse"],["5d","Sky Bridges",1]],mus:["music_stealth3","music_stealth3","music_stealth2","music_chase"]},{t:"Blackout Labs",d:"The brain of a lock that has never been picked.",prize:"Prototype Core",acts:[["6a","Going Down"],["6b","Test Wing"],["6c","The Core"],["6d","Lights Out",1]],mus:["music_stealth3","music_stealth2","music_stealth3","music_chase"]},{t:"The Golden Crown",d:"One night. One door. Everything he ever took is behind it.",prize:"Untitled",acts:[["7a","Midnight"],["7b","The Great Hall"],["7c","Counting Rooms"],["7d","The Quiet Room"],["7e","Everybody Out",1]],mus:["music_stealth1","music_stealth2","music_stealth3","music_stealth3","music_chase"]}],Dc=[["quiet","Felt Soles","Guards only hear you sprint when you are very close.",9e3],["hands","Quick Fingers","Steal, take and cut power twice as fast.",14e3],["grip","Chalk Gloves","Climb ledges almost twice as fast.",2e4],["cool","Clean Plates","Heat cools down twice as fast.",32e3],["dark","Night Coat","Guards take longer to notice you.",48e3],["scanner","Police Scanner","25% more time on every getaway.",65e3],["jam","Lens Jammer","Cameras take twice as long to lock on.",9e4]],Os=["Testing. Testing. Okay. If you found this, you looked up. Good. Nobody looks up.","First rule. A lock is just a question somebody was too scared to ask out loud.","Your mother hated the tapes. She said a man who talks to himself on roofs will fall off one.","The jeweler's a decent man. He cried when they took the shop. I put his watch back. Don't tell anyone.","Iris painted the arcade before they closed it. Forty shops, all lit. She put you in the window of the toy store.","I met Victor Sable tonight. He shook my hand and counted my fingers.","The bank. I know the way in. I know the way out. I don't like how much it feels like an invitation.","You asked me today what I do for work. I said I move things. You said, 'Where do they want to go?' I've been thinking about it all night.","Sable asked Iris to copy a painting. Just one, he said. For insurance. She needed the rent.","It's eleven paintings now. She's so good at it that it's making her sick.","She told me a secret. Every copy has a mistake in it, on purpose. A tiny one. Only she could find them.","The dock job went wrong. Marlo's just a kid. I told him to drive and not look back. He listened. I'm glad he listened.","She wants to stop. Sable smiled when she said so. I've seen locks with kinder faces.","There was a fire. I can't... there was a fire. I got to the studio. I could carry one of them. I carried you.","You won't talk. That's all right. I put the painting by the door so you'd see it. You turned it around to face the wall.","I gave him the painting. He wanted it, and I wanted him to forget your name. That's the worst deal I ever made. I'd make it again.","You picked the kitchen lock today. Three pins, four seconds. I should have been angry. I made pancakes.","I've worked out why he wanted it so badly. It's not the front. It's what she wrote on the back.","I built a practice door for a man who never told me his name. I signed the wall. Vanity. It'll cost me.","I'm going in tonight, for the painting. Back by breakfast. There's bread.","He offered me a job. Build him a room nobody can open, and nobody ever comes looking for you. So I'm building it, Wren. And I'm building it wrong.","Eight locks. I made eight things to open them, and he keeps them all over the city because he can't stand to have them in one place. He's afraid of his own door.","I can't write to you. He reads everything. But he never reads a blank postcard.","If you're hearing this one, you're close. I'm sorry about breakfast. The bread will be terrible by now."],pn={odette:[1070,-400,0,90,"idle"],wren:[1070,-52,0,-90,"idle"],dez:[1345,-230,0,180,"cross"],marlo:[795,-230,0,0,"pocket"]},rx={odette:pn.odette,wren:pn.wren,marlo:pn.marlo},me={};me.intro={map:"menu",mus:"music_drama",cast:{wren:[150,-420,0,8,"idle"]},run:[["city1",null,"",2.4],["city1","wren","Port Marrow never sleeps. It just closes its eyes and pretends."],["city2","wren","My mother painted this city. Rook robbed it. They both told me the same thing."],["city2","wren","Look where nobody is looking."],["roofB","wren","She died in a fire when I was fourteen. He raised me after that."],["roofB","wren","Then, three years ago, he went to work one night and never came home."],["roofF","wren","And last week, I got a postcard."],["roofF","wren","No name. No message. Just an address, a time, and a little drawing of an emerald."],["roofF","wren","I know that handwriting. Even when it is only a drawing."],["roofB","dez","Hey. Radio check. Are you brooding on a roof again?"],["roofF","wren","No."],["roofB","dez","You are SO brooding on a roof. Come on. Let\u2019s go rob a museum."],["city1",null,"",1.6]]};me.after0={map:"home",mus:"music_home",cast:{wren:[330,-60,0,0,"idle"],odette:[1070,-400,0,150,"idle"]},run:[["hallF",null,"",2.6],["hallF","wren","Lights are on. Kettle\u2019s warm."],["hallW","wren","Dez, there\u2019s a whole apartment down here."],["hallW","dez","In a SUBWAY? Can I have a room?"],["ode","odette","You are late. He said you would be quicker."],["wrenH","wren","Who said? Who are you?"],["ode","odette","Odette Lacroix. I plan things. I planned them for Elias Rook for twenty-two years."],["wrenH","wren","Rook is gone."],["ode","odette","Rook is late. There is a difference."],["trophy","odette","This is Platform Nine. He kept it for you. Your height is marked on that column, up to age sixteen."],["wrenH","wren","...Someone sent me a card. With the emerald on it."],["ode","odette","Then let us see it."],["table","odette","Hm. This was never jewelry. Look how it is cut. It is a lens."],["ode","odette","And a pair of glasses needs two."],["board","odette","A second card came this morning. It is on the board. Bring your friends, if you trust them."],["hallW","dez","She means us! Marlo, she means us!"],["hallW","marlo","I have never been trusted before. I\u2019m going to wear a clean shirt."]]};me.brief1={map:"home",mus:"music_home",cast:pn,run:[["wide","odette","The Midnight Sapphire. Cut in 1911 by the same hand as your emerald, from the same drawing."],["ode","odette","It sits in a private vault under the old arcade. The jeweler\u2019s name is on the door. He has not had the key for years."],["dezC","dez","I looked up who does. It\u2019s a company, owned by a company, owned by a boat."],["marloC","marlo","A boat can own stuff?"],["dezC","dez","This one owns forty shops and a street."],["wrenC","wren","Rooftops, arcade, vault. Then back up before they close the block."],["ode","odette","You sound like him."],["wrenC","wren","Don\u2019t."],["wide","marlo","So I\u2019ll just be in the van then! With my clean shirt!"]]};me.after1={map:"home",mus:"music_home",cast:pn,run:[["table",null,"",1.4],["wide","odette","Turn off the lamp. Hold one behind the other. Now the torch."],["door",null,"",2.2],["door","dez","Whoa."],["door","wren","It\u2019s a door."],["ode","odette","Eight locks. So it is true. I had hoped it was only a story."],["wrenC","wren","What is it?"],["ode","odette","Thieves call it the Quiet Room. A man who has everything needs somewhere to put the things he must never be seen with."],["dezC","dez","Eight locks, and we\u2019ve got two weird rocks."],["ode","odette","Two lenses. That is the first lock and the second. Somebody is sending us the keys, one at a time."],["wrenC","wren","Somebody who can\u2019t just say so."],["marloC","marlo","Is it a trap? I feel like it\u2019s a trap."],["wrenC","wren","Probably. What\u2019s the next card?"]]};me.brief2={map:"home",mus:"music_home",cast:pn,run:[["wide","odette","First City Bank. A case of bearer bonds, kept in the deep vault since before I was born, which is rude of you to ask about."],["dezC","dez","Nobody asked."],["ode","odette","The money is real. But look at the card. He has drawn only the serial numbers."],["wrenC","wren","A combination."],["ode","odette","The third lock."],["dezC","dez","And whoever deposited those bonds had to sign for them. So we get a name."],["marloC","marlo","I once got banned from that bank for parking in it."],["wrenC","wren","In it?"],["marloC","marlo","The doors were REALLY wide."]]};me.sable1={map:"sable",mus:"music_drama",cast:{sable:[620,60,0,0,"idle"],hall:[300,-120,0,25,"behind"]},run:[["sabW",null,"",1.8],["sabW","hall","Three in two weeks, sir. The emerald. The sapphire. And last night, the bonds."],["sabC","sable","Tell me, Halloran. What do you see out there?"],["halC","hall","The city, sir."],["sabC","sable","I see a shelf. Somebody has been taking things off my shelf."],["halC","hall","Professional crew. Dozens of them, by the look of it."],["sabC","sable","No. One. Small. Quick. Pauses before every corner."],["sabC","sable","I have seen that before. I have it downstairs."],["halC","hall","Should I move the rest, sir?"],["sabC","sable","Move it? No. Leave it exactly where it is."],["sabW","sable","I want to see how good she has become."]]};me.after2={map:"home",mus:"music_home",cast:pn,run:[["dezC","dez","Got it. The signature on the deposit. Victor. Sable."],["wide","marlo","The hospital guy? The library guy?"],["dezC","dez","The casino guy, the train guy, the whole-skyline guy. If it\u2019s tall and ugly, it\u2019s his."],["wrenC","wren","My mother used to paint for a Mr. Sable."],["ode","odette","Yes. She did."],["wrenC","wren","You knew that."],["ode","odette","I know a great many things that hurt. I try to bring them out one at a time."],["wrenC","wren","Bring them out faster."],["wide",null,"",1.4],["ode","odette","...The next card is a hand. An open hand. It is at the docks."],["marloC","marlo","The docks. Great. Love the docks. No history there at all."]]};me.brief3={map:"home",mus:"music_home",cast:pn,run:[["wide","odette","A bronze statue, smuggled in last month. The hand is life-size, and it is a perfect copy of one man\u2019s palm."],["dezC","dez","Ew. For a hand scanner. Double ew."],["ode","odette","Lock four. Warehouse nine, behind the cold storage."],["wrenC","wren","Marlo, you know the yard. What\u2019s the way in?"],["marloC","marlo","Over the containers. Never between them. Between them is where..."],["wrenC","wren","Where what?"],["marloC","marlo","Nothing. I\u2019ll have a boat at the end of the pier."],["dezC","dez","You don\u2019t own a boat."],["marloC","marlo","I will at the end of the pier."]]};me.after3={map:"home",mus:"music_drama",cast:{wren:[2250,110,0,25,"idle"],marlo:[2560,268,6,-90,"sit"],odette:[1070,-400,0,90,"idle"]},run:[["couchW",null,"",1.6],["couchM","marlo","I have to tell you a thing, and then you can hate me."],["couchR","wren","Okay."],["couchM","marlo","The night Rook disappeared. The casino job. He had a driver."],["couchR","wren","...Marlo."],["couchM","marlo","I waited till four in the morning. There were lights everywhere. He got on the radio, and he said, \u201CDrive, kid. Don\u2019t look back.\u201D"],["couchM","marlo","So I drove. I\u2019ve been driving for three years. I\u2019m so sorry."],["couchW",null,"",2.2],["couchR","wren","Did he sound scared?"],["couchM","marlo","No. He sounded like he\u2019d left the stove on."],["couchR","wren","Then he had a plan. He only ever sounded like that when he had a plan."],["couchR","wren","You did what he asked. That\u2019s more than I ever did."],["couchM","marlo","Can I still be on the crew?"],["couchR","wren","You stole a boat for me. You ARE the crew."]]};me.brief4={map:"home",mus:"music_home",cast:pn,run:[["wide","odette","The Midnight Freight. Once a month it carries cash to every person Victor Sable owns. Judges. Captains. Critics."],["dezC","dez","Critics? That\u2019s low."],["ode","odette","The ledger travels with the money. It is the fifth lock: the door asks for a name that is on the list."],["wrenC","wren","So we pick a name."],["ode","odette","The card says one has been picked for us. Page nine."],["marloC","marlo","How do we get off a moving train?"],["wrenC","wren","You tell me. You\u2019re the driver."],["marloC","marlo","...I\u2019m going to need to borrow something with a propeller."]]};me.after4={map:"home",mus:"music_drama",cast:pn,run:[["table","dez","Page nine. Consultants, security... here. Paid on the first of every month, for three years."],["dezC","dez","Oh. Oh no. Wren..."],["wrenC","wren","Read it."],["dezC","dez","\u201CE. Rook.\u201D"],["wide",null,"",2.4],["wrenC","wren","He\u2019s alive."],["marloC","marlo","He\u2019s ALIVE!"],["wrenC","wren","He\u2019s alive, and he\u2019s been cashing checks."],["ode","odette","You do not know what that means yet."],["wrenC","wren","It means he left. He was across town for three years and he let me think he was dead."],["ode","odette","Or it means someone needed you to think so."],["wrenC","wren","Did you know?"],["ode","odette","I hoped. It is not the same. I should have told you even that."],["wrenC","wren","What\u2019s the next card, Odette?"],["ode","odette","It is a tower. Wren, you should sleep first."],["wrenC","wren","What\u2019s the next card."]]};me.sable2={map:"sable",mus:"music_drama",cast:{sable:[430,60,0,180,"idle"],rook:[60,-60,0,5,"behind"]},run:[["sabR",null,"",1.6],["sabR","sable","She took my train, Elias."],["rookC","rook","Don\u2019t know who you mean."],["sabC2","sable","You always say that so nicely. Three years, and you have never once asked me how she is."],["rookC","rook","Would you have told me?"],["sabC2","sable","No."],["rookC","rook","Well, then."],["sabC2","sable","The door you built me. You are certain it cannot be opened?"],["rookC","rook","Not without all eight. And you\u2019d have to be a fool to put all eight in one bag."],["sabC2","sable","Yes. That is what I thought. Good night, Elias."],["rookC",null,"",1.6],["rookC","rook","...That\u2019s five, kid. Watch your feet on the stairs."]]};me.brief5={map:"home",mus:"music_home",cast:pn,run:[["wide","odette","Skyline Tower. He lives at the top. On his shelf is a globe, an architect\u2019s model. The plans to the Quiet Room are inside it."],["dezC","dez","So lock six is knowing where the door even IS."],["ode","odette","Correct. He has never written it down anywhere else."],["wrenC","wren","If Rook works for him, he could be in that building."],["wide",null,"",1.2],["ode","odette","He could."],["marloC","marlo","What do you do if you see him?"],["wrenC","wren","Ask him if he\u2019s eaten."],["wrenC","wren","Then I don\u2019t know."]]};me.after5={map:"home",mus:"music_drama",cast:pn,run:[["table","dez","It opens. There\u2019s a drawing rolled up inside. It\u2019s under the casino. Under EVERYTHING under the casino."],["dezC","dez","And there\u2019s something on the edge, in pencil. Really small."],["wrenC","wren","\u201CCount to two and go.\u201D"],["marloC","marlo","What does that mean?"],["wrenC","wren","When I was nine he taught me to cross the kitchen without waking my mother. Two loose boards. Count to two and go."],["ode","odette","So the man who built the door..."],["wrenC","wren","Built it for me. It\u2019s Rook. The cards are Rook. He\u2019s been locked in there building a door only I would know how to open."],["wide","marlo","I KNEW it! I didn\u2019t know it. But I\u2019m so happy."],["ode","odette","Two locks left, then. The brain of it, and the key."],["wrenC","wren","Then let\u2019s go and get him."]]};me.brief6={map:"home",mus:"music_home",cast:pn,run:[["wide","odette","Blackout Labs. Sable builds his locks there. The Core is the mind of the Quiet Room: whoever holds it can tell the door who to trust."],["dezC","dez","It\u2019s nine floors down with no signal. I\u2019ll have to run the job from here. By myself. In the dark. In a haunted subway."],["wrenC","wren","It\u2019s not haunted."],["dezC","dez","That\u2019s what a ghost would want you to say."],["ode","odette","I do not like how easy the last one was. He saw your face, Wren. He let you leave."],["wrenC","wren","Then he\u2019ll be watching me. Not you."],["ode","odette","...Yes. That is what I do not like."]]};me.after6={map:"home",mus:"music_drama",cast:{wren:[420,-60,0,0,"idle"],marlo:[330,70,0,0,"idle"],odette:[340,-180,0,10,"idle"]},run:[["hallF",null,"",1.8],["hallW","marlo","Dez? DEZ!"],["desk","wren","Their chair\u2019s knocked over. The screens are still on."],["desk",null,"",1.2],["hallW","odette","There is a card. On the board. It is not blank."],["board","sable","\u201CMiss Calloway. I have something of yours, and you have seven things of mine.\u201D"],["board","sable","\u201CBring them to the Golden Crown tomorrow at midnight. Use the front door. I am so tired of the windows.\u201D"],["wrenH","marlo","This is my fault. I should\u2019ve driven faster."],["wrenH","wren","It\u2019s not. He was never chasing the keys. He was waiting for us to finish collecting them."],["ode2","odette","If we go, he has everything. If we do not..."],["wrenH","wren","We\u2019re going."],["wrenH","wren","But I\u2019m not using the front door."]]};me.brief7={map:"home",mus:"music_drama",cast:rx,run:[["wide","odette","The eighth key is the Golden Crown itself. It sits in the counting rooms, one floor above the door it opens."],["wrenC","wren","Roof, casino floor, counting rooms, Quiet Room. We get Dez, we get Rook, and we get out."],["marloC","marlo","And the painting?"],["wrenC","wren","What painting?"],["ode","odette","Oh, my dear. What did you think was in the room?"],["ode","odette","Your mother\u2019s last one. She never gave it a name. He has wanted to burn it for ten years, and he cannot make himself do it."],["wrenC","wren","Why would he burn it?"],["ode","odette","Because of what she wrote on the back."],["wide",null,"",1.4],["marloC","marlo","I\u2019ll be out front. This time I\u2019m not driving anywhere until everybody\u2019s in."],["wrenC","wren","I know."]]};me.end={map:null,at:"exit",mus:"music_drama",cast:{wren:[-20,-90,0,170,"idle"],marlo:[110,-210,0,160,"idle"],dez:[80,150,0,190,"idle"]},run:[["exW",null,"",1.4],["exD","dez","You got it! You got it, you got it! Get in! Where\u2019s Rook?"],["exR","wren","He was right behind me. He was holding the doors."],["exM","marlo","Sirens. Lots of them. Two minutes. Maybe less."],["exR","wren","Rook. Rook, answer me."],["exB","rook","...Last door\u2019s stuck, kid. Told you I built it wrong. Go on. Don\u2019t look back."],["exM","marlo","No. No, no. Not again. Wren, you say it. You say what we do."]],ask:{q:"Two minutes until the police arrive.",a:[["Go back for Rook","endA"],["Drive","endB"]]}};me.endA={map:null,at:"exit",mus:"music_drama",cast:{wren:[-420,-30,0,175,"idle"],marlo:[110,-210,0,175,"idle"],dez:[80,150,0,185,"idle"],rook:[-560,10,0,0,"idle"]},run:[["exA","marlo","We wait. I\u2019m turning the engine OFF. That\u2019s how much we\u2019re waiting."],["exF",null,"",1.2],["exF","wren","Count to two."],["exF","rook","And go. Yeah. All right."],["exF","rook","You came back. I specifically said not to."],["exF","wren","You also said back by breakfast."],["exF",null,"",1.6],["exA","dez","This is beautiful and I\u2019m crying, and also the POLICE."],["exA","marlo","Everybody in! EVERYBODY! Oh, I\u2019ve waited three years to say that!"]],then:"epA"};me.endB={map:null,at:"exit",mus:"music_drama",cast:{wren:[60,-60,0,175,"idle"],marlo:[110,-210,0,175,"idle"],dez:[80,150,0,185,"idle"]},run:[["exB","wren","Rook. Is there another way out of there?"],["exB","rook","There\u2019s always another way out. I\u2019m a bit slower than you, that\u2019s all."],["exR","wren","Do you have a plan?"],["exB","rook","Feels like I left the stove on."],["exR",null,"",1.8],["exR","wren","...Okay. Okay. Marlo, drive."],["exM","marlo","Wren..."],["exR","wren","He\u2019s got a plan. Drive. And this time, we look back."]],then:"epB"};var ed=[["city1",null,"",1.6],["city1","odette","On the back of the painting she had written a list. Every forgery he ever made her paint, and the hidden mistake in each one."],["city2","odette","Forty-one masterpieces, in nine museums. All fakes. All sold by one man."],["city2","dez","I sent it to every newspaper in the world. And his mom."],["city1","odette","They took Victor Sable out through his own front door at noon. He asked them to use the back. They did not."]];me.epA={map:"menu",mus:"music_drama",cast:{},run:ed,then:"epA2"};me.epB={map:"menu",mus:"music_drama",cast:{},run:ed,then:"epB2"};me.epA2={map:"home",mus:"music_home",cast:{wren:[3010,60,0,25,"idle"],rook:[3020,170,0,5,"pocket"],odette:[2890,250,0,0,"idle"],dez:[2560,268,6,-90,"sit"],marlo:[2440,268,6,-90,"sit"]},run:[["paint",null,"",2.6],["paintW","rook","I never could look at it. Three years, one wall away."],["paint","wren","It\u2019s me. On the roof. That\u2019s my scarf."],["paintW","rook","She was going to finish it the next morning."],["paint","wren","She left the whole corner blank."],["paintW","odette","The museums have been calling. They would like to hang it. They want to know what it is called."],["paintR",null,"",1.6],["paintR","wren","She never gave it a name."],["paintR","wren","Leave it untitled."],["paint",null,"",3],["couchW","marlo","So what do we steal next?"],["couchW","dez","I made a LIST."]],then:"credits"};me.epB2={map:"home",mus:"music_home",cast:{wren:[3010,60,0,25,"idle"],odette:[2890,230,0,0,"idle"],dez:[2560,268,6,-90,"sit"],marlo:[2440,268,6,-90,"sit"]},run:[["paint",null,"",2.6],["paint","wren","It\u2019s me. On the roof. That\u2019s my scarf."],["paintW","odette","They searched the whole casino. Every room, every tunnel. They did not find him."],["paintR","wren","No. They wouldn\u2019t."],["paintW","odette","The museums want to know what it is called."],["paintR","wren","She never gave it a name. Leave it untitled."],["paint",null,"",2],["couchW","marlo","Uh, Wren? There\u2019s mail."],["couchW","dez","It\u2019s a postcard. It\u2019s blank."],["paintR",null,"",1.6],["couchW","dez","No, wait. There\u2019s a tiny drawing in the corner. It\u2019s a loaf of bread."],["paintR","wren","...He\u2019s fine."]],then:"credits"};var Uc=me,Fc={"0a":[["stF","dez","There\u2019s the museum. Glass roof, one guard, and a gift shop I have opinions about."],["stB","wren","And an emerald."],["stB","dez","And an emerald."]],"0b":[["stF","wren","This is it. Same drawing as the card."],["stB","dez","Grab the emerald, get to the street, and Marlo drives us home. Easy."]],"0c":[["stF","marlo","Bad news! The van\u2019s been towed! Good news! There\u2019s a hole in the ground!"],["stB","wren","You parked in a tow zone."],["stB","marlo","GO, WREN, GO!"]],"1a":[["stF","wren","Sixteen roofs."],["stB","dez","Fifteen. One\u2019s more of a suggestion."]],"1b":[["stF","odette","Your mother bought you a red scarf in this arcade. The third shop on the left."],["stB","wren","...I still have it."]],"1c":[["stF","dez","Whoever wired this vault had fun. I count more lasers than doors."],["stB","wren","Then I\u2019ll count the gaps."]],"1d":[["stF","dez","They\u2019re closing the shutters! Street\u2019s gone! UP!"]],"2a":[["stF","wren","Marble. Brass. Everything echoes."],["stB","odette","Then walk like you own it. It worked for everyone else in there."]],"2b":[["stF","dez","Every loan, every debt, every house they ever took. All on paper, in one room."],["stB","wren","Is my mother\u2019s in here?"],["stB","dez","Don\u2019t look, Wren. Not tonight."]],"2c":[["stF","odette","Rook got this far once. Then he turned around and came home and would not say why."],["stB","wren","What did he say?"],["stB","odette","\u201CIt was too easy.\u201D"]],"2d":[["stF","marlo","So the good news is it\u2019s not raining!"],["stB","wren","What\u2019s the bad news?"],["stB","marlo","That\u2019s not rain!"]],"3a":[["stF","marlo","See the crane? I used to eat lunch up there. Rook bought me a sandwich the day he hired me."],["stB","wren","What kind?"],["stB","marlo","Egg. It was a really good sandwich, Wren."]],"3b":[["stF","wren","It\u2019s bigger inside."],["stB","dez","It\u2019s four buildings pretending to be one. Like three kids in a coat."]],"3c":[["stF","wren","It\u2019s freezing. The lights are off."],["stB","odette","Paintings last longer in the cold. So do secrets."]],"3d":[["stF","marlo","Boat\u2019s running! I pressed a lot of buttons and one of them was the right one!"]],"4a":[["trF","dez","Okay, so you\u2019re on a train. On the outside of a train."],["trB","wren","I noticed."]],"4b":[["stF","wren","Warm in here. Somebody left a card game going."],["stB","dez","Then somebody\u2019s coming back."]],"4c":[["stF","odette","Page nine, Wren. When you have it, do not read it on the train."],["stB","wren","Why not?"],["stB","odette","Because you will need both hands."]],"4d":[["trF","marlo","Hi! I\u2019m the helicopter!"],["trB","wren","Do you know how to fly that?"],["trB","marlo","I know how to HOVER it!"]],"5a":[["stF","wren","He owns the whole view."],["stB","dez","He charges people for the view. I checked."]],"5b":[["stF","wren","That\u2019s a long way up."],["stB","dez","Don\u2019t look down. Actually, look down once, it\u2019s amazing. Then don\u2019t."]],"5c":[["stF","wren","Dez. There\u2019s a drawing on this door. A girl on a kitchen floor."],["stB","dez","Is that... you?"],["stB","wren","He\u2019s been here. He sat right here."]],"5d":[["stF","sable","Leaving so soon? Take the globe. I insist. I should like to see what you do with it."],["stB","wren","Marlo. Now, please."]],"6a":[["stF","dez","I lose your camera after this door. Radio only. Say something nice every few minutes."],["stB","wren","Your hair looks good."],["stB","dez","THANK you."]],"6b":[["stF","wren","There are names all over this wall. Thieves. Hundreds of them."],["stB","odette","He paid them to fail. Then he built what they could not beat."]],"6c":[["stF","wren","Dez? You\u2019ve gone quiet."],["stB","odette","Keep moving. I am sure it is only the signal."],["stB","wren","You\u2019re not sure at all."]],"6d":[["stF","sable","Did you know the dark was my idea? Everyone is so brave with the lights on."],["stB","wren","Where\u2019s Dez?"],["stB","sable","Quite safe. As safe as you are."]],"7a":[["stF","marlo","There it is. I haven\u2019t been on this street in three years."],["stB","wren","You okay?"],["stB","marlo","No. Go get everybody."]],"7b":[["stF","wren","Music. Lights. Not one clock on the walls."],["stB","odette","So that you never know how much he has taken."]],"7c":[["stF","dez","I\u2019m in his cameras, his doors, and his minibar. What do you need?"],["stB","wren","You. Out of there."],["stB","dez","Working on it. You first."]],"7d":[["stF",null,"",1.6],["stF","wren","It\u2019s so quiet."],["stB","rook","I padded the floor. You always did stomp."],["stB","wren","...Rook?"]],"7e":[["stF","rook","He\u2019s dropped every shutter in the building. I can hold them from in here. Not forever."],["stB","wren","Come with me."],["stB","rook","Right behind you. Go."]]},nd={"0b":[["prO","wren","Got you."]],"1c":[["prO","wren","Hello, other half."]],"2c":[["prO","dez","And there goes the alarm. In B flat!"]],"3c":[["prO","wren","It\u2019s holding out its hand."]],"4c":[["prO","wren","Page nine. ...Later."]],"5c":[["prO","sable","Do be careful with that. It is the only map to the only room."]],"6c":[["prO","odette","Seven. Now come home, Wren. Come home now."]],"7d":[["prO",null,"",1.4],["prO","wren","Hi, Mom."]]},id={odette:[[],["The board has your next card. Read it twice. He never wastes a line.","Rook designed this station himself. He wanted somewhere nobody would ever change trains."],["A door with eight locks. I have opened doors with fewer regrets.","Your mother sat on that couch and laughed at my shoes. I still have the shoes."],["You are angry with me. Good. Angry people check the corners."],["Marlo told you, then. He has been trying to say it since the day I met him."],["Go and shout at the tunnel if you like. It is very good at listening.","He was paid. Yes. I have been paid by worse men, for better reasons."],["He built it for you. Three years, one lock at a time. That is the most Rook thing I have ever heard."],["I packed your bag. There is an apple in it. Do not argue."],["It is quieter now, isn\u2019t it? The good sort of quiet."]],dez:[[],["I\u2019ve moved in. I put my monitors there. I named the rat.","His name is Kevin."],["If you hold the emerald up to the light, you can see a door. If you hold up Kevin, you can see Kevin."],["Sable owns the company that makes my cereal. I feel so betrayed."],["Is Marlo okay? He made everyone pancakes and then stared at them."],["Hey. For what it\u2019s worth, I\u2019d want to know too. Even if it was bad.","Do you want the good chair? You can have the good chair today."],["\u201CCount to two and go.\u201D That\u2019s so sweet I\u2019m going to be sick on my keyboard."],[],["I kept the casino\u2019s server room. Legally? No. But emotionally? Also no."]],marlo:[[],["I put a couch in! Well. I found a couch. It was already in a place. Now it\u2019s in this place."],["Do you think a magnifying glass could be a lock? Do you think I could be a lock?"],["The docks. Yeah. We\u2019ll be fine. I\u2019m fine! Do I look fine?"],["Thanks for what you said. I slept eight hours. I haven\u2019t done that since I was twenty."],["He\u2019s alive! I know you\u2019re mad. I\u2019d be mad. But he\u2019s ALIVE!"],["I\u2019ve been reading the helicopter manual. Turns out I was doing the blinking part wrong."],["I checked the van four times. Full tank. Doors open. I\u2019m not leaving without anyone."],["I drove past the casino today. Slowly. With the windows down. It felt great."]],rook:[["You\u2019ve moved my kettle. It\u2019s fine. It\u2019s better there.","I made bread. Don\u2019t look at it. Just eat it.","There\u2019s a museum in Lisbon with a very rude lock. I\u2019m only mentioning it."]]};var ax=`
uniform vec3 uSP[4]; uniform vec3 uSD[4]; uniform vec3 uSC[4]; uniform vec3 uSK[4];
uniform vec3 uCam; uniform float uExp; uniform float uFog;
vec3 tone(vec3 c){ c*=uExp; c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14); return pow(clamp(c,0.,1.),vec3(1./2.2)); }
vec3 fogc(vec3 d){ return mix(vec3(.030,.028,.040),vec3(.010,.014,.030),smoothstep(-.05,.35,d.z)); }
vec3 fog(vec3 c,vec3 wp){ vec3 v=wp-uCam; float d=length(v); return mix(fogc(v/max(d,1.)),c,exp(-d*uFog)); }
vec3 spots(vec3 wp,vec3 n){ vec3 s=vec3(0.); for(int i=0;i<4;i++){ if(uSK[i].z<=0.)continue; vec3 v=wp-uSP[i]; float d=length(v); if(d>uSK[i].z)continue; v/=d; float c=smoothstep(uSK[i].x,uSK[i].y,dot(v,uSD[i])); float w=d/uSK[i].z; w*=w; w=1.-w*w; s+=uSC[i]*(c*w*w*(.35+.65*max(0.,-dot(v,n)))/(d*d*1e-4+1.)); } return s; }`,ox=`
float h1(vec2 a){ return fract(sin(dot(a,vec2(12.9898,78.233)))*43758.5453); }
float h2(vec2 a){ return fract(sin(dot(a,vec2(41.3,289.1)))*17758.5); }
vec3 surf(vec3 P,vec3 N,vec3 col,vec3 lin,vec4 t){ vec3 n=abs(N); vec2 uv=n.z>.6?P.xy:(n.x>n.y?P.yz:P.xz); vec2 px=fwidth(uv); vec2 g=uv/t.xy; float row=floor(g.y); g.x+=.5*t.w*(row-2.*floor(row*.5)); vec2 cell=floor(g); vec2 f=fract(g);
 vec2 d=(.5-abs(f-.5))*t.xy; float a=max(px.x,px.y)*.75+.2; float hw=t.z*.5; vec2 l2=1.-smoothstep(vec2(hw-a),vec2(hw+a),d); float l=max(l2.x,l2.y); vec2 av=min(vec2(1.),t.z/t.xy); vec2 fd=smoothstep(vec2(.25),vec2(.8),px/t.xy); l=max(mix(l2.x,av.x,fd.x),mix(l2.y,av.y,fd.y)); float hf=1.-max(fd.x,fd.y);
 vec2 q=uv/140.; vec2 i=floor(q),k=fract(q); k=k*k*(3.-2.*k); float ns=mix(mix(h2(i),h2(i+vec2(1,0)),k.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),k.x),k.y);
 return mix(col*(.8+.25*mix(.5,h1(cell),hf)+.25*ns),lin,l); }
vec3 city(vec3 P,vec3 N,float lit,float pw){ vec3 n=abs(N); if(n.z>.6)return vec3(0.); vec2 uv=n.x>n.y?P.yz:P.xz; vec2 g=(uv+vec2(37.,20.))/vec2(190.,260.); vec2 px=fwidth(g); vec2 c=floor(g),f=fract(g); float a=max(px.x,px.y)+.01; float h=fract(sin(dot(c,vec2(127.1,311.7))+floor(P.x/3000.)*3.1)*43758.5);
 float w=smoothstep(.25-a,.25+a,f.x)*(1.-smoothstep(.75-a,.75+a,f.x))*smoothstep(.25-a,.25+a,f.y)*(1.-smoothstep(.8-a,.8+a,f.y))*smoothstep(.0,.03+a,abs(f.x-.5)); vec3 warm=mix(vec3(1.,.62,.25),vec3(.55,.75,1.),step(.93,fract(h*7.7)));
 vec3 near=w*(h<lit?warm*pw*(.4+fract(h*31.)):vec3(.006,.009,.016)); return mix(near,vec3(1.,.66,.32)*lit*pw*.2,smoothstep(.35,.9,a)); }`,lx=`
uniform sampler2D uMT;
in vec3 aN; in float aM; in vec2 aU;
out vec3 vP; out vec3 vW; out vec3 vN; out vec2 vU; flat out vec4 fA; flat out vec4 fB; flat out vec4 fC; flat out vec4 fD;
void main(){ int m=int(aM+.5); fA=texelFetch(uMT,ivec2(0,m),0); fB=texelFetch(uMT,ivec2(1,m),0); fC=texelFetch(uMT,ivec2(2,m),0); fD=texelFetch(uMT,ivec2(3,m),0); vec4 w=modelMatrix*vec4(position,1.); vW=vec3(-w.z,w.x,w.y); vec3 n=mat3(modelMatrix)*aN; vN=normalize(vec3(-n.z,n.x,n.y));
#ifdef DYN
 vP=position; vU=vec2(0.);
#else
 vP=vW; vU=aU;
#endif
 gl_Position=projectionMatrix*viewMatrix*w; }`,cx=`
in vec3 vP; in vec3 vW; in vec3 vN; in vec2 vU; flat in vec4 fA; flat in vec4 fB; flat in vec4 fC; flat in vec4 fD; out vec4 o; uniform sampler2D uLM; uniform vec3 uL; uniform float uPulse;
void main(){ vec3 N=normalize(vN),c; vec3 V=vW-uCam; float d=length(V); V/=d;
 if(fA.w>.5&&fA.w<1.5){ float g=min(fB.w,2.6)*.34;
#ifdef DYN
  g*=.55+.55*abs(dot(N,normalize(vec3(.35,.5,.8))))+uPulse*1.6;
#endif
  c=fA.rgb*g+vec3(min(fA.r,min(fA.g,fA.b)))*.35; }
 else {
#ifdef DYN
  vec3 L=uL*(.75+.35*N.z)+vec3(uPulse*.8);
#else
  vec3 L=texture(uLM,vU).rgb; L*=L*4.; L=max(L,vec3(.016,.019,.028));
#endif
  L+=spots(vW,N); L+=vec3(.030,.034,.045)*max(0.,1.-d/700.);
  if(fA.w>1.5){ c=vec3(.045,.04,.05)*L+city(vP,N,fD.z,fB.w); }
  else { vec3 b=surf(vP,N,fA.rgb,fB.rgb,fC); float ro=fD.x,me=fD.y; float nv=max(0.,-dot(V,N)); vec3 R=reflect(V,N); float fr=pow(1.-nv,5.); vec3 F=mix(vec3(.04),b,me); F+=(1.-ro)*(1.-F)*fr*.6; float gl=(1.-ro)*(1.-ro); vec3 env=L*(.7+.9*gl*smoothstep(-.2,.9,R.z))+vec3(.012,.018,.034)*gl; c=b*(1.-.75*me)*L+F*env*mix(gl*1.6,1.25,me); }
 }
 vec3 q=tone(fog(c,vW)); q+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.; o=vec4(q,1.); }`,sd=(i,t,e)=>[ce(i[0],t[0],e),ce(i[1],t[1],e),ce(i[2],t[2],e)],Xo=class i{constructor(t,e){this.r=new zo({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.r.outputColorSpace=ki,this.r.autoClear=!0,this.scale=1,this.names=e.map(a=>a.n);let n=[];for(let a of e){let o=a.parent==="M_Surface"?0:a.parent==="M_Glow"?1:2,l=a.Color||[.04,.04,.05],c=a.LineColor||l;n.push(new ie(...l,o),new ie(...c,a.Glow||0),new ie(a.TileWidth||200,a.TileHeight||200,a.LineWidth||4,a.Brick||0),new ie(a.Roughness??.7,a.Metallic||0,a.LitAmount||0,0))}let s=new Es(new Float32Array(n.flatMap(a=>[a.x,a.y,a.z,a.w])),4,n.length/4,dn,nn);s.minFilter=s.magFilter=pe,s.needsUpdate=!0;let r=()=>[0,1,2,3].map(()=>new F);this.g={uMT:{value:s},uSP:{value:r()},uSD:{value:r()},uSC:{value:r()},uSK:{value:r()},uCam:{value:new F},uExp:{value:1.9},uFog:{value:6e-5}},this.common=ax,this.lm={value:null},this.wall=this.mat({uLM:this.lm},!1),this.cam=new Ke(60,1,7,42e3),this.scene=new or,this.U=new he,this.U.matrixAutoUpdate=!1,this.U.matrix.set(0,1,0,0,0,0,1,0,-1,0,0,0,0,0,0,1),this.scene.add(this.U),this.level=null,this.sky(),this.boxes=new Map,this.parts()}mat(t,e){return new en({glslVersion:qi,uniforms:{...this.g,uL:{value:new F(.2,.2,.2)},uPulse:{value:0},uLM:this.lm,...t},defines:e?{DYN:1}:{},vertexShader:this.common+lx,fragmentShader:this.common+ox+cx})}sky(){let t=new en({glslVersion:qi,depthWrite:!1,depthTest:!1,side:Ge,uniforms:{...this.g},vertexShader:"out vec3 d; void main(){ d=vec3(-position.z,position.x,position.y); gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.); }",fragmentShader:this.common+`in vec3 d; out vec4 o; float h(vec3 p){ return fract(sin(dot(p,vec3(12.98,78.23,37.71)))*43758.54); }
      void main(){ vec3 v=normalize(d); vec3 c=mix(vec3(.060,.045,.048),vec3(.014,.020,.045),smoothstep(-.02,.22,v.z)); c=mix(c,vec3(.004,.006,.016),smoothstep(.2,.9,v.z)); vec3 q=v*110.; vec3 i=floor(q); float s=h(i); if(s>.985){ vec3 f=fract(q)-.5; c+=vec3(.7,.8,1.)*smoothstep(.28,.0,length(f))*(s-.985)*40.*smoothstep(.02,.3,v.z); } vec3 md=normalize(vec3(-.609,-.426,.669)); float a=dot(v,md); c+=vec3(.75,.85,1.)*(smoothstep(.99925,.99945,a)*1.2+pow(max(a,0.),900.)*.25+pow(max(a,0.),40.)*.015); o=vec4(tone(c),1.); }`}),e=new Te(new Rs(100,24,16),t);e.frustumCulled=!1,e.renderOrder=-10,this.scene.add(e)}parts(){this.add=(r,a={})=>new en({glslVersion:qi,transparent:!0,depthWrite:!1,blending:Ls,side:Ye,uniforms:{...this.g,uC:{value:new F(...r)},...a.u},vertexShader:this.common+a.v,fragmentShader:this.common+a.f});let t=28,e=[],n=[];for(let r=0;r<=6;r++)for(let a=0;a<=t;a++)e.push(r/6,Math.cos(a/t*6.28318),Math.sin(a/t*6.28318));for(let r=0;r<6;r++)for(let a=0;a<t;a++){let o=r*(t+1)+a;n.push(o,o+1,o+t+1,o+1,o+t+2,o+t+1)}this.coneG=new Ce,this.coneG.setAttribute("position",new Zt(e,3)),this.coneG.setIndex(n);let s=new $n(1,1);this.quad=s}cone(t,e,n,s){let r=this.add(n,{u:{uR:{value:new F(t,Math.tan(e*Math.PI/180)*t,s)}},v:"uniform vec3 uR; out float t; out vec3 vN,vW; void main(){ t=position.x; vec3 q=vec3(position.x*uR.x,position.yz*position.x*uR.y); vec4 w=modelMatrix*vec4(q,1.); vW=vec3(-w.z,w.x,w.y); vec3 n=mat3(modelMatrix)*normalize(vec3(-uR.y/uR.x,position.yz)); vN=vec3(-n.z,n.x,n.y); gl_Position=projectionMatrix*viewMatrix*w; }",f:"in float t; in vec3 vN,vW; uniform vec3 uR,uC; out vec4 o; void main(){ vec3 V=vW-uCam; float d=length(V); float e=abs(dot(normalize(vN),V/d)); float a=pow(e,1.6)*pow(1.-t,1.7)*uR.z*smoothstep(.0,.03,t)*smoothstep(30.,180.,d)*exp(-d*uFog*2.); o=vec4(uC*a,1.); }"}),a=new Te(this.coneG,r);return a.frustumCulled=!1,a.renderOrder=5,a}boxG(t,e,n,s,r="box",a=0,o=0,l=0){let c=r==="cone"?new mr(e/2,s,14).rotateX(Math.PI/2):r==="cyl"?new As(e/2,n/2,s,12).rotateX(Math.PI/2):r==="ball"?new Rs(.5,14,10).scale(e,n,s):r==="pill"?new pr(e/2,Math.max(1,s-e),4,10).rotateX(Math.PI/2).scale(1,n/e,1):new wi(e,n,s);c.translate(a,o,l);let h=c.attributes.position.count,u=this.names.indexOf(t);return c.setAttribute("aN",c.attributes.normal),c.setAttribute("aM",new Zt(new Float32Array(h).fill(u),1)),c.setAttribute("aU",c.attributes.uv),c.deleteAttribute("normal"),c.deleteAttribute("uv"),c}static join(t){let e=0,n=0;for(let l of t)e+=l.attributes.position.count,n+=l.index.count;let s=new Ce,r=new Uint16Array(n);for(let[l,c]of[["position",3],["aN",3],["aM",1],["aU",2]]){let h=new Float32Array(e*c),u=0;for(let d of t)h.set(d.attributes[l].array,u),u+=d.attributes[l].array.length;s.setAttribute(l,new Be(h,c))}let a=0,o=0;for(let l of t){for(let c of l.index.array)r[o++]=c+a;a+=l.attributes.position.count}return s.setIndex(new Be(r,1)),s}flip(t){let e=t.index.array;for(let n=0;n<e.length;n+=3){let s=e[n];e[n]=e[n+1],e[n+1]=s}return t}mesh(t,e){return new Te(Array.isArray(t)?i.join(t):t,e||this.mat({},!0))}async build(t,e,n,s,r,a,o={}){this.clear();let l=this.level={g:new he,lv:e,sim:r,lights:e.lights,anim:[]};this.U.add(l.g);let c=new ze(s);c.flipY=!1,c.colorSpace=fn,c.generateMipmaps=!1,c.minFilter=c.magFilter=ke,c.needsUpdate=!0,this.lm.value=l.tex=c;let h=14;l.chunks=[];for(let[u,d,m,p,_,f,g,M,T]of e.chunks){let S=n.slice(u*h,(u+d)*h),E=new Ce,w=new Int16Array(d*4),x=new Int8Array(d*4),b=new Uint16Array(d*2),C=new Int16Array(S),A=new Int8Array(S),N=new Uint8Array(S),D=new Uint16Array(S),P=new Uint8Array(d*4),O=0;for(let B=0;B<d;B++){let K=C[B*7],W=C[B*7+1],j=C[B*7+2];w[B*4]=K,w[B*4+1]=W,w[B*4+2]=j,O=Math.max(O,K*K+W*W+j*j),x[B*4]=A[B*14+6],x[B*4+1]=A[B*14+7],x[B*4+2]=A[B*14+8],P[B*4]=N[B*14+9],b[B*2]=D[B*7+5],b[B*2+1]=D[B*7+6]}let H=(B,K,W)=>new zi(new ws(B,4),K,0,W);E.setAttribute("position",H(w,3,!1)),E.setAttribute("aN",H(x,3,!0)),E.setAttribute("aM",H(P,1,!1)),E.setAttribute("aU",new Be(b,2,!0)),E.setIndex(new Be(new Uint16Array(n.slice(e.nv*h+m*2,e.nv*h+(m+p)*2)),1)),E.boundingSphere=new bi(new F,Math.sqrt(O));let X=new Te(E,this.wall);X.position.set(_,f,g),X.scale.setScalar(M),X.updateMatrix(),X.matrixAutoUpdate=!1,l.g.add(X),l.chunks.push({m:X,x:_,y:f,z:g,r:Math.sqrt(O)*M,far:T})}for(let u of e.texts)l.g.add(this.sign(u,a));r&&this.actors(l,r),this.halos(l),this.g.uFog.value=t[0]==="4"?45e-6:6e-5,l.see=o.see||11e3,o.after&&o.after(l),l.g.updateMatrixWorld(!0)}clear(){let t=this.level;t&&(this.U.remove(t.g),t.g.traverse(e=>{e.geometry&&e.geometry!==this.coneG&&e.geometry!==this.quad&&e.geometry.dispose(),e.material&&e.material!==this.wall&&(e.material.map&&!e.keepMap&&e.material.map.dispose(),e.material.dispose())}),t.tex.dispose(),this.level=null)}light(t){let e=[.045,.06,.1];for(let n of this.level.lights){let s=Math.hypot(n[0]-t[0],n[1]-t[1],n[2]-t[2]);if(s>=n[4])continue;let r=1-(s/n[4])**4,a=n[3]*1e4/(s*s+9e3)*r*r*.2;e[0]+=n[5]*a,e[1]+=n[6]*a,e[2]+=n[7]*a}return e.map(n=>Math.min(n,1.6))}lit(t,e,n=0){let s=this.light(e);if(n){let r=s[0]*.3+s[1]*.55+s[2]*.15;s=s.map(a=>a+(r-a)*n)}t.traverse(r=>{r.material&&r.material.uniforms&&r.material.uniforms.uL&&r.material.uniforms.uL.value.set(...s)})}sign(t,e){let n=e?hl(t.t):t.t,s=n.split(`
`),r=document.createElement("canvas"),a=r.getContext("2d"),o=64,l="700 "+o+'px "Barlow Condensed","Arial Narrow",sans-serif';a.font=l;let c=Math.max(...s.map(b=>a.measureText(b).width))+24;r.width=Math.min(2048,Math.ceil(c)),r.height=s.length*o*1.1+12,a.font=l,a.textAlign="center",a.textBaseline="middle",a.fillStyle=`rgb(${t.c})`,s.forEach((b,C)=>a.fillText(b,r.width/2,(C+.5)*o*1.1+6,r.width-8));let h=new li(r);h.anisotropy=4,h.colorSpace=fn;let u=t.s*1.25/o,d=r.width*u/2,m=r.height*u/2,p=t.yaw*Math.PI/180,_=Math.sin(p),f=-Math.cos(p),[g,M,T]=t.p,S=Math.cos(p)*1.5,E=Math.sin(p)*1.5,w=new Ce;w.setAttribute("position",new Zt([g+S-_*d,M+E-f*d,T-m,g+S+_*d,M+E+f*d,T-m,g+S+_*d,M+E+f*d,T+m,g+S-_*d,M+E-f*d,T+m],3)),w.setAttribute("uv",new Zt([0,0,1,0,1,1,0,1],2)),w.setIndex([0,1,2,0,2,3]);let x=new Te(w,new oi({map:h,transparent:!0,depthWrite:!1,side:Ye}));return x.renderOrder=2,x}halos(t){let e=[],n=[],s=[],r=[];for(let c of t.lights){if(c[3]<6)continue;let h=70+c[3]*3.2,u=e.length/3;for(let[d,m]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(c[0],c[1],c[2]+26),n.push(d,m,h),s.push(c[5],c[6],c[7]);r.push(u,u+1,u+2,u,u+2,u+3)}if(!r.length)return;let a=new Ce;a.setAttribute("position",new Zt(e,3)),a.setAttribute("a",new Zt(n,3)),a.setAttribute("c",new Zt(s,3)),a.setIndex(r);let o=this.add([1,1,1],{v:"in vec3 a,c; out vec2 q; out vec3 k; void main(){ vec4 w=viewMatrix*modelMatrix*vec4(position,1.); float d=-w.z; w.xy+=a.xy*a.z; w.z+=22.; q=a.xy; k=c*smoothstep(60.,420.,d)*exp(-d*uFog*1.5); gl_Position=projectionMatrix*w; }",f:"in vec2 q; in vec3 k; out vec4 o; void main(){ float r=1.-min(1.,length(q)); o=vec4(k*(r*r*r*.32),1.); }"}),l=new Te(a,o);l.frustumCulled=!1,l.renderOrder=6,t.g.add(l)}actors(t,e){let n=r=>(t.g.add(r),r);for(let r of e.items){if(r.k==="station"){r.m=new he;continue}let a=r.m=n(new he);if(a.position.set(...r.p),r.k==="loot")a.rotation.z=r.yaw||0,r.b2=this.lootMesh(r.shape,r.name,a),a.add(r.b2);else if(r.k==="door"){let o=r.size;r.slab=this.mesh(this.boxG("MI_Steel",...o)),a.add(r.slab);let l=o[0]>o[1];r.red=this.mesh(this.boxG("MI_GlowRed",l?60:o[0]+28,l?o[1]+28:60,10)),r.grn=this.mesh(this.boxG("MI_GlowGreen",l?60:o[0]+28,l?o[1]+28:60,10));for(let c of[r.red,r.grn])c.position.z=o[2]/2+25,a.add(c)}else a.rotation.z=r.yaw,a.add(this.mesh(this.boxG("MI_Steel",24,70,90))),r.red=this.mesh(this.boxG("MI_GlowRed",28,50,34,"box",0,0,15)),r.grn=this.mesh(this.boxG("MI_GlowGreen",28,50,34,"box",0,0,15)),a.add(r.red,r.grn);this.lit(a,r.p)}for(let r of e.movers)r.m=n(this.mesh(this.boxG(r.mat,...r.size))),r.m.rotation.z=r.b?0:r.yaw||0,r.b&&r.m.add(this.mesh(this.boxG("MI_ClimbHere",r.size[0]+2,r.size[1]+2,6))),r.m.material.uniforms.uL.value.set(.35,.33,.32),r.b&&this.lit(r.m,[r.p[0],r.p[1],r.p[2]+200]);for(let r of e.cams){let a=r.m=n(new he);a.position.set(...r.p),a.rotation.order="ZYX";let o=this.mesh([this.boxG("MI_Black",56,26,26),this.boxG("MI_Steel",30,30,5,"box",-6,0,15)]);a.add(o),this.lit(o,r.p),r.eye=this.mesh(this.boxG("MI_GlowBlue",6,14,14,"ball",29,0,0)),r.eyeR=this.mesh(this.boxG("MI_GlowRed",6,16,16,"ball",29,0,0)),a.add(r.eye,r.eyeR),r.cone=this.cone(900,r.half,[.2,.7,1],.55),r.cone.position.x=30,a.add(r.cone)}for(let r of e.guards)this.guardModel(r,n);if(e.lasers.length){let r=e.lasers.length,a=[],o=[],l=[],c=[];e.lasers.forEach((m,p)=>{let _=p*4;for(let[f,g]of[[0,-1],[0,1],[1,1],[1,-1]])a.push(...m.p),o.push(...m.e),l.push(f,g,p);c.push(_,_+1,_+2,_,_+2,_+3)});let h=new Ce;h.setAttribute("position",t.lp=new Zt(a,3)),h.setAttribute("e",new Zt(o,3)),h.setAttribute("a",new Zt(l,3)),t.on=new Be(new Float32Array(r*4).fill(1),1),h.setAttribute("on",t.on),h.setIndex(c);let u=this.add([1,.06,.04],{v:"in vec3 e,a; in float on; out vec2 q; out float k; void main(){ vec3 s=position+e*a.x; vec3 d=normalize(e),v=normalize(s-uCam); vec3 r=normalize(cross(d,v)); float D=length(s-uCam); s+=r*a.y*(9.+D*.004); vec4 w=modelMatrix*vec4(s,1.); q=a.xy; k=on*exp(-D*uFog*2.); gl_Position=projectionMatrix*viewMatrix*w; if(on<.01)gl_Position=vec4(2.,2.,2.,1.); }",f:"uniform vec3 uC; in vec2 q; in float k; out vec4 o; void main(){ float y=abs(q.y); float c=smoothstep(.24,.12,y); float h=(1.-y); o=vec4((uC*(h*h*.7)+vec3(1.,.35,.3)*c)*k,1.); }"}),d=n(new Te(h,u));d.frustumCulled=!1,d.renderOrder=4}let s=t.hands=n(new he);for(let r of[-1,1]){let a=this.mesh([this.boxG("MI_Black",15,11,7,"pill",0,r*21,4),this.boxG("MI_Asphalt",9,12,5,"box",-6,r*21,1)]);for(let o=0;o<4;o++)a.add(this.mesh(this.boxG("MI_Black",11,3,3.4,"box",7,r*21-4.5+o*3,2.5)));s.add(a)}s.visible=!1}art(){if(this.artT)return this.artT;let t=document.createElement("canvas");t.width=384,t.height=500;let e=t.getContext("2d"),n=7,s=(h=1,u=0)=>(n=n*16807%2147483647,u+(h-u)*n/2147483647);e.fillStyle="#d9cfb8",e.fillRect(0,0,384,500);let r=(h,u,d,m,p,_,f=.8)=>{e.save(),e.translate(h,u),e.rotate(_),e.globalAlpha=f,e.fillStyle=p,e.beginPath(),e.ellipse(0,0,d,m,0,0,7),e.fill(),e.restore()},a=(h,u,d)=>`rgb(${h.map((m,p)=>Math.round(m+(u[p]-m)*d+s(14,-14))).join()})`,o=(h,u)=>h+(u-250)*-.9>330+s(26,-26)&&u>250;for(let h=0;h<2600;h++){let u=s(400),d=s(340);o(u,d)||r(u,d,s(26,9),s(6,2.5),a([18,26,66],[214,112,74],Math.pow(d/340,2.2)),s(.5,-.5)+Math.sin(u*.02)*.3,.7)}for(let h=0;h<70;h++)r(s(384),s(150),s(2.4,.8),s(2.4,.8),"#fff1c9",0,.9);r(292,74,25,25,"#f6e7bd",0,.95),r(284,68,20,20,"#fff6da",0,.7);for(let h=0;h<26;h++){let u=s(400,-20),d=s(48,18),m=s(150,50),p=345-m;for(let _=0;_<60;_++){let f=u+s(d),g=p+s(m);o(f,g)||r(f,g,s(7,3),s(12,5),a([22,24,48],[48,40,70],s()),0,.85)}for(let _=0;_<9;_++){let f=u+s(d),g=p+s(m);o(f,g)||r(f,g,2.4,3.4,s()>.3?"#ffc65c":"#ff9a4a",0,.95)}}for(let h=0;h<900;h++){let u=s(400),d=s(500,336);o(u,d)||r(u,d,s(24,9),s(6,2.5),a([34,32,54],[70,52,66],s()),s(.2,-.2),.8)}let l=[[150,300,24,46,"#10131f"],[146,262,18,21,"#1a1620"],[141,356,11,46,"#0c0e18"],[162,356,11,46,"#0c0e18"]];for(let[h,u,d,m,p]of l){r(h,u,d,m,p,0,1);for(let _=0;_<40;_++)r(h+s(d*.8,-d*.8),u+s(m*.8,-m*.8),s(8,3),s(3,1.5),s()>.5?"#1c2236":"#080a12",s(2,-1),.6)}for(let h=0;h<130;h++){let u=h/130;r(150+u*96+s(5,-5),279+Math.sin(u*5)*9-u*18+s(5,-5),s(9,4),s(4,2),s()>.4?"#d3262a":"#8f1420",.1+Math.cos(u*5)*.4,.9)}for(let h=0;h<40;h++)r(150+s(20,-20),280+s(6,-6),s(9,4),4,s()>.4?"#d3262a":"#a5171f",0,.95);e.globalAlpha=.55,e.strokeStyle="#5a5248",e.lineWidth=1.4,e.beginPath(),e.moveTo(250,470),e.lineTo(384,392),e.moveTo(284,500),e.lineTo(384,440),e.rect(316,404,30,62),e.moveTo(331,404),e.lineTo(331,466),e.moveTo(316,434),e.lineTo(346,434),e.stroke(),e.globalAlpha=1;let c=this.artT=new li(t);return c.colorSpace=fn,c.anisotropy=4,c}canvasArt(t,e,n,s){let r=new Te(new $n(e,n),new oi({map:this.art(),side:Ye,color:13619151})),a=new he;return r.geometry.rotateX(Math.PI/2),r.geometry.rotateZ(Math.PI/2),s&&r.geometry.scale(1,-1,1),r.position.x=t,a.add(r),r.keepMap=!0,a}doorSign(t){let e=document.createElement("canvas");e.width=e.height=512;let n=e.getContext("2d");n.translate(256,256),n.strokeStyle=n.fillStyle="#7dffb8",n.shadowColor="#22ff88",n.shadowBlur=16,n.lineWidth=5;for(let a of[236,214,92])n.beginPath(),n.arc(0,0,a,0,7),n.stroke();for(let a=0;a<8;a++)n.save(),n.rotate(a*Math.PI/4),n.beginPath(),n.arc(0,-154,30,0,7),n.stroke(),n.beginPath(),n.arc(0,-159,9,0,7),n.fill(),n.beginPath(),n.moveTo(-5,-156),n.lineTo(5,-156),n.lineTo(8,-136),n.lineTo(-8,-136),n.fill(),n.lineWidth=2,n.beginPath(),n.moveTo(0,-92),n.lineTo(0,-122),n.stroke(),n.restore();n.lineWidth=3,n.beginPath(),n.moveTo(-56,0),n.lineTo(56,0),n.moveTo(0,-56),n.lineTo(0,56),n.stroke();let s=new li(e),r=new Te(new $n(t,t).rotateX(Math.PI/2),new oi({map:s,transparent:!0,depthWrite:!1,side:Ye,blending:Ls}));return r.renderOrder=7,r}doodle(t,e,n){let s=document.createElement("canvas");s.width=192,s.height=148;let r=s.getContext("2d");r.strokeStyle="#4a4038",r.lineWidth=3,r.lineCap=r.lineJoin="round";let a=(...h)=>{r.beginPath();for(let u=0;u<h.length;u+=2)r[u?"lineTo":"moveTo"](h[u],h[u+1]);r.stroke()},o=(h,u,d,m=7)=>{r.beginPath(),r.arc(h,u,d,0,m),r.stroke()};if(t<2)a(60,50,82,28,112,28,134,50,97,118,60,50,134,50),a(82,28,84,50,97,118,110,50,112,28),t&&(o(97,72,58),a(138,114,162,136));else if(t===2)r.fillStyle="#4a4038",r.font="700 24px monospace",["19 04 77","31 08 12","66 40 09"].forEach((h,u)=>r.fillText(h,36,44+u*34));else if(t===3){for(let[h,u,d]of[[62,66,44],[78,60,26],[95,58,22],[112,62,30]])a(h,92,u+(h-u)*.4,d+6,h+10,d+4,h+13,88);a(62,92,66,126,116,126,127,96,148,70,140,62,124,80)}else if(t===4){r.strokeRect(22,46,60,44),r.strokeRect(92,46,60,44);for(let h of[36,68,106,138])o(h,98,8);a(10,110,182,110),a(152,90,172,90,164,56,152,56)}else if(t===5){a(78,126,82,40,97,14,112,40,116,126);for(let h=50;h<122;h+=14)a(84,h,110,h);a(50,126,50,80,72,80),a(144,126,144,66,122,66),a(30,126,164,126)}else if(t===6){r.strokeRect(62,40,70,70),o(97,75,18);for(let h of[54,75,96])a(46,h,62,h),a(132,h,148,h)}else{a(48,108,40,52,70,78,97,36,124,78,154,52,146,108,48,108);for(let[h,u]of[[40,46],[97,30],[154,46]])o(h,u,5)}let l=new li(s),c=new Te(new $n(e,n).rotateX(Math.PI/2),new oi({map:l,transparent:!0,depthWrite:!1,side:Ye}));return c.renderOrder=2,c}addPerson(t,e,n,s,r,a){let o=Qu(this,Bn[t]);return o.id=t,o.x=e,o.y=n,o.z=s,o.yaw=r*Math.PI/180,o.anim=a||"idle",o.home=o.anim,this.level.g.add(o.g),(this.level.people=this.level.people||[]).push(o),o}dropPeople(t){let e=this.level;if(!(!e||!e.people)){for(let n of t||e.people)e.g.remove(n.g),n.g.traverse(s=>{s.geometry&&s.geometry.dispose(),s.material&&s.material.dispose()});e.people=t?e.people.filter(n=>!t.includes(n)):[]}}posePeople(t){let e=this.level;if(e.people)for(let n of e.people)n.g.visible=!n.hide,!n.hide&&(td(n,t),n.g.position.set(n.x,n.y,n.z),n.g.rotation.z=n.yaw,n.lt=(n.lt||0)-t,n.lt<=0&&(n.lt=.5,this.lit(n.g,[n.x,n.y,n.z+130],.72)))}showPrize(t){let e=new he,n=this.lootMesh(t.shape,t.name,e);return e.add(n),e.position.set(t.p[0],t.p[1],t.p[2]),e.rotation.z=t.yaw||0,this.lit(e,t.p),this.level.g.add(e),e}lootMesh(t,e,n){let s;if(t==="GOLD_BAR")s=this.boxG("MI_Gold",16,36,12);else if(t==="GEM"){s=new gr(23,0),s.scale(1,1,1.15);let r=s.attributes.position.count;s.computeVertexNormals(),s.setAttribute("aN",s.attributes.normal),s.setAttribute("aM",new Zt(new Float32Array(r).fill(this.names.indexOf(e.includes("Sapphire")?"MI_GlowBlue":e.includes("Core")?"MI_GlowPurple":"MI_GlowGreen")),1)),s.setAttribute("aU",s.attributes.uv)}else t==="CASH"?s=i.join([this.boxG("MI_Cash",20,40,14),this.boxG("MI_Stone",20.6,9,14.6)]):t==="KEYCARD"?s=i.join([this.boxG("MI_GlowCyan",4,26,38),this.boxG("MI_Black",4.6,16,5,"box",0,0,8)]):t==="TAPE"?s=i.join([this.boxG("MI_Black",8,30,20),this.boxG("MI_Paper",9,24,9,"box",0,0,3),this.boxG("MI_GlowCyan",9.6,5,5,"ball",0,-6,-4),this.boxG("MI_GlowCyan",9.6,5,5,"ball",0,6,-4)]):t==="PAINTING"?(s=i.join([this.boxG("MI_Wood",5,78,100),this.boxG("MI_Gold",7,86,5,"box",0,0,51),this.boxG("MI_Gold",7,86,5,"box",0,0,-51),this.boxG("MI_Gold",7,5,100,"box",0,41,0),this.boxG("MI_Gold",7,5,100,"box",0,-41,0)]),n&&n.add(this.canvasArt(-3.4,74,96,Math.PI))):t==="TROPHY"?s=e.includes("Crown")?this.crown():e.includes("Globe")?i.join([this.boxG("MI_Gold",34,34,8,"cyl",0,0,-36),this.boxG("MI_Gold",8,8,24,"cyl",0,0,-22),this.boxG("MI_GlowBlue",46,46,46,"ball",0,0,10),this.boxG("MI_Gold",54,54,3,"cyl",0,0,10)]):e.includes("Statue")?i.join([this.boxG("MI_Gold",34,34,10,"cyl",0,0,-35),this.boxG("MI_Gold",24,18,44,"pill",0,0,-6),this.boxG("MI_Gold",15,15,18,"ball",0,0,24),this.boxG("MI_Gold",6,46,7,"box",0,0,8)]):i.join([this.boxG("MI_Gold",26,26,8,"cyl",0,0,-36),this.boxG("MI_Gold",7,7,24,"cyl",0,0,-22),this.boxG("MI_Gold",34,12,36,"cyl",0,0,6),this.boxG("MI_Gold",5,48,5,"box",0,0,14)]):s=i.join([this.boxG("MI_Black",24,62,42),this.boxG("MI_GlowCyan",25,46,4),this.boxG("MI_Steel",6,20,6,"box",0,0,24)]);return this.mesh(s)}crown(){let t=[this.boxG("MI_Gold",46,46,16,"cyl",0,0,-18),this.boxG("MI_CasinoFloor",38,38,26,"ball",0,0,-6)];for(let e=0;e<8;e++){let n=e/8*6.283,s=Math.cos(n)*21,r=Math.sin(n)*21;t.push(this.boxG("MI_Gold",11,11,26,"cone",s,r,2),this.boxG(e%2?"MI_GlowRed":"MI_GlowGreen",6,6,6,"ball",s*1.06,r*1.06,-18),this.boxG("MI_Gold",5,5,5,"ball",s,r,17))}return i.join(t)}guardModel(t,e){let n=t.m=e(new he),s=(T,...S)=>this.boxG(T,...S),r="MI_Asphalt",a="MI_Black",o="MI_CratE",l="MI_TrainWall",c="MI_Crate",h="MI_OfficeWall",u=this.mesh([s(l,27,42,56,"pill",0,0,122),s(a,30,38,34,"box",0,0,124),s(a,28,38,7,"box",0,0,97),s("MI_Gold",3,6,7,"box",15.5,9,132),s(l,24,36,22,"pill",0,0,94),s(c,11,11,14,"cyl",0,0,151),s(a,6,9,14,"box",2,-21,90)]),d=this.mesh([s(c,19,16,23,"ball",0,0,0),s(a,22,19,9,"cyl",-1,0,8),s(a,13,16,2.5,"box",11,0,5),s(r,3,13,3,"box",8.5,0,1)]);d.position.set(1,0,167);let m=(T,S,E,w,x,b,C,A,N)=>{let D=new he,P=new he;return D.add(this.mesh(s(T,E,E,w+E*.6,"pill",0,0,-w/2))),P.position.z=-w,P.add(this.mesh([s(S,E*.86,E*.86,x+E*.4,"pill",0,0,-x/2),...N(x)])),D.add(P),D.position.set(b,C,A),D.k=P,D},p=[-1,1].map(T=>m(r,r,15,42,42,0,T*10,90,S=>[s(a,27,11,9,"box",5,0,-S-1)])),_=[-1,1].map(T=>m(l,T>0?l:h,11.5,28,25,0,T*25,143,S=>[s(T>0?a:c,9,9,11,"ball",0,0,-S-3)]));for(let T of[u,d,...p,..._])n.add(T);let f=this.mesh([s(a,5,5,24,"cyl",0,0,-32),s("MI_GlowSoft",6.4,6.4,2,"cyl",0,0,-45)]);_[1].k.add(f),t.parts={body:u,head:d,legs:p,arms:_},t.cone=this.cone(620,26,[1,.85,.6],.5),n.add(t.cone),t.cone.position.set(34,22,122);let g=document.createElement("canvas");g.width=g.height=64,t.mx=g.getContext("2d");let M=t.mt=new li(g);t.mark=new hr(new Ts({map:M,transparent:!0,depthWrite:!1})),t.mark.scale.set(52,52,1),t.mark.position.z=222,t.mark.visible=!1,t.mark.renderOrder=8,n.add(t.mark),t.sign=""}pose(t,e,n){let s=t.m,r=t.parts,a=t.real||0,o=ae((a-250)/250,0,1),l=t.walk/(o>.5?58:34)*1,c=ae(a/120,0,1),h=Math.sin(l),u=ce(.5,.95,o)*c;s.position.set(t.x,t.y,t.z+Math.abs(Math.cos(l))*3*c*(1+o)),s.rotation.z=t.yaw,r.legs.forEach((p,_)=>{let f=_?1:-1;p.rotation.y=-h*f*u,p.k.rotation.y=Math.max(0,Math.cos(l)*f)*u*1.3+o*.25*c}),r.arms[0].rotation.y=ce(0,h*u*.9,1),r.arms[0].k.rotation.y=-ce(.18,1.35,o*c),r.arms[1].rotation.y=-.75+Math.sin(l*2)*.04*c,r.arms[1].k.rotation.y=-.75,r.body.rotation.y=o*.16*c,r.head.rotation.z=t.mode==="search"||t.wait>0?Math.sin((e+t.home[0])*1.6)*.45:0,t.lt=(t.lt||0)-n,t.lt<=0&&(t.lt=.15,this.lit(s,[t.x,t.y,t.z+110]));let d=t.mode==="chase"?[1,.1,.06]:sd(t.mode==="patrol"?[1,.85,.6]:[1,.6,.1],[1,.6,.1],t.sus);t.col=d,t.cone.material.uniforms.uC.value.set(...d);let m=t.mode==="chase"?"!":t.mode!=="patrol"||t.sus>.1?"?":"";if(m!==t.sign&&(t.sign=m,t.mark.visible=!!m,m)){let p=t.mx;p.clearRect(0,0,64,64),p.font='800 60px "Barlow Condensed",Arial',p.textAlign="center",p.textBaseline="middle",p.lineWidth=8,p.strokeStyle="#000a",p.strokeText(m,32,34),p.fillStyle=m==="!"?"#ff3a26":"#ffbe28",p.fillText(m,32,34),t.mt.needsUpdate=!0}}size(t,e,n){this.wh=[t,e],this.dpr=n,this.r.setPixelRatio(Math.max(.75,Math.min(n,2.25)*this.scale)),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix()}look(t,e,n,s,r,a,o){let l=this.cam,c=Math.cos(r),h=[Math.cos(s)*c,Math.sin(s)*c,Math.sin(r)];l.position.set(e,n,-t),l.up.set(0,1,0),l.lookAt(e+h[1],n+h[2],-t-h[0]),a&&l.rotateZ(-a),l.fov=o,l.updateProjectionMatrix(),this.g.uCam.value.set(t,e,n),this.eye=[t,e,n]}draw(t,e){let n=this.level;if(!n)return;let s=this.g,r=performance.now()/1e3,a=[],o=this.eye[0],l=this.eye[1];for(let c of n.chunks)c.m.visible=c.far||Math.hypot(c.x-o,c.y-l)-c.r<n.see;if(t){for(let u of t.items)if(u.k==="loot"){if(u.m.visible=!u.gone,!u.gone){let d=Math.hypot(u.p[0]-this.eye[0],u.p[1]-this.eye[1]);u.m.visible=d<4200,u.prize&&u.shape==="PAINTING"?u.b2.position.z=0:(u.prize||u.key||u.tape)&&(u.m.rotation.z+=1.22*e,u.b2.position.z=6*Math.sin(r*2)),u.b2.material.uniforms.uPulse.value=(t.focus===u?.3:0)+.07+.07*Math.sin(r*3+u.p[0])}}else if(u.k!=="station")if(u.k==="door"){let d=Math.hypot(u.p[0]-o,u.p[1]-l)<7e3;if(u.m.visible=d,!d)continue;u.slab.position.z=u.dz||0,u.red.visible=!u.open,u.grn.visible=u.open}else u.m.visible=Math.hypot(u.p[0]-o,u.p[1]-l)<5e3,u.red.visible=!u.used,u.grn.visible=u.used;for(let u of t.movers)u.m.position.set(...u.p),u.l==="Rotor"&&(u.m.rotation.z+=9*e);for(let u of t.cams){if(u.m.visible=Math.hypot(u.p[0]-o,u.p[1]-l)<6e3,!u.m.visible)continue;u.m.rotation.z=u.yaw+u.a,u.m.rotation.y=u.down;let d=u.lock,m=sd([.2,.7,1],[1,.08,.05],d);if(u.cone.visible=u.on,u.eye.visible=u.on&&d<.5,u.eyeR.visible=u.on&&d>=.5,u.cone.material.uniforms.uC.value.set(...m),u.on){let p=u.yaw+u.a,_=Math.cos(u.down),f=[Math.cos(p)*_,Math.sin(p)*_,-Math.sin(u.down)];a.push({p:[u.p[0]+f[0]*36,u.p[1]+f[1]*36,u.p[2]+f[2]*36],f,c:m.map(g=>g*26),k:[Math.cos(u.half*.01745),Math.cos(u.half*.8*.01745),u.view]})}}for(let u of t.guards){let d=Math.hypot(u.x-this.eye[0],u.y-this.eye[1]);if(u.m.visible=!this.noGuards&&d<6500,!u.m.visible)continue;this.pose(u,r,e);let m=[Math.cos(u.yaw)*.987,Math.sin(u.yaw)*.987,-.156];a.push({p:[u.x+m[0]*34-Math.sin(u.yaw)*22,u.y+m[1]*34+Math.cos(u.yaw)*22,u.z+122],f:m,c:u.col.map(p=>p*17),k:[Math.cos(u.half*.01745),Math.cos(u.half*.6*.01745),u.view]})}if(n.on){let u=!1,d=!1;t.lasers.forEach((m,p)=>{if(m.mv&&Math.hypot(m.p[0]-o,m.p[1]-l)<9e3){let f=n.lp.array;for(let g=0;g<4;g++)f[(p*4+g)*3]=m.p[0],f[(p*4+g)*3+1]=m.p[1],f[(p*4+g)*3+2]=m.p[2];d=!0}let _=m.beam?1:0;n.on.array[p*4]!==_&&(n.on.array.fill(_,p*4,p*4+4),u=!0)}),u&&(n.on.needsUpdate=!0),d&&(n.lp.needsUpdate=!0)}let c=t.p,h=n.hands;h.visible=!this.noHands&&(c.st==="hang"||c.st==="climb"&&c.ca<.8),h.visible&&(h.position.set(c.ledge[0]-c.ledge[3]*4,c.ledge[1]-c.ledge[4]*4,c.ledge[2]),h.rotation.z=Math.atan2(-c.ledge[4],-c.ledge[3]),this.lit(h,[c.ledge[0]+c.ledge[3]*30,c.ledge[1]+c.ledge[4]*30,c.ledge[2]+40]))}this.posePeople(e);for(let c of a)c.d=Math.hypot(c.p[0]-this.eye[0],c.p[1]-this.eye[1],c.p[2]-this.eye[2]);a.sort((c,h)=>c.d-h.d);for(let c=0;c<4;c++){let h=a[c];if(!h||h.d>4500){s.uSK.value[c].set(0,0,0);continue}s.uSP.value[c].set(...h.p),s.uSD.value[c].set(...h.f),s.uSC.value[c].set(...h.c),s.uSK.value[c].set(...h.k)}this.r.render(this.scene,this.cam)}};var Oc=tn,hx="alarm busted camera_beep climb denied door fall grab guardstep1 guardstep2 huh jump keycard land laser pickup powerdown prize slide spotted step1 step2 step3 step4 tick ui_click walljump win".split(" "),qo=class{constructor(t){this.save=t,this.b={},this.mix=0,this.hold=0,this.at=null}start(){if(!this.c){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.c=new t,this.sg=this.c.createGain(),this.mg=this.c.createGain(),this.sg.connect(this.c.destination),this.mg.connect(this.c.destination),this.volume();for(let e of hx)this.load(e,"wav");this.want&&this.music(...this.want)}this.c.state!=="running"&&this.c.resume().catch(()=>{})}volume(){this.c&&(this.sg.gain.value=this.save.sfx,this.mg.gain.value=this.save.music*.8)}load(t,e){return this.b[t]||(this.b[t]=fetch(`audio/${t}.${e}`).then(n=>n.arrayBuffer()).then(n=>new Promise((s,r)=>this.c.decodeAudioData(n,s,r))).then(n=>this.b[t].buf=n).catch(()=>null))}play(t,e=1,n=1,s=null){let r=this.c,a=this.b[t]&&this.b[t].buf;if(!r||!a||r.state!=="running")return;let o=0;if(s&&this.at){let h=s[0]-this.at[0],u=s[1]-this.at[1],d=Math.hypot(h,u,s[2]-this.at[2]),m=1-Math.min(1,Math.max(0,d-250)/2200);if(m<=0)return;e*=m*m,o=d>60?(-Math.sin(this.at[3])*h+Math.cos(this.at[3])*u)/d*.8:0}let l=r.createBufferSource(),c=r.createGain();if(l.buffer=a,l.playbackRate.value=n,c.gain.value=e,l.connect(c),o&&r.createStereoPanner){let h=r.createStereoPanner();h.pan.value=o,c.connect(h),h.connect(this.sg)}else c.connect(this.sg);return l.start(),[l,c]}blip(t=1,e=!1){let n=this.c;if(!n||n.state!=="running")return;let s=n.createOscillator(),r=n.createGain(),a=n.currentTime,o=205*t*(.93+Math.random()*.16);s.type=e?"square":"triangle",s.frequency.setValueAtTime(o,a),s.frequency.exponentialRampToValueAtTime(o*(.86+Math.random()*.2),a+.05),r.gain.setValueAtTime(0,a),r.gain.linearRampToValueAtTime(e?.028:.1,a+.006),r.gain.exponentialRampToValueAtTime(8e-4,a+.058);let l=r;if(e){let c=n.createBiquadFilter();c.type="bandpass",c.frequency.value=1500,c.Q.value=1.1,r.connect(c),l=c}s.connect(r),l.connect(this.sg),s.start(a),s.stop(a+.07)}radio(t,e){clearInterval(this.rt);let n=Math.min(26,Math.ceil(e/3.6));this.rt=setInterval(()=>{if(n--<=0)return clearInterval(this.rt);Math.random()<.86&&this.blip(t,!0)},74)}async music(t,e){if(this.want&&this.want[0]===t&&this.want[1]===e&&(this.a||this.id)||(this.want=[t,e],!this.c))return;this.stop(),this.want=[t,e];let n=this.id={},s=async(r,a)=>{let o=await this.load(r,"mp3");if(!o||this.id!==n)return null;let l=this.c.createBufferSource(),c=this.c.createGain();return l.buffer=o,l.loop=!0,l.loopStart=Oc[r][0],l.loopEnd=Oc[r][1],c.gain.value=a,l.connect(c),c.connect(this.mg),l.start(0,Oc[r][0]),{s:l,g:c}};this.mix=this.hold=0,s(t,1).then(r=>{r&&(this.a=r)}),e&&s(e,0).then(r=>{r&&(this.d=r)});for(let r in this.b)r.startsWith("music")&&r!==t&&r!==e&&r!=="music_chase"&&r!=="music_home"&&delete this.b[r]}stop(){this.want=null,this.id=null;for(let t of[this.a,this.d])if(t)try{t.s.stop()}catch{}this.a=this.d=null,this.alarm(!1)}alarm(t){if(this.al){try{this.al[0].stop()}catch{}this.al=null}if(t){let e=this.play("alarm",.22);e&&(e[0].loop=!0,this.al=e)}}danger(t,e){this.hold=t?4:Math.max(0,this.hold-e);let n=this.hold>0?1:0,s=e*(n?1.6:.5);this.mix+=Math.max(-s,Math.min(s,n-this.mix)),this.a&&(this.a.g.gain.value=Math.cos(this.mix*1.5708)),this.d&&(this.d.g.gain.value=Math.sin(this.mix*1.5708))}pause(t){this.c&&(t?this.c.suspend().catch(()=>{}):this.c.resume().catch(()=>{}))}};var Yo=class{constructor(t){this.s=t,this.r=t.lv.route,this.i=0,this.t=0,this.ts=0,this.reset(),this.stuck=0,this.lj=-9,this.wj=0,this.state="run",this.log=[],this.pc=!1}reset(){this.jd=!1,this.stuck=0,this.on=!1,this.seen=!1,this.act=null,this.wj=0,this.ut=null}done(){this.i++,this.ts=this.t,this.reset()}step(t){let e=this.s,n=e.p,s=this.r[this.i];this.t+=t;let r={mx:0,my:0,sprint:!1,crouch:!1,crouchP:!1,jumpP:!1,use:!1},a=()=>(r.crouchP=r.crouch&&!this.pc,this.pc=r.crouch,r);if(e.phase==="won"||e.phase==="next")return this.state="won",a();if(!s)return this.t-this.ts>3&&(this.state="end"),a();if(this.t-this.ts>("ride"in s||"waitoff"in s||"lift"in s||"sweep"in s?60:16))return this.state="stuck",this.log.push(`STUCK at '${s.n}' ${this.i}/${this.r.length} pos=${[n.x,n.y,n.z].map(Math.round)} want=${[s.x,s.y].map(Math.round)} st=${n.st} g=${n.ground} cr=${n.crouched}`),a();let o=n.st==="normal",l=n.ground,c=s.x,h=s.y;if("waitoff"in s&&!this.on){if(e.lasers.find(g=>g.l===s.waitoff).beam)return this.seen=!0,a();if(!this.seen)return a();this.on=!0}if("ride"in s){let f=e.movers.find(E=>E.l===s.ride),g=Math.hypot(c-n.x,h-n.y),M=(c-n.x)/g,T=(h-n.y)/g,S=(f.p[0]-n.x)*M+(f.p[1]-n.y)*T;if(!this.on)if(S<335)this.on=!0;else return a();if(g>470&&(c=f.p[0],h=f.p[1],Math.abs(S)<25))return a()}if("lift"in s){let f=e.movers.find(T=>T.l===s.lift),g=f.base[2],M=g+f.mv[2];if(!this.on)if(f.p[2]<g+12&&Math.hypot(s.mid[0]-n.x,s.mid[1]-n.y)>60)c=s.mid[0],h=s.mid[1],this.go=!0;else if(this.go&&Math.hypot(s.mid[0]-n.x,s.mid[1]-n.y)>60)c=s.mid[0],h=s.mid[1];else if(Math.hypot(s.mid[0]-n.x,s.mid[1]-n.y)<=60)if(f.p[2]>M-14)this.on=!0,this.go=!1;else return a();else return a()}if("sweep"in s){let f=e.lasers.find(E=>E.l===s.sweep),g=Math.hypot(c-n.x,h-n.y),M=(c-n.x)/g,T=(h-n.y)/g,S=(f.p[0]-n.x)*M+(f.p[1]-n.y)*T+(f.e[0]*M+f.e[1]*T)/2*0;if(!this.on)if(S>900)this.on=!0;else return a();l&&o&&n.speed>500&&S>60&&S<235&&(r.jumpP=!0)}let u=c-n.x,d=h-n.y,m=Math.hypot(u,d);if("use"in s&&m<60&&o&&l){let f=s.look,g=n.eye();return n.yaw=Math.atan2(f[1]-n.y,f[0]-n.x),n.pitch=Math.atan2(f[2]-g,Math.hypot(f[0]-n.x,f[1]-n.y)),this.ut===null&&(this.ut=this.t),r.use=this.t-this.ut>.25,this.t-this.ut>2.4&&this.done(),a()}if(!("use"in s)&&Math.hypot(s.x-n.x,s.y-n.y)<75&&l&&o)return this.done(),a();n.yaw=Math.atan2(d,u),n.pitch=0,r.my=1,r.sprint=!!s.s;let p=s.c;if(p){let f=n.x*p[0]+n.y*p[1];r.crouch=f>=p[2]&&f<=p[3]}let _=s.j;return _&&!this.jd&&l&&n.x*_[0]+n.y*_[1]>=_[2]&&(this.jd=!0,r.jumpP=!0),n.st==="hang"?(this.t-this.lj>.4&&(this.lj=this.t,r.jumpP=!0),a()):s.wj?(l&&o&&this.t-this.lj>.8?(this.lj=this.t,this.wj=0,r.jumpP=!0):!l&&this.wj===0&&this.t-this.lj>.15&&(this.wj=1,r.jumpP=!0),a()):(this.stuck=l&&o&&n.speed<40?this.stuck+t:0,this.stuck>.25&&(this.stuck=0,r.jumpP=!0),a())}};var ad={wide:[[600,160,218],[672,118,206],[1090,-240,104],null,47],ode:[[968,-150,160],[978,-166,159],"odette",null,36],ode2:[[566,-170,158],[556,-172,157],"odette",null,36],wrenC:[[1172,-302,162],[1164,-292,161],"wren",null,36],wrenH:[[628,10,158],[616,6,157],"wren",null,36],dezC:[[1122,-168,159],[1132,-172,158],"dez",null,36],marloC:[[1016,-172,162],[1008,-176,161],"marlo",null,36],table:[[1064,-96,214],[1070,-122,178],[1076,-236,84],null,42],board:[[920,-430,236],[920,-490,232],[920,-745,228],null,46],door:[[1210,-470,168],[1232,-500,172],[1326,-741,226],null,44],hallF:[[96,-20,192],[190,-40,184],[1700,-50,150],null,64],hallW:[[720,-250,176],[700,-230,172],[350,-40,128],null,48],trophy:[[720,170,156],[748,196,146],[960,392,112],null,42],desk:[[1540,-270,236],[1560,-300,226],[1600,-560,66],null,50],odeB:[[1204,-196,150],[1196,-204,150],"odette",null,34],wrenB:[[968,-226,164],[976,-218,163],"wren",null,34],dezB:[[1190,-330,164],[1196,-322,163],"dez",null,34],marloB:[[952,-330,164],[946,-322,163],"marlo",null,34],wideB:[[1566,60,250],[1500,40,232],[1010,-262,108],null,46],couchW:[[2250,-90,168],[2286,-60,160],[2520,250,84],null,48],couchM:[[2476,44,122],[2484,58,121],"marlo",null,36],couchR:[[2450,206,156],[2438,200,155],"wren",null,36],paint:[[3040,10,176],[3150,40,190],[3392,60,206],null,44],paintW:[[3310,-90,172],[3302,-76,170],[2985,130,142],null,48],paintR:[[3216,0,160],[3206,6,159],"wren",null,36]},rd={home:ad,menu:{city1:[[-60,40,175],[-20,60,190],[2e3,330,260],[2e3,520,280],52],city2:[[260,-260,250],[340,-200,275],[3e3,1500,520],[3e3,1100,560],46],roofB:[[-190,-560,172],[-150,-540,168],[760,-280,170],null,50],roofF:[[2,-588,160],[14,-580,159],"wren",null,40]},sable:{sabW:[[-190,-300,206],[-120,-270,196],[640,60,132],null,52],sabC:[[842,-40,160],[832,-34,160],"sable",null,36],halC:[[530,-10,162],[522,-16,162],"hall",null,36],sabR:[[760,-360,196],[720,-340,188],[260,-60,128],null,50],sabC2:[[236,-30,160],[244,-24,160],"sable",null,36],rookC:[[352,-84,162],[344,-90,162],"rook",null,36]},local:{stF:[[232,104,160],[220,92,158],"wren",null,40],stB:[[-150,74,196],[-128,66,190],[900,0,120],null,60],trF:[[226,92,160],[214,82,158],"wren",null,40],trB:[[-140,60,200],[-120,56,194],[900,0,100],null,60],exW:[[-430,-300,236],[-380,-280,224],[90,-20,112],null,52],exD:[[-150,96,158],[-142,98,158],"dez",null,36],exR:[[-262,-120,158],[-252,-118,158],"wren",null,36],exM:[[-120,-168,162],[-112,-170,162],"marlo",null,36],exB:[[90,-140,176],[70,-130,172],[-900,0,130],null,54],exA:[[-300,260,206],[-260,240,198],[60,-70,116],null,50],exF:[[-500,-300,160],[-494,-270,158],[-494,-10,142],null,44]}},ux={ode:"odeB",wrenC:"wrenB",dezC:"dezB",marloC:"marloB",wide:"wideB"},$o=class{constructor(t,e,n){this.v=t,this.snd=e,this.$=n,this.on=!1;let s=a=>{a.preventDefault(),a.stopPropagation(),e.start(),!(!this.on||this.asking)&&(this.typed<this.text.length?this.typed=this.text.length:this.lt>.25&&this.next())};n("cut").addEventListener("click",s),n("cskip").addEventListener("click",a=>{a.stopPropagation(),e.start(),this.end()})}play(t,e,n={}){this.sc=t,this.f=e,this.o=n,this.i=-1,this.on=!0,this.asking=!1,this.typed=0,this.text="",this.lt=0,this.cam=this.c0=null,this.ct=0,this.added=[],this.vc={};let s=this.v.level;for(let[a,o]of Object.entries(t.cast||{})){let l=this.w(o[0],o[1],o[2]);this.added.push(this.v.addPerson(a,l[0],l[1],l[2],o[3]+(e?e.yaw*57.2958:0),o[4]))}this.people=n.people||this.added;let r=this.$("cut");return r.className="on"+(n.soft?" soft":""),this.$("cask").innerHTML="",this.next(),new Promise(a=>{this.done=a})}w(t,e,n){let s=this.f;if(!s)return[t,e,n];let r=Math.cos(s.yaw),a=Math.sin(s.yaw);return s.flip&&(e=-e),[s.x+t*r-e*a,s.y+t*a+e*r,s.z+n]}next(){this.i++;let t=this.sc.run[this.i];if(!t)return this.sc.ask&&!this.asking?this.ask():this.end();let[e,n,s,r]=t;if(e!==this.c0){this.c0=e;let l=this.vc[e]=(this.vc[e]||0)+1;this.cam=l%2===0&&this.sc.map==="home"&&ux[e]||e,this.ct=0}this.who=n,this.text=s||"",this.typed=0,this.lt=0,this.dur=s?1.5+s.length*.05:r||1.5,this.bl=0;let a=n&&Bn[n],o=this.people.find(l=>l.id===n);this.sp=o||null;for(let l of this.people)l.look=o&&l!==o?[o.x,o.y]:null;if(o){o.var++;let l=this.people.filter(c=>c!==o);if(l.length){let c=l.find(h=>h.id===this.prev)||l[0];o.look=[c.x,c.y]}else this.sc.map==="menu"&&(o.look=[2,-588]);this.prev=n}this.$("cname").textContent=a?a.name+(o||this.o.here||n==="wren"?"":" (radio)"):"",a&&(this.$("cname").style.color=a.col),this.$("ctext").textContent="",this.$("cbox").classList.toggle("off",!s)}ask(){this.asking=!0;let t=this.sc.ask,e=this.$("cask");this.$("cbox").classList.add("off"),e.innerHTML=`<p>${t.q}</p>`+t.a.map((n,s)=>`<button data-c="${s}">${n[0]}</button>`).join(""),e.onclick=n=>{let s=n.target.closest("button");n.stopPropagation(),s&&(e.onclick=null,e.innerHTML="",this.end(t.a[+s.dataset.c][1]))}}end(t){if(!this.on)return;if(this.sc.ask&&t===void 0)return this.i=this.sc.run.length,this.ask();this.on=!1,this.$("cut").className="";for(let n of this.people)n.look=null;this.v.dropPeople(this.added);let e=this.done;this.done=null,e&&e(t)}step(t,e){this.lt+=t,this.ct+=t;let n=this.text.length;if(this.typed<n){let r=Math.min(n,this.typed+t*46);Math.floor(r/3)!==Math.floor(this.typed/3)&&/[a-z]/i.test(this.text[Math.floor(r)-1]||"")&&this.who&&this.snd.blip(Bn[this.who].pitch,!this.sp&&!this.o.here&&this.who!=="wren"),this.typed=r,this.$("ctext").textContent=this.text.slice(0,Math.floor(r)),this.sp&&(this.sp.talk=.18)}if(this.lt>this.dur&&!this.asking&&(this.next(),!this.on))return;let s=this.v;if(this.o.cam)this.o.cam(t,this);else if(this.cam==="prO"){let r=this.f,a=r.face!=null?r.face+2.7+this.ct*.12:r.yaw+2.5+this.ct*.5;s.look(r.x+Math.cos(a)*215,r.y+Math.sin(a)*215,r.z+62,a+Math.PI,-.24,0,46)}else{let r=this.f?rd.local:rd[this.sc.map]||ad,a=r[this.cam]||Object.values(r)[0],o=1-Math.exp(-this.ct*.22),l=a[0],c=a[1],h=this.w(ce(l[0],c[0],o),ce(l[1],c[1],o),ce(l[2],c[2],o)),u=a[2];if(typeof u=="string"){let _=this.people.find(f=>f.id===u);u=_?[_.x,_.y,_.z+(_.anim==="sit"?112:158*(_.c.h||1))-4]:[h[0]+100,h[1],h[2]]}else{let _=a[3]||u;u=this.w(ce(u[0],_[0],o),ce(u[1],_[1],o),ce(u[2],_[2],o))}let d=u[0]-h[0],m=u[1]-h[1],p=u[2]-h[2];s.look(h[0],h[1],h[2],Math.atan2(m,d),Math.atan2(p,Math.hypot(d,m)),0,a[4])}s.noHands=!0,s.draw(e,t),s.noHands=!1}};var Pr={odette:[1090,-400,90,"idle"],dez:[1655,-560,-90,"type"],marlo:[2620,268,-90,"sit"],rook:[2380,90,20,"pocket"]};function Bc(i){let t=i.step,e=[];return t<1||((t!==7||i.done)&&e.push("dez"),e.push("odette","marlo"),i.done&&i.ending==="A"&&e.push("rook")),e}function kc(i,t,e){let n=e.done?8:Math.min(e.step,8),s=[["GEM","Museum Emerald"],["GEM","Midnight Sapphire"],["CASE","Bearer Bonds"],["TROPHY","Smuggled Statue"],["CASE","The Payroll"],["TROPHY","Architect's Globe"],["GEM","Prototype Core"],["TROPHY","Golden Crown"]];for(let a=0;a<n;a++){let[o,l]=s[a],c=i.lootMesh(o,l),h=a<4?220:100;c.position.set(2150+a%4*190,-719,h+(o==="GEM"?28:o==="CASE"?22:41)),c.rotation.z=Math.PI/2+(a%3-1)*.2,t.g.add(c),i.lit(c,[c.position.x,-650,c.position.z+30])}for(let a=0;a<=Math.min(n,7);a++){let o=i.doodle(a,84,64);o.position.set(716+a%4*132,-738.5,169+Math.floor((7-a)/4)*112),t.g.add(o)}let r=Math.min(110,Math.floor(e.bank/3500));if(r){let a=[];for(let l=0;l<r;l++){let c=l%20,h=Math.floor(l/20);a.push(i.boxG("MI_Cash",40,20,13,"box",3040+c%5*45+h%2*6,205+Math.floor(c/5)*36+h%2*4,7+h*13.4))}let o=i.mesh(i.constructor.join(a));t.g.add(o),i.lit(o,[3140,260,90])}if(e.done){let a=i.mesh([i.boxG("MI_Wood",6,158,204),i.boxG("MI_Gold",9,172,9,"box",0,0,104),i.boxG("MI_Gold",9,172,9,"box",0,0,-104),i.boxG("MI_Gold",9,9,204,"box",0,82,0),i.boxG("MI_Gold",9,9,204,"box",0,-82,0)]);a.position.set(3394,60,206),t.g.add(a),i.lit(a,[3300,60,230]);let o=i.canvasArt(-4,152,198,Math.PI);o.position.set(3394,60,206),t.g.add(o)}}function zc(i,t,e){let n=i.mesh([i.boxG("MI_Black",46,46,8,"box",0,0,48),i.boxG("MI_Black",8,44,56,"box",-22,0,82),i.boxG("MI_Steel",7,7,40,"cyl",0,0,24),i.boxG("MI_Black",50,50,5,"cyl",0,0,4)]);return e?(n.position.set(1590,-520,24),n.rotation.set(1.5,.2,.7)):(n.position.set(1760,-540,0),n.rotation.z=-1.1),t.g.add(n),i.lit(n,[1640,-560,60]),n}function od(i,t){let e=(s,r,a,o)=>({k:"station",p:s,ask:r,act:a,hold:0,r:o}),n=[e([920,-730,215],()=>i.mid?"Check the board (heist in progress)":i.done?"Check the board":"Plan the next heist",t.board),e([3330,-410,110],"Look at the gear",t.gear),e([2510,153,146],()=>i.tapes.length?"Play a tape":"A tape player. No tapes yet",t.tapes),e([2440,-705,170],"Look at the collection",t.shelf),e([2560,870,100],"Sleep (back to the title screen)",t.sleep)];i.done&&n.push(e([3380,60,200],"Look at the painting",t.paint));for(let s of Bc(i)){let[r,a]=Pr[s];n.push({...e([r,a,Pr[s][3]==="sit"?95:140],`Talk to ${s[0].toUpperCase()+s.slice(1)}`,()=>t.talk(s)),npc:s})}return n}function ld(i,t){let e=i.done?8:i.step,n=id[t];if(t==="rook")return n[0];for(let s=Math.min(e,n.length-1);s>0;s--)if(n[s]&&n[s].length)return n[s];return["..."]}var be=i=>document.getElementById(i),ui=be("root"),dd="untitled_save_v2",je=new URLSearchParams(location.search),En=je.has("touch")||navigator.maxTouchPoints>0||"ontouchstart"in window;document.body.classList.toggle("touch",En);var fd=()=>({step:0,done:!1,ending:"",bank:0,tapes:[],heard:[],up:{},seen:{},best:[],mid:null}),Q={...fd(),music:.7,sfx:.9,sens:1,guide:!0};try{let i=JSON.parse(localStorage.getItem("untitled_save_v1")||"null");if(i)for(let t of["music","sfx","sens"])typeof i[t]=="number"&&(Q[t]=i[t]);Q={...Q,...JSON.parse(localStorage.getItem(dd)||"{}")}}catch{}var Tn=()=>{if(!je.has("bot"))try{localStorage.setItem(dd,JSON.stringify(Q))}catch{}},jt=new qo(Q),jo=i=>(i=Math.max(0,Math.floor(i)),Math.floor(i/60)+":"+String(i%60).padStart(2,"0")),Jt,At=null,Zi=null,ji=null,ee="menu",Ie=0,Qe=0,He="",zs=!1,Lr=0,Ji=0,Bs=!1,Qn=!1,Gs="",Qo=null,Hc=null;function Zo(){let i=innerWidth,t=innerHeight;Bs=En&&t>i,Lr=Bs?t:i,Ji=Bs?i:t,ui.style.width=Lr+"px",ui.style.height=Ji+"px",ui.style.transform=Bs?`translateX(${i}px) rotate(90deg)`:"none";let e=getComputedStyle(be("safe")),n=c=>parseFloat(e[c])||0,[s,r,a,o]=["paddingTop","paddingRight","paddingBottom","paddingLeft"].map(n),l=Bs?{t:r,r:a,b:o,l:s}:{t:s,r,b:a,l:o};for(let c in l)ui.style.setProperty("--s"+c,l[c]+"px");ui.style.setProperty("--u",ae(Ji/390,.82,1.5)),Jt&&Jt.size(Lr,Ji,devicePixelRatio||1)}var pd=i=>Bs?[i.clientY,innerWidth-i.clientX]:[i.clientX,i.clientY],sn={mx:0,my:0,sprint:!1,crouch:!1,crouchP:!1,jumpP:!1,use:!1,autoClimb:En},di={},yt={stick:null,look:null,sx:0,sy:0,run:!1,crouch:!1,jump:!1,use:!1,edge:!1,btn:new Map},Qi=!1,al=!1,Nr=be("stick"),md=be("nub"),dx=()=>52*ae(Ji/390,.82,1.5);function gd(i,t){let e=dx(),n=yt.stick,s=i-n.x,r=t-n.y,a=Math.hypot(s,r);if(a>e*1.75){let c=(a-e*1.75)/a;n.x+=s*c,n.y+=r*c,s=i-n.x,r=t-n.y,a=e*1.75}let o=ae((a/e-.14)/.8,0,1);yt.sx=a?s/a*o:0,yt.sy=a?-r/a*o:0,yt.edge=a>e*1.18&&-r/a>.5,Nr.style.transform=`translate(${n.x}px,${n.y}px)`;let l=Math.min(a,e*1.25)/(a||1);md.style.transform=`translate(${s*l}px,${r*l}px)`,Nr.classList.toggle("run",yt.edge||yt.run)}function Vc(i,t){let e=be("b-"+i);e&&e.classList.toggle("on",t),i==="jump"&&t&&(yt.jump=!0,yt.crouch&&At&&At.p.st!=="slide"&&(yt.crouch=!1)),i==="use"&&(yt.use=t,t&&(yt.useP=!0)),i==="crouch"&&t&&(yt.crouch=!yt.crouch),i==="run"&&t&&(yt.run=!yt.run,yt.run&&(yt.crouch=!1)),i==="pause"&&t&&Ws()}var pi=be("pad");function fx(i){let t=new Set([...i.touches].map(e=>e.identifier));yt.stick&&!t.has(yt.stick.id)&&Wc(),yt.look&&!t.has(yt.look.id)&&(yt.look=null);for(let[e,n]of yt.btn)t.has(e)||(Vc(n.k,!1),yt.btn.delete(e))}function px(i){if(i.preventDefault(),fx(i),jt.start(),!(ee!=="play"||He||zs))for(let t of i.changedTouches){let[e,n]=pd(t),s=t.target.closest&&t.target.closest("[data-b]");if(s){let r=s.dataset.b;yt.btn.set(t.identifier,{k:r,x:e,y:n}),Vc(r,!0);continue}e<Lr*.44&&!yt.stick?(yt.stick={id:t.identifier,x:e,y:n},Nr.classList.add("live"),gd(e,n)):yt.look||(yt.look={id:t.identifier,x:e,y:n})}}function il(i,t,e=1){if(!At)return;let n=.0046*Q.sens*e*390/ae(Ji,300,700),s=Math.hypot(i,t),r=Math.min(1.7,1+s*.012);At.p.yaw+=i*n*r,At.p.pitch=ae(At.p.pitch-t*n*.8*r,-1.45,1.45)}function mx(i){if(i.preventDefault(),!(ee!=="play"||He))for(let t of i.changedTouches){let[e,n]=pd(t);if(yt.stick&&yt.stick.id===t.identifier)gd(e,n);else if(yt.look&&yt.look.id===t.identifier)il(e-yt.look.x,n-yt.look.y),yt.look.x=e,yt.look.y=n;else{let s=yt.btn.get(t.identifier);s&&(il(e-s.x,n-s.y),s.x=e,s.y=n)}}}function xd(i){jt.start();for(let t of i.changedTouches){yt.stick&&yt.stick.id===t.identifier?Wc():yt.look&&yt.look.id===t.identifier&&(yt.look=null);let e=yt.btn.get(t.identifier);e&&(Vc(e.k,!1),yt.btn.delete(t.identifier))}}function Wc(){yt.stick=null,yt.sx=yt.sy=0,yt.edge=!1,Nr.classList.remove("live","run"),Nr.style.transform="",md.style.transform=""}function Xc(){Wc(),yt.look=null,yt.btn.clear(),yt.use=yt.useP=yt.jump=yt.crouch=yt.run=!1,document.querySelectorAll("[data-b]").forEach(i=>i.classList.remove("on"));for(let i in di)di[i]=!1;al=!1}pi.addEventListener("touchstart",px,{passive:!1});pi.addEventListener("touchmove",mx,{passive:!1});pi.addEventListener("touchend",xd);pi.addEventListener("touchcancel",xd);for(let i of["gesturestart","dblclick","contextmenu"])document.addEventListener(i,t=>t.preventDefault());document.addEventListener("touchmove",i=>{i.target.closest(".scroll")||i.preventDefault()},{passive:!1});addEventListener("keydown",i=>{i.repeat||(jt.start(),di[i.code]=!0,i.code==="Space"&&(sn.kj=!0,i.preventDefault(),ee==="cut"&&!ji.asking&&be("cut").click()),(i.code==="KeyP"||i.code==="Escape")&&ee==="play"&&(He==="pause"?_d():!He&&Ws()),i.ctrlKey&&"WASD".includes(i.key.toUpperCase())&&i.preventDefault())});addEventListener("keyup",i=>{di[i.code]=!1});pi.addEventListener("mousedown",()=>{jt.start(),!En&&ee==="play"&&!He&&(document.pointerLockElement?al=!0:pi.requestPointerLock&&pi.requestPointerLock())});addEventListener("mouseup",()=>{al=!1});addEventListener("mousemove",i=>{document.pointerLockElement&&!He&&il(i.movementX,i.movementY,.55)});document.addEventListener("pointerlockchange",()=>{!En&&!document.pointerLockElement&&ee==="play"&&!He&&Ws()});var Gc={};function gx(i){let t=yt.sx,e=yt.sy,n=yt.edge||yt.run,s=yt.crouch,r=yt.jump||sn.kj,a=yt.use||yt.useP||al||di.KeyE;yt.useP=!1,yt.jump=sn.kj=!1;let o=c=>c.some(h=>di[h])?1:0;t+=o(["KeyD","ArrowRight"])-o(["KeyA","ArrowLeft"]),e+=o(["KeyW","ArrowUp"])-o(["KeyS","ArrowDown"]),n=n||di.ShiftLeft,s=s||di.ControlLeft||di.KeyC;let l=navigator.getGamepads&&[...navigator.getGamepads()].find(c=>c&&c.connected&&c.mapping==="standard");if(l){let c=u=>Math.abs(u)<.15?0:u,h=u=>l.buttons[u]&&l.buttons[u].pressed;t+=c(l.axes[0]),e-=c(l.axes[1]),il(c(l.axes[2])*620*i,c(l.axes[3])*480*i),h(10)&&(n=!0),s=s||h(1),a=a||h(2),h(0)&&!Gc[0]&&(r=!0),h(9)&&!Gc[9]&&Ws(),Gc={0:h(0),9:h(9)}}return sn.mx=t,sn.my=e,sn.sprint=!!n,sn.crouch=!!s,sn.crouchP=sn.crouch&&!Qi,Qi=sn.crouch,sn.jumpP=!!r,sn.use=!!a,sn}var Hs=be("menu"),cd=i=>'<i class="st">'+"\u2605".repeat(i)+"<u>"+"\u2605".repeat(3-i)+"</u></i>",se=(i,t,e="")=>`<button data-a="${t}" class="${e}">${i}</button>`,tl=()=>{let i=Q.mid;return`${mn[i.i].t}, act ${i.k+1} of ${mn[i.i].acts.length}`},el="",fi=0;function ue(i){He=i,Hs.className=i?"open "+i:"",ui.classList.toggle("playing",ee==="play"&&!i),ui.classList.toggle("home",Qn),i&&document.pointerLockElement&&document.exitPointerLock(),i&&Xc();let t="",e=mn[Ie],n=e.acts[Qe]||e.acts[0];if(i==="main"){let s=Q.step||Q.mid||Q.seen.intro;t=`<div class="side"><h1>UNTITLED</h1><p class="tag">A game about stealing things</p>${Q.mid?se("Continue heist","mid","big")+se("Home base","home"):se(s?"Continue":"Start",s&&Q.step?"home":"begin","big")}${se("Settings","settings")}<p class="next">${Q.mid?tl():Q.done?"Story finished":Q.step?"Next job: "+mn[Q.step].t:"A story in eight heists"}</p></div><div class="brand">RAMPACEGAMES</div>`}if(i==="board"&&(t=`<div class="wide"><header><h2>The board</h2>${se("Step back","close","sm")}</header>${Q.mid?se("Continue: "+tl(),"mid","big"):""}<div class="grid">${mn.map((s,r)=>{let a=r<=Q.step||Q.done,o=Q.best[r];return`<button data-a="pick:${r}" class="lv ${r===Q.step&&!Q.done?"new":""}" ${a?"":"disabled"}><b>${r===Q.step&&!Q.done?"Next":r+1}</b><span>${a?s.t:"No card yet"}</span><small>${a?o?cd(o.stars)+jo(o.time):s.acts.length+" acts":""}</small></button>`}).join("")}</div></div>`),i==="pick"&&(t=`<div class="card"><h2>${e.t}</h2><p>${e.d}</p><p class="tag">${e.acts.map(s=>s[1]).join(" &nbsp;/&nbsp; ")}</p>${Q.best[Ie]?`<p>Best: ${Mn(Q.best[Ie].loot)} in loot, ${jo(Q.best[Ie].time)}</p>`:""}${Q.mid?`<p>This replaces your heist in progress (${tl()}).</p>`:""}${se("Start the heist","go:"+Ie,"big")}${se("Back","board")}</div>`),i==="gear"&&(t=`<div class="wide"><header><h2>Gear</h2><p class="tag">${Mn(Q.bank)} in the cage</p>${se("Step back","close","sm")}</header><div class="grs">${Dc.map(([s,r,a,o])=>`<div class="gr ${Q.up[s]?"own":""}"><div><b>${r}</b><span>${a}</span></div>${Q.up[s]?"<em>Owned</em>":se(Mn(o),"buy:"+s,"sm"+(Q.bank<o?" poor":""))}</div>`).join("")}</div><p class="next">${el||"Loot pays for gear. Everything here lasts for good."}</p></div>`),i==="tapes"){let s=Q.tapes.slice().sort((r,a)=>r-a);s.includes(fi)||(fi=0),t=`<div class="wide"><header><h2>Rook's tapes</h2><p class="tag">${s.length} of ${Os.length} found</p>${se("Step back","close","sm")}</header><div class="tps">${Os.map((r,a)=>s.includes(a+1)?`<button data-a="tape:${a+1}" class="${fi===a+1?"big":""}">${a+1}${Q.heard.includes(a+1)?"":"<i></i>"}</button>`:"<button disabled>?</button>").join("")}</div><p class="quote">${fi?"\u201C"+Os[fi-1]+"\u201D":s.length?"Pick a tape.":"Rook left tapes all over the city. They glow blue, and they are usually somewhere high up."}</p></div>`}if(i==="settings"){let s=(r,a,o)=>`<div class="row"><span>${r}</span>${se("\u2212",`dn:${a}`,"pm")}<div class="bar"><i style="width:${Math.round(Q[a]/o*100)}%"></i></div>${se("+",`up:${a}`,"pm")}</div>`;t=`<div class="card"><h2>Settings</h2>${s("Music","music",1)}${s("Sounds","sfx",1)}${s("Look speed","sens",2)}<div class="two">${se("Guide arrow: "+(Q.guide?"on":"off"),"guide","sm")}${ee==="menu"?se("Start over","erase","sm"):"<span></span>"}</div>${se("Back",ee==="menu"?"main":"pause")}</div>`}if(i==="erase"&&(t=`<div class="card"><h2>Start over?</h2><p>The story, your money, gear, tapes and stars will all be gone.</p>${se("Start over","erase2")}${se("Keep my save","settings")}</div>`),i==="pause"&&(t=Qn?`<div class="card"><h2>Platform Nine</h2>${se("Resume","resume","big")}<div class="two">${se("Settings","settings")}${se("Title screen","title")}</div></div>`:`<div class="card"><h2>Paused</h2><p class="tag">${e.t}: ${n[1]}</p>${se("Resume","resume","big")}<div class="two">${se("Restart act","again")}${se("Settings","settings")}</div>${se("Leave for home base","leave")}<p>You keep your last checkpoint.</p>${En?"":"<p>WASD move &nbsp; Shift sprint &nbsp; Ctrl or C crouch and slide<br>Space jump, climb and wall jump &nbsp; E steal and use</p>"}</div>`),i==="busted"&&(t=`<div class="card"><h2 class="red">BUSTED</h2><p>${At.why}</p>${se("Try again from checkpoint","retry","big")}<div class="two">${se("Restart act","again")}${se("Leave for home base","leave")}</div></div>`),i==="won"){let s=At.stars(),r=At.clean(),a=At.loot>=At.lootTotal;t=`<div class="card"><h2 class="grn">Clean getaway</h2><p class="tag">${e.t} ${cd(s)}</p><table><tr><td>Loot</td><td>${Mn(At.loot)} of ${Mn(At.lootTotal)}</td><td>${a?"+1 star":""}</td></tr><tr><td>Never seen</td><td>${r?"Yes":"No"}</td><td>${r?"+1 star":""}</td></tr><tr><td>Time</td><td>${jo(At.run)}</td><td></td></tr></table>${se(Ie===7?"Continue":"Back to Platform Nine","homeward","big")}</div>`}i==="credits"&&(t=`<div class="card cred"><h1>UNTITLED</h1><p class="tag">RAMPACEGAMES</p><p>${Q.ending==="A"?"You went back for him.":"You trusted him to find his own way out."}<br>There is another way it could have gone.</p><table><tr><td>Money made</td><td>${Mn(Q.best.reduce((s,r)=>s+(r?r.loot:0),0))}</td></tr><tr><td>Tapes found</td><td>${Q.tapes.length} of ${Os.length}</td></tr><tr><td>Stars</td><td>${Q.best.reduce((s,r)=>s+(r?r.stars:0),0)} of 24</td></tr></table><p>Platform Nine stays open. Replay any heist from the board.</p>${se("Go home","home","big")}</div>`),Hs.innerHTML=t}Hs.addEventListener("click",i=>{jt.start();let t=i.target.closest("button");if(!t||zs)return;jt.play("ui_click",.6);let[e,n]=t.dataset.a.split(":");if(e==="begin")yx();else if(e==="home")sl();else if(e==="mid"){let s=Q.mid;Ki(s.i,s.k,s.carry,s.snap)}else if(e==="pick")Ie=+n,Qe=0,ue("pick");else if(e==="go")Ki(+n,0);else if(e==="again")Ki(Ie,Qe,Hc,null,!0);else if(e==="close"||e==="resume")el="",_d();else if(e==="retry")At.retry(),Qi=!1,ue("");else if(e==="leave")sl();else if(e==="title")rl();else if(e==="homeward")Mx();else if(e==="buy"){let s=Dc.find(r=>r[0]===n);Q.bank<s[3]?(el=`${Mn(s[3]-Q.bank)} short. Steal more.`,jt.play("denied")):(Q.bank-=s[3],Q.up[n]=1,el=`${s[1]}: yours.`,Tn(),jt.play("prize",.7)),ue("gear")}else if(e==="tape")fi=+n,Q.heard.includes(fi)||Q.heard.push(fi),Tn(),ue("tapes"),jt.radio(Bn.rook.pitch,Os[fi-1].length*1.6);else if(e==="guide")Q.guide=!Q.guide,Tn(),ue("settings");else if(e==="erase2"){let{music:s,sfx:r,sens:a,guide:o}=Q;Q=Object.assign(Q,fd(),{music:s,sfx:r,sens:a,guide:o}),Tn(),ue("main")}else if(e==="up"||e==="dn"){let s=n==="sens"?2:1,r=n==="sens"?.2:.1;Q[n]=Math.round(ae(Q[n]+(e==="up"?r:-r),n==="sens"?.2:0,s)*10)/10,jt.volume(),Tn(),ue("settings"),n==="sfx"&&jt.play("pickup",.6)}else ue(e)});function Ws(){ee==="play"&&!He&&At&&At.phase==="playing"&&(ue("pause"),jt.al&&(jt.al[1].gain.value=0))}function _d(){ue(""),ks=0,Qi=!1,At&&(At.latch=!0),jt.al&&(jt.al[1].gain.value=.22),Dr()}function Dr(){if(!En&&pi.requestPointerLock&&!je.has("bot"))try{let i=pi.requestPointerLock();i&&i.catch&&i.catch(()=>{})}catch{}}document.addEventListener("visibilitychange",()=>{document.hidden?(Ws(),jt.pause(!0)):jt.pause(!1)});var hd=En?["Guards hear sprinting. Tap CROUCH to sneak past.","Crates break their line of sight.","Push the stick all the way forward to sprint.","Sprint, then tap CROUCH to slide under things.","Get through a heist never seen for an extra star.","Rook hid 24 tapes around the city. They glow blue.","You can leave a heist any time. Your last checkpoint is saved.","Loot buys gear at Platform Nine.","Lost? The small arrow in the middle points the way.","Dark rooms help you more than they help the guards."]:["Guards hear sprinting.","Rook hid 24 tapes around the city. They glow blue.","Loot buys gear at Platform Nine."];async function Vs(i,t,e,n,s){zs=!0,be("load").classList.add("on"),be("lname").textContent=t,be("ltip").textContent=e||hd[Math.floor(Math.random()*hd.length)],await new Promise(r=>setTimeout(r,30));for(let r=0;;r++)try{let a=_=>{if(!_.ok)throw Error(_.status);return _},o=await fetch(`levels/map_${i}.bin?v=2.0`).then(a).then(_=>_.arrayBuffer()),[l,c]=new Uint32Array(o,0,2),h=JSON.parse(new TextDecoder().decode(new Uint8Array(o,8,l))),u=o.slice(8+l,8+l+c),d=URL.createObjectURL(new Blob([new Uint8Array(o,8+l+c)],{type:"image/webp"})),m=await new Promise((_,f)=>{let g=new Image;g.onload=()=>_(g),g.onerror=()=>f(Error("image")),g.src=d});Xc(),Qi=!1,At=null;let p=n?n(h):null;await Jt.build(i,h,u,m,p,En,s),setTimeout(()=>URL.revokeObjectURL(d),2e4),At=p,Jt.lv=h,Gs=i;break}catch(a){console.error(a),r>1?(be("ltip").textContent="Couldn't load this part. Check your connection, then tap to try again.",await new Promise(o=>be("load").addEventListener("click",o,{once:!0})),r=-1,be("ltip").textContent="Trying again"):await new Promise(o=>setTimeout(o,700))}zs=!1,ks=0,be("load").classList.remove("on")}var xx=(i,t)=>({x:i[0],y:i[1],z:i[2],yaw:t});async function Ur(i,t=Uc[i]){if(!t||je.has("bot")||je.has("nocut"))return;let e;for(;t;){ue(""),ee="cut",ui.classList.remove("playing"),Hs.className="",t.map&&Gs!==t.map&&(jt.stop(),await Vs(t.map,"UNTITLED"," ",null,{see:6e4,after:t.map==="home"?a=>{kc(Jt,a,i[0]==="e"?{...Q,done:!0}:Q),a.chair=zc(Jt,a,i==="after6")}:null})),t.map==="home"&&Jt.level.people&&Jt.dropPeople();let n=Jt.level,s=null;i==="after1"&&(s=Jt.doorSign(214),s.rotation.z=0,s.position.set(1326,-738,226),n.g.add(s)),t.mus&&jt.music(t.mus);let r=null;if(t.at==="exit"){let a=At.zones.find(o=>o.kind==="EXIT");r=xx([a.p[0],a.p[1],a.p[2]-100],a.yaw)}Jt.noGuards=!!r,e=await ji.play(t,r),Jt.noGuards=!1,s&&n.g.remove(s),Q.seen[i]=1,(e==="endA"||e==="endB")&&(Q.ending=e.slice(3)),Tn(),i=e||t.then,t=i&&i!=="credits"?Uc[i]:null}return i}var qc=(i,t,e)=>(ee="cut",ui.classList.remove("playing"),ji.play({run:i,cast:e&&e.cast},t,e)),yd={sfx:(...i)=>jt.play(...i),alarm:i=>jt.alarm(i),move:i=>{i==="slideEnd"&&(yt.crouch=!1)},buzz:i=>{try{navigator.vibrate&&navigator.vibrate(i)}catch{}},radio:(i,t)=>{let e=Wo[i];e&&jt.radio(Bn[e].pitch,t.length)},prize:i=>{Qo=i},tape:i=>{Q.tapes.includes(i)||(Q.tapes.push(i),Tn())},saved:()=>{At&&!Qn&&ee==="play"&&(Q.mid={i:Ie,k:Qe,carry:Hc,snap:At.snapshot()},Tn(),be("saved").classList.remove("on"),be("saved").offsetWidth,be("saved").classList.add("on"))},phase:i=>{if(i==="won"){let t=Ie,e=Q.best[t]||{stars:0,loot:0,time:1e9};Q.best[t]={stars:Math.max(e.stars,At.stars()),loot:Math.max(e.loot,At.loot),time:Math.min(e.time,At.run)},Q.bank+=At.loot,Q.mid=null,!Q.done&&Q.step===t&&(Q.step=Math.min(7,t+1)),t===7&&(Q.fin=1),Tn()}if(i==="next"){let t=At.carry();Q.mid={i:Ie,k:Qe+1,carry:t},Tn(),setTimeout(()=>Ki(Ie,Qe+1,t),320);return}setTimeout(()=>{At&&At.phase===i&&ue(i)},i==="busted"?350:700)}},_x=[["after0"],["after1"],["sable1","after2"],["after3"],["after4","sable2"],["after5"],["after6"],[]];async function yx(){Ie=0,Q.seen.intro||await Ur("intro"),Ki(0,0)}async function Ki(i,t,e=null,n=null,s=!1){Ie=i,Qe=t,Qn=!1,Zi=null;let r=mn[i],a=r.acts[t];t===0&&!n&&i&&!Q.seen["brief"+i]&&await Ur("brief"+i),ue(""),Hs.className="",ee="load",Hc=e;let o={...e||{}};a[2]&&(o.prize=!0),n||(Q.mid=t||e?{i,k:t,carry:e}:Q.mid&&Q.mid.i===i?null:Q.mid,t===0&&(Q.mid={i,k:0,carry:null}),Tn()),await Vs(a[0],a[1],`${r.t}, act ${t+1} of ${r.acts.length}`,u=>new ts(u,i,{touch:En,test:je.has("bot")||je.has("safe"),out:yd,carry:o,up:Q.up}),{see:i===4?15e3:11500}),n&&(At.restore(n),At.latch=!0),jt.music(r.mus[t],"music_chase"),je.has("bot")&&(Zi=new Yo(At));let l=At.p;!n&&!s&&Fc[a[0]]&&!je.has("bot")&&!je.has("nocut")&&(Jt.noGuards=!0,await qc(Fc[a[0]],{x:l.x,y:l.y,z:l.z,yaw:l.yaw,flip:(i+t)%2},{cast:{wren:[0,0,0,0,"idle"]}}),Jt.noGuards=!1),At.intro=3.6,ee="play",At.hasPrize&&jt.alarm(!0),ue(""),Qi=!1,Dr();let c=r.acts[t+1],h=c?c[0]:Gs!=="home"?"home":"";h&&!je.has("bot")&&setTimeout(()=>{fetch(`levels/map_${h}.bin?v=2.0`,{priority:"low"}).then(u=>u.ok&&u.arrayBuffer()).catch(()=>{})},6e3)}async function sl(){ee="load",Hs.className="",He="",jt.stop();for(let t=0;t<Q.step;t++)for(let e of _x[t])Q.seen[e]||await Ur(e);if(Q.fin&&!Q.done){await vd();return}ue(""),ee="load",Qn=!0,Ie=Math.min(Q.step,7),Qe=0;let i=Bc(Q);await Vs("home","PLATFORM NINE"," ",t=>{let e=new ts(t,0,{touch:En,out:yd,home:!0});e.items=od(Q,vx);for(let n of i){let[s,r]=Pr[n];e.w.add({x0:s-24,x1:s+24,y0:r-24,y1:r+24,z0:0,z1:150})}return e},{see:6e4,after:t=>{kc(Jt,t,Q),t.chair=zc(Jt,t,Q.step===7&&!Q.done)}});for(let t of i){let[e,n,s,r]=Pr[t];Jt.addPerson(t,e,n,r==="sit"?6:0,s,r)}At.intro=0,jt.music("music_home"),ee="play",ue(""),Dr(),Q.mid?At.say("Heist in progress: "+tl()+". Use the board to pick it back up.",6):Q.done||At.say(Q.step===1&&!Q.seen.hint?"Look around. The next job is on the board.":"Next job: "+mn[Q.step].t+". It\u2019s on the board.",6),Q.seen.hint=1}var vx={board:()=>ue("board"),gear:()=>ue("gear"),tapes:()=>ue("tapes"),sleep:()=>rl(),shelf:()=>At.say(Q.step?`${Q.done?8:Q.step} of 8. ${Q.done?"The whole collection.":"Room for more."}`:"Empty. For now.",3),paint:()=>At.say("\u201CUntitled\u201D, by Iris Calloway. One corner was never finished.",5),talk:async i=>{let t=Jt.level.people.find(l=>l.id===i),e=At.p,n=ld(Q,i);t.look=[e.x,e.y],t.yaw0=t.yaw0??t.yaw;let s=n,r=t.z+(t.anim==="sit"?112:156*t.c.h),a=Math.atan2(t.y-e.y,t.x-e.x),o=Math.hypot(t.x-e.x,t.y-e.y);await qc(s.map(l=>["talk",i,l]),null,{soft:!0,here:!0,people:Jt.level.people,cam:l=>{if(t.look=[e.x,e.y],t.anim!=="sit"){let h=a+Math.PI-t.yaw;h-=2*Math.PI*Math.round(h/(2*Math.PI)),Math.abs(h)>.5&&(t.yaw+=h*Math.min(1,l*5)),t.anim==="type"&&(t.anim="cross")}let c=o-165;Jt.look(e.x+Math.cos(a)*c,e.y+Math.sin(a)*c,r-2,a,-.05,0,44),e.yaw=a}}),t.yaw=t.yaw0,t.anim=t.home,ee="play",ue(""),At.latch=!0,Dr()}};async function Mx(){if(ue(""),Ie===7&&Q.fin&&!Q.done)return vd();sl()}async function vd(){ee="load",Gs!=="7e"&&(Ie=7,Qe=4,await Vs("7e","UNTITLED"," ",t=>new ts(t,7,{touch:En,out:{},carry:{prize:!0}}),{}));let i=await Ur("end");Q.done=!0,Q.step=7,Q.fin=0,Tn(),(i==="credits"||!i)&&(ee="menu",Qn=!1,Gs!=="menu"&&await Vs("menu","UNTITLED"," ",null,{see:6e4}),ue("credits"))}async function rl(i="main"){ee="load",Qn=!1,ue(""),jt.stop(),await Vs("menu","UNTITLED"," ",null,{see:6e4}),ee="menu",jt.music("music_menu"),ue(i)}var ge={};for(let i of["obj","loot","heat","heatb","timer","msg","msgw","msgt","title","brief","intro","ask","askt","hold","b-use","b-crouch","b-run","b-jump","uset","fade","jumpt","warn","way"])ge[i]=be(i);var wn=(i,t)=>{ge[i]._t!==t&&(ge[i]._t=t,ge[i].textContent=t)},gn=(i,t,e="on")=>{let n="_"+e;i[n]!==t&&(i[n]=t,i.classList.toggle(e,t))};function bx(){let i=At;if(!i)return;let t=mn[Ie];Qn?(wn("obj","Platform Nine"),wn("loot",Mn(Q.bank)),gn(ge.obj,!1,"go"),gn(ge.timer,!1),gn(ge.intro,!1)):(wn("obj",i.hasPrize?"Get out!":i.prizeHere?t.prize==="Untitled"?"Take the painting":"Steal the "+t.prize.replace(/^The /,""):t.acts[Qe][1]+": find a way through"),gn(ge.obj,i.hasPrize,"go"),wn("loot",Mn(i.loot)),ge.heatb.style.width=(i.heat*100).toFixed(1)+"%",gn(ge.heat,i.heat>.6,"hot"),gn(ge.timer,i.hasPrize),i.hasPrize&&(wn("timer",jo(Math.ceil(i.escapeLeft))),gn(ge.timer,i.escapeLeft<15,"low")),gn(ge.intro,i.intro>0),i.intro>0&&(wn("title",t.acts[Qe][1]),wn("brief",`${t.t}, act ${Qe+1} of ${t.acts.length}`)));let e=i.msgLeft>0&&i.intro<=0;if(gn(ge.msg,e),e){let a=Wo[i.who];wn("msgw",a?Bn[a].name:""),a&&(ge.msgw.style.color=Bn[a].col),wn("msgt",i.msg)}let n=!!i.ask&&!He;if(gn(ge.ask,n),gn(ge["b-use"],n,"show"),n){wn("askt",i.ask);let a=i.focus;wn("uset",a.k==="loot"?a.key||a.tape?"Take":"Steal":a.k==="switch"?"Cut":a.npc?"Talk":a.k==="station"?"Use":"Open")}ge.hold.style.width=i.use*100+"%",ge["b-use"].style.setProperty("--p",i.use*360+"deg"),gn(ge["b-crouch"],yt.crouch,"lit"),gn(ge["b-run"],yt.run,"lit"),wn("jumpt",i.p.st==="hang"?"Climb":"Jump"),ge.fade.style.opacity=i.fade;let s=0;for(let a of i.guards)s=Math.max(s,a.mode==="chase"?1:a.sus);for(let a of i.cams)a.on&&(s=Math.max(s,a.lock*.9));ge.warn.style.opacity=(s*.8).toFixed(2);let r=0;if(Q.guide&&!Qn&&i.intro<=0){let a=i.guide();if(a){let o=Math.atan2(a.y-i.p.y,a.x-i.p.x)-i.p.yaw;o-=2*Math.PI*Math.round(o/(2*Math.PI)),r=Math.min(.8,Math.max(0,(Math.abs(o)-.2)*1.6)),ge.way.style.transform=`rotate(${o}rad)`}}ge.way.style.opacity=r.toFixed(2)}var ks=0,Jo=0,Ko=16,ud=0,nl=!1;function Md(i){if(requestAnimationFrame(Md),nl||zs)return;let t=ks?(i-ks)/1e3:1/60;if(ks=i,bd(Math.min(t,.1)),t<.25&&ee==="play"&&!He&&(Ko+=(t*1e3-Ko)*.05,++ud>90)){ud=0;let e=Jt.scale;Ko>21&&e>.55?Jt.scale=Math.max(.55,e*.86):Ko<14&&e<1&&(Jt.scale=Math.min(1,e*1.08)),e!==Jt.scale&&Jt.size(Lr,Ji,devicePixelRatio||1)}}function bd(i){if(ee==="cut"){ji.on&&ji.step(i,At);return}if(ee==="menu"){let r=performance.now()/1e3;Jt.look(-60+40*Math.sin(r*.13),40+120*Math.sin(r*.09),175+30*Math.sin(r*.17),.07,-.052,0,50),Jt.draw(null,i);return}if(ee!=="play"||!At)return;let t=At.p;if(!He&&At.phase==="playing"){let r=Zi?null:gx(i),a=Math.max(1,Math.ceil(i*62));for(let o=0;o<a&&ee==="play"&&!He;o++)At.tick(Zi?Zi.step(i/a):r,i/a),r&&(r.jumpP=r.crouchP=!1);if(Qo){let o=Qo,l=nd[mn[Ie].acts[Qe][0]];if(Qo=null,l&&!Zi&&!je.has("nocut")){Xc(),Qi=!1;let c=t.yaw,h=Jt.showPrize(o);jt.alarm(!1),qc(l,{x:o.p[0],y:o.p[1],z:o.p[2],yaw:c,face:o.shape==="PAINTING"?o.yaw||0:null},{}).then(()=>{Jt.level.g.remove(h),jt.alarm(!0),ee="play",ue(""),At.latch=!0,Dr()});return}}if(ee!=="play")return}let e=t.ground&&t.st==="normal"&&!He;Jo+=(e?t.speed:0)*i/75;let n=Math.min(1,t.speed/700)*(t.crouched?.5:1);t.bobA=(t.bobA||0)+((e?n:0)-(t.bobA||0))*Math.min(1,i*9);let s=t.cam;if(Jt.look(t.x+Math.sin(t.yaw)*-Math.cos(Jo)*1.4*t.bobA,t.y+Math.cos(t.yaw)*Math.cos(Jo)*1.4*t.bobA,t.eye()-Math.abs(Math.sin(Jo))*3.4*t.bobA,t.yaw,t.pitch,s.tilt*.044,60+s.fov*6),Qn&&Jt.level.people)for(let r of Jt.level.people)r.look=Math.hypot(r.x-t.x,r.y-t.y)<420&&r.anim!=="type"?[t.x,t.y]:null;jt.at=[t.x,t.y,t.eye(),t.yaw],He||jt.danger(At.chased||At.hasPrize&&mn[Ie].mus[Qe]!=="music_chase",i),Jt.draw(At,i),bx()}(async()=>{Zo(),addEventListener("resize",Zo),addEventListener("orientationchange",()=>setTimeout(Zo,250));let i=be("c");i.addEventListener("webglcontextlost",t=>{t.preventDefault(),nl=!0,Ws()}),i.addEventListener("webglcontextrestored",()=>{nl=!1,ks=0});try{await Promise.race([document.fonts.load('700 20px "Barlow Condensed"'),new Promise(t=>setTimeout(t,1500))])}catch{}try{Jt=new Xo(i,await fetch("levels/mats.json?v=2.0").then(t=>t.json()))}catch(t){console.error(t),be("lname").textContent="UNTITLED",be("ltip").textContent="This device couldn't start the 3D graphics.";return}if(ji=new $o(Jt,jt,be),Zo(),window.G={get sim(){return At},get bot(){return Zi},get cut(){return ji},view:Jt,step:bd,go:Ki,home:sl,title:rl,scene:Ur,show:ue,TS:yt,I:sn,save:Q,snd:jt,get page(){return He},get mode(){return ee},get where(){return Gs},get act(){return Qe},get busy(){return zs},stop(){nl=!0}},je.has("act")){let t=je.get("act"),e=+t[0];await Ki(e,mn[e].acts.findIndex(n=>n[0]===t))}else await rl();requestAnimationFrame(Md),!je.has("nosw")&&"serviceWorker"in navigator&&location.protocol==="https:"&&navigator.serviceWorker.register("sw.js").catch(()=>{})})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
