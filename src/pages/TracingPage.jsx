import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ChevronLeft, ChevronRight, Columns2, Layers, SplitSquareHorizontal } from 'lucide-react'
import { TRACINGS } from '../data/tracings'
import { LogoLockup } from '../components/brand/Logo'

/** Ancho de referencia del telefono en el prototipo; las grids se escalan a partir de el. */
const BASE_WIDTH = 390

const MODES = [
  { id: 'layers', label: 'Capas', icon: Layers },
  { id: 'curtain', label: 'Cortina', icon: SplitSquareHorizontal },
  { id: 'side', label: 'Lado a lado', icon: Columns2 },
]

const GRIDS = [
  { id: 'none', label: 'Sin grid' },
  { id: 'coarse', label: 'Gruesa' },
  { id: 'fine', label: 'Fina' },
  { id: 'both', label: 'Ambas' },
]

/** Grid gruesa: 4 columnas, márgenes y medianiles de 16 px. Grid fina: retícula de 8 px. */
function GridOverlay({ grid, width }) {
  if (grid === 'none' || !width) return null
  const s = width / BASE_WIDTH
  const showCoarse = grid === 'coarse' || grid === 'both'
  const showFine = grid === 'fine' || grid === 'both'

  return (
    <div className="pointer-events-none absolute inset-0 z-10" aria-hidden="true">
      {showFine ? (
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(rgba(42,92,168,0.28) 1px, transparent 1px), linear-gradient(90deg, rgba(42,92,168,0.28) 1px, transparent 1px)',
            backgroundSize: `${8 * s}px ${8 * s}px`,
          }}
        />
      ) : null}
      {showCoarse ? (
        <div className="absolute inset-y-0 flex" style={{ left: 16 * s, right: 16 * s, gap: 16 * s }}>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex-1 border-x border-[rgba(222,138,30,0.7)] bg-[rgba(240,160,60,0.14)]" />
          ))}
        </div>
      ) : null}
    </div>
  )
}

function SketchLayer({ item }) {
  if (!item.sketch) {
    return (
      <div className="absolute inset-0 grid place-items-center border-2 border-dashed border-ink/25 bg-[#f3f1ea] p-6 text-center text-[13px] text-ink-mute">
        Esta pantalla todavía no tiene boceto en papel.
      </div>
    )
  }
  return <img src={item.sketch} alt={`Boceto en papel de ${item.name}`} className="absolute inset-0 h-full w-full object-fill" />
}

/** Marco con la proporción de la pantalla implementada; ambas imágenes se estiran a él. */
function Stage({ item, ratio, children, label }) {
  const ref = useRef(null)
  const [width, setWidth] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <figure className="flex h-full min-h-0 flex-col items-center">
      <div
        ref={ref}
        className="relative h-full max-h-full overflow-hidden rounded-[22px] bg-white shadow-device ring-[6px] ring-ink/90"
        style={{ aspectRatio: ratio }}
      >
        {children(width)}
      </div>
      {label ? <figcaption className="mt-3 text-[12.5px] font-medium text-white/60">{label}</figcaption> : null}
    </figure>
  )
}

