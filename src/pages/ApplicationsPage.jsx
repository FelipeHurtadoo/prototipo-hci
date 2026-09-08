import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronRight, FileSearch } from 'lucide-react'
import { getJobById } from '../data/jobs'
import { APPLICATION_STATUS, STATUS_ORDER } from '../data/catalog'
import { useApp } from '../context/AppContext'
import { ScreenBody, ScreenCode } from '../components/layout/Screen'
import { CompanyMark } from '../components/jobs/JobCard'
import Button from '../components/ui/Button'
import { Chip, EmptyState, StatusBadge } from '../components/ui/Primitives'
import { placeText } from '../utils/format'

/** UI-012 — Mis postulaciones. */
export default function ApplicationsPage() {
  const navigate = useNavigate()
  const { applications } = useApp()
  const [status, setStatus] = useState('todas')

  const visible = useMemo(
    () => (status === 'todas' ? applications : applications.filter((a) => a.status === status)),
    [applications, status],
  )

  const countFor = (key) =>
    key === 'todas' ? applications.length : applications.filter((a) => a.status === key).length

  return (
    <>
      <ScreenCode code="UI-012" name="Mis postulaciones" />

      <header className="shrink-0 px-4 pb-3 pt-2">
        <h1 className="font-display text-[22px] font-bold tracking-tight text-ink">Mis postulaciones</h1>
        <p className="mt-0.5 text-[13.5px] text-ink-mute">
          {applications.length === 0
            ? 'Aún no has enviado postulaciones'
            : `${applications.length} ${applications.length === 1 ? 'postulación enviada' : 'postulaciones enviadas'}`}
        </p>
      </header>

      {applications.length > 0 ? (
        <div className="flex shrink-0 gap-2 overflow-x-auto border-b border-ink-line/70 px-4 pb-3 no-scrollbar">
          <Chip size="sm" selected={status === 'todas'} onClick={() => setStatus('todas')}>
            Todas ({countFor('todas')})
          </Chip>
          {STATUS_ORDER.filter((key) => countFor(key) > 0).map((key) => (
            <Chip key={key} size="sm" selected={status === key} onClick={() => setStatus(key)}>
              {APPLICATION_STATUS[key].label} ({countFor(key)})
            </Chip>
          ))}
        </div>
      ) : null}

      <ScreenBody>
        {applications.length === 0 ? (
          <EmptyState
            icon={FileSearch}
            title="Todavía no te has postulado"
            body="Cuando envíes una postulación aparecerá aquí y podrás seguir su estado paso a paso."
            action={<Button full onClick={() => navigate('/app/buscar')}>Buscar empleos</Button>}
          />
        ) : visible.length === 0 ? (
          <EmptyState
            icon={FileSearch}
            title="Ninguna en este estado"
            body="No tienes postulaciones con el estado seleccionado."
            action={<Button full variant="outline" onClick={() => setStatus('todas')}>Ver todas</Button>}
          />
        ) : (
          <ul className="space-y-3 pt-3">
            {visible.map((app) => {
              const job = getJobById(app.jobId)
              if (!job) return null
              const cfg = APPLICATION_STATUS[app.status]

              return (
                <li key={app.id}>
                  <Link
                    to={`/app/postulaciones/${app.id}`}
                    className="block rounded-card border border-ink-line bg-white p-3.5 shadow-card transition-[border-color,box-shadow] hover:border-pine-300 hover:shadow-lift"
                  >
                    <div className="flex items-start gap-3">
                      <CompanyMark job={job} size={44} />
                      <div className="min-w-0 flex-1">
                        <h3 className="truncate font-display text-[15px] font-semibold text-ink">{job.title}</h3>
                        <p className="truncate text-[13px] text-ink-soft">{job.company}</p>
                        <p className="truncate text-[12.5px] text-ink-mute">{placeText(job)}</p>
                      </div>
                      <ChevronRight size={18} className="mt-1 shrink-0 text-ink-mute" aria-hidden="true" />
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-ink-line/70 pt-3">
                      <StatusBadge status={app.status} size="sm" />
                      <span className="shrink-0 text-[12px] text-ink-mute">{app.createdAt}</span>
                    </div>

                    {/* Progreso del proceso: 5 pasos, el actual resaltado */}
                    <div className="mt-3 flex gap-1" aria-hidden="true">
                      {STATUS_ORDER.map((key, i) => (
                        <span
                          key={key}
                          className="h-1.5 flex-1 rounded-full"
                          style={{ background: i < cfg.step ? cfg.tint : '#E6EAE7' }}
                        />
                      ))}
                    </div>
                    <p className="mt-1.5 text-[11.5px] text-ink-mute">
                      Paso {cfg.step} de 5 · {cfg.label}
                    </p>
                  </Link>
                </li>
              )
            })}
          </ul>
        )}
      </ScreenBody>
    </>
  )
}
