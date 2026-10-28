# Decisiones de diseño e interacción — DreamJob

Este documento justifica las decisiones tomadas en el prototipo, organizadas de modo que
puedan citarse en las secciones de **patrones de interacción**, **evaluación conceptual**,
**técnica de deconstrucción** y **rediseño** del informe.

Cada decisión indica el principio que la respalda y qué se puede observar en la prueba con
usuarios.

---

## 1. Identidad visual

### 1.1 Paleta

| Token | Valor | Uso |
|---|---|---|
| `pine-600` | `#0B5C4B` | Color primario: acciones, estados activos, cabecera de perfil |
| `pine-50` | `#EAF3EF` | Fondos de confirmación y superficies destacadas |
| `amber-400` | `#F0A03C` | Acento de señal: contadores, foco, elementos que reclaman atención |
| `ink` | `#101E1A` | Texto principal |
| `ink-mute` | `#6B7A73` | Texto secundario |
| `paper` | `#F5F6F3` | Fondo de la aplicación |
| `danger` | `#B3261E` | Errores y acciones destructivas |

El verde pino como primario se eligió deliberadamente para **alejar la aplicación del azul
corporativo** que comparten LinkedIn, Indeed y Computrabajo. El requisito del enunciado era
que DreamJob tuviera identidad propia y no pareciera copia de una plataforma existente.

El ámbar cumple un solo papel: señalar. Al no usarse como color decorativo, cuando aparece
la persona sabe que algo requiere su atención.

**Contraste:** el texto principal sobre fondo `paper` alcanza una razón cercana a 15:1, y el
texto blanco sobre `pine-600` supera 7:1. Ambos por encima del mínimo AA de 4.5:1 para texto
normal.

### 1.2 Tipografía

Dos familias con roles claramente distintos:

- **Sora** para títulos, nombres de cargo y cifras. Geométrica, con personalidad, marca
  jerarquía sin necesidad de tamaños extremos.
- **Inter** para cuerpo, etiquetas y datos. Diseñada para pantalla, legible a tamaños
  pequeños, con dígitos tabulares para los contadores.

Escala tipográfica: 11 / 12.5 / 13.5 / 14.5 / 16 / 19 / 23 / 27 px. El cuerpo nunca baja de
13 px y la información crítica (cargo, salario) usa 14.5 px o más.

### 1.3 Logotipo

El símbolo combina una **burbuja de conversación** (el llamado de las empresas, la conexión
entre empresa y persona) con una **flecha ascendente** (crecimiento profesional). Los dos
conceptos que el enunciado pedía representar, en una sola forma.

---

## 2. Principios de HCI aplicados

### 2.1 Visibilidad del estado del sistema

- **Contador de resultados en texto**: "8 ofertas encontradas", no solo la lista. La persona
  sabe cuántas cosas hay antes de recorrerlas.
- **Contador de filtros activos** en la barra de búsqueda. Un filtro olvidado es una de las
  causas más frecuentes de "no encuentro nada"; el contador lo hace visible sin entrar a
  filtros.
- **Conteo en vivo en UI-007**: mientras se ajustan filtros, la barra inferior dice cuántas
  ofertas coincidirían. La consecuencia se ve antes de aplicarla.
- **Barra de progreso de 5 pasos** en las postulaciones, con leyenda "Paso 3 de 5 · En
  proceso". Una etiqueta de estado sola no dice cuánto falta.
- **Esqueletos de carga** con la forma del contenido que van a reemplazar, no un spinner
  genérico.
- **Estado de los botones**: "Enviar postulación" pasa a "Un momento…" con indicador
  giratorio y se bloquea, lo que además previene el doble envío.

### 2.2 Prevención de errores

Se prefirió impedir el error antes que informarlo:

- **"Aplicar filtros" deshabilitado** cuando la combinación daría cero resultados. La
  persona no llega a una pantalla vacía por una combinación imposible.
- **Borrador local en filtros**: los cambios no alteran los resultados hasta confirmar. Se
  puede explorar sin consecuencias.
- **"Guardar cambios" deshabilitado** en UI-015 mientras no haya cambios reales.
- **Confirmación al salir con cambios sin guardar**, con opción de seguir editando.
- **Confirmación antes de retirar una postulación**, explicando la consecuencia concreta
  ("la empresa dejará de ver tu hoja de vida") en lugar de un "¿estás seguro?" genérico.
- **Bloqueo de postulación duplicada**: si ya se postuló a esa oferta, UI-009 lo informa y
  redirige, en vez de permitir un envío repetido.

### 2.3 Reconocimiento antes que recuerdo

- **Recordatorio de la oferta en UI-009**: durante la postulación se ve a qué vacante se
  está aplicando. No hay que recordarlo desde la pantalla anterior.
