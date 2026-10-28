/**
 * Registro unico de pantallas del prototipo.
 * Cada pantalla tiene un codigo UI-0XX que se muestra en pantalla cuando
 * el "modo documentacion" esta activo, para poder tomar capturas
 * identificables en el informe de Laboratorio de Usabilidad.
 *
 * El orden de este arreglo es tambien el orden de las rutas en la memoria
 * tecnica del proyecto.
 */
export const SCREENS = [
  { code: 'UI-001', name: 'Splash', path: '/', group: 'Acceso' },
  { code: 'UI-002', name: 'Inicio de sesión', path: '/login', group: 'Acceso' },
  { code: 'UI-003', name: 'Registro', path: '/registro', group: 'Acceso' },
  { code: 'UI-004', name: 'Inicio', path: '/app/inicio', group: 'Principal' },
  { code: 'UI-005', name: 'Búsqueda', path: '/app/buscar', group: 'Búsqueda' },
  { code: 'UI-006', name: 'Resultados', path: '/app/buscar?q=', group: 'Búsqueda' },
  { code: 'UI-007', name: 'Filtros', path: '/app/filtros', group: 'Búsqueda' },
  { code: 'UI-008', name: 'Detalle de oferta', path: '/app/oferta/:id', group: 'Búsqueda' },
  { code: 'UI-009', name: 'Postulación', path: '/app/postular/:id', group: 'Postulación' },
  { code: 'UI-010', name: 'Confirmación de postulación', path: '/app/postulacion-enviada/:id', group: 'Postulación' },
  { code: 'UI-011', name: 'Favoritos', path: '/app/favoritos', group: 'Principal' },
  { code: 'UI-012', name: 'Mis postulaciones', path: '/app/postulaciones', group: 'Principal' },
  { code: 'UI-013', name: 'Detalle de postulación', path: '/app/postulaciones/:id', group: 'Postulación' },
  { code: 'UI-014', name: 'Perfil', path: '/app/perfil', group: 'Principal' },
  { code: 'UI-015', name: 'Editar perfil', path: '/app/perfil/editar', group: 'Perfil' },
  { code: 'UI-016', name: 'Notificaciones', path: '/app/notificaciones', group: 'Principal' },
  { code: 'UI-017', name: 'Recuperar contraseña', path: '/recuperar', group: 'Acceso' },
  { code: 'UI-018', name: 'Empleos cerca de mí', path: '/app/cerca', group: 'Búsqueda' },
  { code: 'UI-019', name: 'Mapa de navegación', path: '/mapa-navegacion', group: 'Documentación' },
  { code: 'UI-020', name: 'Calcado', path: '/calcado', group: 'Documentación' },
  { code: 'UI-021', name: 'Información del proyecto', path: '/proyecto', group: 'Documentación' },
]

export const screenByCode = (code) => SCREENS.find((s) => s.code === code)
