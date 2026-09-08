import { useNavigate } from 'react-router-dom'
import { HeartOff } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useToast } from '../context/ToastContext'
import { ScreenBody, ScreenCode } from '../components/layout/Screen'
import JobCard from '../components/jobs/JobCard'
import Button from '../components/ui/Button'
import { EmptyState } from '../components/ui/Primitives'

/** UI-011 — Favoritos. */
export default function FavoritesPage() {
  const navigate = useNavigate()
  const { favoriteJobs, toggleFavorite, hasApplied } = useApp()
  const { toast } = useToast()

  const remove = (job) => {
    toggleFavorite(job.id)
    toast('Oferta eliminada de favoritos', {
      tone: 'info',
      action: { label: 'Deshacer', onClick: () => toggleFavorite(job.id) },
    })
  }

  return (
    <>
      <ScreenCode code="UI-011" name="Favoritos" />

      <header className="shrink-0 px-4 pb-3 pt-2">
        <h1 className="font-display text-[22px] font-bold tracking-tight text-ink">Favoritos</h1>
        <p className="mt-0.5 text-[13.5px] text-ink-mute">
          {favoriteJobs.length === 0
            ? 'Aquí aparecen las ofertas que guardes'
            : `${favoriteJobs.length} ${favoriteJobs.length === 1 ? 'oferta guardada' : 'ofertas guardadas'}`}
        </p>
      </header>

      <ScreenBody>
        {favoriteJobs.length === 0 ? (
          <EmptyState
            icon={HeartOff}
            title="Tu lista está vacía"
            body="Guarda las ofertas que te interesen para encontrarlas fácilmente después."
            action={<Button full onClick={() => navigate('/app/buscar')}>Buscar empleos</Button>}
          />
        ) : (
          <div className="space-y-3 pt-1">
            {favoriteJobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                variant="saved"
                onRemove={() => remove(job)}
                applied={hasApplied(job.id)}
              />
            ))}
          </div>
        )}
      </ScreenBody>
    </>
  )
}
