import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { RotateCcw } from 'lucide-react'
import { AREAS, CONTRACTS, EMPTY_FILTERS, LEVELS, MODALITIES } from '../data/catalog'
import { CITIES } from '../data/jobs'
import { useApp } from '../context/AppContext'
import { useToast } from '../context/ToastContext'
import { useFilterPreviewCount } from '../hooks/useJobResults'
import { ScreenBody, ScreenCode, ScreenHeader } from '../components/layout/Screen'
import { Chip } from '../components/ui/Primitives'
import Button from '../components/ui/Button'
import { money } from '../utils/format'

const SALARY_STEPS = [0, 1500000, 2500000, 3500000, 4500000, 6000000]
const DISTANCE_STEPS = [5, 20, 50, 100, 300]

function Group({ title, hint, children }) {
  return (
    <section className="border-b border-ink-line/70 py-5">
      <h2 className="font-display text-[15px] font-semibold text-ink">{title}</h2>
      {hint ? <p className="mt-0.5 text-[12.5px] text-ink-mute">{hint}</p> : null}
      <div className="mt-3">{children}</div>
    </section>
  )
}

/** UI-007 — Filtros. */
export default function FiltersPage() {
  const navigate = useNavigate()
  const { filters, setFilters, query } = useApp()
  const { toast } = useToast()

  // Borrador local: los cambios no afectan los resultados hasta "Aplicar".
  // Asi se evita el cambio de contexto inesperado (prevencion de errores).
  const [draft, setDraft] = useState(filters)
  const preview = useFilterPreviewCount(draft, query)

  const toggleIn = (key, value) =>
    setDraft((d) => ({
      ...d,
      [key]: d[key].includes(value) ? d[key].filter((v) => v !== value) : [...d[key], value],
    }))

  const apply = () => {
    setFilters(draft)
    toast(`${preview} ${preview === 1 ? 'oferta coincide' : 'ofertas coinciden'} con tus filtros`)
    navigate('/app/buscar')
  }

  const reset = () => {
    setDraft(EMPTY_FILTERS)
    toast('Filtros limpiados', { tone: 'info' })
  }

  const isDirty = JSON.stringify(draft) !== JSON.stringify(EMPTY_FILTERS)

  return (
    <>
      <ScreenCode code="UI-007" name="Filtros" />
      <ScreenHeader
        title="Filtros"
        subtitle="Ajusta la búsqueda a lo que necesitas"
        right={
          <button
            type="button"
            onClick={reset}
            disabled={!isDirty}
            className="flex min-h-[40px] items-center gap-1.5 rounded-xl px-3 text-[13px] font-semibold text-pine-600 transition-colors hover:bg-pine-50 disabled:text-ink-mute disabled:hover:bg-transparent"
          >
            <RotateCcw size={15} aria-hidden="true" />
            Limpiar
          </button>
        }
      />

      <ScreenBody>
        <Group title="Ubicación">
          <div className="flex flex-wrap gap-2">
            {CITIES.map((city) => (
              <Chip
                key={city}
                size="sm"
                selected={draft.city === city}
                onClick={() => setDraft((d) => ({ ...d, city }))}
              >
                {city}
              </Chip>
            ))}
          </div>
        </Group>

        <Group title="Distancia" hint="Desde tu ciudad. Las ofertas remotas siempre se incluyen.">
          <div className="flex flex-wrap gap-2">
            {DISTANCE_STEPS.map((km) => (
              <Chip
                key={km}
                size="sm"
                selected={draft.maxDistance === km}
                onClick={() => setDraft((d) => ({ ...d, maxDistance: km }))}
              >
                {km === 300 ? 'Cualquier distancia' : `Hasta ${km} km`}
              </Chip>
            ))}
          </div>
        </Group>

        <Group title="Modalidad">
          <div className="flex flex-wrap gap-2">
            {MODALITIES.map((m) => (
              <Chip key={m} size="sm" selected={draft.modalities.includes(m)} onClick={() => toggleIn('modalities', m)}>
                {m}
              </Chip>
            ))}
          </div>
        </Group>

        <Group title="Tipo de contrato">
          <div className="flex flex-wrap gap-2">
            {CONTRACTS.map((c) => (
              <Chip key={c} size="sm" selected={draft.contracts.includes(c)} onClick={() => toggleIn('contracts', c)}>
                {c}
              </Chip>
            ))}
          </div>
        </Group>

        <Group title="Salario mínimo" hint="Ofertas con salario a convenir quedan fuera al usar este filtro.">
          <div className="flex flex-wrap gap-2">
            {SALARY_STEPS.map((s) => (
              <Chip
                key={s}
                size="sm"
                selected={draft.minSalary === s}
                onClick={() => setDraft((d) => ({ ...d, minSalary: s }))}
              >
                {s === 0 ? 'Cualquiera' : `Desde ${money(s)}`}
              </Chip>
            ))}
          </div>
        </Group>

        <Group title="Nivel de experiencia">
          <div className="flex flex-wrap gap-2">
            {LEVELS.map((l) => (
              <Chip key={l} size="sm" selected={draft.levels.includes(l)} onClick={() => toggleIn('levels', l)}>
                {l}
              </Chip>
            ))}
          </div>
        </Group>

        <Group title="Área profesional">
          <div className="flex flex-wrap gap-2">
            {AREAS.map((a) => (
              <Chip key={a} size="sm" selected={draft.areas.includes(a)} onClick={() => toggleIn('areas', a)}>
                {a}
              </Chip>
            ))}
          </div>
        </Group>

        <div className="h-2" />
      </ScreenBody>

      {/* Barra de accion fija con conteo en vivo */}
      <div className="shrink-0 border-t border-ink-line bg-white px-4 pb-4 pt-3">
        <p className="mb-2.5 text-center text-[13px] text-ink-mute" aria-live="polite">
          {preview === 0 ? (
            <span className="font-semibold text-danger">Ninguna oferta coincide con esta combinación</span>
          ) : (
            <>
              <span className="font-bold text-ink">{preview}</span>{' '}
              {preview === 1 ? 'oferta coincide' : 'ofertas coinciden'}
            </>
          )}
        </p>
        <div className="flex gap-2.5">
          <Button variant="outline" onClick={reset} disabled={!isDirty} className="flex-1">
            Limpiar filtros
          </Button>
          <Button onClick={apply} disabled={preview === 0} className="flex-[1.4]">
            Aplicar filtros
          </Button>
        </div>
      </div>
    </>
  )
}
