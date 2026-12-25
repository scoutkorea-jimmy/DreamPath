// 네 메뉴 첫머리의 배경. 정지 그림이 먼저 보이고, 빠른 인터넷에서만 영상을 얹는다. 글자 다리와 북극성은 코드로 그려 가볍다
(()=>{const S=document.querySelector('.scene');if(!S)return;const hero=S.closest('.hero'),[bg,kind]=S.dataset.scene.split(' '),root=document.documentElement;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,net=navigator.connection||{};let net0;try{net0=sessionStorage.kdpView||sessionStorage.kdpNet}catch{}
let vis=true,v=null,run=null;const P={x:-999,y:-999,on:0};
hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();P.x=e.clientX-r.left;P.y=e.clientY-r.top;P.on=1;S.style.setProperty('--gx',P.x+'px');S.style.setProperty('--gy',P.y+'px')},{passive:true});
hero.addEventListener('pointerleave',()=>{P.on=0;P.x=P.y=-999});
new IntersectionObserver(([x])=>{vis=x.isIntersecting;if(v)vis?v.play().catch(()=>{}):v.pause();if(vis&&run)run()}).observe(hero);
addEventListener('load',()=>{const slow=net0==='lite'||net.saveData||/2g/.test(net.effectiveType||'')||performance.now()>5000;window.kdpScene={slow};if(slow||calm||kind==='still')return;
  v=document.createElement('video');v.muted=v.loop=v.playsInline=true;v.src=`/home-video/bg-${bg}.mp4`;v.onplaying=()=>v.classList.add('go');S.querySelector('img').after(v);if(vis)v.play().catch(()=>{})});
if(kind!=='bridge'&&kind!=='pole')return;
const C=document.createElement('canvas'),c=C.getContext('2d');S.append(C);let W=0,H=0,R=1,raf=0,t0=0;
const mix=(a,b,x)=>a+(b-a)*x,cl=x=>Math.max(0,Math.min(1,x)),ease=x=>(x=cl(x),1-(1-x)**3),fr=x=>x-Math.floor(x);
const size=()=>{W=hero.clientWidth;H=hero.clientHeight;R=Math.min(2,devicePixelRatio||1);C.width=W*R;C.height=H*R};
// ── SetuKOR: 여러 언어로 적은 꿈이 널빤지가 되어 강 위에 다리를 놓는다. 불빛이 지나간 말은 한국어가 되고, 다 건너면 다른 말들이 온다
const WORD=[['Dream big','꿈은 크게'],['夢は叶う','꿈은 이루어져요'],['Я смогу','할 수 있어요'],['امید ہے','희망이 있어요'],['नयाँ बाटो','새로운 길'],['明天会更好','더 나은 내일'],['Cố lên','힘내요'],['নতুন শুরু','새로운 시작'],['Keep going','계속 가요'],['一歩ずつ','한 걸음씩'],['Моя мечта','나의 꿈'],['روشن کل','밝은 내일'],['सम्भव छ','가능해요'],['加油','파이팅'],['Mon avenir','나의 미래'],['Con esperanza','희망을 품고']];
let was=0;
let m=[];
function bridge(t){const s=hero.querySelector('.span'),a=s.offsetTop+s.offsetParent.offsetTop,h=s.offsetHeight,x0=W*(W<700?.02:.06),x1=W-x0,n=Math.max(3,Math.min(8,Math.floor((x1-x0)/(W<700?112:142)))),yb=a+h-34,rise=h-86,sl=(x1-x0)/n,fs=W<700?15:19,deck=u=>yb-rise*4*u*(1-u),arch=u=>yb+22-(rise+4)*4*u*(1-u);
  const T=calm?99:t,built=.5+n*.26+.9,per=n*.7+6.4,tt=calm?0:Math.max(0,T-built),turn=Math.floor(tt/per),at=tt-turn*per,loop=calm||T<built?-9:(at-1.8)/.7,lx=loop>=0&&loop<n+.5?loop/n:-1,seen=(turn&&!calm?cl(at/.6):1)*(calm?1:cl((per-at)/.6));if(turn!==was){was=turn;m.fill(0,0,n)}
  c.lineCap='round';const g=ease(T/built);
  c.strokeStyle='rgba(243,233,210,.42)';c.lineWidth=1.6;c.beginPath();for(let i=0;i<=60*g;i++){const u=i/60;c[i?'lineTo':'moveTo'](mix(x0,x1,u),arch(u))}c.stroke();
  for(let i=0;i<n;i++){const w=WORD[(i+turn*n)%WORD.length],u=(i+.5)/n,X=mix(x0,x1,u),Y=deck(u),k=ease((T-.4-i*.26)/.9);if(k<=0)continue;
    const near=Math.hypot(P.x-X,P.y-Y)<Math.max(70,sl*.7),d=loop-i-.5,lit=near||(calm?i%2:d>-.4);m[i]=mix(m[i]||0,lit?1:0,calm?1:.09);const q=m[i],ang=Math.atan2(deck(u+.02)-deck(u-.02),(x1-x0)*.04);
    c.strokeStyle=`rgba(243,233,210,${.3*k})`;c.lineWidth=1;for(const o of[-.3,.3]){const v=u+o/n;c.beginPath();c.moveTo(mix(x0,x1,v),deck(v)+15);c.lineTo(mix(x0,x1,v),Math.max(deck(v)+15,arch(v)));c.stroke()}
    const bob=calm?0:Math.sin(t*1.1+i*.8)*1.2-(near?7:0);m[i+50]=mix(m[i+50]||0,bob,.15);
    c.save();c.translate(X+(1-k)*(fr(i*.618)*240-120),Y+(1-k)*(70+fr(i*.37)*90)+m[i+50]);c.rotate(ang+(1-k)*(fr(i*.71)-.5)*1.6);c.globalAlpha=k;
    c.shadowColor=`rgba(255,206,120,${.75*q})`;c.shadowBlur=20*q;c.beginPath();c.roundRect(-sl/2+3,-15,sl-6,30,6);c.fillStyle=`rgba(${mix(58,92,q)|0},${mix(42,58,q)|0},${mix(120,170,q)|0},.9)`;c.fill();c.shadowBlur=0;c.strokeStyle=`rgba(255,${mix(240,214,q)|0},${mix(220,140,q)|0},${.32+.5*q})`;c.stroke();
    c.textAlign='center';c.textBaseline='middle';const put=(x,al,col)=>{if(al<.02)return;c.globalAlpha=k*al*seen;c.fillStyle=col;let z=fs;c.font=`600 ${z}px ${F}`;const wd=c.measureText(x).width;if(wd>sl-14){z=fs*(sl-14)/wd;c.font=`600 ${z}px ${F}`}c.fillText(x,0,1)};
    put(w[0],1-cl(q*2),'#f3e9d2');put(w[1],cl(q*2-1),'#ffe2a0');c.restore()}
  if(lx>=0){const X=mix(x0,x1,cl(lx)),Y=deck(cl(lx))-24;for(const[y,r,a]of[[Y,26,.9],[yb+44,46,.28]]){const G=c.createRadialGradient(X,y,0,X,y,r);G.addColorStop(0,`rgba(255,226,160,${a})`);G.addColorStop(1,'rgba(255,206,130,0)');c.fillStyle=G;c.fillRect(X-r,y-r,r*2,r*2)}}}
