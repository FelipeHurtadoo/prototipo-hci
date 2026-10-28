/**
 * Pares boceto en papel / pantalla implementada para la vista de calcado.
 * El boceto se dibuja debajo y la pantalla encima; ambos se estiran al
 * mismo marco para que el borde del telefono dibujado coincida con el real.
 * sketch: null indica una pantalla que todavia no tiene boceto escaneado.
 */
export const TRACINGS = [
  {
    id: 'login-v1',
    code: 'UI-002',
    name: 'Inicio de sesión',
    note: 'Primera versión del boceto',
    sketch: '/calcado/login-v1-boceto.jpg',
    screen: '/calcado/login-v1-pantalla.png',
  },
  {
    id: 'login-v2',
    code: 'UI-002',
    name: 'Inicio de sesión',
    note: 'Segunda versión del boceto',
    sketch: '/calcado/login-v2-boceto.jpg',
    screen: '/calcado/login-v2-pantalla.png',
  },
  {
    id: 'registro',
    code: 'UI-003',
    name: 'Registro',
    note: 'Parte superior del formulario',
    sketch: '/calcado/registro-boceto.jpg',
    screen: '/calcado/registro-pantalla.png',
  },
  {
    id: 'registro-continuacion',
    code: 'UI-003',
    name: 'Registro',
    note: 'Parte inferior del formulario',
    sketch: '/calcado/registro-continuacion-boceto.jpg',
    screen: '/calcado/registro-continuacion-pantalla.png',
  },
  {
    id: 'recuperar',
    code: 'UI-017',
    name: 'Recuperar contraseña',
    sketch: '/calcado/recuperar-boceto.jpg',
    screen: '/calcado/recuperar-pantalla.png',
  },
  {
    id: 'inicio',
    code: 'UI-004',
    name: 'Inicio',
    sketch: '/calcado/inicio-boceto.jpg',
    screen: '/calcado/inicio-pantalla.png',
  },
  {
    id: 'postulaciones',
    code: 'UI-012',
    name: 'Mis postulaciones',
    sketch: '/calcado/postulaciones-boceto.jpg',
    screen: '/calcado/postulaciones-pantalla.png',
  },
  {
    id: 'estado-postulacion',
    code: 'UI-013',
    name: 'Detalle de postulación',
    sketch: '/calcado/estado-postulacion-boceto.jpg',
    screen: '/calcado/estado-postulacion-pantalla.png',
  },
  {
    id: 'perfil',
    code: 'UI-014',
    name: 'Perfil',
    note: 'Encabezado y datos de contacto',
    sketch: '/calcado/perfil-boceto.jpg',
    screen: '/calcado/perfil-pantalla.png',
  },
  {
    id: 'perfil-experiencia',
    code: 'UI-014',
    name: 'Perfil',
    note: 'Experiencia y educación (desplazado)',
    sketch: '/calcado/perfil-experiencia-boceto.jpg',
    screen: '/calcado/perfil-experiencia-pantalla.png',
  },
]
