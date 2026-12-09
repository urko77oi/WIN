/* Web de Webs: datos de ejemplo compartidos por las tres plantillas.
   Cada plantilla lee ?nombre=&tipo=&color= de la dirección, o un mensaje
   {wdw:{nombre,tipo,color}} desde la página que la muestra en vista previa. */
(function(){
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const COLORS={
teja:['#e4572e','#ffe3d8','#7a2410'],
verde:['#1f8f6a','#d8f3e8','#0d3b2c'],
azul:['#2d6cdf','#dde8ff','#0f2a5c'],
lila:['#7b46d1','#ece2ff','#2e1559'],
negro:['#1a1a1a','#ececec','#000000']
};

/* scenes: 400x300, use var(--c) main, var(--c2) light, var(--c3) dark */
const SCENES={
pan:`<rect width="400" height="300" fill="var(--c2)"/>
<rect x="0" y="210" width="400" height="90" fill="var(--c3)" opacity=".9"/>
<rect x="40" y="60" width="320" height="10" rx="3" fill="var(--c3)" opacity=".35"/>
<g fill="#e8b46a"><ellipse cx="90" cy="48" rx="34" ry="14"/><ellipse cx="170" cy="48" rx="30" ry="13"/><ellipse cx="300" cy="46" rx="44" ry="16"/></g>
<g stroke="#a8692a" stroke-width="3" fill="none" stroke-linecap="round"><path d="M72 44q6-6 12 0M92 44q6-6 12 0M156 44q6-6 12 0M280 42q6-6 12 0M300 42q6-6 12 0M320 42q6-6 12 0"/></g>
<ellipse cx="200" cy="212" rx="150" ry="16" fill="#000" opacity=".18"/>
<path d="M70 200c0-50 60-80 130-80s130 30 130 80z" fill="#eec07c"/>
<path d="M70 200c0-50 60-80 130-80 40 0 74 10 98 28-20-6-44-10-70-10-80 0-136 30-150 62z" fill="#f6d39a"/>
<g stroke="#b9772f" stroke-width="7" fill="none" stroke-linecap="round"><path d="M120 160q20-26 44-4M180 146q22-28 46-2M244 158q18-22 38 0"/></g>
<g transform="rotate(-18 330 250)"><rect x="250" y="232" width="170" height="30" rx="15" fill="#e2a457"/><path d="M276 240l14 14M306 240l14 14M336 240l14 14M366 240l14 14" stroke="#a8692a" stroke-width="4" stroke-linecap="round"/></g>
<path d="M20 262q30-34 60 0q-30 14-60 0z" fill="#f0b968"/><path d="M30 258q20-18 40 0" stroke="#b9772f" stroke-width="3" fill="none"/>`,
pelu:`<rect width="400" height="300" fill="var(--c2)"/>
<rect x="0" y="230" width="400" height="70" fill="var(--c3)" opacity=".9"/>
<g fill="var(--c3)" opacity=".08"><rect x="0" y="0" width="40" height="230"/><rect x="80" y="0" width="40" height="230"/><rect x="160" y="0" width="40" height="230"/><rect x="240" y="0" width="40" height="230"/><rect x="320" y="0" width="40" height="230"/></g>
<ellipse cx="200" cy="100" rx="78" ry="92" fill="#fff" stroke="var(--c)" stroke-width="10"/>
<ellipse cx="200" cy="100" rx="62" ry="76" fill="#dfe9f5"/><path d="M160 60l60-30M150 110l90-60" stroke="#fff" stroke-width="10" opacity=".6"/>
<ellipse cx="200" cy="236" rx="110" ry="10" fill="#000" opacity=".2"/>
<rect x="130" y="150" width="140" height="44" rx="20" fill="var(--c)"/>
<rect x="120" y="180" width="160" height="40" rx="16" fill="var(--c)"/><rect x="120" y="180" width="160" height="12" rx="6" fill="#fff" opacity=".2"/>
<rect x="190" y="220" width="20" height="14" fill="#555"/><rect x="160" y="230" width="80" height="6" rx="3" fill="#333"/>
<g transform="translate(320 120) rotate(30)"><circle cx="-14" cy="40" r="13" fill="none" stroke="#333" stroke-width="6"/><circle cx="14" cy="40" r="13" fill="none" stroke="#333" stroke-width="6"/><path d="M-8 28L10-40M8 28L-10-40" stroke="#888" stroke-width="7" stroke-linecap="round"/></g>
<g transform="translate(52 150) rotate(-20)"><rect x="0" y="0" width="16" height="70" rx="5" fill="#333"/><g stroke="#333" stroke-width="4"><path d="M16 8h18M16 18h18M16 28h18M16 38h18M16 48h18M16 58h18"/></g></g>`,
taller:`<rect width="400" height="300" fill="var(--c2)"/>
<path d="M30 230V70l170-50 170 50v160z" fill="var(--c3)" opacity=".85"/>
<rect x="70" y="100" width="260" height="130" fill="#d9dde6"/><g stroke="#b9bfcc" stroke-width="4"><path d="M70 118h260M70 136h260M70 154h260M70 172h260"/></g>
<rect x="0" y="230" width="400" height="70" fill="#3b3f4a"/><path d="M0 262h400" stroke="#fff" stroke-width="4" stroke-dasharray="26 18" opacity=".4"/>
<ellipse cx="200" cy="246" rx="150" ry="10" fill="#000" opacity=".3"/>
<path d="M70 230c0-24 10-40 40-44l40-34c10-8 22-12 34-12h56c16 0 28 6 38 16l34 30c30 4 42 20 42 44z" fill="var(--c)"/>
<path d="M156 160c8-6 16-8 26-8h22v32h-74zM212 152h22c12 0 20 4 28 12l18 20h-68z" fill="#bfe3ff"/>
<rect x="70" y="210" width="260" height="10" fill="#000" opacity=".15"/>
<circle cx="130" cy="232" r="26" fill="#1d1f25"/><circle cx="130" cy="232" r="11" fill="#bcc3cf"/>
<circle cx="276" cy="232" r="26" fill="#1d1f25"/><circle cx="276" cy="232" r="11" fill="#bcc3cf"/>
<rect x="318" y="200" width="16" height="10" rx="3" fill="#ffe08a"/>
<g transform="translate(350 60) rotate(40)"><rect x="-6" y="0" width="12" height="70" rx="5" fill="#8e95a3"/><path d="M-18 -4a18 18 0 1036 0l-8 0v10h-20v-10z" fill="#8e95a3"/></g>`,
ropa:`<rect width="400" height="300" fill="var(--c2)"/>
<rect x="0" y="236" width="400" height="64" fill="var(--c3)" opacity=".9"/>
<rect x="40" y="40" width="320" height="8" rx="4" fill="#555"/><rect x="52" y="40" width="8" height="196" fill="#555"/><rect x="340" y="40" width="8" height="196" fill="#555"/>
<g fill="none" stroke="#555" stroke-width="3"><path d="M110 48v10M190 48v10M270 48v10"/></g>
<path d="M80 74l30-16 30 16 18 34-18 8v110H80V116l-18-8z" fill="var(--c)"/><path d="M100 60q10 14 20 0" fill="none" stroke="#000" stroke-opacity=".3" stroke-width="3"/>
<path d="M160 62l30-4 30 4 8 36-10 4 22 124H140l22-124-10-4z" fill="#fff"/><path d="M178 62q12 18 24 0" fill="none" stroke="var(--c)" stroke-width="3"/><path d="M148 180h84" stroke="var(--c)" stroke-width="6"/>
<path d="M246 66l24-8 24 8 22 40-16 8-8-16v112h-44V98l-8 16-16-8z" fill="var(--c3)"/><path d="M256 140h28" stroke="#fff" stroke-opacity=".4" stroke-width="4"/>
<ellipse cx="200" cy="246" rx="160" ry="8" fill="#000" opacity=".2"/>
<g transform="translate(300 214)"><path d="M0 22h70l-6-26H6z" fill="var(--c)"/><path d="M20 -4a15 15 0 0130 0" stroke="var(--c)" stroke-width="5" fill="none"/></g>`,
rest:`<rect width="400" height="300" fill="var(--c3)"/>
<g fill="#ffe7a8" opacity=".9"><circle cx="80" cy="40" r="10"/><circle cx="200" cy="30" r="10"/><circle cx="320" cy="40" r="10"/></g>
<path d="M0 30q80 30 160 0t160 0t160 0" stroke="#ffe7a8" stroke-opacity=".5" stroke-width="2" fill="none"/>
<ellipse cx="200" cy="250" rx="220" ry="80" fill="var(--c2)"/>
<ellipse cx="200" cy="190" rx="130" ry="56" fill="#2a2a2a"/>
<ellipse cx="200" cy="184" rx="118" ry="48" fill="#e7a93c"/>
<g fill="#d9472b"><circle cx="150" cy="176" r="9"/><circle cx="230" cy="168" r="8"/><circle cx="196" cy="200" r="9"/><circle cx="264" cy="194" r="7"/></g>
<g fill="#4c8b3b"><ellipse cx="176" cy="160" rx="10" ry="5"/><ellipse cx="248" cy="186" rx="10" ry="5"/><ellipse cx="130" cy="196" rx="9" ry="5"/></g>
<g fill="#f5e6c8"><path d="M210 182l30-14 6 8z"/><path d="M160 186l-30 6 4 8z"/></g>
<path d="M200 170l14 10-14 10-14-10z" fill="#fff6a0"/>
<path d="M74 170h-30M332 170h30" stroke="#2a2a2a" stroke-width="10" stroke-linecap="round"/>
<g transform="translate(340 60)"><path d="M-18 0h36l-4 40q-14 12-28 0z" fill="#fff" opacity=".85"/><path d="M-15 18h30l-3 22q-12 10-24 0z" fill="#9b1d2c"/><rect x="-2" y="44" width="4" height="40" fill="#fff" opacity=".85"/><rect x="-16" y="82" width="32" height="5" rx="2" fill="#fff" opacity=".85"/></g>`,
foto:`<rect width="400" height="300" fill="var(--c3)"/>
<g opacity=".9"><rect x="26" y="40" width="96" height="76" fill="#fff"/><rect x="32" y="46" width="84" height="56" fill="var(--c)"/><circle cx="96" cy="62" r="8" fill="#fff" opacity=".8"/><path d="M32 102l28-26 22 18 14-10 20 18z" fill="var(--c3)"/></g>
<g opacity=".9" transform="rotate(8 330 90)"><rect x="282" y="40" width="96" height="96" fill="#fff"/><rect x="288" y="46" width="84" height="74" fill="var(--c2)"/><circle cx="330" cy="80" r="18" fill="var(--c)"/><path d="M300 120q30-28 60 0" fill="var(--c)"/></g>
<ellipse cx="200" cy="262" rx="140" ry="12" fill="#000" opacity=".35"/>
<rect x="90" y="120" width="220" height="140" rx="22" fill="#24262d"/><rect x="90" y="140" width="220" height="20" fill="#30333c"/>
<rect x="140" y="98" width="70" height="30" rx="8" fill="#24262d"/><rect x="250" y="106" width="36" height="16" rx="5" fill="var(--c)"/>
<circle cx="200" cy="192" r="56" fill="#14151a"/><circle cx="200" cy="192" r="44" fill="#2e3140"/><circle cx="200" cy="192" r="30" fill="var(--c)" opacity=".75"/><circle cx="200" cy="192" r="16" fill="#0b0b0f"/><circle cx="186" cy="178" r="8" fill="#fff" opacity=".55"/>
<circle cx="116" cy="146" r="6" fill="#ff6b5b"/>`
};

/* small product drawings, 100x100 */
const THINGS={
pan:['<ellipse cx="50" cy="58" rx="36" ry="22" fill="#eec07c"/><path d="M30 52q8-10 16 0M50 50q8-10 16 0" stroke="#b9772f" stroke-width="4" fill="none" stroke-linecap="round"/>','<path d="M14 62q36-50 72 0q-36 18-72 0z" fill="#f0b968"/><path d="M34 52q16-16 32 0" stroke="#b9772f" stroke-width="3" fill="none"/>','<rect x="22" y="44" width="56" height="34" rx="6" fill="#f6d9b8"/><rect x="22" y="38" width="56" height="12" rx="6" fill="#d9472b"/><circle cx="50" cy="34" r="6" fill="#d9472b"/>','<g transform="rotate(-20 50 55)"><rect x="8" y="46" width="84" height="20" rx="10" fill="#e2a457"/><path d="M24 50l8 10M42 50l8 10M60 50l8 10" stroke="#a8692a" stroke-width="3"/></g>','<circle cx="50" cy="56" r="26" fill="#c98a4a"/><circle cx="50" cy="56" r="10" fill="var(--c2)"/><path d="M30 46q20-16 40 0" stroke="#fff" stroke-width="4" fill="none"/>','<rect x="30" y="36" width="40" height="44" rx="6" fill="#fff"/><rect x="30" y="36" width="40" height="12" fill="var(--c)"/><path d="M40 60h20" stroke="#ccc" stroke-width="4"/>'],
pelu:['<path d="M30 76L64 22M70 76L36 22" stroke="#555" stroke-width="7" stroke-linecap="round"/><circle cx="30" cy="78" r="10" fill="none" stroke="#333" stroke-width="5"/><circle cx="70" cy="78" r="10" fill="none" stroke="#333" stroke-width="5"/>','<rect x="36" y="20" width="28" height="64" rx="10" fill="var(--c)"/><rect x="42" y="14" width="16" height="10" rx="3" fill="#333"/>','<path d="M24 30h52v16H24z" fill="#333"/><path d="M28 46v30M36 46v30M44 46v30M52 46v30M60 46v30M68 46v30" stroke="#333" stroke-width="4"/>','<circle cx="50" cy="52" r="28" fill="#f3d2b8"/><path d="M22 50q4-34 28-34t28 34q-10-14-28-14T22 50z" fill="#6b3b22"/>','<rect x="22" y="40" width="56" height="30" rx="14" fill="#444"/><rect x="66" y="48" width="22" height="14" rx="4" fill="#666"/><circle cx="36" cy="55" r="6" fill="var(--c)"/>','<rect x="34" y="28" width="32" height="52" rx="8" fill="var(--c2)" stroke="var(--c)" stroke-width="4"/><path d="M42 44h16M42 54h16" stroke="var(--c)" stroke-width="3"/>'],
taller:['<circle cx="50" cy="50" r="30" fill="#1d1f25"/><circle cx="50" cy="50" r="14" fill="#bcc3cf"/>','<rect x="30" y="30" width="40" height="50" rx="6" fill="var(--c)"/><rect x="40" y="20" width="20" height="12" rx="3" fill="#333"/><path d="M38 52h24" stroke="#fff" stroke-width="4"/>','<g transform="rotate(40 50 50)"><rect x="44" y="30" width="12" height="60" rx="5" fill="#8e95a3"/><path d="M32 26a18 18 0 1036 0l-8 0v10h-20v-10z" fill="#8e95a3"/></g>','<rect x="20" y="40" width="60" height="30" rx="5" fill="#333"/><rect x="28" y="32" width="10" height="8" fill="#d33"/><rect x="62" y="32" width="10" height="8" fill="#333"/><path d="M30 56h40" stroke="#ffe08a" stroke-width="4"/>','<circle cx="50" cy="50" r="28" fill="none" stroke="#8e95a3" stroke-width="10"/><circle cx="50" cy="50" r="8" fill="var(--c)"/>','<path d="M20 70h60l-8-26H28z" fill="var(--c)"/><circle cx="34" cy="72" r="7" fill="#222"/><circle cx="66" cy="72" r="7" fill="#222"/>'],
ropa:['<path d="M30 30l20-8 20 8 14 22-10 6-6-8v40H32V50l-6 8-10-6z" fill="var(--c)"/>','<path d="M38 24l12-2 12 2 4 20-6 2 14 40H26l14-40-6-2z" fill="var(--c2)" stroke="var(--c)" stroke-width="3"/>','<path d="M22 74h56l-6-30H28z" fill="var(--c)"/><path d="M38 44a12 12 0 0124 0" stroke="var(--c)" stroke-width="4" fill="none"/>','<path d="M34 26h32l4 56H58l-8-36-8 36H30z" fill="var(--c3)"/>','<path d="M18 66q4-20 30-20l14 8h20v12z" fill="#333"/><path d="M18 66h64v6H18z" fill="#fff"/>','<circle cx="40" cy="50" r="14" fill="none" stroke="var(--c)" stroke-width="5"/><circle cx="64" cy="50" r="14" fill="none" stroke="var(--c)" stroke-width="5"/><path d="M54 50h-0" stroke="#333" stroke-width="4"/>'],
rest:['<ellipse cx="50" cy="56" rx="34" ry="18" fill="#2a2a2a"/><ellipse cx="50" cy="52" rx="30" ry="14" fill="#e7a93c"/><circle cx="42" cy="50" r="4" fill="#d9472b"/><circle cx="58" cy="54" r="4" fill="#d9472b"/>','<circle cx="50" cy="54" r="30" fill="#fff"/><circle cx="50" cy="54" r="20" fill="#7ab55c"/><circle cx="44" cy="50" r="5" fill="#d9472b"/>','<path d="M36 26h28l-4 34q-10 8-20 0z" fill="#fff"/><path d="M38 40h24l-3 20q-9 7-18 0z" fill="#9b1d2c"/><rect x="48" y="62" width="4" height="16" fill="#ccc"/>','<path d="M30 70q0-30 20-30t20 30z" fill="#f4d9a6"/><path d="M28 70h44" stroke="#c58a3a" stroke-width="6" stroke-linecap="round"/>','<rect x="30" y="34" width="40" height="40" rx="4" fill="#f6e7c8"/><path d="M30 50h40" stroke="#c58a3a" stroke-width="4"/><circle cx="50" cy="42" r="4" fill="#d9472b"/>','<circle cx="50" cy="56" r="22" fill="#6b3b22"/><path d="M40 30q4 8 0 14M50 28q4 8 0 14M60 30q4 8 0 14" stroke="#aaa" stroke-width="3" fill="none"/>'],
foto:['<rect x="20" y="34" width="60" height="40" rx="8" fill="#24262d"/><circle cx="50" cy="54" r="14" fill="var(--c)"/><circle cx="50" cy="54" r="6" fill="#111"/>','<rect x="22" y="26" width="56" height="48" fill="#fff" stroke="#ddd" stroke-width="2"/><rect x="28" y="32" width="44" height="30" fill="var(--c)"/><path d="M28 62l14-12 10 8 8-6 12 10z" fill="var(--c3)"/>','<circle cx="50" cy="40" r="14" fill="var(--c)"/><path d="M24 82q26-34 52 0z" fill="var(--c)"/>','<path d="M50 20l8 18 20 2-15 13 5 20-18-10-18 10 5-20-15-13 20-2z" fill="var(--c)"/>','<rect x="26" y="30" width="48" height="40" rx="4" fill="var(--c2)" stroke="var(--c)" stroke-width="3"/><path d="M26 40h48" stroke="var(--c)" stroke-width="3"/><path d="M36 26v8M64 26v8" stroke="var(--c)" stroke-width="4"/>','<rect x="30" y="20" width="40" height="60" rx="4" fill="#fff" stroke="#ddd" stroke-width="2"/><rect x="36" y="28" width="28" height="22" fill="var(--c)"/><path d="M36 58h28M36 66h18" stroke="#ccc" stroke-width="3"/>']
};

/* real photos (Unsplash licence), in fotos/<tipo>-<n>.webp: [alt text] in file order.
   1 = portada, 2 = segunda imagen (nosotros / visítanos), el resto para galería */
const PHOTOS={
pan:['Hogazas de pan rústico con espigas de trigo','Mostrador de una panadería con pan y bollería','Croissants recién horneados','Hogaza de masa madre','Vitrina con bollería del día','Cesta con panes variados','Pan de centeno cortado en rebanadas'],
pelu:['Peluquera secando el pelo a una clienta','Sillones de un salón de peluquería','Salón de peluquería moderno con espejos redondos','Lavado de cabello en el lavacabezas','Melena ondulada de espaldas','Interior luminoso de una peluquería'],
taller:['Mecánico revisando el motor de un coche','Manos con una llave trabajando en el motor','Cambio de aceite del motor','Detalle del motor y las correas','Coche negro en carretera al atardecer','Coche deportivo gris al anochecer'],
ropa:['Interior de una tienda de ropa','Pared de tienda con perchas y estanterías','Escaparate con abrigos y prendas de temporada','Perchero con blusas claras','Camisetas de colores en un perchero','Mujer con bolsas de compras'],
rest:['Paella de marisco con limón','Terraza de restaurante frente al mar','Plato servido en una mesa con velas','Platos de cocina de mercado vistos desde arriba','Comedor elegante de un restaurante','Restaurante amplio con mucha luz'],
foto:['Estudio de fotografía con focos','Manos sujetando una cámara réflex','Boda al aire libre con globos','Ramo de novia a contraluz','Fotógrafa en la ciudad al anochecer','Cámara antigua sobre un mapa con fotos','Fotógrafo lanzando su cámara en el bosque','Cámara réflex sobre fondo blanco']
};
/* which photo goes with each product (1-based file number), in product order */
const PPH={pan:[4,6,3,7,5,5],pelu:[4,5,1,5,1,5],taller:[5,3,4,2,1,6],ropa:[4,3,5,2,6,3],rest:[1,1,4,4,3,3],foto:[5,7,6,4,8,1]};
const photo=(tipo,n)=>`fotos/${tipo}-${n}.webp`;
const pimg=(tipo,n,cls='',eager)=>`<img class="${cls}" src="fotos/${tipo}-${n}.webp" alt="${esc(PHOTOS[tipo][n-1])}" ${eager?'':'loading="lazy"'} decoding="async">`;
const prodImg=(tipo,i,cls='')=>pimg(tipo,PPH[tipo][i],cls);

/* which drawing of THINGS goes with each product, in product order */
const IMG={pan:[0,3,1,3,4,2],pelu:[1,5,1,2,4,5],taller:[0,1,3,2,5,4],ropa:[0,1,0,3,2,5],rest:[0,0,1,3,2,4],foto:[2,2,1,5,3,0]};
const thingOf=(tipo,i)=>THINGS[tipo]&&IMG[tipo]?THINGS[tipo][IMG[tipo][i%6]]:'';

const KINDS={
pan:{label:'Panadería',nombre:'Panadería Lucía',dominio:'panaderialucia',
tag:'Pan de masa madre, hecho cada mañana en el barrio.',
sub:'Horneamos con harinas de molino de piedra, fermentaciones largas y nada de prisas. Encarga tu pan y recógelo calentito.',
about:'Somos una panadería de barrio con obrador propio. Cada noche amasamos a mano y a las siete de la mañana ya huele a pan en toda la calle.',
since:'Desde 1998',
services:[['Pan del día','Hogazas, barras y pan de molde',''],['Bollería','Croissants y napolitanas de mantequilla',''],['Tartas por encargo','Cumpleaños y celebraciones',''],['Catering','Desayunos para empresas y eventos','']],
cats:['Pan','Bollería','Tartas'],
products:[['Hogaza de centeno','Pan',3.9,'800 g, fermentación de 24 h'],['Barra rústica','Pan',1.4,'Corteza crujiente, miga abierta'],['Croissant de mantequilla','Bollería',1.6,'Mantequilla francesa'],['Barra de cereales','Pan',2.2,'Con semillas tostadas'],['Ensaimada','Bollería',2.5,'Receta mallorquina'],['Tarta de queso','Tartas',18,'Para 8 personas']],
hours:[['Lunes a viernes','7:00 a 14:00 y 17:00 a 20:30'],['Sábado','7:30 a 14:30'],['Domingo','8:00 a 13:00']],
dir:'Calle Mayor 12, Valencia',tel:'+34 600 555 012',
cta:'Encargar pan',why:[['Masa madre','Fermentaciones lentas, más sabor y mejor digestión.'],['Cada mañana','Todo se hornea el mismo día. Nada congelado.'],['De aquí','Harinas y huevos de productores de la zona.']]},
pelu:{label:'Peluquería',nombre:'Estudio Corte',dominio:'estudiocorte',
tag:'Cortes, color y peinados con cita en dos toques.',
sub:'Un equipo pequeño que escucha antes de cortar. Reserva online y llega sin esperas.',
about:'Abrimos el estudio para hacer peluquería tranquila: una clienta a la vez, productos respetuosos y consejo honesto.',
since:'Desde 2012',
services:[['Corte y peinado','Mujer, hombre y niños','desde 15 €'],['Color','Tinte, mechas y balayage','desde 35 €'],['Tratamientos','Hidratación y keratina','desde 25 €'],['Novias','Prueba y peinado del día','desde 90 €']],
cats:['Cuidado','Color','Accesorios'],
products:[['Champú nutritivo','Cuidado',14.5,'300 ml, sin sulfatos'],['Mascarilla reparadora','Cuidado',18,'Para cabello dañado'],['Spray protector de calor','Cuidado',12,'Hasta 230 °C'],['Peine de carbono','Accesorios',6,'Antiestático'],['Secador profesional','Accesorios',79,'2000 W, iónico'],['Matizador violeta','Color',16,'Para rubios']],
hours:[['Martes a viernes','10:00 a 20:00'],['Sábado','9:00 a 15:00'],['Domingo y lunes','Cerrado']],
dir:'Plaza Nueva 3, Sevilla',tel:'+34 600 555 034',
cta:'Pedir cita',why:[['Sin esperas','Reserva online y te atendemos a tu hora.'],['Productos cuidados','Marcas veganas y sin agresivos.'],['Consejo honesto','Te decimos lo que te favorece, no lo que más cuesta.']]},
taller:{label:'Taller',nombre:'Taller Ruiz',dominio:'tallerruiz',
tag:'Revisiones y reparaciones con presupuesto claro.',
sub:'Mecánica, neumáticos y pre-ITV. Te damos el precio antes de tocar tu coche, sin sorpresas.',
about:'Taller familiar de mecánica general. Trabajamos con todas las marcas y te enseñamos las piezas que cambiamos.',
since:'Desde 1985',
services:[['Revisión completa','Aceite, filtros y 30 puntos','desde 89 €'],['Neumáticos','Montaje, equilibrado y alineado','desde 20 €'],['Pre-ITV','Te lo dejamos listo para pasar','45 €'],['Frenos','Pastillas y discos','desde 90 €']],
cats:['Neumáticos','Aceites','Accesorios'],
products:[['Neumático 205/55 R16','Neumáticos',72,'Montaje incluido'],['Aceite 5W30 5 L','Aceites',39,'Sintético'],['Batería 60 Ah','Accesorios',95,'Con instalación'],['Escobillas delanteras','Accesorios',18,'Pareja'],['Kit de emergencia','Accesorios',29,'Triángulos y chaleco'],['Llantas de aleación','Neumáticos',260,'Juego de 4']],
hours:[['Lunes a viernes','8:00 a 18:00'],['Sábado','9:00 a 13:00'],['Domingo','Cerrado']],
dir:'Polígono Sur, nave 7, Zaragoza',tel:'+34 600 555 078',
cta:'Pedir presupuesto',why:[['Precio cerrado','Presupuesto por escrito antes de empezar.'],['Coche de sustitución','Si la reparación pasa de un día.'],['Garantía','Un año en piezas y mano de obra.']]},
ropa:{label:'Tienda de ropa',nombre:'Moda Aurora',dominio:'modaaurora',
tag:'Moda de temporada con envío a casa en 48 h.',
sub:'Prendas seleccionadas de talleres europeos. Pruébatelas en casa y si no te convencen, las cambias gratis.',
about:'Empezamos como una tienda de barrio y ahora enviamos a toda España, con el mismo trato cercano de siempre.',
since:'Desde 2016',
services:[['Envío en 48 h','A toda la península',''],['Cambios gratis','Durante 30 días',''],['Asesoría de estilo','Por videollamada',''],['Tarjeta regalo','Del importe que quieras','']],
cats:['Mujer','Hombre','Complementos'],
products:[['Camisa de lino','Mujer',39,'Tallas XS a XL'],['Vestido midi','Mujer',55,'Algodón orgánico'],['Chaqueta vaquera','Hombre',65,'Corte clásico'],['Pantalón chino','Hombre',45,'Elástico y cómodo'],['Bolso de piel','Complementos',79,'Hecho en Ubrique'],['Pañuelo de seda','Complementos',25,'90 × 90 cm']],
hours:[['Tienda online','Abierta siempre'],['Tienda física','Lunes a sábado, 10:00 a 21:00'],['Atención','WhatsApp de 9:00 a 20:00']],
dir:'Calle Larios 20, Málaga',tel:'+34 600 555 056',
cta:'Ver colección',why:[['Prueba en casa','Cambios y devoluciones sin coste.'],['Calidad que dura','Tejidos naturales y costuras reforzadas.'],['Trato cercano','Te asesoramos por WhatsApp.']]},
rest:{label:'Restaurante',nombre:'Casa Marea',dominio:'casamarea',
tag:'Cocina de mercado. Reserva tu mesa en un momento.',
sub:'Arroces, pescado del día y producto de temporada, frente al mar. También para llevar.',
about:'Cocinamos lo que trae la lonja cada mañana. Una carta corta que cambia con las estaciones y una terraza con vistas.',
since:'Desde 2004',
services:[['Menú del día','Primero, segundo y postre','16 €'],['Arroces','Por encargo, mínimo 2 personas','desde 17 €'],['Para llevar','Recoge en el local',''],['Eventos','Comidas de empresa y celebraciones','']],
cats:['Arroces','Entrantes','Bebidas'],
products:[['Paella de marisco','Arroces',19,'Por persona, mín. 2'],['Arroz negro','Arroces',17,'Con alioli'],['Ensalada de temporada','Entrantes',11,'Huerta local'],['Croquetas caseras','Entrantes',9,'8 unidades'],['Vino blanco de la casa','Bebidas',16,'Botella 75 cl'],['Tarta de la abuela','Entrantes',6,'Postre casero']],
hours:[['Martes a jueves','13:00 a 16:00'],['Viernes y sábado','13:00 a 16:00 y 20:30 a 23:30'],['Domingo','13:00 a 16:30']],
dir:'Paseo del Mar 5, Alicante',tel:'+34 600 555 090',
cta:'Reservar mesa',why:[['Producto del día','Pescado de lonja y verdura de la huerta.'],['Terraza al mar','Reserva la mesa que más te guste.'],['Para llevar','Pide online y recoge sin esperar.']]},
foto:{label:'Fotógrafo',nombre:'Luz Norte Foto',dominio:'luznortefoto',
tag:'Bodas, retratos y empresa. Mira mi trabajo.',
sub:'Fotografía natural, sin poses forzadas. Cuento tu historia con luz real y te entrego las fotos en una semana.',
about:'Soy fotógrafa desde hace quince años. Me gusta pasar desapercibida y capturar lo que ocurre de verdad.',
since:'Desde 2010',
services:[['Retrato','Sesión de 1 h, 20 fotos','90 €'],['Bodas','Reportaje completo y álbum','desde 900 €'],['Empresa','Equipo, producto y espacios','desde 250 €'],['Familia','Sesión en exterior','120 €']],
cats:['Sesiones','Impresión','Bonos'],
products:[['Sesión retrato','Sesiones',90,'1 hora, 20 fotos editadas'],['Sesión familia','Sesiones',120,'Exterior, 30 fotos'],['Lámina 30 × 40','Impresión',35,'Papel de algodón'],['Álbum lino','Impresión',180,'30 páginas'],['Bono regalo','Bonos',90,'Válido 1 año'],['Pack empresa','Sesiones',250,'Medio día']],
hours:[['Sesiones','Con cita previa'],['Estudio','Lunes a viernes, 10:00 a 19:00'],['Zona','Toda la provincia']],
dir:'Calle Uría 40, Oviedo',tel:'+34 600 555 045',
cta:'Reservar sesión',why:[['Natural','Fotos que se parecen a ti, sin poses raras.'],['Entrega rápida','Galería online en 7 días.'],['Todo incluido','Edición, galería y derechos de uso.']]}
};

/* más tipos de negocio (negocios-extra.js, cargado antes) */
const X=window.WDW_EXTRA||{};
Object.assign(KINDS,X.KINDS||{});Object.assign(PHOTOS,X.PHOTOS||{});Object.assign(PPH,X.PPH||{});
const DEFCOLOR=Object.assign({foto:'azul',taller:'azul',rest:'verde',ropa:'lila'},X.COLOR||{});
const GRUPOS=X.GRUPOS||[['Negocios',Object.keys(KINDS)]];

function read(){
  const q=new URLSearchParams(location.search);
  const tipo=KINDS[q.get('tipo')]?q.get('tipo'):'pan';
  const color=COLORS[q.get('color')]?q.get('color'):(DEFCOLOR[tipo]||'teja');
  const nombre=(q.get('nombre')||'').trim().slice(0,40)||KINDS[tipo].nombre;
  return {tipo,color,nombre};
}
function apply(o){
  const c=COLORS[o.color]||COLORS.teja,r=document.documentElement.style;
  r.setProperty('--c',c[0]);r.setProperty('--c2',c[1]);r.setProperty('--c3',c[2]);
}
function slug(n){return n.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'').slice(0,24)||'tunegocio'}
const eur=n=>n.toLocaleString('es-ES',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})+' €';