// ── Dream Path: 별들은 돌고 북극성은 제자리에 있다. 어디에서든 점선이 북극성을 가리킨다
let boost=0,hx=0,hy=0;
function pole(t){const im=S.querySelector('img'),k=Math.max(W/1600,H/893),at=(u,w)=>[u*1600*k+(W-1600*k)*.7,w*893*k+(H-893*k)*.6],[X,Y]=at(.6625,.327),ground=at(0,.79)[1];boost=mix(boost,P.on?1:.25,.03);
  for(let i=0;i<170;i++){const r=26+Math.sqrt(fr(i*.7549+.13))*Math.max(W,H)*.85,a=i*2.39996+(calm?0:t*.022),len=.05+boost*.16,f=(.3+.5*fr(i*.37))*(.65+.35*Math.sin(t*1.4+i)),x=X+Math.cos(a)*r,y=Y+Math.sin(a)*r;if(y>ground||y<-20||x<-20||x>W+20)continue;const dim=W<700?1:cl((x/W-.12)*2.2)*.75+.25;
    c.strokeStyle=`rgba(222,226,255,${f*.34*dim})`;c.lineWidth=1;c.beginPath();c.arc(X,Y,r,a-len,a);c.stroke();c.fillStyle=`rgba(240,240,255,${f*dim})`;c.beginPath();c.arc(x,y,.7+fr(i*.53)*.8,0,7);c.fill()}
  let[px,py]=at(.385,.868);if(W<1000){px=W*.1;py=hero.querySelector('.say').offsetTop+hero.querySelector('.in').offsetTop-16}if(!hx){hx=px;hy=py}const go=P.on&&P.y<ground?[P.x,P.y]:[px,py];hx=mix(hx,go[0],calm?1:.07);hy=mix(hy,go[1],calm?1:.07);
  const D=Math.hypot(X-hx,Y-hy),n=Math.floor(D/15),grow=calm?1:cl((t-.6)/2.2);for(let i=1;i<n*grow-1;i++){const u=(i+(calm?0:fr(t*.9)))/n;if(u>.97)continue;c.fillStyle=`rgba(255,226,160,${.75*Math.sin(Math.PI*Math.min(1,u*1.1+.08))})`;c.beginPath();c.arc(mix(hx,X,u),mix(hy,Y,u),1.5,0,7);c.fill()}
  const p=1+.12*Math.sin(t*1.5)+boost*.25,G=c.createRadialGradient(X,Y,0,X,Y,70*p);G.addColorStop(0,'rgba(255,240,205,.75)');G.addColorStop(.2,'rgba(255,220,150,.22)');G.addColorStop(1,'rgba(255,206,130,0)');c.fillStyle=G;c.fillRect(X-90,Y-90,180,180);
  c.fillStyle='#fff3d0';c.beginPath();for(let i=0;i<8;i++){const q=(i%2?3.2:i%4?17:24)*p,u=i*Math.PI/4;c.lineTo(X+Math.sin(u)*q,Y-Math.cos(u)*q)}c.fill()}
const F='"Libre Franklin",Label,"Geeza Pro","Noto Sans Arabic","Kohinoor Devanagari","Noto Sans Devanagari","Kohinoor Bangla","Noto Sans Bengali","Hiragino Sans","Yu Gothic","PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif',draw=kind==='bridge'?bridge:pole;
const frame=now=>{raf=0;if(!t0)t0=now;if(W!==hero.clientWidth||H!==hero.clientHeight)size();c.setTransform(R,0,0,R,0,0);c.globalAlpha=1;c.clearRect(0,0,W,H);draw((now-t0)/1000);if(vis&&!calm&&!raf)raf=requestAnimationFrame(frame)};
run=()=>{if(!raf)raf=requestAnimationFrame(frame)};run();addEventListener('resize',run);document.fonts.ready.then(run)})();
