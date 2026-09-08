import { AlertTriangle, CheckCircle2, Info, Undo2 } from 'lucide-react'
import { useToast } from '../../context/ToastContext'

const TONES = {
  success: { icon: CheckCircle2, bg: '#0B5C4B', fg: '#FFFFFF' },
  error: { icon: AlertTriangle, bg: '#B3261E', fg: '#FFFFFF' },
  info: { icon: Info, bg: '#101E1A', fg: '#FFFFFF' },
}

/**
 * Los toasts se anclan dentro del telefono, por encima de la barra inferior,
 * para que el feedback aparezca en el mismo campo visual que la accion.
 */
export default function ToastHost() {
  const { toasts, dismiss } = useToast()

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none absolute inset-x-0 bottom-[88px] z-50 flex flex-col items-center gap-2 px-4"
    >
      {toasts.map((t) => {
        const tone = TONES[t.tone] || TONES.info
        const Icon = tone.icon
        return (
          <div
            key={t.id}
            className="pointer-events-auto flex w-full max-w-[330px] animate-toast-in items-center gap-2.5 rounded-2xl px-4 py-3 shadow-lift"
            style={{ background: tone.bg, color: tone.fg }}
          >
            <Icon size={18} className="shrink-0" aria-hidden="true" />
            <p className="flex-1 text-[13.5px] font-medium leading-snug">{t.message}</p>
            {t.action ? (
              <button
                type="button"
                onClick={() => {
                  t.action.onClick()
                  dismiss(t.id)
                }}
                className="flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 text-[13px] font-semibold underline underline-offset-2 transition-colors hover:bg-white/15"
              >
                <Undo2 size={14} aria-hidden="true" />
                {t.action.label}
              </button>
            ) : null}
          </div>
        )
      })}
    </div>
  )
}
