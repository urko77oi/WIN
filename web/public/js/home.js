
{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- business kinds and their little pictures ---------- */
const KINDS={
pan:{label:'Panadería',tag:'Pan de masa madre, hecho cada mañana en el barrio.',items:[['Hogaza','3,90 €'],['Croissant','1,60 €'],['Tarta','18 €']],info:[['Horario','7:00 a 14:00'],['Encargos','Por WhatsApp'],['Dónde','Calle Mayor 12']],
pic:'<circle cx="50" cy="96" r="60" fill="#fff" opacity=".15"/><ellipse cx="50" cy="64" rx="34" ry="20" fill="#f3c98b"/><path d="M28 58q8-8 14 0M44 54q8-8 14 0M60 58q6-6 10 2" stroke="#b07a3a" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="50" cy="84" rx="40" ry="5" fill="#000" opacity=".15"/>'},
pelu:{label:'Peluquería',tag:'Cortes, color y peinados con cita en dos toques.',items:[['Corte','15 €'],['Color','35 €'],['Peinado','20 €']],info:[['Cita','Online 24 h'],['Horario','10:00 a 20:00'],['Dónde','Plaza Nueva 3']],
pic:'<circle cx="50" cy="96" r="60" fill="#fff" opacity=".15"/><circle cx="36" cy="64" r="11" fill="none" stroke="#fff" stroke-width="5"/><circle cx="64" cy="64" r="11" fill="none" stroke="#fff" stroke-width="5"/><path d="M42 55L66 22M58 55L34 22" stroke="#fff" stroke-width="5" stroke-linecap="round"/>'},
taller:{label:'Taller',tag:'Revisiones y reparaciones con presupuesto claro.',items:[['ITV','45 €'],['Aceite','59 €'],['Frenos','90 €']],info:[['Presupuesto','Gratis'],['Horario','8:00 a 18:00'],['Dónde','Polígono Sur 7']],
pic:'<circle cx="50" cy="96" r="60" fill="#fff" opacity=".15"/><path d="M24 62h52l-6-16H34z" fill="#fff"/><rect x="18" y="60" width="64" height="14" rx="5" fill="#fff"/><circle cx="32" cy="76" r="8" fill="#222"/><circle cx="68" cy="76" r="8" fill="#222"/><rect x="40" y="48" width="18" height="10" rx="2" fill="#9fd3ff"/>'},
ropa:{label:'Tienda de ropa',tag:'Moda de temporada con envío a casa en 48 h.',items:[['Camisa','29 €'],['Vestido','45 €'],['Bolso','39 €']],info:[['Envío','48 horas'],['Cambios','30 días'],['Pago','Tarjeta']],
pic:'<circle cx="50" cy="96" r="60" fill="#fff" opacity=".15"/><path d="M36 22l14 6 14-6 16 12-8 12-6-4v38H34V42l-6 4-8-12z" fill="#fff"/><path d="M44 24q6 8 12 0" stroke="#999" stroke-width="2" fill="none"/>'},
rest:{label:'Restaurante',tag:'Cocina de mercado. Reserva tu mesa en un momento.',items:[['Menú día','14 €'],['Arroz','16 €'],['Postre','6 €']],info:[['Reservas','Online'],['Horario','13:00 a 23:30'],['Dónde','Paseo del Mar 5']],
pic:'<circle cx="50" cy="96" r="60" fill="#fff" opacity=".15"/><circle cx="50" cy="58" r="26" fill="#fff"/><circle cx="50" cy="58" r="18" fill="none" stroke="#ddd" stroke-width="2"/><path d="M14 36v18M10 36v10q4 6 8 0V36M16 54v24M86 36q-8 6-6 22h6v20" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/>'},
foto:{label:'Fotógrafo',tag:'Bodas, retratos y empresa. Mira mi trabajo.',items:[['Retrato','90 €'],['Boda','900 €'],['Empresa','250 €']],info:[['Sesiones','A domicilio'],['Entrega','7 días'],['Zona','Toda la provincia']],
pic:'<circle cx="50" cy="96" r="60" fill="#fff" opacity=".15"/><rect x="18" y="36" width="64" height="42" rx="7" fill="#fff"/><rect x="36" y="28" width="20" height="10" rx="3" fill="#fff"/><circle cx="50" cy="57" r="14" fill="#222"/><circle cx="50" cy="57" r="8" fill="#555"/><circle cx="46" cy="53" r="3" fill="#fff" opacity=".7"/>'}
};
/* los otros tipos de negocio (plantillas/negocios-extra.js) */
const X=window.WDW_EXTRA||{KINDS:{},GRUPOS:[]};
const ICON=t=>`<circle cx="50" cy="96" r="60" fill="#fff" opacity=".15"/><circle cx="50" cy="56" r="26" fill="#fff"/><text x="50" y="66" text-anchor="middle" font-size="28" font-family="Archivo,Inter,sans-serif" font-weight="800" fill="#999">${esc(t.charAt(0))}</text>`;
Object.entries(X.KINDS).forEach(([k,v])=>{if(KINDS[k])return;
  KINDS[k]={label:v.label,tag:v.tag,items:v.services.slice(0,3).map(s=>[s[0].split(' ').slice(0,2).join(' '),s[2]||'']),
    info:[['Horario',v.hours[0][1].split(' y ')[0]],['Teléfono',v.tel.replace('+34 ','')],['Dónde',v.dir.split(',').pop().trim()]],pic:ICON(v.label)}});
const GRUPOS=X.GRUPOS.length?X.GRUPOS:[['Negocios',Object.keys(KINDS)]];
const COLORS=[['#e4572e','#ffe3d8','Teja','teja'],['#1f8f6a','#d8f3e8','Verde','verde'],['#2d6cdf','#dde8ff','Azul','azul'],['#7b46d1','#ece2ff','Lila','lila'],['#1a1a1a','#ececec','Negro','negro']];
const PLANS=window.WDW.planes.map(p=>({id:p.id,name:p.nombre,price:p.precio,unit:p.unidad,entry:p.entrada,who:p.quien,btn:p.boton,ribbon:p.cinta,cls:p.clase,f:p.incluye,v:p.ventajas}));
const OK='<svg aria-hidden="true"><use href="#ok"/></svg>';

/* a mini website, drawn in HTML so it scales anywhere */
function site(o){
  const k=KINDS[o.kind],shop=o.plan!=='basica',prem=o.plan==='boutique';
  const slug=esc(o.name.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'').slice(0,22)||'tunegocio');
  const nm=esc(o.name.trim()||'Tu negocio');
  return `<div class="bar"><i></i><i></i><i></i><em>${slug}.es</em></div>
<div class="ms${prem?' prem':''}" style="--c:${o.c[0]};--c2:${o.c[1]}">
<div class="ms-nav"><b>${nm}</b><span>Inicio</span><span>${shop?'Tienda':'Servicios'}</span><span>Contacto</span>${shop?'<span class="cart">Cesta 2</span>':''}</div>
<div class="ms-hero"><div><h4>${nm}</h4><p>${esc(k.tag)}</p><span class="go">${shop?'Comprar ahora':'Contactar'}</span></div>
<div class="ms-pic"><img src="plantillas/fotos/${o.kind}-1.webp" alt="" loading="lazy" decoding="async"></div></div>
${shop?`<div class="ms-row">${k.items.map(i=>`<div class="ms-card"><i><img src="plantillas/fotos/${o.kind}-${3+k.items.indexOf(i)}.webp" alt="" loading="lazy" decoding="async"></i><b>${esc(i[0])}<s>${esc(i[1])}</s></b></div>`).join('')}</div>`
:`<div class="ms-info">${k.info.map(i=>`<div><b>${esc(i[0])}</b>${esc(i[1])}</div>`).join('')}</div>`}
${prem?'<div class="ms-seo"><span>SEO en Google</span><span>Estadísticas</span><span>Atención personal</span></div>':''}
</div>`;
}

