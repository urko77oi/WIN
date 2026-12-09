/* Web de Webs: movimiento compartido por las plantillas.
   Carruseles, apariciones al bajar, contadores, relieve 3D, titulares animados y carrusel 3D.
   Todo respeta "reducir movimiento" del sistema y nada esconde texto si algo falla. */
(function(){
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const css=`
html{overflow-x:clip}
.rv{opacity:0;transform:translateY(28px);transition:opacity .8s cubic-bezier(.2,.7,.2,1),transform .8s cubic-bezier(.2,.7,.2,1)}
.rv.in{opacity:1;transform:none}
.rv[data-r=left]{transform:translateX(-40px)}.rv[data-r=right]{transform:translateX(40px)}.rv[data-r=zoom]{transform:scale(.94)}
.rv.in[data-r]{transform:none}
.split .sw{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.08em;margin-bottom:-.08em}
.split .sw>span{display:inline-block;transform:translateY(105%);animation:wdwUp .9s cubic-bezier(.2,.8,.2,1) forwards}
@keyframes wdwUp{to{transform:none}}
.sl{position:relative}
.sl .sl-s{position:absolute;inset:0;opacity:0;transition:opacity 1.1s ease;pointer-events:none}
.sl .sl-s.on{opacity:1;pointer-events:auto;z-index:1}
.sl .sl-s img.kb{animation:wdwKb 9s ease-out both}
.sl .sl-s:not(.on) img.kb{animation:none}
@keyframes wdwKb{from{transform:scale(1.14) translate(1.5%,1%)}to{transform:scale(1) translate(0,0)}}
.sl-dots{display:flex;gap:8px}
.sl-dots button{position:relative;width:44px;height:44px;border:0;background:none;cursor:pointer;padding:0}
.sl-dots button::before{content:"";position:absolute;left:4px;right:4px;top:20px;height:4px;border-radius:2px;background:currentColor;opacity:.3}
.sl-dots button i{position:absolute;left:4px;top:20px;height:4px;width:0;border-radius:2px;background:currentColor}
.sl-dots button.on i{animation:wdwBar var(--t,6s) linear forwards}
.sl.paused .sl-dots button.on i{animation-play-state:paused}
@keyframes wdwBar{to{width:calc(100% - 8px)}}
.trk{display:grid;grid-auto-flow:column;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;scroll-behavior:smooth}
.trk::-webkit-scrollbar{display:none}
.trk>*{scroll-snap-align:start}
.mq{overflow:hidden;white-space:nowrap}
.mq>div{display:inline-flex;animation:wdwMq var(--d,40s) linear infinite}
.mq.rev>div{animation-direction:reverse}
.mq:hover>div{animation-play-state:paused}
@keyframes wdwMq{to{transform:translateX(-50%)}}
.cf{position:relative;perspective:1400px;touch-action:pan-y}
.cf-i{position:absolute;left:50%;top:0;transition:transform .7s cubic-bezier(.2,.7,.2,1),opacity .7s,filter .7s;cursor:pointer}
@media (prefers-reduced-motion:reduce){.rv{opacity:1!important;transform:none!important}.split .sw>span{transform:none;animation:none}.mq>div{animation:none}.sl .sl-s img.kb{animation:none}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

let timers=[],observers=[];
function reset(){timers.forEach(t=>clearInterval(t));timers=[];observers.forEach(o=>o.disconnect());observers=[]}
function every(fn,ms){const t=setInterval(fn,ms);timers.push(t);return t}

/* reveal on scroll: [data-r] elements fade and rise into place */
function reveal(root){
  if(reduce)return;
  const els=[...root.querySelectorAll('[data-r]')];
  els.forEach((e,i)=>{e.classList.add('rv');if(e.dataset.d)e.style.transitionDelay=e.dataset.d+'ms'});
  const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{rootMargin:'0px 0px -8% 0px'});
  els.forEach(e=>io.observe(e));observers.push(io);
  setTimeout(()=>els.forEach(e=>e.classList.add('in')),4000);
}

/* headline that rises word by word */
function split(el,delay=0){
  if(!el||reduce)return;
  const words=el.textContent.trim().split(/\s+/);
  el.classList.add('split');el.setAttribute('aria-label',el.textContent.trim());
  el.innerHTML=words.map((w,i)=>`<span class="sw" aria-hidden="true"><span style="animation-delay:${delay+i*90}ms">${w.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')}</span></span>`).join(' ');
}

/* crossfade slider: root.sl > .sl-s slides; dots go in root.querySelector('.sl-dots') */
function slider(root,ms=6000,onChange){
  const s=[...root.querySelectorAll('.sl-s')],dots=root.querySelector('.sl-dots');let i=0,t;
  if(dots){dots.innerHTML=s.map((_,k)=>`<button type="button" aria-label="Ir a la imagen ${k+1}"><i></i></button>`).join('');dots.style.setProperty('--t',ms+'ms')}
  const go=k=>{i=(k+s.length)%s.length;s.forEach((x,j)=>{x.classList.toggle('on',j===i);x.setAttribute('aria-hidden',j!==i)});
    if(dots)[...dots.children].forEach((b,j)=>{b.classList.remove('on');if(j===i){void b.offsetWidth;b.classList.add('on')}});onChange&&onChange(i)};
  const play=()=>{clearInterval(t);if(!reduce&&s.length>1){t=every(()=>go(i+1),ms)}};
  dots&&dots.addEventListener('click',e=>{const b=e.target.closest('button');if(b){go([...dots.children].indexOf(b));play()}});
  root.querySelectorAll('[data-prev]').forEach(b=>b.addEventListener('click',()=>{go(i-1);play()}));
  root.querySelectorAll('[data-next]').forEach(b=>b.addEventListener('click',()=>{go(i+1);play()}));
  let x0=null;root.addEventListener('pointerdown',e=>{x0=e.clientX});root.addEventListener('pointerup',e=>{if(x0!==null&&Math.abs(e.clientX-x0)>50){go(i+(e.clientX<x0?1:-1));play()}x0=null});
  root.addEventListener('mouseenter',()=>{clearInterval(t);root.classList.add('paused')});root.addEventListener('mouseleave',()=>{root.classList.remove('paused');play()});
  go(0);play();return {go};
}

/* horizontal track that moves on its own and with buttons */
function track(trk,prev,next,ms=4000){
  const step=()=>{const c=trk.firstElementChild;return c?c.getBoundingClientRect().width+parseFloat(getComputedStyle(trk).columnGap||0):300};
  const fwd=()=>{if(trk.scrollLeft+trk.clientWidth>=trk.scrollWidth-8)trk.scrollTo({left:0});else trk.scrollBy({left:step()})};
  prev&&prev.addEventListener('click',()=>trk.scrollBy({left:-step()}));next&&next.addEventListener('click',fwd);
  trk.addEventListener('keydown',e=>{if(e.key==='ArrowRight')fwd();if(e.key==='ArrowLeft')trk.scrollBy({left:-step()})});
  let hold=false;trk.addEventListener('pointerenter',()=>hold=true);trk.addEventListener('pointerleave',()=>hold=false);trk.addEventListener('touchstart',()=>hold=true,{passive:true});
  if(!reduce)every(()=>{if(!hold&&trk.offsetParent)fwd()},ms);
}

/* numbers that count up when seen: <b data-count="2004">2004</b> keeps its final text for readers without motion */
function count(root){
  if(reduce)return;
  const els=[...root.querySelectorAll('[data-count]')];
  const io=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;io.unobserve(x.target);const el=x.target,end=+el.dataset.count,suf=el.dataset.suf||'',from=+(el.dataset.from||0),t0=performance.now(),D=1600;
    const tick=t=>{const p=Math.min(1,(t-t0)/D),v=Math.round(from+(end-from)*(1-Math.pow(1-p,3)));el.textContent=v+suf;if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)}),{threshold:.4});
  els.forEach(e=>io.observe(e));observers.push(io);
}

