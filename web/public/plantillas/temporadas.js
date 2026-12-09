/* Plan Boutique: la web se decora sola por fechas señaladas.
   - Elige la temporada por la fecha de hoy (hora de España).
   - Se puede forzar con ?temporada=navidad|reyes|rebajas|sanvalentin|santjordi|madre|verano|halloween|blackfriday|ninguna
     o con un mensaje {wdwTemporada:'santjordi'} desde la página que la muestra.
   - Cambia el color de la marca, añade un aviso con la oferta de la temporada, una guirnalda arriba
     y una lluvia suave de copos, rosas, corazones... Respeta "reducir movimiento".
   - En la web real, el cliente puede apagarla o cambiar el texto de la oferta desde su panel
     (se guarda en localStorage 'wdw-temporada' en esta demo). */
(function(){
'use strict';
const T={
  navidad:{n:'Navidad',e:['❄','❅','❆','✦'],c:['#c8102e','#ffe1e5','#5c0612'],g:'luces',
    t:'Especial Navidad',m:'Regala una tarjeta regalo y llévate un 10 % extra.',b:'Ver tarjetas regalo'},
  reyes:{n:'Reyes',e:['👑','⭐','✨'],c:['#c9971c','#fff3d1','#5a4208'],g:'estrellas',
    t:'Noche de Reyes',m:'¿Aún te falta un regalo? Tarjeta regalo al momento, por correo.',b:'Regalar ahora'},
  rebajas:{n:'Rebajas',e:['%','🏷️','✦'],c:['#ff3b30','#ffe3e1','#6b0f0a'],g:'banderines',
    t:'Rebajas',m:'Hasta un 30 % en productos seleccionados, mientras haya existencias.',b:'Ver rebajas'},
  sanvalentin:{n:'San Valentín',e:['❤','💕','♥'],c:['#e0245e','#ffe0ea','#5e0a26'],g:'corazones',
    t:'San Valentín',m:'Plan para dos y detalles para regalar. Reserva con tiempo.',b:'Reservar para dos'},
  santjordi:{n:'Sant Jordi',e:['🌹','🌹','📖'],c:['#d7263d','#ffe2e6','#5a0b16'],g:'rosas',
    t:'Feliç Sant Jordi',m:'Una rosa de regalo con cada compra el 23 d’abril.',b:'Descobreix-ho'},
  madre:{n:'Día de la Madre',e:['🌸','💐','🌷'],c:['#e46aa0','#ffe6f1','#5c1838'],g:'flores',
    t:'Día de la Madre',m:'El regalo que de verdad le hará ilusión: tarjeta regalo o tratamiento.',b:'Elegir regalo'},
  verano:{n:'Verano',e:['☀','🌴','🍉'],c:['#f59e0b','#fff1d6','#5e3a02'],g:'sol',
    t:'Horario de verano',m:'Abrimos también en agosto. Mira el horario y reserva sin esperas.',b:'Ver horario'},
  halloween:{n:'Halloween',e:['🎃','🦇','🕸'],c:['#ff7518','#ffe6d4','#3d1a00'],g:'calabazas',
    t:'Halloween',m:'Semana de miedo: sorpresas para los peques y descuentos de terror.',b:'Ver sorpresas'},
  blackfriday:{n:'Black Friday',e:['⚡','%','★'],c:['#ffd400','#fff8cc','#111111'],g:'rayos',
    t:'Black Friday',m:'Solo esta semana: los mejores precios del año.',b:'Ver ofertas'}
};
window.WDW_TEMPORADAS=T;

/* ---------- qué temporada toca hoy ---------- */
function madrid(){const s=new Date().toLocaleString('en-US',{timeZone:'Europe/Madrid'});return new Date(s)}
function nth(y,m,dow,n){const d=new Date(y,m,1);let c=0;for(;;){if(d.getDay()===dow&&++c===n)return d;d.setDate(d.getDate()+1)}}
function hoy(d){
  d=d||madrid();const y=d.getFullYear(),m=d.getMonth()+1,day=d.getDate(),md=m*100+day;
  const bf=nth(y,10,4,4);bf.setDate(bf.getDate()+1);           // viernes tras el 4.º jueves de noviembre
  const bfIni=new Date(bf);bfIni.setDate(bf.getDate()-4);const bfFin=new Date(bf);bfFin.setDate(bf.getDate()+3);
  const madreD=nth(y,4,0,1);                                    // primer domingo de mayo (España)
  const t=new Date(y,m-1,day);
  if(t>=bfIni&&t<=bfFin)return'blackfriday';
  if(md>=102&&md<=106)return'reyes';
  if(md>=1201||md<=101)return'navidad';
  if(md>=107&&md<=131)return'rebajas';
  if(md>=201&&md<=214)return'sanvalentin';
  if(md>=415&&md<=423)return'santjordi';
  if(md>=424&&t<=madreD)return'madre';
  if(md>=701&&md<=715)return'rebajas';
  if(md>=621&&md<=831)return'verano';
  if(md>=1024&&md<=1031)return'halloween';
  return null;
}
window.WDW_TEMPORADA_HOY=hoy;

/* ---------- estilos ---------- */
const css=document.createElement('style');
css.textContent=Object.entries(T).map(([k,v])=>`html[data-temporada=${k}]{--c:${v.c[0]}!important;--c2:${v.c[1]}!important;--c3:${v.c[2]}!important;--tc:${v.c[0]}}`).join('')+`
.tmp-layer{position:fixed;inset:0;pointer-events:none;z-index:40}
.tmp-garl{position:fixed;left:0;right:0;top:0;height:46px;pointer-events:none;z-index:41}
.tmp-garl svg{width:100%;height:100%;display:block}
.tmp-garl .bulb{animation:tmpBlink 1.6s ease-in-out infinite}
@keyframes tmpBlink{50%{opacity:.25}}
.tmp-pill{position:fixed;left:16px;bottom:16px;z-index:45;display:flex;align-items:center;gap:14px;max-width:min(520px,calc(100% - 32px));
  background:rgba(12,12,16,.86);color:#fff;backdrop-filter:blur(10px);border:1px solid color-mix(in srgb,var(--tc) 60%,transparent);
  border-radius:20px;padding:12px 12px 12px 16px;box-shadow:0 20px 50px -16px color-mix(in srgb,var(--tc) 70%,transparent);
  font:500 14px/1.35 Inter,system-ui,sans-serif;transform:translateY(140%);transition:transform .6s cubic-bezier(.2,.8,.2,1)}
.tmp-pill.on{transform:none}
.tmp-pill .ic{font-size:28px;line-height:1;flex:none;animation:tmpBob 2.4s ease-in-out infinite}
@keyframes tmpBob{50%{transform:translateY(-4px) rotate(-6deg)}}
.tmp-pill b{display:block;font-size:15px;color:var(--tc)}
.tmp-pill a{flex:none;background:var(--tc);color:#fff;text-decoration:none;font-weight:700;border-radius:12px;padding:10px 14px;white-space:nowrap}
html[data-temporada=blackfriday] .tmp-pill a{color:#111}
.tmp-pill .x{background:none;border:0;color:#fff;opacity:.6;cursor:pointer;font-size:16px;padding:4px;flex:none}
@media(max-width:600px){.tmp-pill{left:10px;right:10px;bottom:10px;max-width:none;gap:10px;padding:8px 8px 8px 12px;font-size:12.5px;border-radius:16px}.tmp-pill .ic{font-size:20px}.tmp-pill b{font-size:13px}.tmp-pill a{padding:8px 10px;font-size:12.5px}.tmp-pill span:nth-child(2){display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}}
@media(prefers-reduced-motion:reduce){.tmp-garl .bulb,.tmp-pill .ic{animation:none}}`;
document.head.appendChild(css);

/* ---------- guirnalda superior ---------- */
function garland(k){
  const v=T[k],W=1200,n=24;let s='';
  const ys=i=>14+Math.sin(i/n*Math.PI*6)*7;
  s+=`<path d="M0 ${ys(0)}${Array.from({length:n+1},(_,i)=>` L${i*W/n} ${ys(i)}`).join('')}" fill="none" stroke="${v.c[2]}" stroke-opacity=".55" stroke-width="2"/>`;
  for(let i=0;i<n;i++){const x=i*W/n+W/n/2,y=ys(i+.5)+8,col=i%3===0?v.c[0]:i%3===1?'#ffd36b':'#ffffff',d=(i%5)*.3;
    if(v.g==='luces'||v.g==='estrellas'||v.g==='rayos')s+=`<circle class="bulb" style="animation-delay:${d}s" cx="${x}" cy="${y}" r="5" fill="${col}"/>`;
    else if(v.g==='banderines'||v.g==='calabazas'||v.g==='sol')s+=`<path d="M${x-14} ${y-8}L${x+14} ${y-8}L${x} ${y+12}z" fill="${col===('#ffffff')?v.c[1]:col}" opacity=".9"/>`;
    else s+=`<text x="${x}" y="${y+6}" font-size="16" text-anchor="middle">${v.e[i%v.e.length]}</text>`;}
  return `<svg viewBox="0 0 ${W} 46" preserveAspectRatio="none" aria-hidden="true">${s}</svg>`;
}

/* ---------- lluvia de copos, rosas... ---------- */
let raf=0,cv=null;
function rain(k){
  cancelAnimationFrame(raf);if(cv)cv.remove();cv=null;if(!k)return;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  cv=document.createElement('canvas');cv.className='tmp-layer';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);
  const x=cv.getContext('2d'),v=T[k],dpr=Math.min(2,devicePixelRatio||1);let W,H;
  function size(){W=cv.width=innerWidth*dpr;H=cv.height=innerHeight*dpr;cv.style.width=innerWidth+'px';cv.style.height=innerHeight+'px'}
  size();addEventListener('resize',size);
  const N=reduce?8:Math.round(Math.min(38,Math.max(12,innerWidth/34)));
  const P=Array.from({length:N},()=>({x:Math.random(),y:Math.random(),s:.6+Math.random()*.9,v:.25+Math.random()*.6,w:Math.random()*6.28,r:Math.random()*6.28,e:v.e[Math.floor(Math.random()*v.e.length)]}));
  function draw(){
    x.clearRect(0,0,W,H);
    for(const p of P){
      if(!reduce){p.y+=p.v*.0016*p.s*1.4;p.w+=.02;p.r+=.01;if(p.y>1.05){p.y=-.05;p.x=Math.random()}}
      const px=(p.x+Math.sin(p.w)*.015)*W,py=p.y*H,fs=(innerWidth<600?10+p.s*8:14+p.s*12)*dpr;
      x.save();x.translate(px,py);x.rotate(Math.sin(p.r)*.6);x.globalAlpha=.5+p.s*.3;
      x.font=`${fs}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;x.textAlign='center';
      x.fillStyle=k==='navidad'?'#ffffff':v.c[0];x.fillText(p.e,0,0);x.restore();
    }
    if(!reduce)raf=requestAnimationFrame(draw);
  }
  draw();
}

/* ---------- aviso con la oferta ---------- */
function pill(k){
  let el=document.getElementById('tmpPill');if(el)el.remove();
  if(!k)return;const v=T[k],cfg=leer();
  el=document.createElement('aside');el.id='tmpPill';el.className='tmp-pill';el.setAttribute('aria-label','Oferta de '+v.n);
  el.innerHTML=`<span class="ic" aria-hidden="true">${v.e[0]}</span><span><b>${esc(cfg.titulo||v.t)}</b>${esc(cfg.texto||v.m)}</span><a href="#reservar">${esc(v.b)}</a><button class="x" type="button" aria-label="Cerrar aviso">✕</button>`;
  el.querySelector('.x').onclick=()=>el.classList.remove('on');
  document.body.appendChild(el);setTimeout(()=>el.classList.add('on'),900);
}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function leer(){try{return JSON.parse(localStorage.getItem('wdw-temporada')||'{}')||{}}catch(e){return{}}}

/* ---------- aplicar ---------- */
function aplicar(k){
  if(k&&!T[k])k=null;
  const h=document.documentElement;
  if(k)h.dataset.temporada=k;else delete h.dataset.temporada;
  let g=document.getElementById('tmpGarl');if(g)g.remove();
  if(k){g=document.createElement('div');g.id='tmpGarl';g.className='tmp-garl';g.innerHTML=garland(k);document.body.appendChild(g)}
  rain(k);pill(k);
  document.dispatchEvent(new CustomEvent('wdw:temporada',{detail:k}));
}
window.WDW_APLICAR_TEMPORADA=aplicar;

const q=new URLSearchParams(location.search).get('temporada'),cfg=leer();
let k=q||(cfg.apagada?null:(cfg.forzar||hoy()));
if(k==='ninguna')k=null;
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>aplicar(k));else aplicar(k);
addEventListener('message',e=>{if(e.data&&'wdwTemporada' in e.data)aplicar(e.data.wdwTemporada==='ninguna'?null:e.data.wdwTemporada)});
})();
