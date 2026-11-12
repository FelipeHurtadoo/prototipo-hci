import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Briefcase, Check, Heart, MapPin, Trash2 } from 'lucide-react'
import { MODALITY_TINT } from '../../data/catalog'
import { placeText, salaryText, shortPosted } from '../../utils/format'

export function CompanyMark({ job, size = 46 }) {
  return (
    <span
      className="grid shrink-0 place-items-center rounded-xl font-display font-bold text-white"
      style={{ width: size, height: size, background: job.brand, fontSize: size * 0.36 }}
      aria-hidden="true"
    >
      {job.mark}
    </span>
  )
}

export function FavoriteButton({ active, onClick, label }) {
  const [pulse, setPulse] = useState(false)

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        setPulse(true)
        setTimeout(() => setPulse(false), 340)
        onClick()
      }}
      aria-pressed={active}
      aria-label={label || (active ? 'Quitar de favoritos' : 'Guardar en favoritos')}
      className={[
        'grid h-11 w-11 shrink-0 place-items-center rounded-full transition-colors',
        active ? 'text-danger hover:bg-danger/10' : 'text-ink-mute hover:bg-paper hover:text-ink',
      ].join(' ')}
    >
      <Heart
        size={20}
        fill={active ? 'currentColor' : 'none'}
        className={pulse ? 'animate-heart-pop' : ''}
        aria-hidden="true"
      />
    </button>
  )
}

/**
 * Tarjeta de oferta.
 * El riel lateral codifica la modalidad de trabajo; el texto de la
 * modalidad siempre acompana al color para no depender solo de el.
 */
export default function JobCard({
  job,
  favorite = false,
  onToggleFavorite,
  applied = false,
  variant = 'default',
  onRemove,
}) {
  const tint = MODALITY_TINT[job.modality]

  return (
    <article className="group relative overflow-hidden rounded-card border border-ink-line bg-white shadow-card transition-[border-color,box-shadow] duration-150 hover:border-pine-200 hover:shadow-lift">
      <span className="absolute inset-y-0 left-0 w-[5px]" style={{ background: tint }} aria-hidden="true" />

      <Link
        to={`/app/oferta/${job.id}`}
        className="block rounded-card pl-[17px] pr-3 pt-3.5"
        aria-label={`Ver detalle de ${job.title} en ${job.company}`}
      >
        <div className="flex gap-3">
          <CompanyMark job={job} />

          <div className="min-w-0 flex-1">
            <h3 className="truncate font-display text-[15.5px] font-semibold leading-snug text-ink">{job.title}</h3>
            <p className="truncate text-[13.5px] font-medium text-ink-soft">{job.company}</p>
            <p className="mt-1 flex items-center gap-1 truncate text-[12.5px] text-ink-mute">
              <MapPin size={13} className="shrink-0" aria-hidden="true" />
              {placeText(job)} · {job.modality}
            </p>
          </div>

          {variant === 'saved' ? (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                onRemove?.()
              }}
              aria-label={`Quitar ${job.title} de favoritos`}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-ink-mute transition-colors hover:bg-danger/10 hover:text-danger"
            >
              <Trash2 size={18} aria-hidden="true" />
            </button>
          ) : (
            <FavoriteButton active={favorite} onClick={() => onToggleFavorite?.(job.id)} />
          )}
        </div>

        {/* Metadatos en texto plano, sin forma de capsula, para que no se confundan con botones */}
        <p className="mt-2.5 flex flex-wrap items-center gap-x-1.5 text-[12px] text-ink-mute">
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: tint }} aria-hidden="true" />
          <span className="font-semibold" style={{ color: tint }}>
            {job.modality}
          </span>
          <span aria-hidden="true">·</span>
          <span>{job.contract}</span>
          <span aria-hidden="true">·</span>
          <span>{job.level}</span>
        </p>

        <div className="mt-3 flex items-center justify-between gap-2 border-t border-ink-line/70 py-2.5">
          <p className="truncate text-[13px] font-semibold text-pine-600">{salaryText(job)}</p>
          <p className="shrink-0 text-[12px] text-ink-mute">{shortPosted(job.postedDaysAgo)}</p>
        </div>
      </Link>

      {applied ? (
        <p className="flex items-center gap-1.5 border-t border-ink-line/70 bg-pine-50 py-2 pl-[17px] text-[12.5px] font-semibold text-pine-700">
          <Check size={14} aria-hidden="true" />
          Ya te postulaste a esta oferta
        </p>
      ) : null}
    </article>
  )
}

/** Version compacta usada en el carrusel de recomendados de Inicio. */
export function JobCardCompact({ job, favorite, onToggleFavorite }) {
  const tint = MODALITY_TINT[job.modality]
  return (
    <article className="relative w-[268px] shrink-0 overflow-hidden rounded-card border border-ink-line bg-white p-3.5 shadow-card">
      <span className="absolute inset-x-0 top-0 h-[4px]" style={{ background: tint }} aria-hidden="true" />
      <Link to={`/app/oferta/${job.id}`} className="block" aria-label={`Ver detalle de ${job.title}`}>
        <div className="flex items-start gap-2.5 pt-1">
          <CompanyMark job={job} size={40} />
          <div className="min-w-0 flex-1">
            <h3 className="truncate font-display text-[14.5px] font-semibold text-ink">{job.title}</h3>
            <p className="truncate text-[12.5px] text-ink-mute">{job.company}</p>
          </div>
          <FavoriteButton active={favorite} onClick={() => onToggleFavorite?.(job.id)} />
        </div>
        <p className="mt-2.5 flex items-center gap-1 text-[12px] text-ink-mute">
          <Briefcase size={12} aria-hidden="true" />
          {placeText(job)} · {job.modality}
        </p>
        <p className="mt-2 truncate text-[13px] font-semibold text-pine-600">{salaryText(job)}</p>
      </Link>
    </article>
  )
}
