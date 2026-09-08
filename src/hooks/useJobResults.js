import { useMemo } from 'react'
import { JOBS } from '../data/jobs'
import { normalize } from '../utils/format'

/**
 * Aplica termino de busqueda + filtros + ordenamiento.
 * Se mantiene como funcion pura para poder documentar el modelo de
 * interaccion (entrada -> transformacion -> salida) en el informe.
 */
export function filterJobs(jobs, { query = '', filters, sort = 'recientes' }) {
  const q = normalize(query.trim())
  let list = jobs

  if (q) {
    list = list.filter((job) => {
      const haystack = normalize(
        [job.title, job.company, job.city, job.region, job.area, job.modality, job.tags.join(' ')].join(' '),
      )
      return haystack.includes(q)
    })
  }

  if (filters) {
    if (filters.city && filters.city !== 'Todas las ciudades') {
      list = list.filter((job) =>
        filters.city === 'Remoto' ? job.modality === 'Remoto' : job.city === filters.city,
      )
    }
    if (typeof filters.maxDistance === 'number' && filters.maxDistance < 300) {
      list = list.filter((job) => job.distanceKm <= filters.maxDistance)
    }
    if (filters.modalities?.length) {
      list = list.filter((job) => filters.modalities.includes(job.modality))
    }
    if (filters.contracts?.length) {
      list = list.filter((job) => filters.contracts.includes(job.contract))
    }
    if (filters.minSalary > 0) {
      list = list.filter((job) => (job.salaryMin || 0) >= filters.minSalary)
    }
    if (filters.levels?.length) {
      list = list.filter((job) => filters.levels.includes(job.level))
    }
    if (filters.areas?.length) {
      list = list.filter((job) => filters.areas.includes(job.area))
    }
  }

  const sorted = [...list]
  if (sort === 'recientes') sorted.sort((a, b) => a.postedDaysAgo - b.postedDaysAgo)
  if (sort === 'salario') sorted.sort((a, b) => (b.salaryMax || b.salaryMin || 0) - (a.salaryMax || a.salaryMin || 0))
  if (sort === 'cercania') sorted.sort((a, b) => a.distanceKm - b.distanceKm)
  if (sort === 'relevancia') sorted.sort((a, b) => b.applicants - a.applicants)

  return sorted
}

export function useJobResults({ query, filters, sort }) {
  return useMemo(() => filterJobs(JOBS, { query, filters, sort }), [query, filters, sort])
}

/** Cuantos resultados daria el filtro actual, sin aplicarlo todavia (UI-007). */
export function useFilterPreviewCount(filters, query) {
  return useMemo(() => filterJobs(JOBS, { query, filters, sort: 'recientes' }).length, [filters, query])
}
