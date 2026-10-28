# DreamJob — Prototipo navegable

Prototipo de alta fidelidad de una aplicación móvil de búsqueda de empleo, construido como
insumo para un documento de **Diseño y Evaluación de GUIs / Laboratorio de Usabilidad**
de la asignatura de Interacción Humano-Computador.

No es un mockup estático: los flujos completos se pueden recorrer haciendo clic, el estado
se mantiene entre pantallas y las acciones producen retroalimentación real.

---

## Ejecutar el proyecto

```bash
npm install
npm run dev      # http://localhost:5173
```

Para verificar la versión de producción antes de desplegar:

```bash
npm run build
npm run preview
```

**Acceso al prototipo:** en la pantalla de inicio de sesión sirve cualquier correo con formato
válido (`nombre@dominio.com`) y una contraseña de 6 caracteres o más. No hay servidor: la
autenticación es simulada.

---

## Tecnología

| Pieza | Elección | Motivo |
|---|---|---|
| Framework | React 18 | Componentes reutilizables y estado local suficiente para simular el backend |
| Build | Vite 5 | Arranque inmediato y despliegue directo en Vercel |
| Lenguaje | JavaScript (JSX) | En un prototipo de evaluación el costo del tipado no se recupera |
| Estilos | Tailwind CSS 3 | Escala de espaciado y tipografía consistente sin hojas paralelas |
| Rutas | react-router-dom 6 | Cada pantalla tiene URL propia, útil para capturas y demostración |
| Iconos | lucide-react | Trazo uniforme, tamaño ajustable, buena legibilidad a 16–20 px |

No hay backend ni base de datos. Todo el estado vive en `AppContext` y persiste en
`localStorage` con el prefijo `calljob:`, de modo que una recarga accidental durante una
sesión de prueba no borra el avance del participante.

---

## Estructura de carpetas

```
calljob/
├── index.html
├── vite.config.js
├── tailwind.config.js          # tokens de color, tipografía y animaciones
├── postcss.config.js
├── vercel.json                 # rewrite a index.html (rutas del lado del cliente)
├── public/
│   └── logo.svg
├── docs/
│   ├── MAPA-NAVEGACION.md      # arquitectura de información y flujos
│   ├── PANTALLAS.md            # inventario UI-001 … UI-019
│   └── HCI-DECISIONES.md       # justificación de cada decisión de diseño
└── src/
    ├── main.jsx                # punto de entrada y proveedores
    ├── App.jsx                 # enrutamiento, layouts y guardia de sesión
    ├── index.css               # base, foco visible, reduced-motion
    ├── components/
    │   ├── brand/Logo.jsx
    │   ├── layout/
    │   │   ├── DeviceFrame.jsx     # chasis del teléfono + panel de documentación
    │   │   ├── BottomNav.jsx       # navegación inferior de 5 destinos
    │   │   └── Screen.jsx          # cabecera, cuerpo con scroll y código UI-0XX
    │   ├── ui/
    │   │   ├── Button.jsx          # variantes + loading + disabled
    │   │   ├── Field.jsx           # TextField, SelectField, TextArea, Checkbox
    │   │   ├── Primitives.jsx      # Chip, Sheet, EmptyState, Skeleton, StatusBadge
    │   │   └── ToastHost.jsx       # mensajes temporales con aria-live
    │   └── jobs/JobCard.jsx        # tarjeta de oferta, versión compacta y botón favorito
    ├── pages/                      # 19 pantallas
    ├── context/
    │   ├── AppContext.jsx          # sesión, favoritos, postulaciones, perfil, filtros
    │   └── ToastContext.jsx
    ├── data/
    │   ├── jobs.js                 # 13 ofertas simuladas
    │   ├── catalog.js              # categorías, filtros, estados de postulación
    │   └── seed.js                 # perfil, hojas de vida, postulaciones y notificaciones
    ├── hooks/
    │   ├── usePersistentState.js
    │   └── useJobResults.js        # búsqueda + filtros + ordenamiento (función pura)
    └── utils/
        ├── format.js               # salario, distancia, tiempo de publicación
        └── screens.js              # registro de códigos UI-0XX
```

---

## Pantallas

19 en total. El detalle completo está en `docs/PANTALLAS.md`.

| Código | Pantalla | Ruta |
|---|---|---|
| UI-001 | Splash | `/` |
| UI-002 | Inicio de sesión | `/login` |
| UI-003 | Registro | `/registro` |
| UI-004 | Inicio | `/app/inicio` |
| UI-005 | Búsqueda | `/app/buscar` |
| UI-006 | Resultados | `/app/buscar` con término o filtros activos |
| UI-007 | Filtros | `/app/filtros` |
| UI-008 | Detalle de oferta | `/app/oferta/:id` |
| UI-009 | Postulación | `/app/postular/:id` |
| UI-010 | Confirmación de postulación | `/app/postulacion-enviada/:id` |
| UI-011 | Favoritos | `/app/favoritos` |
| UI-012 | Mis postulaciones | `/app/postulaciones` |
| UI-013 | Detalle de postulación | `/app/postulaciones/:id` |
| UI-014 | Perfil | `/app/perfil` |
| UI-015 | Editar perfil | `/app/perfil/editar` |
| UI-016 | Notificaciones | `/app/notificaciones` |
| UI-017 | Recuperar contraseña | `/recuperar` |
| UI-018 | Empleos cerca de mí | `/app/cerca` |
| UI-019 | Mapa de navegación | `/mapa-navegacion` |

