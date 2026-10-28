/**
 * Informacion academica del proyecto y justificacion de diseño.
 * Alimenta el panel derecho del escritorio y la pantalla UI-021.
 * Cada principio apunta a la pantalla donde se puede observar en el prototipo.
 */

export const PROJECT = {
  name: 'DreamJob',
  tagline: 'Tu trabajo soñado, en un mismo lugar',
  course: 'Diseño y Evaluación de GUIs',
  lab: 'Laboratorio de Usabilidad · Universidad del Quindío',
  summary:
    'Aplicación móvil de búsqueda de empleo. Permite buscar ofertas por cargo, ubicación y filtros, revisar el detalle de cada vacante, postularse con la hoja de vida y seguir el estado de cada postulación hasta la entrevista.',
}

export const TEAM = [
  { name: 'Juan David Cardozo Torres', email: 'juand.cardozot@uqvirtual.edu.co', initials: 'JC' },
  { name: 'Juan Felipe Hurtado Londoño', email: 'juanf.hurtadol@uqvirtual.edu.co', initials: 'JH' },
  { name: 'Camilo Ruiz López', email: 'camilo.ruizl@uqvirtual.edu.co', initials: 'CR' },
]

/**
 * Patrones de interaccion definidos en la seccion 4 del documento,
 * con la ruta del prototipo que implementa cada paso.
 */
export const PATTERNS = [
  {
    id: 'busqueda',
    title: 'Búsqueda y postulación a un empleo',
    notation: 'CTT',
    steps: [
      { task: 'Ingresar cargo deseado', type: 'Interacción', code: 'UI-005', to: '/app/buscar' },
      { task: 'Seleccionar ubicación', type: 'Interacción', code: 'UI-005', to: '/app/buscar' },
      { task: 'Aplicar filtros adicionales (opcional)', type: 'Interacción', code: 'UI-007', to: '/app/filtros' },
      { task: 'Mostrar resultados', type: 'Sistema', code: 'UI-006', to: '/app/buscar?q=desarrollador' },
      { task: 'Ver detalle de la oferta', type: 'Interacción', code: 'UI-008', to: '/app/oferta/job-001' },
      { task: 'Adjuntar / confirmar hoja de vida', type: 'Interacción', code: 'UI-009', to: '/app/postular/job-001' },
      { task: 'Confirmar envío de postulación', type: 'Sistema', code: 'UI-010', to: '/app/postular/job-001' },
      { task: 'Seguir el estado de la postulación', type: 'Usuario', code: 'UI-013', to: '/app/postulaciones' },
    ],
  },
  {
    id: 'acceso',
    title: 'Registro e inicio de sesión',
    notation: 'HTA',
    steps: [
      { task: 'Ingresar correo y contraseña', type: 'Interacción', code: 'UI-002', to: '/login' },
      { task: 'Validar credenciales y conceder acceso', type: 'Sistema', code: 'UI-004', to: '/login' },
      { task: 'Crear cuenta: datos personales', type: 'Interacción', code: 'UI-003', to: '/registro' },
      { task: 'Crear cuenta: contraseña, ciudad y términos', type: 'Interacción', code: 'UI-003', to: '/registro' },
      { task: 'Solicitar recuperación de contraseña', type: 'Interacción', code: 'UI-017', to: '/recuperar' },
    ],
  },
  {
    id: 'perfil',
    title: 'Editar perfil',
    notation: 'GOMS',
    steps: [
      { task: 'Acceder al perfil', type: 'Interacción', code: 'UI-014', to: '/app/perfil' },
      { task: 'Modificar información personal y de contacto', type: 'Interacción', code: 'UI-015', to: '/app/perfil/editar' },
      { task: 'Validar campos obligatorios', type: 'Sistema', code: 'UI-015', to: '/app/perfil/editar' },
      { task: 'Guardar y recibir confirmación', type: 'Sistema', code: 'UI-015', to: '/app/perfil/editar' },
      { task: 'Elegir o subir hoja de vida (método alterno)', type: 'Interacción', code: 'UI-009', to: '/app/postular/job-001' },
    ],
  },
]

