/**
 * Identidad de DreamJob.
 * El simbolo combina una burbuja de conversacion (las oportunidades que
 * abren las empresas) con una flecha ascendente (crecimiento profesional).
 * La muesca inferior izquierda es la cola de la burbuja.
 */
export function LogoMark({ size = 44, tone = 'pine', className = '' }) {
  const bg = tone === 'light' ? '#FFFFFF' : '#0B5C4B'
  const fg = tone === 'light' ? '#0B5C4B' : '#FFFFFF'
  const accent = '#F0A03C'

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      role="img"
      aria-label="DreamJob"
      className={className}
    >
      <path
        d="M12 4h24a8 8 0 0 1 8 8v16a8 8 0 0 1-8 8H22l-9 8a1.6 1.6 0 0 1-2.6-1.2V36h-.4A6 6 0 0 1 4 30V12a8 8 0 0 1 8-8Z"
        fill={bg}
      />
      <path d="M16 27.5 23 20l5.5 5.5L36 17" stroke={fg} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M29.5 16.5H36V23" stroke={accent} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function LogoLockup({ size = 'md', tone = 'dark' }) {
  const scale = { sm: 26, md: 36, lg: 56 }[size]
  const text = { sm: 'text-lg', md: 'text-2xl', lg: 'text-4xl' }[size]
  const color = tone === 'light' ? 'text-white' : 'text-ink'
  const accent = tone === 'light' ? 'text-amber-400' : 'text-pine-500'

  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark size={scale} tone={tone === 'light' ? 'light' : 'pine'} />
      <span className={`font-display tracking-tight ${text} ${color}`} style={{ fontWeight: 700 }}>
        Dream<span className={accent}>Job</span>
      </span>
    </span>
  )
}
