# Inventario de pantallas — DreamJob

Ficha de cada pantalla para la sección de **pantallas** del informe. La columna de estados
indica qué situaciones se pueden provocar y capturar durante la evaluación.

---

## UI-001 — Splash

**Ruta:** `/` · **Propósito:** dar entrada a la aplicación y establecer la identidad.

Logotipo, nombre, frase corta ("Tu próxima oportunidad ya está buscándote") e indicador de
carga. Transición automática a los 2 segundos; también avanza al tocar, porque una espera
forzada sin salida es una fricción sin beneficio.

Si ya hay sesión iniciada, la transición lleva directamente a UI-004 en vez de al login.

**Estados:** carga.

---

## UI-002 — Inicio de sesión

**Ruta:** `/login` · **Propósito:** dar acceso a la aplicación.

Logotipo, campo de correo, campo de contraseña con mostrar/ocultar, "¿Olvidaste tu
contraseña?", botón de inicio de sesión, acceso con Google y enlace a registro.

**Estados capturables:** vacío (inicial) · error de validación por campo · error general
"Completa los campos requeridos." · cargando · éxito con toast de bienvenida.

**Cómo provocar el error:** pulsar "Iniciar sesión" con los campos vacíos, o escribir un
correo sin `@`.

---

## UI-003 — Registro

**Ruta:** `/registro` · **Propósito:** crear una cuenta nueva.

Nombre, apellido, correo, contraseña, confirmar contraseña, ciudad, aceptación de términos
y botón de creación.

Incluye un **medidor de fortaleza de contraseña** con cuatro segmentos y etiqueta de texto,
y marcas de verificación en los campos ya válidos: retroalimentación mientras se escribe,
no solo al enviar.

**Estados capturables:** vacío · validación en vivo (campo válido con ✓) · errores por
campo · contraseñas que no coinciden · términos sin aceptar · cargando · éxito.

---

## UI-004 — Inicio

**Ruta:** `/app/inicio` · **Propósito:** punto de partida y orientación.

Saludo personalizado, buscador, selector de ubicación, acceso a filtros, accesos rápidos a
favoritos y postulaciones con contador, carrusel de recomendados, seis categorías con
número de ofertas y lista de publicados esta semana.

Las categorías muestran cuántas ofertas contienen antes de entrar, lo que evita el
recorrido en falso hacia una categoría vacía.

**Estados capturables:** cargando (esqueletos, ~650 ms al entrar) · contenido cargado ·
campana con contador de notificaciones sin leer.

---

## UI-005 — Búsqueda

**Ruta:** `/app/buscar` (sin término ni filtros) · **Propósito:** iniciar una búsqueda.

Campo de búsqueda, selector de ubicación, selector de orden, acceso a filtros con contador
de filtros activos y búsquedas recientes como chips pulsables.

**Estados capturables:** inicial con recientes · campo enfocado · buscando.

---

## UI-006 — Resultados

**Ruta:** `/app/buscar` con término o filtros activos · **Propósito:** revisar y comparar
ofertas.

Contador de resultados en texto ("8 ofertas encontradas"), enlace para limpiar filtros y
lista de tarjetas. Cada tarjeta muestra cargo, empresa, ubicación, modalidad, salario, tipo
de contrato, nivel, tiempo desde publicación, marca de la empresa y botón de favorito.

**Estados capturables:** con resultados · cargando (tres esqueletos) · **vacío** con dos
salidas ("Restablecer búsqueda" y "Revisar filtros") · tarjeta marcada como ya postulada.

**Cómo provocar el vacío:** buscar un término inexistente, por ejemplo "veterinario".

---

## UI-007 — Filtros

**Ruta:** `/app/filtros` · **Propósito:** acotar los resultados.

Siete grupos: ubicación, distancia, modalidad, tipo de contrato, salario mínimo, nivel de
experiencia y área profesional. Barra inferior fija con conteo en vivo, "Limpiar filtros" y
"Aplicar filtros".

Los cambios son un borrador: no afectan los resultados hasta pulsar "Aplicar".

**Estados capturables:** sin filtros ("Limpiar" deshabilitado) · con filtros y conteo en
vivo · **combinación sin resultados**, donde el conteo avisa en rojo y "Aplicar" queda
deshabilitado.

