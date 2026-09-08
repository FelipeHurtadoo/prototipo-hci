import { Loader2 } from 'lucide-react'

const VARIANTS = {
  primary:
    'bg-pine-600 text-white hover:bg-pine-700 active:bg-pine-800 disabled:bg-ink-line disabled:text-ink-mute',
  secondary:
    'bg-pine-50 text-pine-700 hover:bg-pine-100 active:bg-pine-200 disabled:bg-ink-line/50 disabled:text-ink-mute',
  outline:
    'bg-white text-ink border border-ink-line hover:border-pine-400 hover:text-pine-600 active:bg-pine-50 disabled:text-ink-mute disabled:border-ink-line',
  ghost:
    'bg-transparent text-pine-600 hover:bg-pine-50 active:bg-pine-100 disabled:text-ink-mute',
  danger:
    'bg-white text-danger border border-danger/30 hover:bg-danger/5 active:bg-danger/10',
}

const SIZES = {
  // Altura minima 44px: objetivo tactil recomendado.
  lg: 'min-h-[52px] px-6 text-[15px] rounded-2xl',
  md: 'h-11 min-h-[44px] px-5 text-[14px] rounded-xl',
  sm: 'h-10 min-h-[40px] px-4 text-[13px] rounded-xl',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'lg',
  loading = false,
  disabled = false,
  icon: Icon = null,
  iconRight = null,
  full = false,
  className = '',
  type = 'button',
  ...rest
}) {
  const isDisabled = disabled || loading
  const IconRight = iconRight

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={[
        'relative inline-flex items-center justify-center gap-2 font-semibold',
        'transition-[background-color,color,transform,border-color] duration-150',
        'active:scale-[0.98] disabled:cursor-not-allowed disabled:active:scale-100',
        VARIANTS[variant],
        SIZES[size],
        full ? 'w-full' : '',
        className,
      ].join(' ')}
      {...rest}
    >
      {loading ? (
        <>
          <Loader2 size={18} className="animate-spin" aria-hidden="true" />
          <span>Un momento…</span>
        </>
      ) : (
        <>
          {Icon ? <Icon size={18} aria-hidden="true" /> : null}
          <span>{children}</span>
          {IconRight ? <IconRight size={18} aria-hidden="true" /> : null}
        </>
      )}
    </button>
  )
}
