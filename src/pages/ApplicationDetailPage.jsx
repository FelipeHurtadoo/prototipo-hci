import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { AlertTriangle, ExternalLink, FileSearch, FileText, MessageSquare } from 'lucide-react'
import { getJobById } from '../data/jobs'
import { APPLICATION_STATUS, STATUS_ORDER } from '../data/catalog'
import { useApp } from '../context/AppContext'
import { useToast } from '../context/ToastContext'
import { ScreenBody, ScreenCode, ScreenHeader } from '../components/layout/Screen'
import { CompanyMark } from '../components/jobs/JobCard'
import Button from '../components/ui/Button'
import { EmptyState, Sheet, StatusBadge } from '../components/ui/Primitives'
import { placeText, salaryText } from '../utils/format'

/** UI-013 — Detalle de postulación. */
export default function ApplicationDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { applicationById, withdrawApplication } = useApp()
  const { toast } = useToast()
  const [confirmOpen, setConfirmOpen] = useState(false)

  const application = applicationById(id)
  const job = application ? getJobById(application.jobId) : null

  if (!application || !job) {
    return (
      <>
        <ScreenHeader title="Postulación" />
        <ScreenBody>
          <EmptyState
            icon={FileSearch}
            title="Postulación no encontrada"
            body="Es posible que la hayas retirado."
            action={<Button full onClick={() => navigate('/app/postulaciones')}>Ver mis postulaciones</Button>}
          />
        </ScreenBody>
      </>
    )
  }

  const cfg = APPLICATION_STATUS[application.status]

  const withdraw = () => {
    withdrawApplication(application.id)
    setConfirmOpen(false)
    toast('Postulación retirada', { tone: 'info' })
    navigate('/app/postulaciones', { replace: true })
  }

  return (
    <>
      <ScreenCode code="UI-013" name="Detalle de postulación" />
      <ScreenHeader title="Estado de tu postulación" subtitle={job.company} />

      <ScreenBody>
        <section className="mt-4 rounded-card border border-ink-line bg-white p-4">
          <div className="flex items-start gap-3">
            <CompanyMark job={job} size={48} />
            <div className="min-w-0 flex-1">
              <h1 className="truncate font-display text-[16.5px] font-semibold text-ink">{job.title}</h1>
              <p className="truncate text-[13.5px] text-ink-soft">{job.company}</p>
              <p className="truncate text-[12.5px] text-ink-mute">
                {placeText(job)} · {job.modality}
              </p>
            </div>
          </div>

          <div className="mt-3.5 flex items-center justify-between border-t border-ink-line/70 pt-3.5">
            <StatusBadge status={application.status} />
            <span className="text-[12.5px] text-ink-mute">Enviada {application.createdAt.toLowerCase()}</span>
          </div>
        </section>

        {/* Progreso general */}
        <section className="pt-6">
          <div className="mb-2 flex items-baseline justify-between">
            <h2 className="font-display text-[15.5px] font-semibold text-ink">Progreso</h2>
            <span className="text-[12.5px] font-semibold" style={{ color: cfg.tint }}>
              Paso {cfg.step} de 5
            </span>
          </div>
          <div className="flex gap-1.5" aria-hidden="true">
            {STATUS_ORDER.map((key, i) => (
              <span
                key={key}
                className="h-2 flex-1 rounded-full"
                style={{ background: i < cfg.step ? cfg.tint : '#E6EAE7' }}
              />
            ))}
          </div>
          <div className="mt-1.5 flex justify-between text-[10.5px] text-ink-mute">
            <span>Enviada</span>
            <span>Finalizada</span>
          </div>
        </section>

        {/* Linea de tiempo */}
        <section className="pt-6">
          <h2 className="mb-3 font-display text-[15.5px] font-semibold text-ink">Historial</h2>
          <ol className="relative space-y-4 border-l-2 border-ink-line pl-5">
            {[...application.timeline].reverse().map((entry, i) => {
              const entryCfg = APPLICATION_STATUS[entry.status]
              const isLatest = i === 0
              return (
                <li key={`${entry.status}-${entry.date}`} className="relative">
                  <span
                    className="absolute -left-[27px] top-1 h-3.5 w-3.5 rounded-full border-2 border-white"
                    style={{ background: isLatest ? entryCfg.tint : '#C6CFC9' }}
                    aria-hidden="true"
                  />
                  <p className="text-[14px] font-semibold text-ink">{entryCfg.label}</p>
                  <p className="mt-0.5 text-[13px] leading-relaxed text-ink-soft">{entry.note}</p>
                  <p className="mt-0.5 text-[12px] text-ink-mute">{entry.date}</p>
                </li>
              )
            })}
          </ol>
        </section>

        {/* Lo que enviaste */}
        <section className="pt-6">
          <h2 className="mb-3 font-display text-[15.5px] font-semibold text-ink">Lo que enviaste</h2>

          <div className="flex items-center gap-3 rounded-card border border-ink-line bg-white p-3.5">
            <FileText size={19} className="shrink-0 text-pine-600" aria-hidden="true" />
            <p className="min-w-0 flex-1 truncate text-[13.5px] font-medium text-ink">{application.resumeName}</p>
          </div>

          {application.message ? (
            <div className="mt-2.5 rounded-card border border-ink-line bg-white p-3.5">
              <p className="flex items-center gap-2 text-[12.5px] font-semibold text-ink-mute">
                <MessageSquare size={14} aria-hidden="true" />
                Mensaje para el empleador
              </p>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-soft">{application.message}</p>
            </div>
          ) : (
            <p className="mt-2.5 rounded-card border border-dashed border-ink-line px-3.5 py-3 text-[13px] text-ink-mute">
              No incluiste mensaje para el empleador.
            </p>
          )}
        </section>

        <section className="pt-6">
          <h2 className="mb-3 font-display text-[15.5px] font-semibold text-ink">Sobre la oferta</h2>
          <div className="rounded-card border border-ink-line bg-white p-3.5">
            <p className="text-[13.5px] text-ink-soft">{job.summary}</p>
            <p className="mt-2 text-[13.5px] font-semibold text-pine-600">{salaryText(job)}</p>
            <Link
              to={`/app/oferta/${job.id}`}
              className="mt-3 flex items-center gap-1.5 text-[13.5px] font-semibold text-pine-600 hover:underline"
            >
              Ver la oferta completa
              <ExternalLink size={14} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <div className="pt-6">
          <Button full variant="danger" onClick={() => setConfirmOpen(true)}>
            Retirar postulación
          </Button>
        </div>

        <div className="h-4" />
      </ScreenBody>

      {/* Confirmacion destructiva: prevencion de errores */}
      <Sheet open={confirmOpen} onClose={() => setConfirmOpen(false)} title="Retirar postulación">
        <div className="flex items-start gap-3 rounded-xl bg-danger/[0.06] p-3.5">
          <AlertTriangle size={19} className="mt-0.5 shrink-0 text-danger" aria-hidden="true" />
          <p className="text-[13.5px] leading-relaxed text-ink-soft">
            {job.company} dejará de ver tu hoja de vida para <span className="font-semibold text-ink">{job.title}</span>.
            Esta acción no se puede deshacer, pero puedes volver a postularte después.
          </p>
        </div>

        <div className="mt-4 flex gap-2.5 pb-2">
          <Button variant="outline" className="flex-1" onClick={() => setConfirmOpen(false)}>
            Cancelar
          </Button>
          <Button variant="danger" className="flex-1" onClick={withdraw}>
            Sí, retirar
          </Button>
        </div>
      </Sheet>
    </>
  )
}