**Cómo provocar el conflicto:** ciudad Manizales + modalidad Remoto.

---

## UI-008 — Detalle de oferta

**Ruta:** `/app/oferta/:id` · **Propósito:** aportar la información para decidir si postularse.

Marca de la empresa, cargo, empresa, ubicación, modalidad, etiquetas de tecnología, cuatro
datos clave en cuadrícula (salario, contrato, experiencia, número de postulantes), fecha de
publicación, descripción, responsabilidades, requisitos y beneficios.

Botón "Postularme" fijo en la parte inferior, siempre visible sin importar el scroll, junto
al botón de favorito.

**Estados capturables:** normal · guardada en favoritos · **ya postulada** (aviso verde con
enlace al estado y el botón principal cambiado a "Ver mi postulación") · oferta inexistente.

---

## UI-009 — Postulación

**Ruta:** `/app/postular/:id` · **Propósito:** confirmar qué se envía antes de enviarlo.

Recordatorio de la oferta, datos del perfil con acceso a edición, hoja de vida seleccionada
con opción de cambiar, mensaje opcional con contador de caracteres y aviso de qué recibirá
la empresa.

**Estados capturables:** inicial · hoja inferior de selección de hoja de vida · mensaje
escrito con contador · enviando · pantalla de bloqueo si ya se postuló a esa oferta.

---

## UI-010 — Confirmación de postulación

**Ruta:** `/app/postulacion-enviada/:id` · **Propósito:** cerrar la tarea sin ambigüedad.

Sello de éxito animado, mensaje "¡Postulación enviada!", confirmación de a qué empresa se
envió, recordatorio de la oferta, bloque "Qué sigue" con los tres pasos del proceso y dos
salidas: "Ver mis postulaciones" y "Seguir buscando empleos".

**Estados capturables:** éxito (único estado).

---

## UI-011 — Favoritos

**Ruta:** `/app/favoritos` · **Propósito:** recuperar lo guardado.

Contador en la cabecera y lista de ofertas guardadas. Cada tarjeta permite abrir la oferta
o quitarla de la lista.

**Estados capturables:** **vacío** ("Tu lista está vacía") con botón para buscar empleos ·
con ofertas · toast de eliminación con opción de deshacer.

El prototipo arranca con favoritos vacío a propósito, para que el estado vacío sea lo
primero que vea la persona evaluada.

---

## UI-012 — Mis postulaciones

**Ruta:** `/app/postulaciones` · **Propósito:** seguir el avance de los procesos.

Contador, filtros por estado con número de postulaciones en cada uno y lista de tarjetas.
Cada tarjeta muestra la oferta, el estado y una barra de progreso de cinco pasos con la
leyenda "Paso N de 5".

**Estados capturables:** con postulaciones · filtrado por estado · **vacío general** ·
**vacío por filtro** ("Ninguna en este estado").

Arranca con dos postulaciones sembradas, en estados *Entrevista* y *En revisión*.

---

## UI-013 — Detalle de postulación

**Ruta:** `/app/postulaciones/:id` · **Propósito:** explicar en qué punto está el proceso.

Resumen de la oferta, estado actual, barra de progreso de cinco pasos, historial en línea
de tiempo con fecha y nota de cada cambio, hoja de vida enviada, mensaje enviado y acceso a
la oferta completa. Al final, la acción de retirar la postulación.

**Estados capturables:** proceso avanzado (postulación sembrada con cuatro entradas de
historial) · proceso recién iniciado (una sola entrada) · sin mensaje al empleador ·
**hoja de confirmación de retiro**.

---

## UI-014 — Perfil

**Ruta:** `/app/perfil` · **Propósito:** mostrar y administrar la información profesional.

Cabecera de identidad con avatar de iniciales, nombre, cargo y ciudad; tres indicadores
(postulaciones, guardados, habilidades); acerca de mí; contacto; experiencia laboral;
educación; habilidades; hojas de vida con marca de principal; accesos a notificaciones,
edición y reinicio del prototipo; cerrar sesión.

