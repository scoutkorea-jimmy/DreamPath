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
// ── SetuKOR: 여러 언어로 적은 꿈이 널빤지가 되어 강 위에 다리를 놓는다. 별등이 밟고 간 말은 한국어가 되고, 2초 뒤 별등이 돌아오며 원래 말로 되돌린다
const WORD=[['Dream big','꿈은 크게'],['夢は叶う','꿈은 이루어져요'],['Я смогу','할 수 있어요'],['امید ہے','희망이 있어요'],['नयाँ बाटो','새로운 길'],['明天会更好','더 나은 내일'],['Cố lên','힘내요'],['নতুন শুরু','새로운 시작'],['Keep going','계속 가요'],['一歩ずつ','한 걸음씩'],['Моя мечта','나의 꿈'],['روشن کل','밝은 내일'],['सम्भव छ','가능해요'],['加油','파이팅'],['Mon avenir','나의 미래'],['Con esperanza','희망을 품고']];
// 그림: br-planks 는 여덟 줄(위 넷은 꺼진 널빤지, 아래 넷은 켜진 널빤지), br-star 는 건너다니는 별등. bridge_images.py 로 만든다
const pic=u=>{const i=new Image;i.src=u;i.onload=()=>{i.ok=1;run&&run()};return i},PL=kind==='bridge'&&pic('/ui_kits/home/img/br-planks.webp'),SR=kind==='bridge'&&pic('/ui_kits/home/img/br-star.webp');
// 널빤지마다 용수철(y 눌림, r 기울기, z 크기)과 글 뒤집기(f: 0 원래 말, 1 한국어)를 둔다
const HOLD=2,B=[];let bn=0,bt=0,pt=0,seg=-1,step=0,set=0,SP=[];
const node=i=>({y:0,vy:0,r:0,vr:0,z:0,vz:0,f:0,ko:0,q:0,hot:0,drop:-1,i});
const kick=(i,vy,vr=0)=>{const b=B[i];if(b){b.vy+=vy;b.vr+=vr}};
// 밟으면 그 널빤지가 눌렸다 튀고, 옆으로 갈수록 약하게 출렁인다
const land=(i,dir,ko,X,Y)=>{const b=B[i];if(!b)return;b.ko=ko;b.vz+=3.2;kick(i,330,dir*1.5);kick(i-1,120,.9);kick(i+1,120,-.9);kick(i-2,45);kick(i+2,45);for(let k=0;k<9;k++){const a=-Math.PI*(.12+.76*Math.random()),v=60+110*Math.random();SP.push({x:X,y:Y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:0,l:.5+.4*Math.random(),s:.9+1.3*Math.random()})}};
// 한 번 뛰는 시간: 처음과 끝은 느긋하게, 가운데는 빠르게
const hops=n=>{const o=[0];for(let i=0;i<=n;i++)o.push(o[i]+.56-.17*Math.sin(Math.PI*i/n));return o};
function bridge(t){const s=hero.querySelector('.span'),a=s.offsetTop+s.offsetParent.offsetTop,h=s.offsetHeight,sm=W<700,x0=W*(sm?.015:.05),x1=W-x0,n=Math.max(3,Math.min(8,Math.floor((x1-x0)/(sm?114:165)))),sl=(x1-x0)/n,ph=sm?34:44,pw=sl-(sm?3:5),yb=a+h-ph/2-14,rise=Math.min(h-(sm?112:142),W*.12),deck=u=>yb-rise*4*u*(1-u),sz=sm?40:54,fs=sm?15:19;
  const dt=Math.min(.05,Math.max(0,t-pt));pt=t;if(n!==bn){bn=n;B.length=0;for(let i=0;i<n;i++)B.push(node(i));bt=0;seg=-1;SP=[]}bt+=dt;
  const px=i=>mix(x0,x1,(i+.5)/n),py=i=>deck((i+.5)/n),J=hops(n),pass=J[n+1],built=.5+n*.13+.9;
  // 차례: 놓기 → 2초 → 건너가며 한국어로 → 2초 → 돌아오며 원래 말로 → 2초 → 한 번 출렁이며 다음 말들로
  const plan=[built+HOLD,pass-.5+HOLD,pass-.5+HOLD,n*.09+.7+HOLD],T0=calm?-1:bt;let star=null;
  if(seg<0){seg=0;step=0}
  if(!calm){const len=plan[seg];if(bt>=len){bt-=len;seg=seg===3?1:seg+1;step=0}
    if(seg===0)while(step<n&&bt>.35+step*.13){const b=B[step++];b.drop=0}
    if(seg===1||seg===2){const d=seg===1?1:-1,e=bt,at=i=>d>0?i:n-1-i;while(step<n&&e>=J[step+1]){land(at(step),d,d>0?1:0,px(at(step)),py(at(step))-ph/2);step++}
      if(e<pass){let k=0;while(k<n&&e>=J[k+1])k++;const u=(e-J[k])/(J[k+1]-J[k]),end=i=>i<0?[d>0?-sz:W+sz,yb-30]:i>=n?[d>0?W+sz:-sz,yb-30]:[px(at(i)),py(at(i))-ph/2+B[at(i)].y],[ax,ay]=end(k-1),[bx,by]=end(k),hi=(sm?34:46)+(k===0||k===n?18:0),v=Math.abs(2*u-1);
        // 포물선으로 뛴다. 발이 닿을 때 납작해지고 떠오를 때 길어진다
        const sq=Math.max(0,1-Math.min(u,1-u)/.14),st=v*(1-sq)*.12;star={x:mix(ax,bx,u),y:mix(ay,by,u)-4*hi*u*(1-u)-sz*.36,a:d*(-.32+.64*u),sx:1+sq*.2-st,sy:1-sq*.24+st}}}
    if(seg===3)while(step<n&&bt>step*.09){const b=B[step++];b.vy-=210;b.vz+=2.4;b.next=1}}
  // 용수철
  for(let m=0,D=dt/3;m<3;m++)for(const b of B){b.vy+=(-190*b.y-8.5*b.vy)*D;b.y+=b.vy*D;b.vr+=(-150*b.r-8*b.vr)*D;b.r+=b.vr*D;b.vz+=(-260*b.z-13*b.vz)*D;b.z+=b.vz*D;if(b.drop>=0)b.drop+=D}
  const dy=u=>{const x=u*n-.5,i=Math.floor(x),g=x-i,A=B[Math.max(0,i)],C=B[Math.min(n-1,i+1)];return mix(A?A.y:0,C?C.y:0,cl(g))},grow=calm?1:ease(T0/1+(seg?9:0));
  // 밧줄 두 가닥: 널빤지를 따라 함께 휜다
  c.lineCap='round';for(const[o,w,col]of[[ph*.5+5,5,'rgba(20,14,48,.55)'],[ph*.5+4,3.2,'#b9a98a'],[ph*.5+3.2,1.2,'#efe3c6']]){c.strokeStyle=col;c.lineWidth=sm?w*.8:w;c.beginPath();for(let i=0;i<=72*grow;i++){const u=i/72;c[i?'lineTo':'moveTo'](mix(x0-20,x1+20,u),deck(u)+o+dy(u))}c.stroke()}
  for(const b of B){const i=b.i,u=(i+.5)/n;let X=px(i),Y=py(i),k=1,ex=0;
    if(!calm&&seg===0){if(b.drop<0)continue;const g=b.drop/.42;if(g<1){ex=(1-g*g)*-120;k=cl(g*2.5);}else if(!b.hit){b.hit=1;b.vy+=300;b.vr+=i%2?1:-1;kick(i-1,90)}}
    const near=P.on&&Math.abs(P.x-X)<pw/2&&Math.abs(P.y-Y)<ph*.9;if(near&&!b.near&&!calm){b.vy+=230;b.vr+=(P.x-X)/pw*3;b.vz+=2}b.near=near;
    const ko=calm?i%2:near?1:b.ko;if(b.next&&b.f<.02){b.set=(b.set||0)+1;b.next=0}b.f+=Math.sign(ko-b.f)*Math.min(Math.abs(ko-b.f),calm?1:dt/.3);b.q=mix(b.q,ko,calm?1:1-Math.exp(-dt*9));
    if(b.next)b.f=Math.max(0,b.f);const w=WORD[(i+(b.set||0)*n)%WORD.length],ang=Math.atan2(deck(u+.02)-deck(u-.02),(x1-x0)*.04),z=1+b.z*.5,row=i%4;
    c.save();c.globalAlpha=k;c.translate(X,Y+b.y+ex);c.rotate(ang+b.r*.09);c.scale(z,z*(1-Math.max(-.12,Math.min(.12,b.y*.004))));
    if(b.q>.02){c.shadowColor=`rgba(255,196,96,${.7*b.q})`;c.shadowBlur=22*b.q*R}
    // 양 끝(고리)은 제 비율, 가운데 나뭇결만 폭에 맞춘다
    const put=(r,al)=>{if(al<.01||!PL.ok)return;c.globalAlpha=k*al;const cap=84,cw=cap*ph/112,L=-pw/2;c.drawImage(PL,0,r*112,cap,112,L,-ph/2,cw,ph);c.shadowBlur=0;c.drawImage(PL,cap-1,r*112,800-cap*2+2,112,L+cw-.5,-ph/2,pw-cw*2+1,ph);c.drawImage(PL,800-cap,r*112,cap,112,pw/2-cw,-ph/2,cw,ph)};
    if(!PL.ok){c.fillStyle='#3d2c86';c.beginPath();c.roundRect(-pw/2,-ph/2,pw,ph,8);c.fill()}put(row,1);c.shadowBlur=0;put(row+4,b.q);
    c.globalAlpha=k;const kor=b.f>.5,x=w[kor?1:0],fl=Math.abs(Math.cos(Math.PI*b.f)),room=pw-(sm?34:46);let f=kor?fs+1:fs;c.font=`650 ${f}px ${F}`;const wd=c.measureText(x).width;if(wd>room)c.font=`650 ${f*room/wd}px ${F}`;
    c.scale(1,Math.max(.03,fl));c.textAlign='center';c.textBaseline='middle';c.shadowColor='rgba(16,8,44,.75)';c.shadowBlur=5*R;c.shadowOffsetY=R;c.fillStyle=kor?'#fff3cf':'#f1e9d8';c.fillText(x,0,1);c.restore()}
  // 불티
  SP=SP.filter(e=>(e.t+=dt)<e.l);for(const e of SP){e.vy+=260*dt;e.x+=e.vx*dt;e.y+=e.vy*dt;c.globalAlpha=1-e.t/e.l;c.fillStyle='#ffdf96';c.beginPath();c.arc(e.x,e.y,e.s,0,7);c.fill()}c.globalAlpha=1;
  if(star){{const y=star.y,r=sz*1.5,o=.6;const G=c.createRadialGradient(star.x,y,0,star.x,y,r);G.addColorStop(0,`rgba(255,216,140,${o})`);G.addColorStop(1,'rgba(255,190,100,0)');c.fillStyle=G;c.fillRect(star.x-r,y-r,r*2,r*2)}
    if(SR.ok){c.save();c.translate(star.x,star.y+sz*.4);c.scale(star.sx,star.sy);c.translate(0,-sz*.4);c.rotate(star.a);c.drawImage(SR,-sz/2,-sz/2,sz,sz);c.restore()}}}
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
