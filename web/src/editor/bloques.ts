// Bloques y plantilla de partida del editor visual (GrapesJS), en castellano y sin tecnicismos.
// Se rellenan con el tipo de negocio elegido (plantillas/datos.js -> window.WDW) o con la peluquería de ejemplo.
type Plan = 'basica' | 'recomendada' | 'boutique';
export interface Datos { tipo: string; nombre: string; k: any; n: number }
const e = (s: string) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] as string));
const eur = (n: number) => n.toLocaleString('es-ES', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }) + ' €';

export function datos(): Datos {
  const q = new URLSearchParams(location.search);
  const W = (window as any).WDW;
  const tipo = W && W.KINDS[q.get('tipo') || ''] ? (q.get('tipo') as string) : 'pelu';
  const k = W ? W.KINDS[tipo] : null;
  return { tipo, k, nombre: (q.get('nombre') || '').trim().slice(0, 40) || (k ? k.nombre : 'Estudio Corte'), n: W ? W.PHOTOS[tipo].length : 6 };
}

function piezas(d: Datos) {
  const F = (i: number) => `/plantillas/fotos/${d.tipo}-${((i - 1) % d.n) + 1}.webp`;
  const k = d.k || { since: 'Desde 2012', dir: "La Seu d'Urgell", tag: 'Cortes, color y peinados.', cta: 'Pedir cita', tel: '+34 600 000 000', services: [['Corte', 'Lavado y peinado', '15 €'], ['Color', 'Tinte o mechas', '35 €'], ['Peinado', 'Eventos', '20 €']], products: [], hours: [['Lunes a viernes', '10:00 a 20:00'], ['Sábado', '9:00 a 14:00'], ['Domingo', 'Cerrado']], cats: [] };
  const tel = String(k.tel).replace(/\s/g, '');
  const mail = k.mail || 'hola@' + d.nombre.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '') + '.es';
  const city = String(k.dir).split(',').pop()!.trim();
  return {
    portada: `<section class="hero"><img class="bg" src="${F(1)}" alt="">
  <div class="in"><p class="kick">${e(k.since)} · ${e(city)}</p><h1>${e(d.nombre)}</h1>
  <p class="sub">${e(k.tag)}</p>
  <a class="btn" href="#contacto">${e(k.cta)}</a> <a class="btn g" href="#servicios">Ver servicios</a></div></section>`,
    servicios: `<section class="sec" id="servicios"><h2>Servicios</h2><div class="cards">
  ${k.services.slice(0, 3).map((s: string[], i: number) => `<div class="card"><img src="${F(i + 2)}" alt="${e(s[0])}"><h3>${e(s[0])}</h3><p>${e(s[1])}</p><b>${e(s[2] || '')}</b></div>`).join('')}</div></section>`,
    galeria: `<section class="sec"><h2>Galería</h2><div class="gal">${[3, 4, 5, 6].map((i) => `<img src="${F(i)}" alt="">`).join('')}</div></section>`,
    horario: `<section class="sec duo"><div><h2>Horario</h2><table>${k.hours.map((h: string[]) => `<tr><td>${e(h[0])}</td><td>${e(h[1])}</td></tr>`).join('')}</table></div>
  <div><h2>Dónde estamos</h2><p>${e(k.dir)}</p><a class="btn" href="https://maps.google.com/?q=${encodeURIComponent(k.dir)}">Cómo llegar</a></div></section>`,
    contacto: `<section class="sec contact" id="contacto"><h2>Contacto</h2><div class="cards">
  <a class="card c" href="tel:${tel}"><h3>Llámanos</h3><p>${e(k.tel)}</p></a>
  <a class="card c" href="https://wa.me/${tel.replace('+', '')}"><h3>WhatsApp</h3><p>Escríbenos</p></a>
  <a class="card c" href="mailto:${mail}"><h3>Correo</h3><p>${e(mail)}</p></a></div></section>`,
    tienda: `<section class="sec alt"><h2>Tienda online</h2><div class="cards four">
  ${(k.products.length ? k.products.slice(0, 4) : [['Producto', '', 19, ''], ['Producto', '', 24, ''], ['Producto', '', 29, ''], ['Producto', '', 34, '']]).map((p: any[], i: number) => `<div class="card"><img src="${F(i + 2)}" alt=""><h3>${e(p[0])}</h3><b>${eur(p[2])}</b><a class="btn sm" href="#">Añadir a la cesta</a></div>`).join('')}</div></section>`,
    oferta: `<section class="sec"><div class="offer"><img class="bg" src="${F(4)}" alt=""><p class="kick">Solo esta semana</p><h2>-15 % en ${e(k.services[0][0].toLowerCase())}</h2><p>Hasta el domingo. Escríbenos y te lo guardamos.</p><a class="btn" href="#contacto">Aprovechar</a></div></section>`,
    reservas: `<section class="sec alt"><h2>Reserva online</h2><p>Elige servicio, día y hora. Te confirmamos por WhatsApp.</p><div class="pills">${k.services.slice(0, 3).map((s: string[]) => `<span>${e(s[0])}</span>`).join('')}</div><div class="pills"><span>Lun</span><span>Mar</span><span>Mié</span><span>Jue</span><span>Vie</span></div><a class="btn" href="#">Confirmar reserva</a></section>`,
    temporada: `<section class="season"><span>🎄</span><div><b>Especial Navidad</b><p>Regala una tarjeta regalo y llévate un 10 % extra.</p></div><a class="btn" href="#">Ver tarjetas regalo</a></section>`,
    texto: `<section class="sec"><h2>Un título</h2><p>Escribe aquí lo que quieras contar a tus clientes.</p></section>`,
    pie: `<footer>© ${new Date().getFullYear()} ${e(d.nombre)} · ${e(k.dir)}</footer>`,
    foto: F(3),
  };
}

