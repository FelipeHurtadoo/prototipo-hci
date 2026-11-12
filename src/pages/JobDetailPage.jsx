import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  Banknote, Briefcase, Building2, CalendarDays, Check, FileSignature,
  MapPin, Share2, Users,
} from 'lucide-react'
import { getJobById } from '../data/jobs'
import { MODALITY_TINT } from '../data/catalog'
import { useApp } from '../context/AppContext'
import { useToast } from '../context/ToastContext'
import { ScreenBody, ScreenCode, ScreenHeader } from '../components/layout/Screen'
import { CompanyMark, FavoriteButton } from '../components/jobs/JobCard'
import Button from '../components/ui/Button'
import { EmptyState } from '../components/ui/Primitives'
import { placeText, postedText, salaryText } from '../utils/format'

function Fact({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-2.5 rounded-xl bg-white p-3">
      <Icon size={17} className="mt-0.5 shrink-0 text-pine-500" aria-hidden="true" />
      <div className="min-w-0">
        <p className="text-[11.5px] text-ink-mute">{label}</p>
        <p className="text-[13.5px] font-semibold leading-snug text-ink">{value}</p>
      </div>
    </div>
  )
}

function BulletList({ title, items, marker = 'dot' }) {
  return (
    <section className="pt-5">
      <h2 className="mb-2.5 font-display text-[15.5px] font-semibold text-ink">{title}</h2>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-ink-soft">
            {marker === 'check' ? (
              <Check size={16} className="mt-0.5 shrink-0 text-pine-500" aria-hidden="true" />
            ) : (
              <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-pine-400" aria-hidden="true" />
            )}
            {item}
          </li>
        ))}
      </ul>
    </section>
  )
}

/** UI-008 — Detalle de oferta. */
export default function JobDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const job = getJobById(id)
  const { isFavorite, toggleFavorite, hasApplied, applicationForJob } = useApp()
  const { toast } = useToast()

  if (!job) {
    return (
      <>
        <ScreenHeader title="Oferta no disponible" />
        <ScreenBody>
          <EmptyState
            icon={Briefcase}
            title="Esta oferta ya no está publicada"
            body="La empresa cerró la vacante o el enlace no es válido."
            action={<Button full onClick={() => navigate('/app/buscar')}>Buscar otras ofertas</Button>}
          />
        </ScreenBody>
      </>
    )
  }

  const favorite = isFavorite(job.id)
  const applied = hasApplied(job.id)
  const application = applicationForJob(job.id)
  const tint = MODALITY_TINT[job.modality]

  const onFavorite = () => {
    const willAdd = !favorite
    toggleFavorite(job.id)
    toast(willAdd ? 'Oferta guardada en favoritos' : 'Oferta eliminada de favoritos', {
      tone: willAdd ? 'success' : 'info',
    })
  }

  return (
    <>
      <ScreenCode code="UI-008" name="Detalle de oferta" />
      <ScreenHeader
        title={job.company}
        subtitle="Detalle de la oferta"
        right={
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => toast('Enlace de la oferta copiado', { tone: 'info' })}
              aria-label="Compartir oferta"
              className="grid h-11 w-11 place-items-center rounded-full text-ink-soft transition-colors hover:bg-ink-line/50"
            >
              <Share2 size={19} aria-hidden="true" />
            </button>
            <FavoriteButton active={favorite} onClick={onFavorite} />
          </div>
        }
      />

      <ScreenBody>
        {/* Encabezado de la oferta */}
        <section className="pt-4">
          <CompanyMark job={job} size={58} />
          <h1 className="mt-3.5 font-display text-[22px] font-bold leading-tight tracking-tight text-ink">
            {job.title}
          </h1>
          <p className="mt-1 flex items-center gap-1.5 text-[14.5px] font-medium text-ink-soft">
            <Building2 size={15} className="text-ink-mute" aria-hidden="true" />
            {job.company}
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-[13.5px] text-ink-mute">
            <MapPin size={14} aria-hidden="true" />
            {placeText(job)} · {job.modality}
          </p>

          {/* Modalidad y habilidades como texto informativo, sin forma de boton */}
          <p className="mt-3 flex items-center gap-1.5 text-[13px] font-semibold" style={{ color: tint }}>
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: tint }} aria-hidden="true" />
            Modalidad {job.modality.toLowerCase()}
          </p>
          <p className="mt-1 text-[13px] leading-relaxed text-ink-mute">
            <span className="font-semibold text-ink-soft">Habilidades:</span> {job.tags.join(' · ')}
          </p>
        </section>

        {applied ? (
          <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-pine-200 bg-pine-50 px-3.5 py-3">
            <Check size={18} className="shrink-0 text-pine-600" aria-hidden="true" />
            <p className="flex-1 text-[13.5px] font-medium text-pine-700">
              Te postulaste a esta oferta {application?.createdAt.toLowerCase()}.
            </p>
            <Link
              to={`/app/postulaciones/${application?.id}`}
              className="shrink-0 text-[13px] font-bold text-pine-700 underline underline-offset-2"
            >
              Ver estado
            </Link>
          </div>
        ) : null}

        {/* Datos clave */}
        <section className="mt-4 grid grid-cols-2 gap-2">
          <Fact icon={Banknote} label="Salario" value={salaryText(job)} />
          <Fact icon={FileSignature} label="Contrato" value={job.contract} />
          <Fact icon={Briefcase} label="Experiencia" value={job.level} />
          <Fact icon={Users} label="Postulantes" value={`${job.applicants} personas`} />
        </section>

        {job.salaryNote ? (
          <p className="mt-2 rounded-xl bg-amber-50 px-3.5 py-2.5 text-[13px] text-amber-600">{job.salaryNote}</p>
        ) : null}

        <p className="mt-3 flex items-center gap-1.5 text-[12.5px] text-ink-mute">
          <CalendarDays size={14} aria-hidden="true" />
          {postedText(job.postedDaysAgo)}
        </p>

        <section className="pt-5">
          <h2 className="mb-2 font-display text-[15.5px] font-semibold text-ink">Descripción</h2>
          <p className="text-[14px] leading-relaxed text-ink-soft">{job.description}</p>
        </section>

        <BulletList title="Responsabilidades" items={job.responsibilities} />
        <BulletList title="Requisitos" items={job.requirements} marker="check" />
        <BulletList title="Beneficios" items={job.benefits} marker="check" />

        <div className="h-4" />
      </ScreenBody>

      {/* Accion principal fija: siempre visible sin importar el scroll */}
      <div className="shrink-0 border-t border-ink-line bg-white px-4 pb-4 pt-3">
        <div className="flex gap-2.5">
          <Button
            variant="outline"
            onClick={onFavorite}
            className="w-[52px] shrink-0 px-0"
            aria-label={favorite ? 'Quitar de favoritos' : 'Guardar en favoritos'}
          >
            <span className={favorite ? 'text-danger' : ''}>{favorite ? '♥' : '♡'}</span>
          </Button>

          {applied ? (
            <Button full variant="secondary" onClick={() => navigate(`/app/postulaciones/${application.id}`)}>
              Ver mi postulación
            </Button>
          ) : (
            <Button full onClick={() => navigate(`/app/postular/${job.id}`)}>
              Postularme
            </Button>
          )}
        </div>
      </div>
    </>
  )
}