- **Búsquedas recientes** como chips pulsables, en lugar de exigir que se escriba de nuevo.
- **Categorías con número de ofertas** antes de entrar.
- **Selector de ubicación con conteo por ciudad**, para no entrar a una ciudad sin ofertas.
- **Aviso "Ya te postulaste a esta oferta"** en las tarjetas de resultados, para no reabrir
  algo ya resuelto.

### 2.4 Feedback

Toda acción produce una respuesta perceptible:

| Acción | Respuesta |
|---|---|
| Guardar en favoritos | Corazón se rellena con animación + toast "Oferta guardada en favoritos" + **Deshacer** |
| Quitar de favoritos | Toast "Oferta eliminada de favoritos" + **Deshacer** |
| Aplicar filtros | Toast con el número de coincidencias |
| Cambiar orden | Toast con el criterio elegido |
| Formulario incompleto | Mensaje general "Completa los campos requeridos." + error específico bajo cada campo |
| Enviar postulación | Pantalla de confirmación dedicada con sello animado |
| Guardar perfil | Toast "Perfil actualizado" |

Los toasts se anclan **dentro del teléfono**, sobre la barra inferior, para que la
retroalimentación aparezca en el mismo campo visual donde ocurrió la acción.

La opción **Deshacer** en favoritos aplica el principio de *control y libertad del usuario*:
un toque accidental en el corazón no obliga a buscar la oferta de nuevo.

### 2.5 Consistencia

- Una acción conserva el mismo nombre en todo el recorrido: el botón dice "Postularme", la
  pantalla se titula "Postularme a…", y la confirmación dice "¡Postulación enviada!".
- Todas las pantallas de profundidad usan la misma cabecera con botón de regreso a la
  izquierda.
- Todas las hojas inferiores (ubicación, orden, hoja de vida, confirmaciones) se comportan
  igual: cierran con Escape, con el botón X y tocando el fondo.
- La tarjeta de oferta es el mismo componente en Inicio, Resultados, Favoritos y Cercanía.
  Aprender a leerla una vez sirve para toda la aplicación.

### 2.6 Jerarquía visual, agrupación y proximidad

En la tarjeta de oferta el orden es: cargo (mayor peso) → empresa → ubicación y modalidad →
etiquetas → salario y antigüedad separados por una línea. Corresponde al orden en que se
evalúa una oferta: qué es, quién la ofrece, dónde, en qué condiciones, cuánto paga.

En UI-008 los cuatro datos de decisión (salario, contrato, experiencia, postulantes) se
agrupan en una cuadrícula separada del texto largo, porque se consultan de un vistazo y no
se leen de corrido.

Los filtros se agrupan en siete bloques con título y separador, siguiendo la ley de
proximidad: lo que está junto se interpreta como relacionado.

### 2.7 Affordance

- Los botones primarios son superficies llenas con esquinas redondeadas; los secundarios
  tienen borde y fondo blanco. La diferencia de peso indica cuál es la acción esperada.
- Los chips seleccionables cambian a fondo sólido **y muestran una marca de verificación**
  al activarse.
- Las filas navegables terminan en chevron `›`.
- Los elementos pulsables responden con `active:scale-[0.98]`: una compresión mínima que
  confirma el contacto en pantalla táctil, donde no existe hover.

### 2.8 Simplicidad

El enunciado pedía no sobrecargar las pantallas. Concretamente:

- La tarjeta de oferta muestra siete datos, no todos los disponibles. El resto se reserva
  para el detalle.
- UI-004 organiza el contenido en cinco bloques con separación clara, en lugar de una lista
  continua.
- Se evitó el menú lateral: cinco destinos en la barra inferior cubren toda la aplicación.

---

## 3. Accesibilidad

### 3.1 No depender solo del color

Cada estado se comunica con al menos dos señales:

| Estado | Señales |
|---|---|
| Notificación sin leer | fondo distinto + punto + negrita + texto "Sin leer" |
| Destino activo en la barra | color + peso tipográfico + indicador superior + icono relleno |
| Chip seleccionado | fondo sólido + marca de verificación |
| Modalidad de la oferta | color del riel lateral + texto de la modalidad |
| Error en un campo | color + icono de alerta + mensaje descriptivo |
| Progreso de postulación | color de la barra + texto "Paso N de 5" |

### 3.2 Objetivos táctiles

Ningún elemento interactivo baja de **44 px de altura**. Los botones principales miden 52 px,
los iconos de acción ocupan 44×44 px aunque el glifo sea de 18 px, y los destinos de la
barra inferior miden 58 px de alto.

### 3.3 Teclado y lectores de pantalla

- Anillo de foco visible en ámbar de 3 px sobre todos los elementos interactivos, definido
  globalmente en `index.css` y nunca eliminado.
