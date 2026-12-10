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
  // Dónde llegan los formularios (Formspree, n8n, Make, un endpoint propio en Coolify...).
  // Vacío = se abre el correo del visitante con el mensaje ya escrito.
  formulario: import.meta.env.PUBLIC_FORM_ENDPOINT || '',
};

// Países para los que preparamos la web (prefijo y dominio sugerido).
export const paises: [string, string, string][] = [
  ['ES', 'España', '.es'], ['AD', 'Andorra', '.ad'], ['FR', 'Francia', '.fr'], ['PT', 'Portugal', '.pt'],
  ['MX', 'México', '.mx'], ['AR', 'Argentina', '.com.ar'], ['CO', 'Colombia', '.co'], ['CL', 'Chile', '.cl'],
  ['PE', 'Perú', '.pe'], ['US', 'Estados Unidos', '.com'], ['GB', 'Reino Unido', '.co.uk'], ['XX', 'Otro país', '.com'],
];

export type PlanId = 'basica' | 'recomendada' | 'boutique';

export interface Plan {
  id: PlanId;
  nombre: string;
  precio: string;       // cuota mensual, lo que se ve grande
  entrada: string;      // pago único al empezar (diseño y puesta en marcha)
  unidad: string;       // texto pequeño junto al precio
  quien: string;
  boton: 'btn-main' | 'btn-ghost';
  cinta?: string;
  clase?: string;
  incluye: string[];    // "+ " delante = viene del plan anterior
  ventajas: string[];   // 3 líneas cortas para la comparativa
}

// Datos fiscales para los textos legales. PENDIENTE: rellenar antes de publicar.
export const empresa = {
  razon: '[RAZÓN SOCIAL]', nif: '[NIF/CIF]', domicilio: '[DOMICILIO FISCAL]',
  registro: '[DATOS DEL REGISTRO MERCANTIL, si es sociedad]', proveedorFormularios: '[PROVEEDOR DEL FORMULARIO, p. ej. Formspree]',
};

// Entrada + cuota (decidido 2026-12-10, sin IVA, igual que el plan de empresa). La entrada paga el diseño y la puesta en marcha.
export const pago = { permanencia: 12, entrada: '50 % al aceptar y 50 % al publicar', anual: '12 meses al precio de 11 pagando el año por adelantado', dominio: 'El dominio siempre está a tu nombre' };
export const planes: Plan[] = [
  {
    id: 'basica', nombre: 'Básica', precio: '29 €', entrada: '399 €', unidad: '/ mes + IVA',
    quien: 'Tu carta de presentación: clara, bonita y lista para el móvil. Nosotros la mantenemos por ti.',
    boton: 'btn-ghost',
    incluye: ['Web de una página con tus servicios', 'Dominio y alojamiento incluidos', 'Diseño adaptado a móvil', 'Portada animada y carrusel de fotos', 'Mapa, horario, llamada y WhatsApp', 'Un cambio al mes de textos o fotos: nos lo pides y lo hacemos', 'Ayuda por correo'],
    ventajas: ['Web de presentación', 'Un cambio al mes incluido', 'Sin editor: lo hacemos nosotros'],
  },
  {
    id: 'recomendada', nombre: 'Recomendada', precio: '59 €', entrada: '899 €', unidad: '/ mes + IVA',
    quien: 'Para vender por internet y cambiar tu web tú mismo, con un diseño de gran marca.',
    boton: 'btn-ghost', cinta: 'El más elegido', clase: 'mid',
    incluye: ['+ Todo lo del plan Básica', 'Editor sencillo: cambia textos, fotos y precios cuando quieras', 'Panel de estadísticas sencillo: visitas, llamadas y clics', 'Tienda online con cesta y pago con tarjeta', 'Diseño de alto nivel: carruseles, 3D y animaciones', 'Ayuda por chat'],
    ventajas: ['Editor sencillo', 'Estadísticas sencillas', 'Tienda online'],
  },
  {
    id: 'boutique', nombre: 'Boutique', precio: '129 €', entrada: '1.900 €', unidad: '/ mes + IVA',
    quien: 'Para crecer sin preocuparte: una persona que te cuida la web, Google, tu competencia y tus números.',
    boton: 'btn-main', cinta: 'Atención personal', clase: 'top',
    incluye: ['+ Todo lo del plan Recomendada', 'Editor completo: añade secciones, páginas y bloques', 'Estadísticas completas: Google Analytics y Search Console', 'Estudio semanal de tu competencia: precios, reseñas y posición', 'SEO y posicionamiento profesional en Google y Maps', 'Una persona de contacto que te conoce', 'Decoración por fechas: Navidad, Sant Jordi, rebajas…', 'Reservas online y tarjeta regalo'],
    ventajas: ['Editor y estadísticas completos', 'Estudio de competencia', 'SEO profesional y persona dedicada'],
  },
];

// Comparativa: 1 = sí, 0 = no, texto = detalle.
export const comparativa: [string, ...(0 | 1 | string)[]][] = [
  ['Web adaptada a móvil, dominio y candado', 1, 1, 1],
  ['Contacto, mapa y WhatsApp', 1, 1, 1],
  ['Cambios de textos y fotos', '1 al mes, los hacemos nosotros', 'Tú mismo, sin límite', 'Tú mismo o nosotros'],
  ['Editor', 0, 'Sencillo', 'Completo'],
  ['Estadísticas', 0, 'Sencillas', 'Completas (Analytics y Search Console)'],
  ['Tienda online con pago con tarjeta', 0, 1, 1],
  ['Diseño de alto nivel (3D, parallax, cuenta atrás)', 0, 1, 1],
  ['Estudio de competencia', 0, 0, 'Semanal'],
  ['SEO y posicionamiento en Google y Maps', 'Básico', 'Básico', 'Profesional y mensual'],
  ['Decoración automática por fechas señaladas', 0, 0, 1],
  ['Reservas online y tarjeta regalo', 0, 0, 1],
  ['Atención', 'Correo', 'Chat', 'Persona dedicada'],
  ['Entrada (pago único)', '399 €', '899 €', '1.900 €'],
];
