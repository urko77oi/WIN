// Bloques y plantilla de partida del editor visual (GrapesJS), en castellano y sin tecnicismos.
type Plan = 'basica' | 'recomendada' | 'boutique';
const F = (n: number) => `/plantillas/fotos/pelu-${n}.webp`;

const portada = `<section class="hero">
  <div class="in"><p class="kick">Desde 2009 · La Seu d'Urgell</p><h1>Estudio Corte</h1>
  <p class="sub">Cortes, color y peinados con cita en dos toques.</p>
  <a class="btn" href="#contacto">Pedir cita</a> <a class="btn g" href="#servicios">Ver servicios</a></div></section>`;

const servicios = `<section class="sec" id="servicios"><h2>Servicios</h2><div class="cards">
  <div class="card"><img src="${F(2)}" alt="Corte"><h3>Corte</h3><p>Lavado, corte y peinado.</p><b>15 €</b></div>
  <div class="card"><img src="${F(3)}" alt="Color"><h3>Color</h3><p>Tinte o mechas con productos suaves.</p><b>35 €</b></div>
  <div class="card"><img src="${F(4)}" alt="Peinado"><h3>Peinado</h3><p>Para bodas, fiestas y eventos.</p><b>20 €</b></div></div></section>`;

const galeria = `<section class="sec"><h2>Galería</h2><div class="gal"><img src="${F(5)}" alt=""><img src="${F(6)}" alt=""><img src="${F(1)}" alt=""><img src="${F(2)}" alt=""></div></section>`;

const horario = `<section class="sec duo"><div><h2>Horario</h2><table><tr><td>Lunes a viernes</td><td>10:00 a 20:00</td></tr><tr><td>Sábado</td><td>9:00 a 14:00</td></tr><tr><td>Domingo</td><td>Cerrado</td></tr></table></div>
  <div><h2>Dónde estamos</h2><p>Carrer Major 1, La Seu d'Urgell</p><a class="btn" href="https://maps.google.com">Cómo llegar</a></div></section>`;

const contacto = `<section class="sec contact" id="contacto"><h2>Contacto</h2><div class="cards">
  <a class="card c" href="tel:+34600000000"><h3>Llámanos</h3><p>600 000 000</p></a>
  <a class="card c" href="https://wa.me/34600000000"><h3>WhatsApp</h3><p>Escríbenos</p></a>
  <a class="card c" href="mailto:hola@estudiocorte.es"><h3>Correo</h3><p>hola@estudiocorte.es</p></a></div></section>`;

const tienda = `<section class="sec alt"><h2>Tienda online</h2><div class="cards four">
  ${[1, 2, 3, 4].map((i) => `<div class="card"><img src="/plantillas/fotos/pelu-${i + 2}.webp" alt=""><h3>Producto ${i}</h3><b>${12 + i * 4},00 €</b><a class="btn sm" href="#">Añadir a la cesta</a></div>`).join('')}</div></section>`;

const oferta = `<section class="sec"><div class="offer"><p class="kick">Solo esta semana</p><h2>-15 % en color los martes</h2><p>De 16:00 a 19:00. Pide tu cita.</p><a class="btn" href="#contacto">Aprovechar</a></div></section>`;

const reservas = `<section class="sec alt"><h2>Reserva tu cita</h2><p>Elige servicio, día y hora. Te confirmamos por WhatsApp.</p><div class="pills"><span>Corte</span><span>Color</span><span>Peinado</span></div><div class="pills"><span>Lun 14</span><span>Mar 15</span><span>Mié 16</span><span>Jue 17</span></div><a class="btn" href="#">Confirmar reserva</a></section>`;

const temporada = `<section class="season"><span>🎄</span><div><b>Especial Navidad</b><p>Regala una tarjeta regalo y llévate un 10 % extra.</p></div><a class="btn" href="#">Ver tarjetas regalo</a></section>`;

const texto = `<section class="sec"><h2>Un título</h2><p>Escribe aquí lo que quieras contar a tus clientes.</p></section>`;

export function plantilla(plan: Plan): string {
  const partes = [portada, servicios];
  if (plan !== 'basica') partes.push(oferta, tienda);
  if (plan === 'boutique') partes.unshift(temporada), partes.push(reservas);
  partes.push(galeria, horario, contacto, `<footer>© Estudio Corte · Web de ejemplo</footer>`);
  return partes.join('\n');
}

export function bloques(plan: Plan) {
  const b = [
    { id: 'portada', label: '🖼️ Portada', content: portada },
    { id: 'servicios', label: '✂️ Servicios', content: servicios },
    { id: 'galeria', label: '📷 Galería', content: galeria },
    { id: 'horario', label: '🕒 Horario', content: horario },
    { id: 'contacto', label: '📞 Contacto', content: contacto },
    { id: 'texto', label: '📝 Texto', content: texto },
    { id: 'foto', label: '🏞️ Foto', content: { type: 'image', src: F(3), style: { width: '100%', 'border-radius': '18px' } } },
    { id: 'boton', label: '🔘 Botón', content: '<a class="btn" href="#contacto">Pedir cita</a>' },
  ];
  if (plan !== 'basica') b.push({ id: 'tienda', label: '🛍️ Tienda', content: tienda }, { id: 'oferta', label: '🏷️ Oferta', content: oferta });
  if (plan === 'boutique') b.push({ id: 'reservas', label: '📅 Reservas', content: reservas }, { id: 'temporada', label: '🎄 Aviso de fecha', content: temporada });
  return b.map((x) => ({ ...x, category: 'Bloques' }));
}

export const CSS = `
*{box-sizing:border-box}body{margin:0;font-family:Inter,sans-serif;color:#17151c;background:#fff;line-height:1.55}
h1,h2,h3{font-family:'Cormorant Garamond',serif;margin:0 0 12px;line-height:1.05}h1{font-size:64px}h2{font-size:40px}h3{font-size:24px}
.hero{min-height:560px;display:flex;align-items:center;padding:60px 6vw;background:linear-gradient(90deg,rgba(10,10,14,.78),rgba(10,10,14,.2)),url(${F(1)}) center/cover;color:#fff}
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
.offer{border-radius:28px;padding:60px;background:linear-gradient(90deg,rgba(20,10,30,.85),rgba(20,10,30,.3)),url(${F(6)}) center/cover;color:#fff}
.pills{display:flex;gap:10px;flex-wrap:wrap;margin:14px 0}.pills span{border:1px solid #d9cfee;border-radius:999px;padding:8px 16px;background:#fff}
.season{display:flex;align-items:center;gap:18px;padding:16px 6vw;background:#c8102e;color:#fff}.season span{font-size:34px}.season p{margin:0}.season .btn{margin-left:auto;background:#fff;color:#c8102e}
footer{padding:30px 6vw;color:#777;font-size:14px;border-top:1px solid #eee}
@media(max-width:600px){h1{font-size:44px}.cards,.cards.four,.gal,.duo{grid-template-columns:1fr}.season{flex-wrap:wrap}}
`;