/* ---------- hero orbiting sites ---------- */
const HERO=[{name:'Panadería Lucía',kind:'pan',c:COLORS[0],plan:'basica'},{name:'Moda Aurora',kind:'ropa',c:COLORS[3],plan:'boutique'},{name:'Taller Ruiz',kind:'taller',c:COLORS[2],plan:'recomendada'}];
document.querySelectorAll('.orbit').forEach(el=>{el.innerHTML=site(HERO[+el.dataset.t])});

/* ---------- builder ---------- */
const st={name:'Panadería Lucía',kind:'pan',c:COLORS[0],plan:'recomendada'};
const fKind=document.getElementById('fKind'),fColor=document.getElementById('fColor'),fPlan=document.getElementById('fPlan'),pv=document.getElementById('pv'),pvNote=document.getElementById('pvNote');
fKind.innerHTML=GRUPOS.map(([g,ks])=>`<optgroup label="${esc(g)}">${ks.filter(k=>KINDS[k]).map(k=>`<option value="${k}">${esc(KINDS[k].label)}</option>`).join('')}</optgroup>`).join('');
fColor.innerHTML=COLORS.map((c,i)=>`<button type="button" class="sw" data-i="${i}" style="--c:${c[0]}" aria-label="${c[2]}"></button>`).join('');
fPlan.innerHTML=PLANS.map(p=>`<button type="button" data-p="${p.id}">${p.name}</button>`).join('');
const pvIf=document.getElementById('pvIf'),vp=document.getElementById('vp'),pvBox=document.getElementById('pvBox');
let dev=innerWidth<600?'movil':'pc',lastPlan='';
document.querySelectorAll('#dev button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.d===dev));
const qs=()=>`?tipo=${st.kind}&color=${st.c[3]}&nombre=${encodeURIComponent(st.name.trim())}`;
function layout(){
  const W=pvBox.parentElement.clientWidth,ph=dev==='movil';
  const iw=ph?390:1280,ih=ph?780:860,s=ph?Math.min(1,Math.min(W-20,420)/iw,560/ih):W/iw;
  pvIf.style.width=iw+'px';pvIf.style.height=ih+'px';pvIf.style.transform=`scale(${s})`;
  vp.style.width=(iw*s)+'px';vp.style.height=(ih*s)+'px';pvBox.classList.toggle('phone',ph);
}
const send=()=>{try{pvIf.contentWindow.postMessage({wdw:{nombre:st.name,tipo:st.kind,color:st.c[3]}},'*')}catch(e){}};
pvIf.addEventListener('load',send);
document.getElementById('dev').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;dev=b.dataset.d;document.querySelectorAll('#dev button').forEach(x=>x.setAttribute('aria-pressed',x===b));layout()});
new ResizeObserver(layout).observe(pvBox.parentElement);
/* the same business with each plan, side by side */
const cmp3=document.getElementById('cmp3');
cmp3.innerHTML=PLANS.map(p=>`<figure class="c3" data-p="${p.id}"><header><b>${p.name}</b><span><strong>${p.price}</strong> ${p.unit} + ${p.entry} de entrada</span></header>
<div class="frame"><div class="bar"><i></i><i></i><i></i><em class="cu">tunegocio.es</em></div><div class="vp"><iframe title="Web de ejemplo con el plan ${p.name}" data-p="${p.id}"></iframe></div></div>
<ul>${p.v.map(x=>`<li>${OK}${x}</li>`).join('')}</ul>
<div class="acts"><button class="btn ${p.id==='boutique'?'btn-main':'btn-ghost'}" type="button" data-pick="${p.id}">Elegir ${p.name}</button><a class="btn btn-ghost" data-open="${p.id}" href="plantillas/${p.id}.html">Abrir en grande</a></div></figure>`).join('');
const cIfs=[...cmp3.querySelectorAll('iframe')];
let cmpLoaded=false;
function cmpLayout(){cmp3.querySelectorAll('.c3').forEach(f=>{const vp=f.querySelector('.vp'),fr=f.querySelector('iframe'),W=f.clientWidth-32,ph=innerWidth<700,iw=ph?390:1280,ih=ph?720:1500,s=W/iw;
  fr.style.width=iw+'px';fr.style.height=ih+'px';fr.style.transform=`scale(${s})`;vp.style.width=W+'px';vp.style.height=Math.min(ih*s,ph?520:560)+'px'})}