/* 3D tilt following the pointer */
function tilt(el,deg=12){
  if(!el||reduce)return;const host=el.parentElement;
  host.addEventListener('pointermove',e=>{const r=host.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=`rotateY(${x*deg}deg) rotateX(${-y*deg}deg)`;el.style.setProperty('--mx',(x+.5)*100+'%');el.style.setProperty('--my',(y+.5)*100+'%')});
  host.addEventListener('pointerleave',()=>{el.style.transform=''});
}

/* 3D coverflow carousel: root.cf > .cf-i items; onPick(i) when the centre item changes */
function coverflow(root,ms=3800,onPick){
  const it=[...root.querySelectorAll('.cf-i')];let c=0,t;
  const lay=()=>{const W=root.clientWidth,iw=it[0]?it[0].offsetWidth:300,gap=Math.min(W*.26,iw*.62);
    it.forEach((e,i)=>{let d=i-c;const n=it.length;if(d>n/2)d-=n;if(d<-n/2)d+=n;const a=Math.abs(d);
      e.style.transform=`translateX(calc(-50% + ${d*gap}px)) translateZ(${-a*160}px) rotateY(${-d*32}deg)`;
      e.style.opacity=a>2?0:1-a*.22;e.style.zIndex=10-a;e.style.filter=a?`brightness(${1-a*.25})`:'none';e.setAttribute('aria-current',d===0)})};
  const go=k=>{c=(k+it.length)%it.length;lay();onPick&&onPick(c)};
  const play=()=>{clearInterval(t);if(!reduce)t=every(()=>go(c+1),ms)};
  it.forEach((e,i)=>e.addEventListener('click',()=>{if(i!==c){go(i);play()}}));
  let x0=null;root.addEventListener('pointerdown',e=>{x0=e.clientX});root.addEventListener('pointerup',e=>{if(x0!==null&&Math.abs(e.clientX-x0)>40){go(c+(e.clientX<x0?1:-1));play()}x0=null});
  root.addEventListener('mouseenter',()=>clearInterval(t));root.addEventListener('mouseleave',play);
  root.querySelectorAll('[data-prev]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();go(c-1);play()}));
  root.querySelectorAll('[data-next]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();go(c+1);play()}));
  const ro=new ResizeObserver(lay);ro.observe(root);observers.push(ro);
  go(0);play();return {go};
}

/* doubles a marquee's content so it can loop without a seam */
function loop(mq){const d=mq.firstElementChild;if(d&&!d.dataset.dup){d.innerHTML+=d.innerHTML;d.dataset.dup=1}}

window.FX={reduce,reset,reveal,split,slider,track,count,tilt,coverflow,loop};
})();
