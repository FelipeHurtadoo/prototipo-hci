import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowUpDown, Clock, MapPin, Search, SearchX, SlidersHorizontal, X } from 'lucide-react'
import { CITIES, JOBS } from '../data/jobs'
import { SORT_OPTIONS } from '../data/catalog'
import { useApp } from '../context/AppContext'
import { useToast } from '../context/ToastContext'
import { useJobResults } from '../hooks/useJobResults'
import { ScreenBody, ScreenCode } from '../components/layout/Screen'
import JobCard from '../components/jobs/JobCard'
import Button from '../components/ui/Button'
import { Chip, EmptyState, Sheet, SkeletonCard } from '../components/ui/Primitives'

/** UI-005 Búsqueda / UI-006 Resultados. */
export default function SearchPage() {
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const inputRef = useRef(null)

  const {
    query, setQuery, sort, setSort,
    filters, setFilters, clearFilters, activeFilterCount,
    isFavorite, toggleFavorite, hasApplied,
    recentSearches, pushRecentSearch,
  } = useApp()
  const { toast } = useToast()

  const [draft, setDraft] = useState(query)
  const [searching, setSearching] = useState(false)
  const [sortOpen, setSortOpen] = useState(false)
  const [cityOpen, setCityOpen] = useState(false)

  const results = useJobResults({ query, filters, sort })
  const hasSearch = Boolean(query.trim()) || activeFilterCount > 0

  // Entradas por enlace: ?area= aplica un filtro; ?focus= abre el teclado.
  useEffect(() => {
    const area = params.get('area')
    const q = params.get('q')
    if (area) {
      setFilters((f) => ({ ...f, areas: [area] }))
      setParams({}, { replace: true })
    }
    if (q) {
      setQuery(q)
      setDraft(q)
      setParams({}, { replace: true })
    }
    if (params.get('focus')) {
      inputRef.current?.focus()
      setParams({}, { replace: true })
    }
  }, [params, setFilters, setParams, setQuery])

  const runSearch = (term) => {
    const value = term ?? draft
    setSearching(true)
    setQuery(value)
    setDraft(value)
    pushRecentSearch(value)
    setTimeout(() => setSearching(false), 450)
  }

  const onToggleFavorite = (jobId) => {
    const willAdd = !isFavorite(jobId)
    toggleFavorite(jobId)
    toast(willAdd ? 'Oferta guardada en favoritos' : 'Oferta eliminada de favoritos', {
      tone: willAdd ? 'success' : 'info',
      action: { label: 'Deshacer', onClick: () => toggleFavorite(jobId) },
    })
  }

  const sortLabel = SORT_OPTIONS.find((o) => o.id === sort)?.label

  return (
    <>
      <ScreenCode code={hasSearch ? 'UI-006' : 'UI-005'} name={hasSearch ? 'Resultados' : 'Búsqueda'} />

      {/* Barra de busqueda persistente */}
      <header className="z-20 shrink-0 border-b border-ink-line/70 bg-paper px-4 pb-3 pt-1">
        <form
          onSubmit={(e) => {
            e.preventDefault()
            runSearch()
            inputRef.current?.blur()
          }}
        >
          <label htmlFor="buscador" className="sr-only-focusable">
            Buscar empleos
          </label>
          <div className="flex min-h-[50px] items-center gap-2 rounded-2xl border border-ink-line bg-white px-3.5 focus-within:border-pine-500">
            <Search size={19} className="shrink-0 text-ink-mute" aria-hidden="true" />
            <input
              id="buscador"
              ref={inputRef}
              type="search"
              enterKeyHint="search"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Cargo, empresa o palabra clave"
              className="h-[50px] w-full bg-transparent text-[14.5px] text-ink outline-none placeholder:text-ink-mute/70 [&::-webkit-search-cancel-button]:hidden"
            />
            {draft ? (
              <button
                type="button"
                onClick={() => {
                  setDraft('')
                  setQuery('')
                  inputRef.current?.focus()
                }}
                aria-label="Borrar búsqueda"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-ink-mute hover:bg-paper hover:text-ink"
              >
                <X size={17} />
              </button>
            ) : null}
          </div>
        </form>

        <div className="mt-2.5 flex gap-2">
          <button
            type="button"
            onClick={() => setCityOpen(true)}
            className="flex min-h-[40px] flex-1 items-center gap-1.5 rounded-xl border border-ink-line bg-white px-3 text-[13px] font-medium text-ink transition-colors hover:border-pine-300"
          >
            <MapPin size={15} className="shrink-0 text-pine-500" aria-hidden="true" />
            <span className="truncate">{filters.city}</span>
          </button>

          <button
            type="button"
            onClick={() => setSortOpen(true)}
            className="flex min-h-[40px] items-center gap-1.5 rounded-xl border border-ink-line bg-white px-3 text-[13px] font-medium text-ink transition-colors hover:border-pine-300"
          >
            <ArrowUpDown size={15} aria-hidden="true" />
            <span className="truncate">{sortLabel}</span>
          </button>

          <Link
            to="/app/filtros"
            className="relative flex min-h-[40px] items-center gap-1.5 rounded-xl border border-ink-line bg-white px-3 text-[13px] font-medium text-ink transition-colors hover:border-pine-300"
          >
            <SlidersHorizontal size={15} aria-hidden="true" />
            Filtros
            {activeFilterCount > 0 ? (
              <span className="grid h-[18px] min-w-[18px] place-items-center rounded-full bg-pine-600 px-1 text-[10.5px] font-bold text-white">
                {activeFilterCount}
              </span>
            ) : null}
          </Link>
        </div>
      </header>

      <ScreenBody padded={false}>
        {/* Sugerencias antes de buscar */}
        {!hasSearch && !searching ? (
          <section className="px-4 pt-4">
            <h2 className="mb-2.5 flex items-center gap-1.5 font-display text-[15px] font-semibold text-ink">
              <Clock size={15} className="text-ink-mute" aria-hidden="true" />
              Búsquedas recientes
            </h2>
            <div className="flex flex-wrap gap-2">
              {recentSearches.map((term) => (
                <Chip key={term} size="sm" onClick={() => runSearch(term)}>
                  {term}
                </Chip>
              ))}
            </div>
          </section>
        ) : null}

        {/* Contador de resultados: visibilidad del estado del sistema */}
        <div className="flex items-center justify-between px-4 pb-2 pt-4">
          <p className="text-[13.5px] font-semibold text-ink" aria-live="polite">
            {searching
              ? 'Buscando…'
              : `${results.length} ${results.length === 1 ? 'oferta encontrada' : 'ofertas encontradas'}`}
          </p>
          {activeFilterCount > 0 ? (
            <button
              type="button"
              onClick={() => {
                clearFilters()
                toast('Filtros restablecidos', { tone: 'info' })
              }}
              className="rounded-lg px-1 py-1 text-[13px] font-semibold text-pine-600 hover:underline"
            >
              Limpiar filtros
            </button>
          ) : null}
        </div>

        <div className="space-y-3 px-4 pb-6">
          {searching ? (
            <>
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </>
          ) : results.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title="Ninguna oferta coincide"
              body={
                query
                  ? `No encontramos resultados para “${query}”. Prueba con otra palabra o revisa los filtros activos.`
                  : 'Los filtros activos son demasiado estrictos. Quita alguno para ver más ofertas.'
              }
              action={
                <div className="space-y-2.5">
                  <Button
                    full
                    onClick={() => {
                      clearFilters()
                      setQuery('')
                      setDraft('')
                      toast('Búsqueda restablecida', { tone: 'info' })
                    }}
                  >
                    Restablecer búsqueda
                  </Button>
                  <Button full variant="outline" onClick={() => navigate('/app/filtros')}>
                    Revisar filtros
                  </Button>
                </div>
              }
            />
          ) : (
            results.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                favorite={isFavorite(job.id)}
                onToggleFavorite={onToggleFavorite}
                applied={hasApplied(job.id)}
              />
            ))
          )}
        </div>
      </ScreenBody>

      {/* Ordenamiento */}
      <Sheet open={sortOpen} onClose={() => setSortOpen(false)} title="Ordenar resultados">
        <ul className="space-y-1 pb-2">
          {SORT_OPTIONS.map((opt) => (
            <li key={opt.id}>
              <button
                type="button"
                onClick={() => {
                  setSort(opt.id)
                  setSortOpen(false)
                  toast(`Ordenado por: ${opt.label.toLowerCase()}`, { tone: 'info' })
                }}
                aria-pressed={sort === opt.id}
                className={[
                  'flex min-h-[52px] w-full items-center justify-between rounded-xl px-3.5 text-[14.5px] transition-colors',
                  sort === opt.id ? 'bg-pine-50 font-semibold text-pine-700' : 'text-ink hover:bg-paper',
                ].join(' ')}
              >
                {opt.label}
                {sort === opt.id ? <span className="h-2.5 w-2.5 rounded-full bg-pine-600" aria-hidden="true" /> : null}
              </button>
            </li>
          ))}
        </ul>
      </Sheet>

      {/* Ubicacion */}
      <Sheet open={cityOpen} onClose={() => setCityOpen(false)} title="Seleccionar ubicación">
        <ul className="space-y-1 pb-2">
          {CITIES.map((city) => {
            const count =
              city === 'Todas las ciudades'
                ? JOBS.length
                : city === 'Remoto'
                  ? JOBS.filter((j) => j.modality === 'Remoto').length
                  : JOBS.filter((j) => j.city === city).length
            return (
              <li key={city}>
                <button
                  type="button"
                  onClick={() => {
                    setFilters((f) => ({ ...f, city }))
                    setCityOpen(false)
                    toast(`Ubicación: ${city}`, { tone: 'info' })
                  }}
                  aria-pressed={filters.city === city}
                  className={[
                    'flex min-h-[52px] w-full items-center justify-between rounded-xl px-3.5 text-[14.5px] transition-colors',
                    filters.city === city ? 'bg-pine-50 font-semibold text-pine-700' : 'text-ink hover:bg-paper',
                  ].join(' ')}
                >
                  <span className="flex items-center gap-2">
                    <MapPin size={16} className="text-ink-mute" aria-hidden="true" />
                    {city}
                  </span>
                  <span className="text-[12.5px] text-ink-mute">{count}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </Sheet>
    </>
  )
}