- Enlace "Saltar al contenido" al comienzo del documento.
- Los toasts se anuncian con `aria-live="polite"`; el contador de resultados también.
- Los botones de estado usan `aria-pressed`; los campos con error, `aria-invalid` y
  `aria-describedby` apuntando al mensaje.
- Los iconos decorativos llevan `aria-hidden="true"` para no duplicar la lectura.
- Las hojas modales usan `role="dialog"` y `aria-modal`, y cierran con Escape.
- Los botones que solo tienen icono llevan `aria-label` descriptivo.

### 3.4 Movimiento reducido

`@media (prefers-reduced-motion: reduce)` anula todas las animaciones. Una persona con
sensibilidad al movimiento puede usar el prototipo sin transiciones.

---

## 4. Microinteracciones

Se limitaron a las que comunican algo. Ninguna es decorativa:

| Microinteracción | Qué comunica |
|---|---|
| Corazón que se agranda al guardar (320 ms) | La acción se registró |
| Hoja inferior que sube desde el borde (220 ms) | De dónde viene y a dónde vuelve el panel |
| Entrada de pantalla con desplazamiento leve (200 ms) | Cambio de contexto |
| Trazo del check en la confirmación (520 ms) | Cierre de la tarea |
| Compresión al pulsar (150 ms) | Contacto registrado |
| Esqueletos con brillo desplazándose | El sistema está trabajando |

Duraciones entre 150 y 520 ms: por debajo de 100 ms no se percibe, por encima de 600 ms
estorba.

---

## 5. Redacción de la interfaz

Los textos son parte del diseño, no relleno:

- **Los errores dicen qué hacer**, no qué falló: "El correo debe tener el formato
  nombre@dominio.com" en lugar de "Correo inválido".
- **Los estados vacíos invitan a actuar**: "Tu lista está vacía / Guarda las ofertas que te
  interesen para encontrarlas fácilmente después", con un botón que lleva a la búsqueda. Un
  estado vacío sin salida es un callejón.
- **Las acciones se nombran por lo que hacen**: "Enviar postulación", no "Continuar".
- **Se evitó el lenguaje del sistema**: "Publicado hace 2 días", no una fecha ISO. "Salario
  a convenir", no un campo en blanco.
- **Lenguaje inclusivo en las ofertas**: "una persona desarrolladora frontend" en lugar de
  fórmulas con barras.

---

## 6. Decisiones discutibles

Puntos donde se tomó una posición que conviene defender explícitamente en el informe, o
someter a prueba con usuarios:

**Se unificaron búsqueda y resultados en una sola ruta.** El enunciado las pedía como
pantallas separadas. Separarlas exigiría un paso de navegación que ningún buscador real
impone y rompería la posibilidad de refinar sin volver atrás. Se conservan ambos códigos
(UI-005 / UI-006) y el prototipo reporta el correcto según el estado.

**El splash dura 2 segundos y se puede saltar tocando.** Una espera obligatoria sin salida
es fricción sin beneficio. En una demostración ante el profesor, además, permite avanzar sin
esperar.

**Favoritos arranca vacío, postulaciones arranca con dos.** Decisión deliberada para que el
estado vacío de UI-011 sea observable de entrada y, al mismo tiempo, UI-012 y UI-013 tengan
contenido que mostrar sin obligar a completar antes el flujo de postulación.

**La barra inferior desaparece en las pantallas de profundidad.** Se gana claridad de modo
y se evita el abandono accidental de una tarea a medias; se pierde un atajo. La alternativa
—mantenerla siempre— es defendible, y es un buen candidato para contrastar en la evaluación.

**Los filtros son una pantalla completa, no una hoja inferior.** Con siete grupos de
criterios, una hoja obligaría a desplazamiento dentro de un panel ya desplazable. El
selector de ubicación y el de orden, que tienen una sola lista, sí son hojas inferiores.

---

## 7. Qué medir en la evaluación con usuarios

Sugerencias de indicadores alineados con la sección de análisis del informe:

| Indicador | Cómo medirlo |
|---|---|
| Tasa de éxito por tarea | Porcentaje de participantes que completa cada flujo sin ayuda |
| Tiempo por tarea | Desde UI-004 hasta UI-010 en el flujo de postulación |
| Número de toques | Contra la ruta óptima: 7 toques para el flujo 2 |
| Errores de navegación | Veces que se usa el botón de regreso fuera de la ruta esperada |
| Descubrimiento de filtros | Cuántos participantes encuentran UI-007 sin indicación |
| Comprensión del estado | Preguntar qué significa "Paso 3 de 5" tras ver UI-013 |
| Recuperación del vacío | Qué hacen al llegar a resultados sin coincidencias |
| Satisfacción | SUS de 10 ítems al cierre de la sesión |

Antes de cada participante conviene pulsar **Reiniciar prototipo** en el panel lateral o en
UI-014, para que todos partan del mismo estado.
