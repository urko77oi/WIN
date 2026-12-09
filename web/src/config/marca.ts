// Datos de la empresa y de los planes. Cambia aquí y se actualiza toda la web.
// PROVISIONAL: nombre, dominio, contacto y precios están pendientes de confirmar.
// Ojo con el nombre: "La web de webs" (lawebdewebs.com) ya es una agencia española
// y webdewebs.com está en uso. Ver README.md, apartado "Nombre y dominio".

export const marca = {
  nombre: 'Web de Webs',
  eslogan: 'Webs profesionales para negocios de verdad, hechas con preguntas sencillas.',
  dominio: 'https://webdewebs.es',
  correo: 'hola@webdewebs.es',
  telefono: '+34 600 000 000',
  whatsapp: '34600000000',
  zona: "La Seu d'Urgell y Pirineu",
  provisional: true,
};

export type PlanId = 'basica' | 'recomendada' | 'boutique';

export interface Plan {
  id: PlanId;
  nombre: string;
  precio: string;       // lo que se ve grande
  unidad: string;       // texto pequeño junto al precio
  quien: string;
  boton: 'btn-main' | 'btn-ghost';
  cinta?: string;
  clase?: string;
  incluye: string[];    // "+ " delante = viene del plan anterior
  ventajas: string[];   // 3 líneas cortas para la comparativa
}

// Solo cuota mensual (decidido 2026-12-09, sin IVA): alta de 99 € o, sin alta, permanencia de 12 meses.
export const alta = { precio: '99 €', permanencia: 12 };
export const planes: Plan[] = [
  {
    id: 'basica', nombre: 'Básica', precio: '39 €', unidad: '/ mes + IVA',
    quien: 'Tu carta de presentación: clara, bonita y lista para el móvil.',
    boton: 'btn-ghost',
    incluye: ['Web de una página con tus servicios', 'Dominio y alojamiento incluidos', 'Diseño adaptado a móvil', 'Portada animada y carrusel de fotos', 'Mapa, horario, llamada y WhatsApp', 'Certificado de seguridad (candado)', 'Ayuda por correo'],
    ventajas: ['Web de presentación', 'Contacto, mapa y WhatsApp', 'Lista para móvil'],
  },
  {
    id: 'recomendada', nombre: 'Recomendada', precio: '79 €', unidad: '/ mes + IVA',
    quien: 'Para vender por internet, con un diseño tan cuidado como el de las grandes marcas.',
    boton: 'btn-ghost', cinta: 'El más elegido', clase: 'mid',
    incluye: ['+ Todo lo del plan Básica', 'Tienda online con cesta y pago con tarjeta', 'Diseño de alto nivel: carruseles, 3D y animaciones', 'Ofertas con cuenta atrás', 'Pedidos, stock y envíos', 'Ayuda por chat'],
    ventajas: ['Tienda online con cesta', 'Diseño de alto nivel con movimiento', 'Pago con tarjeta'],
  },
  {
    id: 'boutique', nombre: 'Boutique', precio: '149 €', unidad: '/ mes + IVA',
    quien: 'Para crecer sin preocuparte: una persona que te cuida la web, Google y tus números.',
    boton: 'btn-main', cinta: 'Atención personal', clase: 'top',
    incluye: ['+ Todo lo del plan Recomendada', 'Una persona de contacto que te conoce', 'Decoración por fechas: Navidad, Sant Jordi, rebajas…', 'Posicionamiento en Google (SEO)', 'Estadísticas de Google cada semana', 'Panel de control para editar fotos y textos', 'Reservas online y tarjeta regalo', 'Mantenimiento, seguridad y copias diarias'],
    ventajas: ['Persona de contacto dedicada', 'Temas por fechas y reservas', 'SEO, estadísticas y panel de control'],
  },
];

// Comparativa: 1 = sí, 0 = no, texto = detalle.
export const comparativa: [string, ...(0 | 1 | string)[]][] = [
  ['Web adaptada a móvil', 1, 1, 1],
  ['Dominio propio y candado de seguridad', 1, 1, 1],
  ['Contacto, mapa y WhatsApp', 1, 1, 1],
  ['Portada animada y carruseles', 1, 1, 1],
  ['Tienda online con pago con tarjeta', 0, 1, 1],
  ['Diseño de alto nivel (3D, parallax, cuenta atrás)', 0, 1, 1],
  ['Decoración automática por fechas señaladas', 0, 0, 1],
  ['Reservas online y tarjeta regalo', 0, 0, 1],
  ['Posicionamiento en Google (SEO)', 'Básico', 'Básico', 'Completo y mensual'],
  ['Estadísticas de Google', 0, 0, 'Informe semanal'],
  ['Panel de control', 0, 0, 1],
  ['Mantenimiento y copias de seguridad', 0, 'Semanales', 'Diarias'],
  ['Atención', 'Correo', 'Chat', 'Persona dedicada'],
];