export const AFFORDANCES = [
  {
    title: 'Botones con peso visual',
    detail:
      'La acción principal es una superficie llena en verde pino; la secundaria tiene borde y fondo blanco. El peso indica cuál es la acción esperada.',
    where: 'UI-002 Iniciar sesión · UI-009 Postulación',
  },
  {
    title: 'Campos que se ven editables',
    detail:
      'Recuadro con borde, esquinas redondeadas, icono a la izquierda y texto de ejemplo en gris. Al enfocarse el borde cambia de color.',
    where: 'UI-002 · UI-003 · UI-017',
  },
  {
    title: 'Ojo para mostrar la contraseña',
    detail: 'El icono del ojo dentro del campo invita a tocarlo para revelar u ocultar lo escrito.',
    where: 'UI-002 · UI-003',
  },
  {
    title: 'Selector con flecha',
    detail: 'La flecha hacia abajo en "Ciudad" indica que el campo despliega una lista de opciones.',
    where: 'UI-003 Registro',
  },
  {
    title: 'Tarjeta cortada en el carrusel',
    detail:
      'En "Recomendados para ti" la segunda tarjeta queda recortada en el borde: sugiere que hay más contenido desplazando horizontalmente.',
    where: 'UI-004 Inicio',
  },
  {
    title: 'Chevron en filas navegables',
    detail: 'Las tarjetas que llevan a otra pantalla terminan en ›, que anticipa el desplazamiento hacia una vista de detalle.',
    where: 'UI-012 Mis postulaciones',
  },
  {
    title: 'Estados deshabilitados',
    detail:
      'Un botón gris y sin contraste ("Aplicar filtros" sin resultados, "Guardar cambios" sin cambios) comunica que todavía no se puede pulsar.',
    where: 'UI-007 · UI-015',
  },
  {
    title: 'Respuesta al contacto',
    detail:
      'Los elementos pulsables se comprimen levemente al tocarlos (escala 0.98) y el corazón se agranda al guardar: confirman el toque en una pantalla táctil sin hover.',
    where: 'Toda la aplicación',
  },
  {
    title: 'Objetivos táctiles de 44 px',
    detail: 'Los iconos de acción ocupan 44×44 px aunque el glifo sea de 18 px. Los botones principales y los campos miden 52 px y la barra inferior 58 px.',
    where: 'Toda la aplicación',
  },
]

export const GESTALT = [
  {
    law: 'Proximidad',
    detail:
      'Cada etiqueta queda pegada a su campo y separada del siguiente bloque. En filtros, los criterios se agrupan en siete bloques con título.',
    where: 'UI-003 · UI-007',
  },
  {
    law: 'Semejanza',
    detail:
      'Todas las ofertas usan la misma tarjeta y todos los chips el mismo estilo. Lo que se ve igual se entiende como del mismo tipo y se comporta igual.',
    where: 'UI-004 · UI-006 · UI-011',
  },
  {
    law: 'Región común',
    detail:
      'Las tarjetas blancas sobre el fondo crema encierran la información de una oferta, una postulación o una sección del perfil, separándola del resto.',
    where: 'UI-012 · UI-014',
  },
  {
    law: 'Continuidad',
    detail:
      'La barra de cinco segmentos de una postulación y la línea vertical del historial se leen como un recorrido continuo de "Enviada" a "Finalizada".',
    where: 'UI-012 · UI-013',
  },
  {
    law: 'Cierre',
    detail:
      'La tarjeta recortada del carrusel se completa mentalmente, y el símbolo de la marca se reconoce como burbuja aunque su contorno sea abierto en la cola.',
    where: 'UI-004 · Logotipo',
  },
  {
    law: 'Figura y fondo',
    detail:
      'Las hojas inferiores aparecen sobre un fondo oscurecido y la cabecera del perfil usa verde pino sólido: la figura activa se separa claramente del fondo.',
    where: 'UI-009 · UI-014',
  },
  {
    law: 'Simplicidad (Prägnanz)',
    detail: 'Iconos de trazo simple y una sola acción principal por pantalla: la forma más sencilla se interpreta primero.',
    where: 'Toda la aplicación',
  },
]