function cmpSync(){
  if(!cmpLoaded)return;
  const msg={wdw:{nombre:st.name,tipo:st.kind,color:st.c[3]}};
  cIfs.forEach(f=>{try{f.contentWindow.postMessage(msg,'*')}catch(e){}});
  cmp3.querySelectorAll('[data-open]').forEach(a=>a.href=`plantillas/${a.dataset.open}.html`+qs());
  const u=(st.name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'')||'tunegocio')+'.es';cmp3.querySelectorAll('.cu').forEach(e=>e.textContent=u);
  cmp3.querySelectorAll('.c3').forEach(f=>f.classList.toggle('on',f.dataset.p===st.plan));
  document.getElementById('cmpName').textContent=st.name.trim()||'tu negocio';
}
cIfs.forEach(f=>f.addEventListener('load',()=>{try{f.contentWindow.postMessage({wdw:{nombre:st.name,tipo:st.kind,color:st.c[3]}},'*')}catch(e){}}));
new IntersectionObserver((es,io)=>{if(es[0].isIntersecting&&!cmpLoaded){cmpLoaded=true;cIfs.forEach(f=>f.src=`plantillas/${f.dataset.p}.html`+qs());cmpSync();io.disconnect()}},{rootMargin:'600px'}).observe(cmp3);
cmp3.addEventListener('click',e=>{const b=e.target.closest('[data-pick]');if(b){st.plan=b.dataset.pick;render();document.getElementById('prueba').scrollIntoView({behavior:'smooth'})}});
const cro=new ResizeObserver(cmpLayout);cro.observe(cmp3);
function render(){
  if(st.plan!==lastPlan){lastPlan=st.plan;pvIf.src=`plantillas/${st.plan}.html`+qs()}else send();
  document.getElementById('pvOpen').href=`plantillas/${st.plan}.html`+qs();
  cmpSync();
  document.getElementById('pvUrl').textContent=(st.name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'')||'tunegocio')+'.es';
  fKind.value=st.kind;
  fColor.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',COLORS[b.dataset.i]===st.c));
  fPlan.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===st.plan));
  const p=PLANS.find(x=>x.id===st.plan);
  pvNote.innerHTML=`Plan <b>${p.name}</b> · <b>${p.price}</b> ${p.unit} + ${p.entry} de entrada`;
  document.getElementById('pvInc').innerHTML=p.f.slice(0,5).map(x=>`<li>${OK}${x.replace(/^\+ /,'')}</li>`).join('');
}
document.getElementById('fName').addEventListener('input',e=>{st.name=e.target.value;render()});
fKind.addEventListener('change',()=>{st.kind=fKind.value;if(window.WDW_EXTRA&&X.COLOR[st.kind]){const c=COLORS.find(c=>c[3]===X.COLOR[st.kind]);if(c)st.c=c}render()});
fColor.addEventListener('click',e=>{const b=e.target.closest('button');if(b){st.c=COLORS[b.dataset.i];render()}});
fPlan.addEventListener('click',e=>{const b=e.target.closest('button');if(b){st.plan=b.dataset.p;render()}});
render();