UI-005 y UI-006 comparten ruta a propósito: son el mismo lugar en dos estados
(sin búsqueda y con resultados), tal como funciona un buscador real. El código que se
muestra en modo documentación cambia solo cuando hay término o filtros activos.

---

## Flujos navegables

**Flujo 1 — Buscar y consultar una oferta**

```
UI-001 Splash → UI-002 Login → UI-004 Inicio → UI-005 Búsqueda
   → escribir "desarrollador" → seleccionar ubicación Armenia
   → UI-007 Filtros (modalidad, contrato, salario) → Aplicar
   → UI-006 Resultados → UI-008 Detalle → guardar en favoritos o Postularme
```

**Flujo 2 — Postularse a una oferta**

```
UI-005 Búsqueda → UI-008 Detalle → Postularme
   → UI-009 Postulación (revisar datos, elegir hoja de vida, mensaje opcional)
   → Enviar postulación → UI-010 Confirmación
   → UI-012 Mis postulaciones → UI-013 Detalle de postulación
```

**Flujo 3 — Guardar y recuperar una oferta**

```
UI-006 Resultados → ♥ guardar → toast con "Deshacer"
   → UI-011 Favoritos → abrir la oferta → UI-008 Detalle
```

Los tres flujos funcionan de extremo a extremo. Lo que se guarda permanece guardado
mientras se navega, y lo que se postula aparece en Mis postulaciones.

---

## Datos simulados

**13 ofertas** en `src/data/jobs.js`, calibradas para que cada filtro produzca resultados
distintos y verificables durante la evaluación:

| # | Cargo | Empresa | Ciudad | Modalidad |
|---|---|---|---|---|
| 1 | Desarrollador Frontend | TechSolutions | Armenia | Híbrido |
| 2 | Diseñador UX/UI | Creativa Digital | Pereira | Presencial |
| 3 | Ingeniero de Software | SoftQuindío | Armenia | Presencial |
| 4 | Analista de Datos | DataCol | Bogotá | Remoto |
| 5 | Auxiliar Administrativo | Grupo Empresarial Andino | Manizales | Presencial |
| 6 | Ejecutivo Comercial | Innova Colombia | Cali | Híbrido |
| 7 | Desarrollador Backend | CodeLabs | Remoto | Remoto |
| 8 | Ingeniero de Sistemas | Soluciones TI | Medellín | Híbrido |
| 9 | Agente de Servicio al Cliente | ConectaBPO | Armenia | Presencial |
| 10 | Diseñador Gráfico Junior | Marca Viva | Pereira | Híbrido |
| 11 | Coordinador de Talento Humano | Grupo Empresarial Andino | Bogotá | Híbrido |
| 12 | Practicante de Desarrollo Web | TechSolutions | Armenia | Remoto |
| 13 | Asesor Contable | Contadores del Eje | Armenia | Presencial |

Cobertura deliberada: las 6 áreas profesionales, los 4 tipos de contrato, los 4 niveles de
experiencia, las 3 modalidades, 7 ubicaciones y un caso con **salario a convenir** (la
oferta 13), para poder observar cómo la persona interpreta un dato ausente.

También se incluyen dos postulaciones previas (estados *Entrevista* y *En revisión*) para
que UI-012 y UI-013 tengan contenido desde el primer momento, y cinco notificaciones, tres
sin leer. Favoritos arranca **vacío** a propósito, para que el estado vacío de UI-011 sea
observable antes de que la persona guarde su primera oferta.

---

## Herramientas para la evaluación

En pantallas anchas aparece un panel a la izquierda del teléfono, fuera del dispositivo:

- **Mostrar código de pantalla** — superpone `UI-0XX · Nombre` en cada pantalla. Las
  capturas quedan identificadas sin necesidad de rotularlas después.
- **Ver mapa de navegación** — abre UI-019.
- **Reiniciar prototipo** — borra favoritos, postulaciones y perfil editado. Úsalo entre
  participantes para que cada persona empiece desde el mismo estado.

En pantallas menores a 820 px el teléfono ocupa toda la ventana y el panel desaparece,
para que la prueba en un dispositivo real se sienta como una aplicación normal.

---

## Desplegar en Vercel

**Opción A — desde el repositorio**

1. Sube el proyecto a un repositorio de GitHub.
2. En Vercel: *Add New → Project* e importa el repositorio.
3. Vercel detecta Vite automáticamente. Confirma que quede así:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. *Deploy*.

**Opción B — desde la terminal**

```bash
npm i -g vercel
vercel          # despliegue de vista previa
vercel --prod   # despliegue de producción
```

El archivo `vercel.json` ya incluye el rewrite de todas las rutas a `index.html`. Sin él,
recargar la página en `/app/inicio` devolvería 404, porque el enrutado es del lado del
cliente y el servidor no conoce esa ruta.

---

## Documentación complementaria

- `docs/MAPA-NAVEGACION.md` — arquitectura de información, mapa en árbol y flujos de tarea.
- `docs/PANTALLAS.md` — inventario con propósito, elementos y estados de cada pantalla.
- `docs/HCI-DECISIONES.md` — justificación de cada decisión de diseño e interacción,
  redactada para poder citarse en el informe.

---

## Aviso

Todas las ofertas, empresas, salarios y datos personales son ficticios. Ninguna
postulación se envía a una empresa real.