export const METAPHORS = [
  { icon: 'Home', label: 'Casa', meaning: 'Inicio: el punto de partida de la aplicación' },
  { icon: 'Search', label: 'Lupa', meaning: 'Buscar ofertas' },
  { icon: 'Heart', label: 'Corazón', meaning: 'Favoritos: lo que me gusta y quiero guardar' },
  { icon: 'FileText', label: 'Documento', meaning: 'Postulaciones: la hoja de vida enviada' },
  { icon: 'User', label: 'Silueta', meaning: 'Perfil de la persona' },
  { icon: 'Bell', label: 'Campana', meaning: 'Notificaciones: algo llama la atención' },
  { icon: 'MapPin', label: 'Pin de mapa', meaning: 'Ubicación y empleos cercanos' },
  { icon: 'SlidersHorizontal', label: 'Controles deslizantes', meaning: 'Filtros: ajustar la búsqueda' },
  { icon: 'Mail', label: 'Sobre', meaning: 'Correo electrónico' },
  { icon: 'Lock', label: 'Candado', meaning: 'Contraseña: dato protegido' },
  { icon: 'Eye', label: 'Ojo', meaning: 'Ver u ocultar la contraseña' },
  { icon: 'Briefcase', label: 'Maletín', meaning: 'Trabajo, empresa y modalidad' },
]

export const PALETTE = [
  { token: 'pine-600', hex: '#0B5C4B', role: 'Primario: acciones, estados activos, cabecera del perfil' },
  { token: 'pine-50', hex: '#EAF3EF', role: 'Superficies destacadas y confirmaciones' },
  { token: 'amber-400', hex: '#F0A03C', role: 'Acento de señal: contadores, foco, avisos' },
  { token: 'ink', hex: '#101E1A', role: 'Texto principal' },
  { token: 'ink-mute', hex: '#6B7A73', role: 'Texto secundario' },
  { token: 'paper', hex: '#F5F6F3', role: 'Fondo de la aplicación' },
  { token: 'info', hex: '#2A5CA8', role: 'Estado "En revisión"' },
  { token: 'danger', hex: '#B3261E', role: 'Errores y acciones destructivas' },
]

/** Pares de texto/fondo cuyo contraste se calcula en vivo en la pantalla. */
export const CONTRAST_PAIRS = [
  { fg: '#101E1A', bg: '#F5F6F3', label: 'Texto principal sobre fondo' },
  { fg: '#FFFFFF', bg: '#0B5C4B', label: 'Texto blanco sobre botón primario' },
  { fg: '#6B7A73', bg: '#FFFFFF', label: 'Texto secundario sobre tarjeta' },
  { fg: '#0B5C4B', bg: '#EAF3EF', label: 'Verde pino sobre chip claro' },
]

export const CONSISTENCY = [
  'Una acción conserva su nombre en todo el recorrido: "Postularme" → "Postularme a…" → "¡Postulación enviada!".',
  'Todas las pantallas de profundidad usan la misma cabecera con el botón de regreso a la izquierda.',
  'La tarjeta de oferta es el mismo componente en Inicio, Resultados, Favoritos y Cercanía.',
  'Todas las hojas inferiores se cierran igual: con Escape, con la X o tocando el fondo.',
  'La barra inferior tiene siempre los mismos cinco destinos en el mismo orden.',
  'Un solo estilo de botón primario, de campo y de chip en toda la aplicación.',
  'El estado de una postulación usa siempre el mismo color, la misma etiqueta y la misma barra de pasos.',
]

/** Otras heuristicas de usabilidad aplicadas (Nielsen). */
export const HEURISTICS = [
  {
    title: 'Visibilidad del estado del sistema',
    detail: 'Contador de resultados, de filtros activos y barra "Paso 4 de 5" en cada postulación. Esqueletos de carga mientras llegan los datos.',
  },
  {
    title: 'Prevención de errores',
    detail: 'Se bloquea la postulación duplicada, se confirma antes de retirar una postulación y se avisa al salir con cambios sin guardar.',
  },
  {
    title: 'Reconocer antes que recordar',
    detail: 'Búsquedas recientes como chips, recordatorio de la oferta durante la postulación y aviso "Ya te postulaste" en las tarjetas.',
  },
  {
    title: 'Retroalimentación',
    detail: 'Toda acción responde: mensajes emergentes al guardar favoritos o aplicar filtros, y una pantalla de confirmación al enviar la postulación.',
  },
  {
    title: 'Control y libertad',
    detail: 'Deshacer al quitar un favorito, botón de regreso en toda pantalla de profundidad y el splash se puede saltar tocándolo.',
  },
  {
    title: 'Accesibilidad',
    detail: 'Foco visible en ámbar, ningún estado depende solo del color, etiquetas para lectores de pantalla y respeto por "reducir movimiento".',
  },
]