/* ---------- featured templates carousel ---------- */
const TPL=[
{name:'Horno de Lucía',kind:'pan',c:COLORS[0],plan:'basica',d:'Para panaderías y obradores que quieren contar su historia y recibir encargos.',f:['Horario y ubicación con mapa','Botón de encargo por WhatsApp','Galería de productos del día']},
{name:'Moda Aurora',kind:'ropa',c:COLORS[3],plan:'boutique',d:'Tienda de moda con escaparate animado, pensada para vender y salir en Google.',f:['Catálogo con tallas y colores','Pago con tarjeta y envíos','Optimizada para Google']},
{name:'Taller Ruiz',kind:'taller',c:COLORS[2],plan:'recomendada',d:'Para talleres que venden revisiones y piezas, y dan presupuesto online.',f:['Servicios con precio cerrado','Reserva de cita','Venta de recambios']},
{name:'Casa Marea',kind:'rest',c:COLORS[1],plan:'recomendada',d:'Restaurantes con carta siempre al día, reservas y comida para llevar.',f:['Carta editable desde el móvil','Reservas de mesa','Pedidos para recoger']},
{name:'Estudio Corte',kind:'pelu',c:COLORS[4],plan:'basica',d:'Peluquerías y centros de estética con citas y lista de precios.',f:['Lista de servicios y precios','Cita con un toque','Enlace a Instagram']},
{name:'Luz Norte Foto',kind:'foto',c:COLORS[2],plan:'boutique',d:'Portafolio a pantalla completa para fotógrafos, con venta de sesiones.',f:['Galerías a pantalla completa','Venta de sesiones y bonos','Diseño a medida']}
];
const featPv=document.getElementById('featPv'),thumbs=document.getElementById('thumbs');
thumbs.innerHTML=TPL.map((t,i)=>`<button type="button" role="tab" data-i="${i}" aria-label="${esc(t.name)}">${site(t)}</button>`).join('');
let cur=0,timer;
function show(i){
  cur=i;const t=TPL[i],p=PLANS.find(x=>x.id===t.plan);
  featPv.style.opacity=0;
  setTimeout(()=>{featPv.innerHTML=site(t);featPv.style.opacity=1},reduce?0:180);
  document.getElementById('featName').textContent=t.name;
  document.getElementById('featDesc').textContent=t.d;
  const fp=document.getElementById('featPlan');fp.textContent='Plan '+p.name;fp.style.color=t.plan==='boutique'?'var(--acc)':t.plan==='recomendada'?'var(--ice)':'var(--ink)';
  document.getElementById('featGo').href=`plantillas/${t.plan}.html?tipo=${t.kind}&color=${t.c[3]}&nombre=${encodeURIComponent(t.name)}`;
  document.getElementById('featList').innerHTML=t.f.map(x=>`<li>${OK}${esc(x)}</li>`).join('');
  thumbs.querySelectorAll('button').forEach((b,j)=>{b.setAttribute('aria-current',j===i);b.classList.remove('run');if(j===i&&!reduce){void b.offsetWidth;b.classList.add('run')}});
}
function auto(){clearInterval(timer);if(!reduce)timer=setInterval(()=>show((cur+1)%TPL.length),7000)}
thumbs.addEventListener('click',e=>{const b=e.target.closest('button');if(b){show(+b.dataset.i);auto()}});
show(0);auto();