export function plantilla(plan: Plan, d: Datos): string {
  const p = piezas(d);
  const partes = [p.portada, p.servicios];
  if (plan !== 'basica') partes.push(p.oferta, p.tienda);
  if (plan === 'boutique') partes.unshift(p.temporada), partes.push(p.reservas);
  partes.push(p.galeria, p.horario, p.contacto, p.pie);
  return partes.join('\n');
}

export function bloques(plan: Plan, d: Datos) {
  const p = piezas(d);
  const b: any[] = [
    { id: 'portada', label: '🖼️ Portada', content: p.portada },
    { id: 'servicios', label: '✂️ Servicios', content: p.servicios },
    { id: 'galeria', label: '📷 Galería', content: p.galeria },
    { id: 'horario', label: '🕒 Horario', content: p.horario },
    { id: 'contacto', label: '📞 Contacto', content: p.contacto },
    { id: 'texto', label: '📝 Texto', content: p.texto },
    { id: 'foto', label: '🏞️ Foto', content: { type: 'image', src: p.foto, style: { width: '100%', 'border-radius': '18px' } } },
    { id: 'boton', label: '🔘 Botón', content: '<a class="btn" href="#contacto">Contactar</a>' },
  ];
  if (plan !== 'basica') b.push({ id: 'tienda', label: '🛍️ Tienda', content: p.tienda }, { id: 'oferta', label: '🏷️ Oferta', content: p.oferta });
  if (plan === 'boutique') b.push({ id: 'reservas', label: '📅 Reservas', content: p.reservas }, { id: 'temporada', label: '🎄 Aviso de fecha', content: p.temporada });
  return b.map((x) => ({ ...x, category: 'Bloques' }));
}

export const CSS = `
*{box-sizing:border-box}body{margin:0;font-family:Inter,sans-serif;color:#17151c;background:#fff;line-height:1.55}
h1,h2,h3{font-family:'Cormorant Garamond',serif;margin:0 0 12px;line-height:1.05}h1{font-size:64px}h2{font-size:40px}h3{font-size:24px}
.hero,.offer{position:relative;overflow:hidden;color:#fff;isolation:isolate}.hero{min-height:560px;display:flex;align-items:center;padding:60px 6vw;background:#111}
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2}.hero::before,.offer::before{content:'';position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,rgba(10,10,14,.82),rgba(10,10,14,.15))}
.hero .in{max-width:640px}.kick{text-transform:uppercase;letter-spacing:.14em;font-size:13px;font-weight:600;opacity:.85}.sub{font-size:20px;margin:8px 0 26px}
.btn{display:inline-block;background:#7b46d1;color:#fff;text-decoration:none;font-weight:600;padding:14px 24px;border-radius:999px;margin:4px 4px 4px 0}
.btn.g{background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.5)}.btn.sm{padding:10px 16px;font-size:14px}
.sec{padding:72px 6vw}.alt{background:#f6f3fb}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}.cards.four{grid-template-columns:repeat(4,1fr)}
.card{background:#fff;border:1px solid #ece8f3;border-radius:22px;padding:14px;display:flex;flex-direction:column;gap:6px;color:inherit;text-decoration:none}
.card img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:14px}.card b{color:#7b46d1;font-size:18px}
.card.c{padding:24px}
.gal{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}.gal img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:16px}
.duo{display:grid;grid-template-columns:1fr 1fr;gap:40px}table{border-collapse:collapse;width:100%}td{padding:10px 0;border-bottom:1px solid #eee}
.offer{border-radius:28px;padding:60px;background:#222}
.pills{display:flex;gap:10px;flex-wrap:wrap;margin:14px 0}.pills span{border:1px solid #d9cfee;border-radius:999px;padding:8px 16px;background:#fff}
.season{display:flex;align-items:center;gap:18px;padding:16px 6vw;background:#c8102e;color:#fff}.season span{font-size:34px}.season p{margin:0}.season .btn{margin-left:auto;background:#fff;color:#c8102e}
footer{padding:30px 6vw;color:#777;font-size:14px;border-top:1px solid #eee}
@media(max-width:600px){h1{font-size:44px}.cards,.cards.four,.gal,.duo{grid-template-columns:1fr}.season{flex-wrap:wrap}}
`;
