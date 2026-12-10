/* Idiomas: castellano (original), català y English.
   Traduce el texto de la página buscando cada frase en el diccionario D (clave: el texto en castellano).
   Las claves con {x} valen para frases con datos dentro (precios, nombres). También traduce lo que se
   pinta después (pasos del asistente, mensajes), porque vigila los cambios de la página.
   Idioma: ?lang=ca|es|en, si no el último elegido, si no el del navegador (fuera de es/ca → inglés). */
(function(){
var D=[
/* navegación y pie */
['Básica','Bàsica','Basic'],['Recomendada','Recomanada','Recommended'],['Boutique','Boutique','Boutique'],['Preguntas','Preguntes','FAQ'],
['Ver mi web gratis','Veure la meva web gratis','See my site free'],['Crear mi web','Crear la meva web','Build my site'],['En persona','En persona','In person'],
['Aviso legal','Avís legal','Legal notice'],['Privacidad','Privacitat','Privacy'],['Cookies','Galetes','Cookies'],['Condiciones','Condicions','Terms'],['Volver','Tornar','Back'],
/* asistente */
['Pasos','Passos','Steps'],['Negocio','Negoci','Business'],['Tus datos','Les teves dades','Your details'],['Estilo','Estil','Style'],['Plan','Pla','Plan'],['¡Lista!','Llesta!','Done!'],
['¿A qué se dedica tu negocio?','A què es dedica el teu negoci?','What does your business do?'],
['Elige el que más se parezca. Verás una web de ejemplo al momento, y luego la cambias a tu gusto.','Tria el que s\'hi assembli més. Veuràs una web d\'exemple a l\'instant, i després la canvies al teu gust.','Pick the closest one. You will see a sample site right away, then change it however you like.'],
['Busca: peluquería, dentista, hotel…','Cerca: perruqueria, dentista, hotel…','Search: hairdresser, dentist, hotel…'],['Buscar tipo de negocio','Cercar tipus de negoci','Search business type'],
['Cuéntanos de tu negocio','Explica\'ns el teu negoci','Tell us about your business'],
['Solo el nombre es obligatorio. Lo demás lo puedes cambiar cuando quieras.','Només el nom és obligatori. La resta la pots canviar quan vulguis.','Only the name is required. You can change everything else any time.'],
['Nombre del negocio','Nom del negoci','Business name'],['Frase corta que te describa','Frase curta que et descrigui','Short line that describes you'],['País','País','Country'],['Teléfono','Telèfon','Phone'],['Dirección','Adreça','Address'],['Correo del negocio','Correu del negoci','Business email'],
['Elige tus colores','Tria els teus colors','Pick your colours'],['Los de tu logo o tu local. Mira cómo cambia tu web al lado.','Els del teu logo o del teu local. Mira com canvia la web al costat.','The ones from your logo or your shop. Watch your site change alongside.'],
['Color','Color','Colour'],['Míralo en','Mira-ho en','View on'],['Ver en','Veure en','View on'],['Ordenador','Ordinador','Computer'],['Móvil','Mòbil','Phone'],
['Elige tu plan','Tria el teu pla','Choose your plan'],['Todos incluyen diseño, dominio, alojamiento y cambios. Puedes subir de plan cuando quieras.','Tots inclouen disseny, domini, allotjament i canvis. Pots pujar de pla quan vulguis.','All include design, domain, hosting and changes. You can upgrade any time.'],

['¡Tu web está lista para salir!','La teva web està llesta per sortir!','Your site is ready to go live!'],
['Así quedaría su dirección:','Així quedaria la seva adreça:','Its address would be:'],
['. Déjanos tus datos y la publicamos por ti en 48 horas, con tus fotos y textos.','. Deixa\'ns les teves dades i la publiquem per tu en 48 hores, amb les teves fotos i textos.','. Leave your details and we will publish it for you within 48 hours, with your own photos and text.'],
['Tu nombre','El teu nom','Your name'],['Correo','Correu','Email'],['Teléfono o WhatsApp','Telèfon o WhatsApp','Phone or WhatsApp'],['¿Cómo quieres empezar?','Com vols començar?','How would you like to start?'],

['He leído la','He llegit la','I have read the'],['política de privacidad','política de privacitat','privacy policy'],
['y acepto que me contactéis para preparar mi web.','i accepto que em contacteu per preparar la meva web.','and agree to be contacted to prepare my site.'],
['Quiero publicar mi web','Vull publicar la meva web','Publish my site'],['Prefiero cambiarla yo en el editor','Prefereixo canviar-la jo a l\'editor','I would rather edit it myself'],['Prefiero que vengáis a verme','Prefereixo que vingueu a veure\'m','I would rather you came to see me'],
['← Atrás','← Enrere','← Back'],['Siguiente →','Següent →','Next →'],['Ver mi web lista →','Veure la meva web llesta →','See my site →'],['Paso {a} de {b}','Pas {a} de {b}','Step {a} of {b}'],
['Vista previa de tu web','Vista prèvia de la teva web','Preview of your site'],['Elige un tipo de negocio para ver tu web','Tria un tipus de negoci per veure la teva web','Pick a business type to see your site'],
['{a} · plan','{a} · pla','{a} · plan'],['/ mes + IVA','/ mes + IVA','/ month + VAT'],['{a} / mes + IVA','{a} / mes + IVA','{a} / month + VAT'],[' · {a} / mes + IVA',' · {a} / mes + IVA',' · {a} / month + VAT'],
['No lo encontramos. Elige el más parecido o','No el trobem. Tria el més semblant o','We could not find it. Pick the closest one or'],['cuéntanoslo en persona','explica\'ns-ho en persona','tell us in person'],
['Escribe tu nombre.','Escriu el teu nom.','Please type your name.'],['Revisa el correo, parece que falta algo.','Revisa el correu, sembla que hi falta alguna cosa.','Check your email, something seems to be missing.'],
['Necesitamos que aceptes la política de privacidad.','Cal que acceptis la política de privacitat.','Please accept the privacy policy.'],['Enviando…','Enviant…','Sending…'],
['¡Recibido, {a}!','Rebut, {a}!','Got it, {a}!'],['Casi listo, {a}.','Gairebé llest, {a}.','Almost done, {a}.'],
['Te escribimos en menos de 24 horas para pedirte tus fotos y textos. En 48 horas tendrás {a} funcionando.','T\'escrivim en menys de 24 hores per demanar-te les fotos i els textos. En 48 hores tindràs {a} funcionant.','We will write within 24 hours to ask for your photos and text. In 48 hours {a} will be live.'],
['Se ha abierto tu correo con todo preparado: solo tienes que darle a enviar. Si no se ha abierto, escríbenos a','S\'ha obert el teu correu amb tot preparat: només has de prémer enviar. Si no s\'ha obert, escriu-nos a','Your email app has opened with everything ready: just press send. If it did not open, write to'],
/* planes */



['Web de presentación','Web de presentació','Showcase website'],
['Precios sin IVA. La entrada se paga la mitad al aceptar y la mitad al publicar. Cuota con permanencia de {a} meses.','Preus sense IVA. L\'entrada es paga la meitat en acceptar i la meitat en publicar. Quota amb permanència de {a} mesos.','Prices exclude VAT. Half the setup fee on signing and half on launch. Monthly fee with a {a}-month minimum term.'],
['¿Cómo quieres pagar la cuota?','Com vols pagar la quota?','How would you like to pay the monthly fee?'],['Cada mes','Cada mes','Monthly'],['El año por adelantado: 12 meses al precio de 11','L\'any per avançat: 12 mesos al preu d\'11','Yearly in advance: 12 months for the price of 11'],
['+ {a} de entrada','+ {a} d\'entrada','+ {a} setup fee'],['+ {a} de entrada (pago único)','+ {a} d\'entrada (pagament únic)','+ {a} one-off setup fee'],['· {a} / mes + IVA + {b} de entrada','· {a} / mes + IVA + {b} d\'entrada','· {a} / month + VAT + {b} setup fee'],
['{a} + {b} / mes + IVA','{a} + {b} / mes + IVA','{a} + {b} / month + VAT'],
['Entrada en dos pagos (50 % al aceptar y 50 % al publicar). Cuota con permanencia de {a} meses.','Entrada en dos pagaments (50 % en acceptar i 50 % en publicar). Quota amb permanència de {a} mesos.','Setup fee in two payments (50 % on signing, 50 % on launch). Monthly fee with a {a}-month minimum term.'],
['Tu carta de presentación: clara, bonita y lista para el móvil. Nosotros la mantenemos por ti.','La teva carta de presentació: clara, bonica i llesta per al mòbil. Nosaltres te la mantenim.','Your calling card: clear, good-looking and mobile-ready. We look after it for you.'],
['Para vender por internet y cambiar tu web tú mismo, con un diseño de gran marca.','Per vendre per internet i canviar la web tu mateix, amb un disseny de gran marca.','To sell online and update your site yourself, with big-brand design.'],
['Para crecer sin preocuparte: una persona que te cuida la web, Google, tu competencia y tus números.','Per créixer sense preocupar-te: una persona que et cuida la web, Google, la competència i els teus números.','To grow worry-free: one person looking after your site, Google, your competitors and your numbers.'],
['Web de presentación','Web de presentació','Showcase website'],['Un cambio al mes incluido','Un canvi al mes inclòs','One change a month included'],['Sin editor: lo hacemos nosotros','Sense editor: ho fem nosaltres','No editor: we do it for you'],
['Editor sencillo','Editor senzill','Simple editor'],['Estadísticas sencillas','Estadístiques senzilles','Simple analytics'],['Tienda online','Botiga online','Online shop'],
['Editor y estadísticas completos','Editor i estadístiques complets','Full editor and analytics'],['Estudio de competencia','Estudi de competència','Competitor research'],['SEO profesional y persona dedicada','SEO professional i persona dedicada','Pro SEO and a dedicated contact'],
['Tienda online con cesta','Botiga online amb cistella','Online shop with cart'],

/* grupos y tipos de negocio */
['Comer y beber','Menjar i beure','Food and drink'],['Belleza','Bellesa','Beauty'],['Salud y deporte','Salut i esport','Health and fitness'],['Tiendas','Botigues','Shops'],['Servicios','Serveis','Services'],['Casa y motor','Casa i motor','Home and motoring'],['Alojamiento','Allotjament','Accommodation'],
['Cafetería','Cafeteria','Café'],['Clínica dental','Clínica dental','Dental clinic'],['Centro de estética','Centre d\'estètica','Beauty salon'],['Salón de uñas','Saló d\'ungles','Nail salon'],['Fisioterapia','Fisioteràpia','Physiotherapy'],['Gimnasio','Gimnàs','Gym'],['Estudio de yoga','Estudi de ioga','Yoga studio'],['Veterinaria','Veterinària','Vet'],['Óptica','Òptica','Optician'],['Floristería','Floristeria','Florist'],['Joyería','Joieria','Jeweller'],['Librería','Llibreria','Bookshop'],['Inmobiliaria','Immobiliària','Estate agent'],['Asesoría y gestoría','Assessoria i gestoria','Accountant and advisor'],['Academia','Acadèmia','Tutoring school'],['Electricista y fontanero','Electricista i lampista','Electrician and plumber'],['Reformas','Reformes','Renovations'],['Hotel y casa rural','Hotel i casa rural','Hotel and country house'],['Panadería','Fleca','Bakery'],['Peluquería','Perruqueria','Hair salon'],['Taller','Taller','Car workshop'],['Tienda de ropa','Botiga de roba','Clothes shop'],['Restaurante','Restaurant','Restaurant'],['Fotógrafo','Fotògraf','Photographer'],
/* países */
['España','Espanya','Spain'],['Francia','França','France'],['México','Mèxic','Mexico'],['Perú','Perú','Peru'],['Estados Unidos','Estats Units','United States'],['Reino Unido','Regne Unit','United Kingdom'],['Otro país','Un altre país','Other country'],
/* en persona */
['En persona · {a}','En persona · {a}','In person · {a}'],['¿Sin tiempo? Vamos a tu negocio y te la dejamos hecha.','Sense temps? Venim al teu negoci i te la deixem feta.','No time? We come to your business and leave it done.'],
['Hay quien prefiere hacerlo desde el sofá y quien prefiere un café y una persona delante. Para lo segundo estamos nosotros: vamos a tu local, hacemos las fotos y te enseñamos la web terminada.','Hi ha qui prefereix fer-ho des del sofà i qui prefereix un cafè i una persona al davant. Per a això segon hi som nosaltres: venim al teu local, fem les fotos i t\'ensenyem la web acabada.','Some people like doing it from the sofa, others prefer a coffee and a person in front of them. That is what we are here for: we visit your premises, take the photos and show you the finished site.'],
["La Seu d'Urgell y Pirineu","La Seu d'Urgell i Pirineu","La Seu d'Urgell and the Pyrenees"],['Pedir una visita','Demanar una visita','Book a visit'],['Escribir por WhatsApp','Escriure per WhatsApp','Message on WhatsApp'],['Teléfono y WhatsApp: {a}','Telèfon i WhatsApp: {a}','Phone and WhatsApp: {a}'],['📍 Visita gratis y sin compromiso','📍 Visita gratis i sense compromís','📍 Free visit, no strings attached'],
['Así funciona','Així funciona','How it works'],
['Te llamamos o pasamos por tu local','Et truquem o passem pel teu local','We call you or drop by'],['Quedamos el día y la hora que te vaya bien. Media hora basta para conocer tu negocio.','Quedem el dia i l\'hora que et vagi bé. Mitja hora n\'hi ha prou per conèixer el teu negoci.','We meet on the day and time that suits you. Half an hour is enough to get to know your business.'],
['Hacemos las fotos y los textos','Fem les fotos i els textos','We take the photos and write the text'],['Traemos cámara y te ayudamos a escribir lo que tus clientes quieren leer. Tú no tienes que preparar nada.','Portem càmera i t\'ajudem a escriure el que els teus clients volen llegir. Tu no has de preparar res.','We bring a camera and help you write what your customers want to read. You do not need to prepare anything.'],
['Te enseñamos tu web en el móvil','T\'ensenyem la web al mòbil','We show you your site on a phone'],['En 48 horas te la enseñamos terminada. Cambiamos lo que quieras hasta que te guste.','En 48 hores te l\'ensenyem acabada. Canviem el que vulguis fins que t\'agradi.','Within 48 hours we show it to you finished. We change whatever you like until you are happy.'],
['La publicamos y te enseñamos a usarla','La publiquem i t\'ensenyem a fer-la servir','We publish it and teach you to use it'],['Dominio, correo y ficha de Google listos. Te enseñamos a cambiar fotos y precios en cinco minutos.','Domini, correu i fitxa de Google a punt. T\'ensenyem a canviar fotos i preus en cinc minuts.','Domain, email and Google listing ready. We show you how to change photos and prices in five minutes.'],
['Mismos planes, mismo precio','Mateixos plans, mateix preu','Same plans, same price'],['Hacerlo en persona no cuesta más. Eliges el plan y nosotros hacemos el trabajo.','Fer-ho en persona no costa més. Tries el pla i nosaltres fem la feina.','Doing it in person costs nothing extra. You choose the plan and we do the work.'],

['Pide tu visita','Demana la teva visita','Book your visit'],['Población','Població','Town'],['¿Cuándo te va mejor?','Quan et va millor?','When suits you best?'],['Por la mañana','Al matí','Morning'],['A mediodía','Al migdia','Midday'],['Por la tarde','A la tarda','Afternoon'],['Me da igual','M\'és igual','Any time'],
['Acepto la','Accepto la','I accept the'],['para que me llaméis.','perquè em truqueu.','so you can call me.'],['Pedir visita gratis','Demanar visita gratis','Book a free visit'],
['Faltan tu nombre, el del negocio o el teléfono.','Falten el teu nom, el del negoci o el telèfon.','Your name, business name or phone is missing.'],
['¡Recibido! Te llamamos en menos de 24 horas para quedar.','Rebut! Et truquem en menys de 24 hores per quedar.','Got it! We will call you within 24 hours to arrange a time.'],
/* 404 */
['Esta página no existe','Aquesta pàgina no existeix','This page does not exist'],['Puede que el enlace esté mal escrito o que la hayamos movido.','Potser l\'enllaç està mal escrit o l\'hem moguda.','The link may be mistyped or the page may have moved.'],['Ir al inicio','Anar a l\'inici','Go to the home page'],
/* aviso de cookies */
['Esta web no usa cookies de publicidad ni de seguimiento. Solo guarda en tu navegador lo que tú eliges (como tu web de prueba).','Aquesta web no fa servir galetes de publicitat ni de seguiment. Només desa al navegador el que tu tries (com la teva web de prova).','This site uses no advertising or tracking cookies. It only stores in your browser what you choose (like your trial site).'],
['Más información','Més informació','More information'],['Entendido','Entesos','Got it']
];
var LANGS=[['es','Castellano'],['ca','Català'],['en','English']];
var q=new URLSearchParams(location.search).get('lang'),L;
try{L=q||localStorage.getItem('wdw-lang')}catch(e){}
if(!/^(es|ca|en)$/.test(L||'')){var n=(navigator.language||'es').slice(0,2).toLowerCase();L=n==='ca'?'ca':(n==='es'||n==='eu'||n==='gl')?'es':'en'}
var EX={},RX=[];
D.forEach(function(r){var k=r[0];if(k.indexOf('{')<0){EX[k]=r;return}
  var names=[],src=k.replace(/[.*+?^$()|[\]\\]/g,'\\$&').replace(/\\?\{(\w)\\?\}|\{(\w)\}/g,function(_,a,b){names.push(a||b);return '(.+?)'});
  RX.push({re:new RegExp('^'+src+'$'),names:names,r:r})});
function tr(s,lang){
  if(lang==='es')return s;var i=lang==='ca'?1:2;
  var m=s.match(/^(\s*)([\s\S]*?)(\s*)$/),core=m[2];if(!core)return s;
  var out=null;if(EX[core])out=EX[core][i];
  else for(var j=0;j<RX.length;j++){var mm=core.match(RX[j].re);if(mm){var v={};RX[j].names.forEach(function(nm,ix){v[nm]=tr(mm[ix+1],lang)});out=RX[j].r[i].replace(/\{(\w)\}/g,function(_,nm){return v[nm]});break}}
  return out==null?s:m[1]+out+m[3];
}
var orig=new WeakMap(),last=new WeakMap(),ATTR=['placeholder','aria-label','title','alt'];
function txt(node){var cur=node.nodeValue;if(!orig.has(node)||last.get(node)!==cur)orig.set(node,cur);var t=tr(orig.get(node),L);last.set(node,t);if(t!==cur)node.nodeValue=t}
function el(e){ATTR.forEach(function(a){if(!e.hasAttribute(a))return;var k='data-es-'+a,cur=e.getAttribute(a);
  if(!e.hasAttribute(k)||e.getAttribute('data-tr-'+a)!==cur)e.setAttribute(k,cur);var t=tr(e.getAttribute(k),L);e.setAttribute('data-tr-'+a,t);if(t!==cur)e.setAttribute(a,t)})}
function walk(root){if(!root)return;if(root.nodeType===3){if(!/^(SCRIPT|STYLE)$/.test(root.parentNode&&root.parentNode.nodeName))txt(root);return}
  if(root.nodeType!==1||/^(SCRIPT|STYLE|IFRAME|SVG)$/i.test(root.nodeName)||root.hasAttribute('data-no-tr'))return;el(root);
  for(var c=root.firstChild;c;c=c.nextSibling)walk(c)}
var busy=false;
function all(){busy=true;walk(document.body);busy=false;document.documentElement.lang=L;if(window.__titleEs===undefined)window.__titleEs=document.title}
var mo=new MutationObserver(function(ms){if(busy)return;busy=true;ms.forEach(function(m){if(m.type==='characterData')walk(m.target);else if(m.type==='attributes')el(m.target);else m.addedNodes.forEach(walk)});busy=false});
function picker(){var s=document.createElement('select');s.className='lang-sel';s.setAttribute('aria-label','Idioma / Language');s.setAttribute('data-no-tr','');
  s.innerHTML=LANGS.map(function(l){return '<option value="'+l[0]+'"'+(l[0]===L?' selected':'')+'>'+l[1]+'</option>'}).join('');
  s.onchange=function(){L=s.value;try{localStorage.setItem('wdw-lang',L)}catch(e){}all()};
  var host=document.querySelector('[data-lang-host]');if(host)host.appendChild(s);else{s.classList.add('float');document.body.appendChild(s)}}
var css=document.createElement('style');css.textContent='.lang-sel{font:600 14px Inter,system-ui,sans-serif;color:inherit;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.18);border-radius:999px;min-height:40px;padding:0 12px;cursor:pointer}.lang-sel option{background:#0d1426;color:#fff}.nav .lang-sel{min-height:36px;padding:0 8px}@media(max-width:600px){.nav .btn{white-space:nowrap;font-size:14px;padding:0 14px;min-height:40px}.nav .lang-sel{max-width:96px}}.lang-sel.float{position:fixed;left:16px;bottom:16px;z-index:60;background:#0d1426;color:#fff}';
function boot(){document.head.appendChild(css);picker();all();mo.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTR})}
window.WDW_IDIOMA={get:function(){return L},tr:function(s){return tr(s,L)}};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