/* ---------- plans + comparison ---------- */
document.getElementById('plans').innerHTML=PLANS.map(p=>`<article class="plan-card ${p.cls||''}">
${p.ribbon?`<span class="ribbon">${p.ribbon}</span>`:''}
<h3 style="font-size:28px">${p.name}</h3><p class="who">${p.who}</p>
<div class="price"><b>${p.price}</b><span>${p.unit}</span></div><p class="entry">+ ${p.entry} de entrada (pago único)</p>
<ul>${p.f.map(x=>`<li class="${x[0]==='+'?'plus':''}">${OK}${x.replace(/^\+ /,'')}</li>`).join('')}</ul>
<a class="btn ${p.btn}" href="#prueba" data-pick="${p.id}">Elegir ${p.name}</a><a class="see" href="plantillas/${p.id}.html">Ver su plantilla de ejemplo</a></article>`).join('');
const CMP=window.WDW.comparativa;
const cell=v=>v===1?`<td class="y">${OK}<span hidden>Sí</span></td>`:v===0?`<td class="no"><svg aria-label="No"><use href="#no"/></svg></td>`:`<td>${v}</td>`;
document.querySelector('#cmp tbody').innerHTML=CMP.map(r=>`<tr><td>${r[0]}</td>${r.slice(1).map(cell).join('')}</tr>`).join('');

document.getElementById('plans').addEventListener('click',e=>{const b=e.target.closest('[data-pick]');if(b){st.plan=b.dataset.pick;render()}});
/* ---------- nav ---------- */
const nav=document.getElementById('nav');
const onScroll=()=>nav.classList.toggle('solid',scrollY>40);
addEventListener('scroll',onScroll,{passive:true});onScroll();

/* ---------- starfield ---------- */
const sky=document.getElementById('sky'),sx=sky.getContext('2d');
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const STARS=Array.from({length:260},()=>({x:rnd(),y:rnd(),r:rnd()*1.3+.2,a:rnd()*.7+.2,t:rnd()*6}));
function drawSky(time){
  const w=sky.clientWidth,h=sky.clientHeight,d=devicePixelRatio||1;
  if(sky.width!==w*d||sky.height!==h*d){sky.width=w*d;sky.height=h*d}
  sx.setTransform(d,0,0,d,0,0);sx.clearRect(0,0,w,h);
  for(const s of STARS){sx.globalAlpha=s.a*(.65+.35*Math.sin(time/900+s.t));sx.fillStyle='#dfe8ff';sx.beginPath();sx.arc(s.x*w,s.y*h,s.r,0,7);sx.fill()}
  sx.globalAlpha=1;
}