**Estados capturables:** perfil completo · contador de notificaciones sin leer en la fila
correspondiente.

---

## UI-015 — Editar perfil

**Ruta:** `/app/perfil/editar` · **Propósito:** modificar la información del perfil.

Campos de nombre, apellido, cargo, ciudad, correo y teléfono; área de texto de "Acerca de
mí" con contador; gestión de habilidades con agregar y quitar.

El botón "Guardar cambios" permanece deshabilitado mientras no haya cambios reales, y la
cabecera informa si hay cambios sin guardar.

**Estados capturables:** sin cambios (guardar deshabilitado) · con cambios · errores de
validación · agregar habilidad duplicada (toast informativo) · guardando ·
**hoja de confirmación al salir con cambios sin guardar**.

---

## UI-016 — Notificaciones

**Ruta:** `/app/notificaciones` · **Propósito:** informar novedades de los procesos.

Cuatro tipos con icono y color propios: entrevista, revisión de perfil, recomendación y
confirmación de postulación. Las no leídas tienen fondo distinto, punto indicador, texto en
negrita y la palabra "Sin leer": cuatro señales, ninguna dependiente solo del color.

Cada notificación es pulsable y lleva al lugar correspondiente: la de entrevista al detalle
de la postulación, la de una oferta al detalle de la oferta, la de recomendación a
resultados filtrados.

**Estados capturables:** con no leídas y contador · todas leídas ("Todo al día") · vacío.

---

## UI-017 — Recuperar contraseña

**Ruta:** `/recuperar` · **Propósito:** recuperar el acceso.

Campo de correo y explicación de qué pasará. Tras enviar, pantalla de confirmación con el
correo destinatario, vigencia del enlace y dos salidas.

**Estados capturables:** formulario · error de validación · enviando · confirmación.

---

## UI-018 — Empleos cerca de mí

**Ruta:** `/app/cerca` · **Propósito:** explorar oportunidades por ubicación.

Ubicación actual con acceso a cambiarla y ofertas agrupadas en cuatro bandas: en tu ciudad
(hasta 10 km), trabajo remoto, en la región (10 a 130 km) y otras ciudades (más de 130 km).

Las bandas sin ofertas no se muestran, para no exhibir secciones vacías.

**Estados capturables:** agrupación por distancia.

---

## UI-019 — Mapa de navegación

**Ruta:** `/mapa-navegacion` · **Propósito:** documentar la arquitectura.

Pantalla de escritorio, fuera del dispositivo. Contiene el tramo de acceso en árbol, el
tramo principal por destino, los flujos de tarea en notación compacta y el inventario
completo de pantallas con sus rutas. Pensada para capturarse tal cual e incluirse en el
informe.

---

## Capturas recomendadas para el informe

Prioridad alta, cubren los dos flujos exigidos y los estados más comentables:

1. UI-001 Splash
2. UI-002 Login — estado de error de validación
3. UI-003 Registro — medidor de contraseña visible
4. UI-004 Inicio — pantalla completa
5. UI-005 Búsqueda — con búsquedas recientes
6. UI-007 Filtros — con conteo en vivo
7. UI-007 Filtros — combinación sin resultados, botón deshabilitado
8. UI-006 Resultados — con filtros activos y contador
9. UI-006 Resultados — estado vacío
10. UI-008 Detalle de oferta — parte superior
11. UI-008 Detalle de oferta — requisitos y beneficios
12. UI-009 Postulación
13. UI-009 Postulación — hoja de selección de hoja de vida
14. UI-010 Confirmación
15. UI-011 Favoritos — estado vacío
16. UI-011 Favoritos — con ofertas guardadas
17. UI-012 Mis postulaciones — con filtros de estado
18. UI-013 Detalle de postulación — línea de tiempo
19. UI-014 Perfil
20. UI-015 Editar perfil — confirmación de descartar cambios
21. UI-016 Notificaciones — con no leídas
22. UI-018 Empleos cerca de mí
23. UI-019 Mapa de navegación
24. Toast de favorito guardado, con la opción "Deshacer" visible

Activa **Mostrar código de pantalla** en el panel lateral antes de capturar: cada imagen
queda rotulada con su código y no habrá que identificarlas después.
