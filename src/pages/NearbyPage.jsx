import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { MapPin, Navigation } from 'lucide-react'
import { JOBS } from '../data/jobs'
import { useApp } from '../context/AppContext'
import { useToast } from '../context/ToastContext'
import { ScreenBody, ScreenCode, ScreenHeader } from '../components/layout/Screen'
import JobCard from '../components/jobs/JobCard'
import Button from '../components/ui/Button'

const BANDS = [
  { key: 'ciudad', title: 'En tu ciudad', hint: 'Hasta 10 km', test: (j) => j.modality !== 'Remoto' && j.distanceKm <= 10 },
  { key: 'remoto', title: 'Trabajo remoto', hint: 'Sin desplazamiento', test: (j) => j.modality === 'Remoto' },
  { key: 'region', title: 'En la región', hint: 'Entre 10 y 130 km', test: (j) => j.modality !== 'Remoto' && j.distanceKm > 10 && j.distanceKm <= 130 },
  { key: 'lejos', title: 'Otras ciudades', hint: 'Más de 130 km', test: (j) => j.modality !== 'Remoto' && j.distanceKm > 130 },
]

/** UI-018 — Empleos cerca de mí. */
export default function NearbyPage() {
  const navigate = useNavigate()
  const { profile, isFavorite, toggleFavorite, hasApplied } = useApp()
  const { toast } = useToast()

  const groups = useMemo(
    () =>
      BANDS.map((band) => ({
        ...band,
        jobs: JOBS.filter(band.test).sort((a, b) => a.distanceKm - b.distanceKm),
      })).filter((g) => g.jobs.length > 0),
    [],
  )

  const onToggleFavorite = (jobId) => {
    const willAdd = !isFavorite(jobId)
    toggleFavorite(jobId)
    toast(willAdd ? 'Oferta guardada en favoritos' : 'Oferta eliminada de favoritos', {
      tone: willAdd ? 'success' : 'info',
    })
  }

  return (
    <>
      <ScreenCode code="UI-018" name="Empleos cerca de mí" />
      <ScreenHeader title="Empleos cerca de ti" subtitle={profile.city} onBack={() => navigate('/app/inicio')} />

      <ScreenBody>
        <div className="mt-4 flex items-start gap-3 rounded-card border border-pine-200 bg-pine-50 p-3.5">
          <Navigation size={18} className="mt-0.5 shrink-0 text-pine-600" aria-hidden="true" />
          <div className="min-w-0 flex-1">
            <p className="text-[13.5px] font-semibold text-pine-700">Ubicación actual</p>
            <p className="truncate text-[13px] text-pine-700/80">{profile.city}</p>
          </div>
          <Button size="sm" variant="ghost" onClick={() => navigate('/app/perfil/editar')}>
            Cambiar
          </Button>
        </div>

        {groups.map((group) => (
          <section key={group.key} className="pt-6">
            <div className="mb-3 flex items-baseline justify-between gap-2">
              <h2 className="flex items-center gap-1.5 font-display text-[15.5px] font-semibold text-ink">
                <MapPin size={15} className="text-pine-500" aria-hidden="true" />
                {group.title}
              </h2>
              <span className="shrink-0 text-[12px] text-ink-mute">{group.hint}</span>
            </div>
            <div className="space-y-3">
              {group.jobs.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  favorite={isFavorite(job.id)}
                  onToggleFavorite={onToggleFavorite}
                  applied={hasApplied(job.id)}
                />
              ))}
            </div>
          </section>
        ))}

        <div className="h-4" />
      </ScreenBody>
    </>
  )
}
