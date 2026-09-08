import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { getJobById } from '../data/jobs'
import { useApp } from '../context/AppContext'
import { ScreenBody, ScreenCode } from '../components/layout/Screen'
import Button from '../components/ui/Button'
import { CompanyMark } from '../components/jobs/JobCard'
import { placeText } from '../utils/format'

function SuccessSeal() {
  return (
    <div className="relative grid h-24 w-24 animate-ring-grow place-items-center rounded-full bg-pine-50">
      <span className="absolute inset-2 rounded-full bg-pine-600" aria-hidden="true" />
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" className="relative" aria-hidden="true">
        <path
          d="M11 20.5 17.5 27 29 14"
          stroke="#FFFFFF"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="48"
          className="animate-check-draw"
          style={{ strokeDashoffset: 48 }}
        />
      </svg>
    </div>
  )
}

/** UI-010 — Confirmación de postulación. */
export default function ApplySuccessPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { applicationById } = useApp()

  const application = applicationById(id)
  const job = application ? getJobById(application.jobId) : null

  if (!application || !job) return <Navigate to="/app/postulaciones" replace />

  return (
    <>
      <ScreenCode code="UI-010" name="Confirmación de postulación" />

      <ScreenBody className="px-6">
        <div className="flex flex-col items-center pt-14 text-center" role="status" aria-live="polite">
          <SuccessSeal />

          <h1 className="mt-7 font-display text-[26px] font-bold leading-tight tracking-tight text-ink">
            ¡Postulación enviada!
          </h1>
          <p className="mt-2.5 max-w-[300px] text-[14.5px] leading-relaxed text-ink-mute">
            Tu postulación fue enviada correctamente a{' '}
            <span className="font-semibold text-ink">{job.company}</span>.
          </p>

          <div className="mt-7 flex w-full items-center gap-3 rounded-card border border-ink-line bg-white p-3.5 text-left">
            <CompanyMark job={job} size={44} />
            <div className="min-w-0">
              <p className="truncate font-display text-[14.5px] font-semibold text-ink">{job.title}</p>
              <p className="truncate text-[12.5px] text-ink-mute">
                {job.company} · {placeText(job)}
              </p>
            </div>
          </div>

          <div className="mt-4 w-full rounded-card bg-pine-50 p-4 text-left">
            <h2 className="font-display text-[14px] font-semibold text-pine-700">Qué sigue</h2>
            <ol className="mt-2 space-y-1.5 text-[13.5px] leading-relaxed text-pine-700/85">
              <li>1. La empresa revisa tu hoja de vida.</li>
              <li>2. Te avisamos por notificación si avanzas.</li>
              <li>3. Puedes seguir el estado desde Mis postulaciones.</li>
            </ol>
          </div>
        </div>

        <div className="h-4" />
      </ScreenBody>

      <div className="shrink-0 space-y-2.5 border-t border-ink-line bg-white px-4 pb-4 pt-3">
        <Button full onClick={() => navigate(`/app/postulaciones/${application.id}`)}>
          Ver mis postulaciones
        </Button>
        <Button full variant="outline" onClick={() => navigate('/app/buscar')}>
          Seguir buscando empleos
        </Button>
      </div>
    </>
  )
}
