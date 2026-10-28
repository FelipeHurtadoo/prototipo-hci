import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { SCREENS } from '../utils/screens'
import { LogoLockup } from '../components/brand/Logo'

const TREE = [
  {
    level: 0,
    label: 'UI-001 Splash',
    note: 'Entrada, transición automática a la sesión',
    children: [
      {
        level: 1,
        label: 'UI-002 Inicio de sesión',
        note: 'Puerta de acceso',
        children: [
          { level: 2, label: 'UI-003 Registro', note: 'Cuenta nueva' },
          { level: 2, label: 'UI-017 Recuperar contraseña', note: 'Ruta de recuperación' },
        ],
      },
    ],
  },
]

const TABS = [
  {
    tab: 'UI-004 Inicio',
    children: [
      'UI-016 Notificaciones',
      'UI-018 Empleos cerca de mí',
      'UI-008 Detalle de oferta',
    ],
  },
  {
    tab: 'UI-005 Búsqueda',
    children: [
      'UI-006 Resultados',
      'UI-007 Filtros',
      'UI-008 Detalle de oferta → UI-009 Postulación → UI-010 Confirmación',
    ],
  },
  { tab: 'UI-011 Favoritos', children: ['UI-008 Detalle de oferta'] },
  { tab: 'UI-012 Mis postulaciones', children: ['UI-013 Detalle de postulación'] },
  { tab: 'UI-014 Perfil', children: ['UI-015 Editar perfil', 'UI-016 Notificaciones'] },
]

function Node({ node }) {
  return (
    <li className="relative pl-5 before:absolute before:left-0 before:top-[13px] before:h-px before:w-3.5 before:bg-white/25">
      <div className="rounded-lg border border-white/15 bg-white/[0.04] px-3 py-2">
        <p className="font-mono text-[12.5px] font-semibold text-amber-400">{node.label}</p>
        {node.note ? <p className="mt-0.5 text-[12px] text-white/55">{node.note}</p> : null}
      </div>
      {node.children ? (
        <ul className="relative mt-2 space-y-2 border-l border-white/20 pl-2">
          {node.children.map((child) => (
            <Node key={child.label} node={child} />
          ))}
        </ul>
      ) : null}
    </li>
  )
}

/** UI-019 — Mapa de navegación (pantalla de documentación, fuera del teléfono). */
export default function NavigationMapPage() {
  const groups = [...new Set(SCREENS.map((s) => s.group))]

  return (
    <div className="desk desk-grid min-h-[100dvh] px-5 py-10 text-white md:px-10">
      <div className="mx-auto max-w-4xl">
        <Link
          to="/app/inicio"
          className="mb-8 inline-flex items-center gap-2 text-[13.5px] font-semibold text-white/70 transition-colors hover:text-amber-400"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Volver al prototipo
        </Link>

        <LogoLockup size="md" tone="light" />

        <h1 className="mt-6 font-display text-[32px] font-bold leading-tight tracking-tight">
          Mapa de navegación
        </h1>
        <p className="mt-2 max-w-[62ch] text-[15px] leading-relaxed text-white/60">
          Arquitectura de información de DreamJob. La aplicación separa un tramo lineal de acceso de un tramo
          de navegación permanente con cinco destinos, para que la persona nunca quede sin salida dentro de un flujo.
        </p>

        {/* Tramo de acceso */}
        <section className="mt-12">
          <h2 className="font-display text-[19px] font-semibold text-white">1. Tramo de acceso</h2>
          <p className="mt-1 text-[13.5px] text-white/50">Lineal. Sin navegación inferior: una sola tarea por pantalla.</p>
          <ul className="mt-5 space-y-2">
            {TREE.map((node) => (
              <Node key={node.label} node={node} />
            ))}
          </ul>
        </section>

        {/* Tramo principal */}
        <section className="mt-12">
          <h2 className="font-display text-[19px] font-semibold text-white">2. Tramo principal</h2>
          <p className="mt-1 text-[13.5px] text-white/50">
            Cinco destinos permanentes en la barra inferior. Cada uno abre pantallas de profundidad con botón de regreso.
          </p>

          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {TABS.map((item) => (
              <div key={item.tab} className="rounded-xl border border-white/15 bg-white/[0.04] p-4">
                <p className="font-mono text-[13px] font-semibold text-amber-400">{item.tab}</p>
                <ul className="mt-3 space-y-1.5">
                  {item.children.map((child) => (
                    <li key={child} className="flex gap-2 text-[13px] leading-relaxed text-white/60">
                      <span className="text-white/30">└</span>
                      {child}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Flujos evaluables */}
        <section className="mt-12">
          <h2 className="font-display text-[19px] font-semibold text-white">3. Flujos de tarea evaluables</h2>
          <div className="mt-5 space-y-3">
            <div className="rounded-xl border border-white/15 bg-white/[0.04] p-4">
              <p className="text-[14px] font-semibold text-white">Flujo 1 · Buscar y consultar una oferta</p>
              <p className="mt-2 font-mono text-[12.5px] leading-relaxed text-white/55">
                UI-001 → UI-002 → UI-004 → UI-005 → UI-007 → UI-006 → UI-008 → favorito / UI-009
              </p>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/[0.04] p-4">
              <p className="text-[14px] font-semibold text-white">Flujo 2 · Postularse a una oferta</p>
              <p className="mt-2 font-mono text-[12.5px] leading-relaxed text-white/55">
                UI-005 → UI-008 → UI-009 → UI-010 → UI-012 → UI-013
              </p>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/[0.04] p-4">
              <p className="text-[14px] font-semibold text-white">Flujo 3 · Guardar y recuperar una oferta</p>
              <p className="mt-2 font-mono text-[12.5px] leading-relaxed text-white/55">
                UI-006 → guardar → UI-011 → UI-008
              </p>
            </div>
          </div>
        </section>

        {/* Inventario */}
        <section className="mt-12 pb-16">
          <h2 className="font-display text-[19px] font-semibold text-white">4. Inventario de pantallas</h2>
          {groups.map((group) => (
            <div key={group} className="mt-6">
              <p className="text-[13px] font-semibold text-white/45">{group}</p>
              <table className="mt-2 w-full border-collapse text-left">
                <tbody>
                  {SCREENS.filter((s) => s.group === group).map((s) => (
                    <tr key={s.code} className="border-b border-white/10">
                      <td className="py-2.5 pr-4 font-mono text-[13px] font-semibold text-amber-400">{s.code}</td>
                      <td className="py-2.5 pr-4 text-[13.5px] text-white/85">{s.name}</td>
                      <td className="py-2.5 font-mono text-[12.5px] text-white/40">{s.path}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </section>
      </div>
    </div>
  )
}