/* ---------- globe: a web of webs ---------- */
const gl=document.getElementById('globe'),gx=gl.getContext('2d');
const N=180,P=[];
for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),th=i*2.399963;P.push([Math.cos(th)*r,y,Math.sin(th)*r])}
const E=[];
for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){const dx=P[i][0]-P[j][0],dy=P[i][1]-P[j][1],dz=P[i][2]-P[j][2];if(dx*dx+dy*dy+dz*dz<.075)E.push([i,j])}
const HOT=[3,41,77,102,139,166];
function drawGlobe(time){
  const w=gl.clientWidth,h=gl.clientHeight,d=devicePixelRatio||1;
  if(!w)return;
  if(gl.width!==w*d||gl.height!==h*d){gl.width=w*d;gl.height=h*d}
  gx.setTransform(d,0,0,d,0,0);gx.clearRect(0,0,w,h);
  const cx=w/2,cy=h/2,R=Math.min(w,h)*.36,a=time/14000,tilt=.38;
  const ca=Math.cos(a),sa=Math.sin(a),ct=Math.cos(tilt),stl=Math.sin(tilt);
  const Q=P.map(p=>{const x=p[0]*ca-p[2]*sa,z=p[0]*sa+p[2]*ca,y=p[1]*ct-z*stl,z2=p[1]*stl+z*ct;return[cx+x*R,cy+y*R,z2]});
  const g=gx.createRadialGradient(cx-R*.3,cy-R*.35,R*.1,cx,cy,R*1.25);
  g.addColorStop(0,'rgba(60,110,220,.35)');g.addColorStop(.7,'rgba(14,30,80,.25)');g.addColorStop(1,'rgba(4,6,13,0)');
  gx.fillStyle=g;gx.beginPath();gx.arc(cx,cy,R*1.25,0,7);gx.fill();
  gx.lineWidth=1;
  for(const [i,j] of E){const z=(Q[i][2]+Q[j][2])/2;gx.strokeStyle=`rgba(124,196,255,${.05+.3*Math.max(0,z+.2)})`;gx.beginPath();gx.moveTo(Q[i][0],Q[i][1]);gx.lineTo(Q[j][0],Q[j][1]);gx.stroke()}
  for(let i=0;i<N;i++){const q=Q[i],f=Math.max(0,q[2]+.4);gx.fillStyle=`rgba(230,240,255,${.15+.75*f/1.4})`;gx.beginPath();gx.arc(q[0],q[1],.8+1.6*f/1.4,0,7);gx.fill()}
  HOT.forEach((k,n)=>{const q=Q[k];if(q[2]<-.1)return;const pulse=(time/1600+n*.4)%1;
    gx.strokeStyle=`rgba(255,77,46,${(1-pulse)*.8})`;gx.lineWidth=2;gx.beginPath();gx.arc(q[0],q[1],4+pulse*18,0,7);gx.stroke();
    gx.fillStyle='#ff4d2e';gx.beginPath();gx.arc(q[0],q[1],4.5,0,7);gx.fill()});
  gx.strokeStyle='rgba(124,196,255,.22)';gx.lineWidth=1.2;gx.beginPath();gx.ellipse(cx,cy,R*1.42,R*.42,-.3,0,7);gx.stroke();
  const oa=time/5000;gx.fillStyle='#7cc4ff';gx.beginPath();gx.arc(cx+Math.cos(oa)*R*1.42*Math.cos(-.3)-Math.sin(oa)*R*.42*Math.sin(-.3),cy+Math.cos(oa)*R*1.42*Math.sin(-.3)+Math.sin(oa)*R*.42*Math.cos(-.3),4,0,7);gx.fill();
}
let vis=true;
new IntersectionObserver(es=>{vis=es[0].isIntersecting}).observe(document.querySelector('.hero'));
function loop(t){if(vis){drawSky(t);drawGlobe(t)}if(!reduce)requestAnimationFrame(loop)}
requestAnimationFrame(loop);
const ro=new ResizeObserver(()=>{const t=performance.now();drawSky(t);drawGlobe(t)});ro.observe(gl);ro.observe(sky);
}

/* ---------- Boutique: la misma web decorada por fechas ---------- */
(function(){
  const ifr=document.getElementById('seasonIf'),chips=document.getElementById('seasonChips');
  if(!ifr||!chips)return;
  const vp=ifr.parentElement;
  function fit(){const W=vp.clientWidth,ph=innerWidth<700,iw=ph?390:1280,s=W/iw;ifr.style.width=iw+'px';ifr.style.height=(ph?760:1400)+'px';ifr.style.transform=`scale(${s})`;vp.style.height=Math.min((ph?760:1400)*s,ph?560:520)+'px'}
  new ResizeObserver(fit).observe(vp);
  new IntersectionObserver((es,io)=>{if(es[0].isIntersecting){ifr.src=ifr.dataset.src;io.disconnect()}},{rootMargin:'300px'}).observe(vp);
  chips.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    chips.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
    const u=ifr.dataset.src.replace(/temporada=[a-z]+/,'temporada='+b.dataset.t);ifr.dataset.src=u;
    try{ifr.contentWindow.postMessage({wdwTemporada:b.dataset.t},'*')}catch(_){ifr.src=u}
  });
})();
