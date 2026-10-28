import { Link, useLocation } from 'react-router-dom'
import { BookOpen, Layers, Map, RotateCcw, Signal, Wifi, BatteryMedium } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { TEAM } from '../../data/project'
import { LogoLockup } from '../brand/Logo'
import ToastHost from '../ui/ToastHost'

function StatusBar() {
  return (
    <div className="flex h-11 shrink-0 items-center justify-between px-6 pt-1 text-ink">
      <span className="text-[13px] font-semibold tabular-nums">9:41</span>
      <div className="flex items-center gap-1.5" aria-hidden="true">
        <Signal size={14} strokeWidth={2.5} />
        <Wifi size={14} strokeWidth={2.5} />
        <BatteryMedium size={17} strokeWidth={2.2} />
      </div>
    </div>
  )
}

/**
 * Contenedor del prototipo.
 * En escritorio muestra el telefono centrado sobre una superficie oscura,
 * con un panel lateral de apoyo para las sesiones de evaluacion.
 * Por debajo de 820px de ancho, el telefono ocupa toda la pantalla.
 */
export default function DeviceFrame({ children }) {
  const { docMode, setDocMode, resetPrototype } = useApp()
  const { pathname } = useLocation()

  return (
    <div className="desk desk-grid min-h-[100dvh] w-full">
      <a
        href="#contenido"
        className="sr-only-focusable absolute left-4 top-4 z-[100] rounded-lg bg-white px-4 py-2 text-sm font-semibold text-ink"
      >
        Saltar al contenido
      </a>

      {/* Panel de apoyo: solo visible en pantallas anchas, fuera del telefono */}
      <aside className="pointer-events-none fixed inset-y-0 left-0 z-20 hidden w-[290px] flex-col justify-between p-8 xl:flex">
        <div className="pointer-events-auto">
          <LogoLockup size="md" tone="light" />
          <p className="mt-4 max-w-[220px] text-[13px] leading-relaxed text-white/55">
            Prototipo navegable de alta fidelidad. Proyecto de Interacción Humano-Computador.
          </p>

          <div className="mt-8 space-y-2.5">
            <label className="pointer-events-auto flex cursor-pointer items-center gap-3 text-[13px] text-white/80">
              <input
                type="checkbox"
                checked={docMode}
                onChange={(e) => setDocMode(e.target.checked)}
                className="h-4 w-4 cursor-pointer rounded accent-amber-400"
              />
              Mostrar código de pantalla
            </label>

            <Link
              to="/mapa-navegacion"
              className="pointer-events-auto flex items-center gap-2 text-[13px] font-medium text-white/80 transition-colors hover:text-amber-400"
            >
              <Map size={15} aria-hidden="true" />
              Ver mapa de navegación
            </Link>

            <Link
              to="/calcado"
              className="pointer-events-auto flex items-center gap-2 text-[13px] font-medium text-white/80 transition-colors hover:text-amber-400"
            >
              <Layers size={15} aria-hidden="true" />
              Ver calcado
            </Link>

            <button
              type="button"
              onClick={resetPrototype}
              className="pointer-events-auto flex items-center gap-2 text-[13px] font-medium text-white/80 transition-colors hover:text-amber-400"
            >
              <RotateCcw size={15} aria-hidden="true" />
              Reiniciar prototipo
            </button>
          </div>
        </div>

        <p className="pointer-events-none max-w-[220px] text-[12px] leading-relaxed text-white/35">
          Datos simulados. Ninguna postulación se envía a una empresa real.
        </p>
      </aside>

      {/* Panel del equipo: solo visible en pantallas anchas, a la derecha del telefono */}
      <aside className="pointer-events-none fixed inset-y-0 right-0 z-20 hidden w-[300px] flex-col justify-between p-8 xl:flex">
        <div className="pointer-events-auto">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/40">Integrantes</p>
          <ul className="mt-4 space-y-4">
            {TEAM.map((member) => (
              <li key={member.email} className="flex items-start gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/[0.08] font-display text-[12px] font-semibold text-amber-400">
                  {member.initials}
                </span>
                <span className="min-w-0">
                  <span className="block text-[13.5px] font-semibold leading-snug text-white/90">{member.name}</span>
                  <a
                    href={`mailto:${member.email}`}
                    className="block truncate text-[12px] text-white/50 transition-colors hover:text-amber-400"
                  >
                    {member.email}
                  </a>
                </span>
              </li>
            ))}
          </ul>

          <Link
            to="/proyecto"
            className="mt-8 flex items-center gap-2 text-[13px] font-medium text-white/80 transition-colors hover:text-amber-400"
          >
            <BookOpen size={15} aria-hidden="true" />
            Ver información del proyecto
          </Link>
        </div>

        <p className="max-w-[230px] text-[12px] leading-relaxed text-white/35">
          Diseño y Evaluación de GUIs · Laboratorio de Usabilidad · Universidad del Quindío
        </p>
      </aside>

      <div className="flex min-h-[100dvh] items-center justify-center p-0 md:p-6">
        <div
          className={[
            'relative flex w-full flex-col overflow-hidden bg-paper',
            'h-[100dvh] md:h-[min(844px,calc(100dvh-48px))] md:w-[390px]',
            'md:rounded-device md:shadow-device md:ring-[10px] md:ring-ink/90',
          ].join(' ')}
        >
          <StatusBar />
          <main id="contenido" key={pathname} className="relative flex min-h-0 flex-1 animate-screen-in flex-col">
            {children}
          </main>
          <ToastHost />
        </div>
      </div>
    </div>
  )
}