/** Vista de calcado: boceto en papel debajo, pantalla implementada encima. Solo para escritorio. */
export default function TracingPage() {
  const [index, setIndex] = useState(0)
  const [mode, setMode] = useState('layers')
  const [opacity, setOpacity] = useState(55)
  const [curtain, setCurtain] = useState(50)
  const [multiply, setMultiply] = useState(false)
  const [grid, setGrid] = useState('none')
  const [ratio, setRatio] = useState(390 / 680)

  const item = TRACINGS[index]
  const go = (delta) => setIndex((i) => (i + delta + TRACINGS.length) % TRACINGS.length)

  // Flechas del teclado para cambiar de pantalla, salvo cuando se manipula un control.
  useEffect(() => {
    const onKey = (e) => {
      if (e.target instanceof HTMLInputElement) return
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const onScreenLoad = (e) => {
    const { naturalWidth, naturalHeight } = e.currentTarget
    if (naturalWidth && naturalHeight) setRatio(naturalWidth / naturalHeight)
  }

  const curtainDrag = (e) => {
    if (e.buttons !== 1 && e.type !== 'pointerdown') return
    const rect = e.currentTarget.getBoundingClientRect()
    setCurtain(Math.round(Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100))))
  }

  const screenImg = (style) => (
    <img
      src={item.screen}
      alt={`Pantalla implementada de ${item.name}`}
      onLoad={onScreenLoad}
      className="absolute inset-0 h-full w-full object-fill"
      style={{ mixBlendMode: multiply ? 'multiply' : 'normal', ...style }}
    />
  )

  return (
    <div className="desk desk-grid flex h-[100dvh] flex-col overflow-hidden text-white">
      <header className="flex shrink-0 items-center justify-between gap-6 border-b border-white/10 px-8 py-4">
        <div className="flex items-center gap-6">
          <Link
            to="/app/inicio"
            className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-white/70 transition-colors hover:text-amber-400"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Volver al prototipo
          </Link>
          <LogoLockup size="sm" tone="light" />
        </div>
        <div className="text-right">
          <h1 className="font-display text-[20px] font-bold tracking-tight">Técnica de calcado</h1>
          <p className="text-[12.5px] text-white/50">Boceto en papel debajo · pantalla implementada encima</p>
        </div>
      </header>

      <div className="grid min-h-0 flex-1 grid-cols-[260px_minmax(0,1fr)_280px]">
        {/* Lista de pantallas */}
        <nav aria-label="Pantallas calcadas" className="min-h-0 overflow-y-auto border-r border-white/10 p-4 no-scrollbar">
          <p className="mb-3 px-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/40">
            {TRACINGS.length} pantallas
          </p>
          <ol className="space-y-1.5">
            {TRACINGS.map((t, i) => (
              <li key={t.id}>
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-current={i === index ? 'true' : undefined}
                  className={[
                    'flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left transition-colors',
                    i === index ? 'bg-white/[0.09] ring-1 ring-amber-400/60' : 'hover:bg-white/[0.05]',
                  ].join(' ')}
                >
                  <span className="relative h-[58px] w-[34px] shrink-0 overflow-hidden rounded-md bg-white">
                    <img src={t.screen} alt="" className="h-full w-full object-cover object-top" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[11px] font-semibold text-amber-400">
                      {String(i + 1).padStart(2, '0')} · {t.code}
                    </span>
                    <span className="block truncate text-[13px] font-medium text-white/90">{t.name}</span>
                    {t.note ? <span className="block truncate text-[11.5px] text-white/45">{t.note}</span> : null}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </nav>

        {/* Escenario */}
        <section className="flex min-h-0 flex-col items-center px-6 py-6">
          <div className="flex min-h-0 w-full flex-1 items-stretch justify-center gap-8">
            {mode === 'layers' ? (
              <Stage item={item} ratio={ratio}>
                {(w) => (
                  <>
                    <SketchLayer item={item} />
                    {screenImg({ opacity: opacity / 100 })}
                    <GridOverlay grid={grid} width={w} />
                  </>
                )}
              </Stage>
            ) : null}

            {mode === 'curtain' ? (
              <Stage item={item} ratio={ratio}>
                {(w) => (
                  <div
                    className="absolute inset-0 cursor-ew-resize touch-none select-none"
                    onPointerDown={curtainDrag}
                    onPointerMove={curtainDrag}
                  >
                    <SketchLayer item={item} />
                    {screenImg({ clipPath: `inset(0 0 0 ${curtain}%)` })}
                    <div className="absolute inset-y-0 z-20 w-0.5 bg-amber-400" style={{ left: `${curtain}%` }}>
                      <span className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-400 px-2 py-1 text-[10px] font-bold text-ink shadow-lift">
                        ⇆
                      </span>
                    </div>
                    <span className="absolute left-2 top-2 z-20 rounded bg-ink/80 px-1.5 py-0.5 text-[10px] font-semibold">Boceto</span>
                    <span className="absolute right-2 top-2 z-20 rounded bg-ink/80 px-1.5 py-0.5 text-[10px] font-semibold">Pantalla</span>
                    <GridOverlay grid={grid} width={w} />
                  </div>
                )}
              </Stage>
            ) : null}

            {mode === 'side' ? (
              <>
                <Stage item={item} ratio={ratio} label="Boceto en papel">
                  {(w) => (
                    <>
                      <SketchLayer item={item} />
                      <GridOverlay grid={grid} width={w} />
                    </>
                  )}
                </Stage>
                <Stage item={item} ratio={ratio} label="Pantalla implementada">
                  {(w) => (
                    <>
                      {screenImg({ mixBlendMode: 'normal' })}
                      <GridOverlay grid={grid} width={w} />
                    </>
                  )}
                </Stage>
              </>
            ) : null}
          </div>

          <div className="mt-5 flex shrink-0 items-center gap-4">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Pantalla anterior"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-amber-400 hover:text-amber-400"
            >
              <ChevronLeft size={18} />
            </button>
            <p className="min-w-[220px] text-center text-[13.5px]">
              <span className="font-mono text-amber-400">{item.code}</span> · {item.name}
              <span className="block text-[12px] text-white/45">
                {index + 1} de {TRACINGS.length} · usa ← → para cambiar
              </span>
            </p>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Pantalla siguiente"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-amber-400 hover:text-amber-400"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </section>

        {/* Controles */}
        <aside className="min-h-0 space-y-7 overflow-y-auto border-l border-white/10 p-6 no-scrollbar">
          <fieldset>
            <legend className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/40">Vista</legend>
            <div className="grid grid-cols-3 gap-1.5">
              {MODES.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setMode(id)}
                  aria-pressed={mode === id}
                  className={[
                    'flex flex-col items-center gap-1 rounded-lg border px-1 py-2.5 text-[11.5px] font-medium transition-colors',
                    mode === id
                      ? 'border-amber-400 bg-amber-400/10 text-amber-400'
                      : 'border-white/15 text-white/70 hover:border-white/35',
                  ].join(' ')}
                >
                  <Icon size={16} aria-hidden="true" />
                  {label}
                </button>
              ))}
            </div>
          </fieldset>

          {mode === 'layers' ? (
            <div>
              <label htmlFor="opacity" className="mb-2.5 flex justify-between text-[11px] font-semibold uppercase tracking-[0.12em] text-white/40">
                Opacidad de la pantalla
                <span className="font-mono normal-case tracking-normal text-amber-400">{opacity}%</span>
              </label>
              <input
                id="opacity"
                type="range"
                min="0"
                max="100"
                value={opacity}
                onChange={(e) => setOpacity(Number(e.target.value))}
                className="w-full cursor-pointer accent-amber-400"
              />
              <div className="mt-2 flex justify-between gap-2">
                {[
                  ['Solo boceto', 0],
                  ['Mitad', 50],
                  ['Solo pantalla', 100],
                ].map(([label, value]) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setOpacity(value)}
                    className="rounded-md border border-white/15 px-2 py-1 text-[11.5px] text-white/70 transition-colors hover:border-amber-400 hover:text-amber-400"
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {mode === 'curtain' ? (
            <div>
              <label htmlFor="curtain" className="mb-2.5 flex justify-between text-[11px] font-semibold uppercase tracking-[0.12em] text-white/40">
                Posición de la cortina
                <span className="font-mono normal-case tracking-normal text-amber-400">{curtain}%</span>
              </label>
              <input
                id="curtain"
                type="range"
                min="0"
                max="100"
                value={curtain}
                onChange={(e) => setCurtain(Number(e.target.value))}
                className="w-full cursor-pointer accent-amber-400"
              />
              <p className="mt-2 text-[12px] leading-relaxed text-white/45">
                También puedes arrastrar directamente sobre el teléfono.
              </p>
            </div>
          ) : null}

          {mode !== 'side' ? (
            <label className="flex cursor-pointer items-start gap-3 text-[13px] text-white/80">
              <input
                type="checkbox"
                checked={multiply}
                onChange={(e) => setMultiply(e.target.checked)}
                className="mt-0.5 h-4 w-4 cursor-pointer accent-amber-400"
              />
              <span>
                Fundir capas (multiplicar)
                <span className="block text-[12px] text-white/45">Los trazos del papel se ven a través de la pantalla.</span>
              </span>
            </label>
          ) : null}

          <fieldset>
            <legend className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/40">Grid superpuesta</legend>
            <div className="grid grid-cols-2 gap-1.5">
              {GRIDS.map(({ id, label }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setGrid(id)}
                  aria-pressed={grid === id}
                  className={[
                    'rounded-lg border px-2 py-2 text-[12px] font-medium transition-colors',
                    grid === id
                      ? 'border-amber-400 bg-amber-400/10 text-amber-400'
                      : 'border-white/15 text-white/70 hover:border-white/35',
                  ].join(' ')}
                >
                  {label}
                </button>
              ))}
            </div>
            <p className="mt-2.5 text-[12px] leading-relaxed text-white/45">
              <span className="text-amber-400">Gruesa:</span> 4 columnas, márgenes y medianiles de 16 px.{' '}
              <span className="text-[#7ea3e0]">Fina:</span> retícula de 8 px.
            </p>
          </fieldset>

          {item.note ? (
            <div className="rounded-xl border border-white/15 bg-white/[0.04] p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/40">Nota</p>
              <p className="mt-1 text-[13px] text-white/75">{item.note}</p>
            </div>
          ) : null}
        </aside>
      </div>
    </div>
  )
}
