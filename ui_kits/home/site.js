const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
function lang(l,keep){document.documentElement.lang=l;if(keep)try{localStorage.kdp=l}catch{}$$('[data-l]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));document.title=document.body.dataset[l]+' · Korea Dream Path'}
const q=new URLSearchParams(location.search);let kept;try{kept=localStorage.kdp}catch{}
// 언어: ?lang= → 전에 고른 것 → 브라우저 언어(한국어가 아니면 영어)
lang((q.get('lang')||kept||navigator.language||'en').startsWith('ko')?'ko':'en',q.get('lang'));
$$('[data-l]').forEach(b=>b.onclick=()=>lang(b.dataset.l,1));
const menu=on=>{const h=$('header.top');on??=!h.classList.contains('open');h.classList.toggle('open',on);$('.menu').setAttribute('aria-expanded',on)};$('.menu').onclick=()=>menu();
document.addEventListener('click',e=>{if(!e.target.closest('header.top')||e.target.closest('#nav a'))menu(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('header.top.open')){menu(false);$('.menu').focus()}});
$$('[data-open]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.open).showModal());
$$('dialog').forEach(d=>d.onclick=e=>{if(e.target===d||e.target.closest('[data-close]'))d.close()});
const f=$('#ask');if(f){const sync=()=>{const o=f.type.value==='org',w=f.type.value==='language';$('.want-f').hidden=!w;f.want.required=w;f.body.required=!w;f.body.minLength=w?0:10;$('.org').hidden=!o;f.org.required=o};const pre=f.querySelector(`[value="${CSS.escape(q.get('want')==='language'?'language':q.get('type')||'')}"]`);if(pre)pre.checked=true;f.onchange=sync;sync();f.onsubmit=async e=>{e.preventDefault();const ko=document.documentElement.lang==='ko',b=f.querySelector('button'),v=n=>f[n].value.trim(),ty=f.type.value,say=x=>$('#asked').textContent=x;
  const kind=f.querySelector(`[value="${ty}"]`).parentElement.querySelector('b [lang=ko]').textContent.trim(),want=f.want.required&&v('want'),org=ty==='org'&&v('org');
  const text=[org&&(ko?'기관명: ':'Institution: ')+org,want&&(ko?'필요한 언어: ':'Language requested: ')+want,v('body')].filter(Boolean).join('\n');
  b.disabled=true;say('');try{const r=await fetch('/api/inquiries',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({name:v('name'),email:v('email'),category:{learn:'general',org:'partnership',invest:'partnership',language:'general',team:'general',other:'general'}[ty],subject:'['+(want?'언어 추가 요청':kind)+'] '+(want||org||v('body')).replace(/\s+/g,' ').slice(0,60),body:text,lang:ko?'ko':'en'})});if(!r.ok)throw 0;f.hidden=true;$('#done').hidden=false;$('#done').focus()}
  catch{say(ko?'보내지 못했습니다. 잠시 뒤에 다시 누르거나 partner@koreadreampath.com으로 보내 주세요.':'That didn’t go through. Try again in a moment, or email partner@koreadreampath.com.')}b.disabled=false};$('#again').onclick=()=>{f.reset();sync();f.hidden=false;$('#done').hidden=true}}

// 네 메뉴: 화면에 들어온 묶음을 차례로 놓는다. 움직임을 줄인 기기와 옛 브라우저에서는 처음부터 다 보인다
if(!document.body.classList.contains('home')&&!matchMedia('(prefers-reduced-motion:reduce)').matches&&'IntersectionObserver'in window){
 const items=$$('.hero h1,.hero .say>.tag,.hero .say p,.hero .btn,.facts div,.nums div,.laptop,section h2,.lead,.lh,.path li,.two li,.two h3,.cells>div,.crew>div,.ph.wide,.say3,.do li,.do+.btn,.phones h3,.phone-shot,.courses li,.tongues li,.want,.win,.qa div,.steps li,.btns .btn,.types label,form>label,.pair,.ask>*').filter(e=>!e.closest('dialog,#done'));
 items.forEach(e=>e.classList.add('wait'));
 const io=new IntersectionObserver(es=>{let i=0;es.filter(x=>x.isIntersecting).forEach(({target:e})=>{io.unobserve(e);e.style.setProperty('--i',Math.min(i++,9));e.classList.replace('wait','seen')})},{rootMargin:'99999px 0px -6% 0px'});
 items.forEach(e=>io.observe(e))}
// 연혁: 내려온 만큼 선이 자라고, 일은 하나씩만 켜진다
const tm=$('.time');if(tm&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const L=[...tm.children];let n=0,busy=false;tm.classList.add('roll');
 const step=()=>{if(busy||n>=L.length)return;const end=scrollY+innerHeight>=document.documentElement.scrollHeight-4;if(!end&&L[n].getBoundingClientRect().top>innerHeight*.64)return;const e=L[n++];e.classList.add('in-view');tm.style.setProperty('--to',(n===L.length?tm.offsetHeight:e.offsetTop+16)+'px');busy=true;/* 빨리 내려 지나친 줄은 짧은 간격으로 따라잡는다 */setTimeout(()=>{busy=false;step()},n<L.length&&L[n].getBoundingClientRect().top<innerHeight*.45?140:650)};
 addEventListener('scroll',step,{passive:true});addEventListener('resize',step);step()}
// 화면 안 차례: 지금 보는 구역을 켜고, 가려진 이름은 가운데로 데려온다
const jp=$('.jump');if(jp){const L=[...jp.children],to=L.map(a=>document.getElementById(a.hash.slice(1)));let was=-1;const see=()=>{let k=-1;const y=jp.getBoundingClientRect().bottom+innerHeight*.25;to.forEach((s,i)=>{if(s.getBoundingClientRect().top<y)k=i});if(k!==was){was=k;L.forEach((a,i)=>{a.classList.toggle('now',i===k);i===k?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});jp.scrollTo({left:k<0?0:L[k].offsetLeft-(jp.clientWidth-L[k].offsetWidth)/2,behavior:'smooth'})}},end=()=>jp.classList.toggle('end',jp.scrollLeft+jp.clientWidth>=jp.scrollWidth-4);addEventListener('scroll',see,{passive:true});jp.addEventListener('scroll',end,{passive:true});addEventListener('resize',()=>{see();end()});see();end()}
// 휴대폰 과정 창: 맨 위에서 끌어내리면 닫힌다
$$('dialog').forEach(d=>{let y0=null,dy=0;d.addEventListener('touchstart',e=>{y0=innerWidth<=760&&d.scrollTop<=0?e.touches[0].clientY:null;dy=0},{passive:true});d.addEventListener('touchmove',e=>{if(y0===null)return;dy=e.touches[0].clientY-y0;if(dy>0){if(e.cancelable)e.preventDefault();d.style.transform=`translateY(${dy}px)`}else if(dy<-4){y0=null;d.style.transform=''}},{passive:false});const up=()=>{if(y0===null)return;y0=null;if(dy>90)d.close();d.style.transform=''};d.addEventListener('touchend',up);d.addEventListener('touchcancel',up)});
