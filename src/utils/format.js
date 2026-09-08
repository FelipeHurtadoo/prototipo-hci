/** Formatea un valor en pesos colombianos sin decimales. */
export const money = (value) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(value)

/**
 * Texto de salario de una oferta.
 * Devuelve "A convenir" cuando la empresa no publica rango,
 * en lugar de ocultar el dato (visibilidad del estado del sistema).
 */
export const salaryText = (job) => {
  if (job.salaryMin && job.salaryMax) return `${money(job.salaryMin)} - ${money(job.salaryMax)}`
  if (job.salaryMin) return `Desde ${money(job.salaryMin)}`
  return 'Salario a convenir'
}

export const postedText = (days) => {
  if (days <= 0) return 'Publicado hoy'
  if (days === 1) return 'Publicado hace 1 día'
  return `Publicado hace ${days} días`
}

export const shortPosted = (days) => (days <= 0 ? 'Hoy' : days === 1 ? 'Hace 1 día' : `Hace ${days} días`)

export const placeText = (job) =>
  job.city === 'Remoto' ? 'Trabajo remoto' : `${job.city}, ${job.region}`

export const initials = (first = '', last = '') =>
  `${first.charAt(0)}${last.charAt(0)}`.toUpperCase()

/** Normaliza texto para comparar sin tildes ni mayusculas. */
export const normalize = (text = '') =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
