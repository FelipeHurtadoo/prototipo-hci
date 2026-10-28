import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Bell, ChevronRight, FileText, Heart, MapPin, Search, SlidersHorizontal } from 'lucide-react'
import { JOBS } from '../data/jobs'
import { CATEGORIES } from '../data/catalog'
import { useApp } from '../context/AppContext'
import { useToast } from '../context/ToastContext'
import { ScreenBody, ScreenCode } from '../components/layout/Screen'
import JobCard, { JobCardCompact } from '../components/jobs/JobCard'
import { SectionTitle, SkeletonCard } from '../components/ui/Primitives'
import { LogoMark } from '../components/brand/Logo'

/** UI-004 — Inicio. */
export default function HomePage() {
  const navigate = useNavigate()
  const { profile, unreadCount, isFavorite, toggleFavorite, favorites, applications, hasApplied, setQuery } = useApp()
  const { toast } = useToast()
  const [loading, setLoading] = useState(true)

  // Carga simulada: hace visible el estado del sistema al entrar a la app.
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 650)
    return () => clearTimeout(t)
  }, [])

  const recommended = useMemo(
    () => JOBS.filter((j) => j.area === 'Tecnología').slice(0, 5),
    [],
  )
  const recent = useMemo(
    () => [...JOBS].sort((a, b) => a.postedDaysAgo - b.postedDaysAgo).slice(0, 4),
    [],
  )

  const onToggleFavorite = (jobId) => {
    const willAdd = !isFavorite(jobId)
    toggleFavorite(jobId)
    toast(willAdd ? 'Oferta guardada en favoritos' : 'Oferta eliminada de favoritos', {
      tone: willAdd ? 'success' : 'info',
      action: { label: 'Deshacer', onClick: () => toggleFavorite(jobId) },
    })
  }

  const goToSearch = () => {
    setQuery('')
    navigate('/app/buscar?focus=1')
  }

  return (
    <>
      <ScreenCode code="UI-004" name="Inicio" />

      {/* Cabecera de marca */}
      <header className="flex shrink-0 items-center justify-between px-4 pb-3 pt-1">
        <div className="flex items-center gap-2.5">
          <LogoMark size={32} />
          <span className="font-display text-[19px] font-bold tracking-tight text-ink">
            Dream<span className="text-pine-500">Job</span>
          </span>
        </div>

        <Link
          to="/app/notificaciones"
          aria-label={`Notificaciones${unreadCount ? `, ${unreadCount} sin leer` : ''}`}
          className="relative grid h-11 w-11 place-items-center rounded-full text-ink transition-colors hover:bg-white"
        >
          <Bell size={21} aria-hidden="true" />
          {unreadCount > 0 ? (
            <span className="absolute right-1.5 top-1.5 grid h-[17px] min-w-[17px] place-items-center rounded-full bg-danger px-1 text-[10px] font-bold text-white">
              {unreadCount}
            </span>
          ) : null}
        </Link>
      </header>

      <ScreenBody padded={false}>
        {/* Saludo + buscador */}
        <section className="px-4 pb-5">
          <h1 className="font-display text-[23px] font-bold leading-tight tracking-tight text-ink">
            Hola, {profile.firstName} 👋
          </h1>
          <p className="mt-1 text-[14.5px] text-ink-mute">Encuentra tu próxima oportunidad</p>

          <div className="mt-4 space-y-2.5">
            <button
              type="button"
              onClick={goToSearch}
              className="flex min-h-[52px] w-full items-center gap-2.5 rounded-2xl border border-ink-line bg-white px-4 text-left transition-colors hover:border-pine-300"
            >
              <Search size={19} className="shrink-0 text-ink-mute" aria-hidden="true" />
              <span className="flex-1 text-[14.5px] text-ink-mute">Buscar cargo, empresa o palabra clave</span>
            </button>

            <div className="flex gap-2.5">
              <Link
                to="/app/cerca"
                className="flex min-h-[48px] flex-1 items-center gap-2 rounded-2xl border border-ink-line bg-white px-4 text-[14px] font-medium text-ink transition-colors hover:border-pine-300"
              >
                <MapPin size={17} className="shrink-0 text-pine-500" aria-hidden="true" />
                <span className="truncate">{profile.city}</span>
              </Link>
              <Link
                to="/app/filtros"
                aria-label="Abrir filtros de búsqueda"
                className="grid h-[48px] w-[48px] shrink-0 place-items-center rounded-2xl border border-ink-line bg-white text-ink transition-colors hover:border-pine-300"
              >
                <SlidersHorizontal size={19} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* Accesos rapidos */}
        <section className="grid grid-cols-2 gap-3 px-4 pb-6">
          <Link
            to="/app/favoritos"
            className="rounded-card border border-ink-line bg-white p-3.5 transition-colors hover:border-pine-300"
          >
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-danger/10 text-danger">
              <Heart size={18} aria-hidden="true" />
            </span>
            <p className="mt-2.5 font-display text-[19px] font-bold leading-none text-ink">{favorites.length}</p>
            <p className="mt-1 text-[12.5px] text-ink-mute">Guardados</p>
          </Link>

          <Link
            to="/app/postulaciones"
            className="rounded-card border border-ink-line bg-white p-3.5 transition-colors hover:border-pine-300"
          >
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-pine-50 text-pine-600">
              <FileText size={18} aria-hidden="true" />
            </span>
            <p className="mt-2.5 font-display text-[19px] font-bold leading-none text-ink">{applications.length}</p>
            <p className="mt-1 text-[12.5px] text-ink-mute">Postulaciones</p>
          </Link>
        </section>

        {/* Recomendados */}
        <section className="pb-6">
          <div className="px-4">
            <SectionTitle
              action={
                <Link to="/app/buscar" className="flex items-center gap-0.5 text-[13px] font-semibold text-pine-600 hover:underline">
                  Ver todos
                  <ChevronRight size={15} aria-hidden="true" />
                </Link>
              }
            >
              Recomendados para ti
            </SectionTitle>
          </div>

          {loading ? (
            <div className="space-y-3 px-4">
              <SkeletonCard />
            </div>
          ) : (
            <div className="flex gap-3 overflow-x-auto px-4 pb-2 no-scrollbar">
              {recommended.map((job) => (
                <JobCardCompact
                  key={job.id}
                  job={job}
                  favorite={isFavorite(job.id)}
                  onToggleFavorite={onToggleFavorite}
                />
              ))}
            </div>
          )}
        </section>

        {/* Categorias */}
        <section className="px-4 pb-6">
          <SectionTitle>Explora por área</SectionTitle>
          <div className="grid grid-cols-2 gap-2.5">
            {CATEGORIES.map(({ id, label, icon: Icon, tint }) => {
              const count = JOBS.filter((j) => j.area === id).length
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => navigate(`/app/buscar?area=${encodeURIComponent(id)}`)}
                  className="flex items-center gap-2.5 rounded-card border border-ink-line bg-white p-3 text-left transition-colors hover:border-pine-300 active:scale-[0.98]"
                >
                  <span
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-lg"
                    style={{ background: `${tint}14`, color: tint }}
                  >
                    <Icon size={17} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[13px] font-semibold text-ink">{label}</span>
                    <span className="block text-[11.5px] text-ink-mute">
                      {count} {count === 1 ? 'oferta' : 'ofertas'}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
        </section>

        {/* Recientes */}
        <section className="px-4 pb-4">
          <SectionTitle
            action={
              <Link to="/app/buscar" className="flex items-center gap-0.5 text-[13px] font-semibold text-pine-600 hover:underline">
                Ver todos
                <ChevronRight size={15} aria-hidden="true" />
              </Link>
            }
          >
            Publicados esta semana
          </SectionTitle>

          {loading ? (
            <div className="space-y-3">
              <SkeletonCard />
              <SkeletonCard />
            </div>
          ) : (
            <div className="space-y-3">
              {recent.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  favorite={isFavorite(job.id)}
                  onToggleFavorite={onToggleFavorite}
                  applied={hasApplied(job.id)}
                />
              ))}
            </div>
          )}
        </section>
      </ScreenBody>
    </>
  )
}
