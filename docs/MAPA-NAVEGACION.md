# Mapa de navegación — DreamJob

Este documento acompaña la sección de **mapa de navegación y prototipo navegable** del
informe. La versión visual de este mismo mapa está en la pantalla **UI-019**, accesible en
`/mapa-navegacion`, y sirve directamente como captura.

---

## 1. Principio de organización

La arquitectura separa dos tramos con reglas distintas:

**Tramo de acceso** (UI-001 a UI-003, UI-017). Lineal, una tarea por pantalla, sin
navegación inferior. Mientras la persona no tenga sesión no hay nada que explorar, así que
mostrar una barra con cinco destinos inaccesibles solo generaría ruido y expectativas falsas.

**Tramo principal** (UI-004 en adelante). Cinco destinos permanentes en la barra inferior.
Desde cualquier punto de la aplicación la persona está a un toque de las cinco áreas
principales, sin importar cuán profundo haya navegado.

Dentro del tramo principal, las pantallas de profundidad (detalle de oferta, postulación,
filtros, editar perfil) **ocultan la barra inferior y muestran un botón de regreso**. Es una
señal de modo: "estás dentro de una tarea, termínala o vuelve". Evita que alguien abandone
a medias una postulación por tocar un ícono de la barra sin darse cuenta.

---

## 2. Mapa en árbol

```
UI-001 Splash
   │  (transición automática, ~2 s; también avanza al tocar)
   ▼
UI-002 Inicio de sesión
   ├── UI-003 Registro
   └── UI-017 Recuperar contraseña
   │
   ▼  (sesión iniciada)
UI-004 Inicio ◄─────────────── navegación inferior ───────────────┐
   ├── UI-016 Notificaciones                                      │
   ├── UI-018 Empleos cerca de mí                                 │
   ├── UI-008 Detalle de oferta                                   │
   └── categorías → UI-006 Resultados filtrados por área          │
                                                                  │
UI-005 Búsqueda ◄─────────────────────────────────────────────────┤
   ├── UI-006 Resultados          (misma ruta, estado con datos)  │
   ├── UI-007 Filtros                                             │
   └── UI-008 Detalle de oferta                                   │
         └── UI-009 Postulación                                   │
               └── UI-010 Confirmación                            │
                     ├── → UI-013 Detalle de postulación          │
                     └── → UI-005 Búsqueda                        │
                                                                  │
UI-011 Favoritos ◄────────────────────────────────────────────────┤
   └── UI-008 Detalle de oferta                                   │
                                                                  │
UI-012 Mis postulaciones ◄────────────────────────────────────────┤
   └── UI-013 Detalle de postulación                              │
         └── UI-008 Detalle de oferta                             │
                                                                  │
UI-014 Perfil ◄───────────────────────────────────────────────────┘
   ├── UI-015 Editar perfil
   ├── UI-016 Notificaciones
   └── Cerrar sesión → UI-002

UI-019 Mapa de navegación   (pantalla de documentación, fuera del dispositivo)
```

---

## 3. Diferencias frente al mapa propuesto en el enunciado

Tres ajustes, todos con justificación desde HCI:

**UI-005 y UI-006 comparten ruta.** El enunciado las trata como pantallas separadas. En la
práctica, un buscador es un solo lugar en dos estados: sin consulta muestra búsquedas
recientes; con consulta o filtros muestra resultados. Separarlas obligaría a un paso de
navegación que ningún buscador real exige y rompería la posibilidad de refinar la búsqueda
sin volver atrás. Se conservan los dos códigos porque el informe los pide, y el prototipo
los reporta correctamente según el estado.

**Notificaciones tiene dos entradas.** Desde el ícono de campana en UI-004 y desde la
sección Cuenta en UI-014. Es la ruta que la gente busca en ambos sitios; obligar a recordar
cuál es la correcta va contra *reconocimiento antes que recuerdo*.

**Se añadió UI-018 Empleos cerca de mí.** El caso de estudio pide "explorar oportunidades
según ubicación", pero la lista de pantallas no incluía ninguna que lo resolviera. Agrupa
las ofertas en bandas de distancia desde la ciudad de la persona (misma ciudad, remoto,
región, otras ciudades), lo que responde a la pregunta "¿qué hay cerca?" sin exigir que
configure filtros.

---

## 4. Flujos de tarea evaluables

Estos son los recorridos que conviene cronometrar y observar en la prueba con usuarios.

### Flujo 1 — Buscar y consultar una oferta

