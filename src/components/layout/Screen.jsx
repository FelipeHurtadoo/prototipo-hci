import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import { useApp } from '../../context/AppContext'

/** Codigo UI-0XX visible solo en modo documentacion, para las capturas. */
export function ScreenCode({ code, name }) {
  const { docMode } = useApp()
  if (!docMode) return null
  return (
    <div className="pointer-events-none absolute right-3 top-2 z-20 rounded-md bg-ink/85 px-2 py-1 font-mono text-[10px] font-semibold tracking-wide text-amber-400">
      {code} · {name}
    </div>
  )
}

export function ScreenHeader({ title, subtitle, onBack, right, sticky = true, border = true }) {
  const navigate = useNavigate()
  const goBack = onBack || (() => navigate(-1))

  return (
    <header
      className={[
        'z-20 flex shrink-0 items-center gap-2 bg-paper px-3 py-2.5',
        sticky ? 'sticky top-0' : '',
        border ? 'border-b border-ink-line/70' : '',
      ].join(' ')}
    >
      <button
        type="button"
        onClick={goBack}
        aria-label="Volver a la pantalla anterior"
        className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-ink transition-colors hover:bg-ink-line/50 active:bg-ink-line"
      >
        <ChevronLeft size={22} />
      </button>
      <div className="min-w-0 flex-1">
        <h1 className="truncate font-display text-[16px] font-semibold text-ink">{title}</h1>
        {subtitle ? <p className="truncate text-[12.5px] text-ink-mute">{subtitle}</p> : null}
      </div>
      {right ? <div className="shrink-0">{right}</div> : null}
    </header>
  )
}

/**
 * Cuerpo de pantalla con scroll propio.
 * Al montarse lleva el scroll al inicio, evitando que una pantalla nueva
 * herede la posicion de la anterior.
 */
export function ScreenBody({ children, className = '', padded = true }) {
  const ref = useRef(null)
  useEffect(() => {
    ref.current?.scrollTo({ top: 0 })
  }, [])

  return (
    <div
      ref={ref}
      className={['min-h-0 flex-1 overflow-y-auto overscroll-contain no-scrollbar', padded ? 'px-4 pb-6' : '', className].join(' ')}
    >
      {children}
    </div>
  )
}
