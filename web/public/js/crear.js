/* Asistente «Crear mi web». Lee los tipos de negocio de plantillas/datos.js (WDW) y la
   configuración de la página (WDW_CFG). Guarda el progreso en este navegador. */
{
const C=window.WDW_CFG,W=window.WDW,$=id=>document.getElementById(id);
const B=new URL('../',document.currentScript.src).href; /* raíz de la web, funcione donde funcione */
const esc=W.esc,KINDS=W.KINDS,COLORS=W.COLORS;
const KEY='wdw-crear';
const COLN={teja:'Teja',verde:'Verde',azul:'Azul',lila:'Lila',negro:'Negro'};
let st={paso:1,tipo:'',nombre:'',tag:'',tel:'',dir:'',mail:'',pais:'ES',color:'',plan:'recomendada',dev:innerWidth<700?'movil':'pc'};
try{Object.assign(st,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
const q=new URLSearchParams(location.search);
if(q.get('tipo')&&KINDS[q.get('tipo')]){st.tipo=q.get('tipo');st.color=W.DEFCOLOR[st.tipo]||'teja'}
if(q.get('plan')&&C.planes.some(p=>p.id===q.get('plan')))st.plan=q.get('plan');

/* ---------- paso 1: tipos de negocio ---------- */
function kinds(f){
  const t=(f||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
  const m=k=>!t||(KINDS[k].label+' '+KINDS[k].tag).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').includes(t);
  const html=W.GRUPOS.map(([g,ks])=>{const v=ks.filter(k=>KINDS[k]&&m(k));if(!v.length)return'';
    return `<p class="grp">${esc(g)}</p><div class="kg" role="radiogroup" aria-label="${esc(g)}">${v.map(k=>`<button type="button" class="kc" role="radio" data-k="${k}" aria-checked="${st.tipo===k}"><img src="${B}plantillas/fotos/${k}-1.webp" alt="" loading="lazy" decoding="async"><span>${esc(KINDS[k].label)}</span></button>`).join('')}</div>`}).join('');
  $('kinds').innerHTML=html||'<p class="lead">No lo encontramos. Elige el más parecido o <a href="/en-persona" style="color:var(--ice)">cuéntanoslo en persona</a>.</p>';
}
$('kinds').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;
  const nuevo=b.dataset.k;if(st.tipo!==nuevo){st.tipo=nuevo;st.color=W.DEFCOLOR[nuevo]||'teja'}
  $('kinds').querySelectorAll('[data-k]').forEach(x=>x.setAttribute('aria-checked',x===b));upd();});
$('q').addEventListener('input',e=>kinds(e.target.value));

/* ---------- paso 2: datos ---------- */
$('pais').innerHTML=C.paises.map(p=>`<option value="${p[0]}">${esc(p[1])}</option>`).join('');
const F=['nombre','tag','tel','dir','mail','pais'];
F.forEach(f=>{$(f).addEventListener('input',()=>{st[f]=$(f).value;upd(true)})});
function fillData(){const k=KINDS[st.tipo];F.forEach(f=>{$(f).value=st[f]||''});
  if(k){$('nombre').placeholder=k.nombre;$('tag').placeholder=k.tag;$('tel').placeholder=k.tel;$('dir').placeholder=k.dir;$('mail').placeholder='hola@'+W.slug(st.nombre||k.nombre)+tld().replace(/^\.com\.ar$/,'.com.ar')}}

/* ---------- paso 3: color y vista ---------- */
$('cols').innerHTML=Object.entries(COLORS).map(([k,c])=>`<button type="button" role="radio" data-c="${k}" style="--c:${c[0]};--c2:${c[1]}" aria-label="${COLN[k]||k}"></button>`).join('');
$('cols').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(b){st.color=b.dataset.c;upd()}});
$('dev').addEventListener('click',e=>{const b=e.target.closest('button');if(b){st.dev=b.dataset.d;layout();save();marks()}});

/* ---------- paso 4: planes ---------- */
$('plans').innerHTML=C.planes.map(p=>`<button type="button" class="pc" role="radio" data-p="${p.id}"><b>${esc(p.nombre)}</b><span class="pr">${esc(p.precio)}<small>${esc(p.unidad)}</small><small>+ ${esc(p.entrada)} de entrada</small></span><p>${esc(p.quien)}</p><ul>${p.ventajas.map(v=>`<li>${esc(v)}</li>`).join('')}</ul></button>`).join('');
$('plans').addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(b){st.plan=b.dataset.p;upd()}});

/* ---------- vista previa ---------- */
const pv=$('pv'),vp=$('vp'),box=$('pvBox');let lastSrc='';
const tld=()=>((C.paises.find(p=>p[0]===st.pais)||C.paises[0])[2]);
const nombre=()=>(st.nombre||'').trim()||(KINDS[st.tipo]?KINDS[st.tipo].nombre:'Tu negocio');
const custom=()=>({tag:st.tag,tel:st.tel,dir:st.dir,mail:st.mail});
function src(){const p=new URLSearchParams({tipo:st.tipo||'pelu',color:st.color||'teja',nombre:nombre()});
  Object.entries(custom()).forEach(([k,v])=>{if(v)p.set(k,v)});return `${B}plantillas/${st.plan}.html?${p}`}
