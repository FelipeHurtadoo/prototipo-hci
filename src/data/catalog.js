import {
  Code2,
  ClipboardList,
  TrendingUp,
  PenTool,
  HardHat,
  Headset,
} from 'lucide-react'

/** Categorias laborales mostradas en Inicio (UI-004). */
export const CATEGORIES = [
  { id: 'Tecnología', label: 'Tecnología', icon: Code2, tint: '#0B5C4B' },
  { id: 'Administración', label: 'Administración', icon: ClipboardList, tint: '#2A5CA8' },
  { id: 'Ventas', label: 'Ventas', icon: TrendingUp, tint: '#B3261E' },
  { id: 'Diseño', label: 'Diseño', icon: PenTool, tint: '#B26A00' },
  { id: 'Ingeniería', label: 'Ingeniería', icon: HardHat, tint: '#0F7A63' },
  { id: 'Atención al cliente', label: 'Atención al cliente', icon: Headset, tint: '#6B7A73' },
]

export const MODALITIES = ['Presencial', 'Híbrido', 'Remoto']

export const CONTRACTS = ['Indefinido', 'Fijo', 'Prestación de servicios', 'Temporal']

export const LEVELS = ['Sin experiencia', 'Junior', 'Intermedio', 'Senior']

export const AREAS = CATEGORIES.map((c) => c.id)

export const SORT_OPTIONS = [
  { id: 'recientes', label: 'Más recientes' },
  { id: 'salario', label: 'Mayor salario' },
  { id: 'cercania', label: 'Más cercanos' },
  { id: 'relevancia', label: 'Relevancia' },
]

/** Estado inicial de los filtros (UI-007). Sirve tambien para "Limpiar filtros". */
export const EMPTY_FILTERS = {
  city: 'Todas las ciudades',
  maxDistance: 300,
  modalities: [],
  contracts: [],
  minSalary: 0,
  levels: [],
  areas: [],
}

/** Color del riel lateral de cada tarjeta segun la modalidad de trabajo. */
export const MODALITY_TINT = {
  Presencial: '#2A5CA8',
  Híbrido: '#0B5C4B',
  Remoto: '#B26A00',
}

/** Estados posibles de una postulacion (UI-012 / UI-013). */
export const APPLICATION_STATUS = {
  enviada: { label: 'Enviada', tint: '#6B7A73', bg: '#EFF1EF', step: 1 },
  revision: { label: 'En revisión', tint: '#2A5CA8', bg: '#E8EFF9', step: 2 },
  proceso: { label: 'En proceso', tint: '#B26A00', bg: '#FDF3E4', step: 3 },
  entrevista: { label: 'Entrevista', tint: '#0B5C4B', bg: '#EAF3EF', step: 4 },
  finalizada: { label: 'Finalizada', tint: '#B3261E', bg: '#FBEAE9', step: 5 },
}

export const STATUS_ORDER = ['enviada', 'revision', 'proceso', 'entrevista', 'finalizada']