| Paso | Pantalla | Acción |
|---|---|---|
| 1 | UI-001 | Abrir DreamJob |
| 2 | UI-002 | Iniciar sesión |
| 3 | UI-004 | Llegar a la pantalla principal |
| 4 | UI-005 | Escribir un término de búsqueda |
| 5 | UI-005 | Seleccionar ubicación en la hoja inferior |
| 6 | UI-007 | Aplicar filtros de modalidad, contrato o salario |
| 7 | UI-006 | Visualizar resultados |
| 8 | UI-006 | Seleccionar una oferta |
| 9 | UI-008 | Consultar descripción, requisitos y beneficios |
| 10 | UI-008 | Guardar en favoritos o iniciar la postulación |

Notación compacta: `UI-001 → UI-002 → UI-004 → UI-005 → UI-007 → UI-006 → UI-008`

### Flujo 2 — Postularse a una oferta

| Paso | Pantalla | Acción |
|---|---|---|
| 1 | UI-005 / UI-006 | Buscar una oferta |
| 2 | UI-008 | Abrir el detalle |
| 3 | UI-008 | Pulsar "Postularme" |
| 4 | UI-009 | Revisar la información del perfil |
| 5 | UI-009 | Seleccionar hoja de vida |
| 6 | UI-009 | Escribir mensaje opcional y enviar |
| 7 | UI-010 | Ver la confirmación |
| 8 | UI-012 → UI-013 | Consultar la postulación después |

Notación compacta: `UI-005 → UI-008 → UI-009 → UI-010 → UI-012 → UI-013`

### Flujo 3 — Guardar y recuperar una oferta

Notación compacta: `UI-006 → ♥ → UI-011 → UI-008`

### Flujo 4 — Actualizar el perfil profesional

Notación compacta: `UI-014 → UI-015 → guardar → UI-014`

---

## 5. Modelo de interacción

El motor de búsqueda es una función pura en `src/hooks/useJobResults.js`, lo que permite
describir el modelo como una transformación de entrada a salida:

```
        ENTRADAS                    TRANSFORMACIÓN               SALIDA
┌───────────────────────┐     ┌──────────────────────┐     ┌──────────────┐
│ término de búsqueda   │────▶│ 1. coincidencia de   │     │ lista        │
│ (texto libre)         │     │    texto normalizado │     │ ordenada     │
├───────────────────────┤     │    (sin tildes, sin  │────▶│ de ofertas   │
│ filtros               │────▶│    mayúsculas)       │     │              │
│ · ciudad              │     │ 2. filtrado por      │     │ + contador   │
│ · distancia           │     │    cada criterio     │     │   de         │
│ · modalidad           │     │    activo            │     │   resultados │
│ · tipo de contrato    │     │ 3. ordenamiento      │     │              │
│ · salario mínimo      │     │    según el criterio │     │ + estado     │
│ · nivel               │     │    elegido           │     │   vacío si   │
│ · área                │     │                      │     │   no hay     │
├───────────────────────┤     └──────────────────────┘     │   coincid.   │
│ criterio de orden     │────▶                             └──────────────┘
└───────────────────────┘
```

Los filtros usan un **borrador local**: los cambios en UI-007 no alteran los resultados
hasta pulsar "Aplicar filtros". Mientras tanto, la barra inferior de esa pantalla informa en
vivo cuántas ofertas coincidirían. Esto permite explorar combinaciones sin consecuencias y
evita el cambio de contexto inesperado.

---

## 6. Modelo de datos

```
Usuario ──1───N── Postulación ──N───1── Oferta ──N───1── Empresa
   │                    │                  │
   │                    │                  └── Área profesional
   │                    └── Estado (5) + Historial
   │
   ├──1───N── Hoja de vida  (una marcada como principal)
   ├──1───N── Favorito ──N───1── Oferta
   └──1───N── Notificación ──N───0..1── Oferta
```

**Oferta:** identificador, cargo, empresa, marca, ciudad, departamento, modalidad, tipo de
contrato, salario mínimo y máximo, nota de salario, nivel de experiencia, área, días desde
publicación, distancia, número de postulantes, resumen, descripción, responsabilidades,
requisitos, beneficios, etiquetas.

**Postulación:** identificador, oferta, estado, fecha, hoja de vida enviada, mensaje e
historial de cambios de estado.

**Estados de postulación:** Enviada → En revisión → En proceso → Entrevista → Finalizada.
Se representan como 5 pasos con progreso visible, no como etiquetas sueltas, para que la
persona sepa dónde está dentro del proceso completo.