function send(){try{pv.contentWindow.postMessage({wdw:{tipo:st.tipo||'pelu',color:st.color||'teja',nombre:nombre(),custom:custom()}},'*')}catch(e){}}
function preview(soft){
  const base=`${B}plantillas/${st.plan}.html`;
  if(!lastSrc.startsWith(base)){lastSrc=src();pv.src=lastSrc}else send();
  $('url').textContent=W.slug(nombre())+tld();
  const p=C.planes.find(x=>x.id===st.plan),k=KINDS[st.tipo];
  $('pvn').innerHTML=k?`${esc(k.label)} · plan <b>${esc(p.nombre)}</b> · ${esc(p.precio)} ${esc(p.unidad)} + ${esc(p.entrada)} de entrada`:'Elige un tipo de negocio para ver tu web';
}
pv.addEventListener('load',send);
function layout(){
  const host=box.parentElement,ph=st.dev==='movil',Wd=host.clientWidth-8,Hh=innerWidth<980?Math.min(520,innerHeight*.55):host.clientHeight-60;
  const iw=ph?390:1280,ih=ph?800:Math.round(1280*Math.max(.56,Math.min(.9,Hh/Wd)));
  const s=Math.min(Wd/iw,Hh/(ih+(ph?0:34)));
  pv.style.width=iw+'px';pv.style.height=ih+'px';pv.style.transform=`scale(${s})`;
  vp.style.width=iw*s+'px';vp.style.height=ih*s+'px';box.style.width=iw*s+(ph?16:0)+'px';box.classList.toggle('phone',ph);
}
new ResizeObserver(layout).observe(box.parentElement);addEventListener('resize',layout);

/* ---------- pasos ---------- */
const N=5;
function can(n){if(n>=2&&!st.tipo)return 1;return 0}
function marks(){
  $('cols').querySelectorAll('[data-c]').forEach(b=>b.setAttribute('aria-checked',b.dataset.c===st.color));
  $('plans').querySelectorAll('[data-p]').forEach(b=>b.setAttribute('aria-checked',b.dataset.p===st.plan));
  $('dev').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.d===st.dev));
}
function go(n,push){
  n=Math.max(1,Math.min(N,n));const blk=can(n);if(blk&&n>blk){n=blk;$('kinds').scrollIntoView({behavior:'smooth'})}
  st.paso=n;save();
  document.querySelectorAll('.st').forEach(s=>s.hidden=+s.dataset.s!==n);
  document.querySelectorAll('#steps li').forEach(li=>{const s=+li.dataset.s;li.classList.toggle('on',s===n);li.classList.toggle('ok',s<n);li.setAttribute('aria-current',s===n?'step':'false')});
  $('prev').disabled=n===1;$('next').hidden=n===N;$('cnt').textContent=`Paso ${n} de ${N}`;
  $('next').textContent=n===4?'Ver mi web lista →':'Siguiente →';
  if(n===2)fillData();
  if(n===5){$('dom').textContent=W.slug(nombre())+tld();const p=new URLSearchParams({plan:st.plan,tipo:st.tipo,nombre:nombre()});$('toEditor').href=B+'editor.html?'+p}
  if(push!==false&&location.hash!=='#paso-'+n)history.pushState(null,'','#paso-'+n);
  document.querySelector('.cw-form').scrollTop=0;if(innerWidth<980&&push!==false)scrollTo({top:0,behavior:'smooth'});
  const h=document.querySelector(`.st[data-s="${n}"] h1`);if(h&&push!==false){h.tabIndex=-1;h.focus({preventScroll:true})}
}
function upd(soft){marks();preview(soft);save()}
$('next').addEventListener('click',()=>go(st.paso+1));
$('prev').addEventListener('click',()=>history.length>1&&location.hash?history.back():go(st.paso-1));
$('steps').addEventListener('click',e=>{const li=e.target.closest('li');if(li)go(+li.dataset.s)});
addEventListener('popstate',()=>{const m=location.hash.match(/paso-(\d)/);go(m?+m[1]:1,false)});

/* ---------- paso 5: enviar ---------- */
$('fin').addEventListener('submit',async e=>{
  e.preventDefault();const err=$('err');err.textContent='';
  const n=$('pNombre').value.trim(),m=$('pMail').value.trim();
  if(!n){err.textContent='Escribe tu nombre.';$('pNombre').focus();return}
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m)){err.textContent='Revisa el correo, parece que falta algo.';$('pMail').focus();return}
  if(!$('ok').checked){err.textContent='Necesitamos que aceptes la política de privacidad.';return}
  const btn=e.target.querySelector('button[type=submit]');btn.disabled=true;btn.textContent='Enviando…';
  const k=KINDS[st.tipo]||{},p=C.planes.find(x=>x.id===st.plan);
  const r=await window.WDW_ENVIAR({asunto:'Nueva web: '+nombre(),contacto:n,correo:m,telefono:$('pTel').value.trim(),
    negocio:nombre(),tipo:k.label,plan:p.nombre+' '+p.entrada+' de entrada + '+p.precio+' '+p.unidad,pago:document.querySelector('input[name=alta]:checked').value,
    pais:st.pais,dominio:W.slug(nombre())+tld(),lema:st.tag,telNegocio:st.tel,direccion:st.dir,correoNegocio:st.mail,color:st.color},C.endpoint,C.correo);
  e.target.hidden=true;const d=$('done');d.hidden=false;
  d.innerHTML=r.ok?`<b>¡Recibido, ${esc(n)}!</b><p>Te escribimos en menos de 24 horas para pedirte tus fotos y textos. En 48 horas tendrás ${esc(W.slug(nombre())+tld())} funcionando.</p>`
    :`<b>Casi listo, ${esc(n)}.</b><p>Se ha abierto tu correo con todo preparado: solo tienes que darle a enviar. Si no se ha abierto, escríbenos a <b>${esc(C.correo)}</b> y dinos «${esc(nombre())}, plan ${esc(p.nombre)}».</p>`;
});

/* ---------- arranque ---------- */
kinds('');fillData();
const m=location.hash.match(/paso-(\d)/);
history.replaceState(null,'','#paso-'+(m?+m[1]:st.tipo?st.paso:1));
go(m?+m[1]:(st.tipo?st.paso:1),false);upd();layout();
}
