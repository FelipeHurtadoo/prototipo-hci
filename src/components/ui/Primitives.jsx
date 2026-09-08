import { useEffect } from 'react'
import { Check, X } from 'lucide-react'
import { APPLICATION_STATUS } from '../../data/catalog'

/** Chip seleccionable. El estado activo se marca con color + marca de verificacion. */
export function Chip({ children, selected = false, onClick, icon: Icon, size = 'md' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={[
        'inline-flex shrink-0 items-center gap-1.5 rounded-full border font-medium transition-all duration-150 active:scale-[0.97]',
        size === 'sm' ? 'min-h-[36px] px-3 text-[12.5px]' : 'min-h-[42px] px-4 text-[13.5px]',
        selected
          ? 'border-pine-600 bg-pine-600 text-white'
          : 'border-ink-line bg-white text-ink-soft hover:border-pine-300 hover:text-pine-700',
      ].join(' ')}
    >
      {selected ? <Check size={14} aria-hidden="true" /> : Icon ? <Icon size={14} aria-hidden="true" /> : null}
      {children}
    </button>
  )
}

/** Etiqueta informativa no interactiva. */
export function Tag({ children, tint, subtle = false }) {
  return (
    <span
      className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-micro font-semibold"
      style={
        subtle
          ? { background: '#F1F4F2', color: '#3C4B45' }
          : { background: `${tint}14`, color: tint }
      }
    >
      {children}
    </span>
  )
}

export function StatusBadge({ status, size = 'md' }) {
  const cfg = APPLICATION_STATUS[status] || APPLICATION_STATUS.enviada
  return (
    <span
      className={[
        'inline-flex items-center gap-1.5 rounded-full font-semibold',
        size === 'sm' ? 'px-2.5 py-1 text-micro' : 'px-3 py-1.5 text-[12.5px]',
      ].join(' ')}
      style={{ background: cfg.bg, color: cfg.tint }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: cfg.tint }} aria-hidden="true" />
      {cfg.label}
    </span>
  )
}

export function EmptyState({ icon: Icon, title, body, action }) {
  return (
    <div className="flex flex-col items-center px-8 py-14 text-center">
      <div className="mb-5 grid h-20 w-20 place-items-center rounded-full bg-pine-50">
        {Icon ? <Icon size={30} className="text-pine-500" aria-hidden="true" /> : null}
      </div>
      <h3 className="font-display text-[19px] font-semibold text-ink">{title}</h3>
      <p className="mt-2 max-w-[280px] text-[14px] leading-relaxed text-ink-mute">{body}</p>
      {action ? <div className="mt-6 w-full max-w-[240px]">{action}</div> : null}
    </div>
  )
}

export function SkeletonCard() {
  return (
    <div className="rounded-card border border-ink-line bg-white p-4" aria-hidden="true">
      <div className="flex gap-3">
        <div className="skeleton h-12 w-12 shrink-0 animate-shimmer rounded-xl" />
        <div className="flex-1 space-y-2">
          <div className="skeleton h-4 w-3/4 animate-shimmer rounded" />
          <div className="skeleton h-3 w-1/2 animate-shimmer rounded" />
          <div className="skeleton h-3 w-2/3 animate-shimmer rounded" />
        </div>
      </div>
      <div className="skeleton mt-4 h-8 w-full animate-shimmer rounded-lg" />
    </div>
  )
}

/** Hoja inferior modal. Cierra con Escape y con clic en el fondo. */
export function Sheet({ open, onClose, title, children, footer }) {
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="absolute inset-0 z-40 flex flex-col justify-end">
      <button
        type="button"
        aria-label="Cerrar"
        onClick={onClose}
        className="absolute inset-0 animate-fade-in bg-ink/45"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="relative max-h-[85%] animate-sheet-in overflow-y-auto rounded-t-sheet bg-white pb-6 no-scrollbar"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-ink-line bg-white/95 px-5 py-4 backdrop-blur">
          <h2 className="font-display text-[17px] font-semibold text-ink">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="grid h-10 w-10 place-items-center rounded-full text-ink-mute transition-colors hover:bg-paper hover:text-ink"
          >
            <X size={20} />
          </button>
        </div>
        <div className="px-5 pt-4">{children}</div>
        {footer ? <div className="mt-5 border-t border-ink-line px-5 pt-4">{footer}</div> : null}
      </div>
    </div>
  )
}

export function SectionTitle({ children, action }) {
  return (
    <div className="mb-3 flex items-baseline justify-between gap-3">
      <h2 className="font-display text-[16.5px] font-semibold text-ink">{children}</h2>
      {action}
    </div>
  )
}