/* datos propios del cliente (asistente «Crear mi web»): lema, texto, teléfono, dirección, correo.
   Se aplican encima del ejemplo del tipo de negocio sin tocar el original. */
const ORIG={};
const CUSTOM=['tag','sub','tel','dir','mail','about'];
function custom(o){
  const k=KINDS[o.tipo];if(!ORIG[o.tipo])ORIG[o.tipo]=Object.assign({},k);
  Object.assign(k,ORIG[o.tipo]);
  if(o.custom&&String(o.custom.tag||"").trim()&&!String(o.custom.sub||"").trim())o.custom=Object.assign({},o.custom,{sub:o.custom.tag});
  const c=o.custom||{};CUSTOM.forEach(f=>{const v=String(c[f]||'').trim();if(v)k[f]=v.slice(0,f==='sub'||f==='about'?280:120)});
}
function fromQuery(){const q=new URLSearchParams(location.search),c={};CUSTOM.forEach(f=>{if(q.get(f))c[f]=q.get(f)});return c}
/* render(o) is defined by each template; this wires params and live preview messages */
function boot(render){
  let o=read();o.custom=fromQuery();apply(o);custom(o);render(o);
  addEventListener('message',e=>{const d=e.data&&e.data.wdw;if(!d)return;
    const t=KINDS[d.tipo]?d.tipo:o.tipo;
    o={tipo:t,color:COLORS[d.color]?d.color:o.color,nombre:String(d.nombre||'').trim().slice(0,40)||KINDS[t].nombre,custom:d.custom||{}};
    apply(o);custom(o);render(o);});
}
/* shrink a heading until its longest word fits its box */
function fit(el,max,min){if(!el)return;let s=max;el.style.fontSize=s+'px';while(s>min&&el.scrollWidth>el.clientWidth+1){s-=2;el.style.fontSize=s+'px'}}
/* run fn now and again whenever web fonts finish loading */
function onFonts(fn){fn();if(document.fonts){document.fonts.addEventListener('loadingdone',fn);document.fonts.ready.then(fn)}addEventListener('load',fn)}
window.WDW={GRUPOS,DEFCOLOR,PPH,PHOTOS,photo,pimg,prodImg,onFonts,esc,COLORS,SCENES,THINGS,thingOf,fit,KINDS,read,apply,slug,eur,boot};
})();
