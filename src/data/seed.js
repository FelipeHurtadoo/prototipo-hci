/** Perfil profesional del usuario demo (UI-014). */
export const SEED_PROFILE = {
  firstName: 'Felipe',
  lastName: 'Hurtado',
  headline: 'Desarrollador Full Stack',
  city: 'Armenia, Quindío',
  email: 'felipe.hurtado@correo.com',
  phone: '+57 310 000 0000',
  about:
    'Estudiante de Ingeniería de Sistemas y desarrollador full stack. Trabajo con React, Next.js y bases de datos relacionales. Me interesan los productos con buena usabilidad y los equipos que documentan lo que construyen.',
  experience: [
    {
      id: 'exp-1',
      role: 'Desarrollador Full Stack freelance',
      company: 'Proyectos independientes',
      period: '2023 — Actualidad',
      detail: 'Desarrollo de sitios corporativos, paneles administrativos y automatizaciones para clientes pequeños.',
    },
    {
      id: 'exp-2',
      role: 'Practicante de desarrollo',
      company: 'Laboratorio de Software · Universidad',
      period: '2022 — 2023',
      detail: 'Apoyo en el desarrollo de módulos web y documentación técnica de proyectos internos.',
    },
  ],
  education: [
    {
      id: 'edu-1',
      program: 'Ingeniería de Sistemas y Computación',
      school: 'Universidad del Quindío',
      period: '2021 — Actualidad',
    },
    {
      id: 'edu-2',
      program: 'Técnico en desarrollo de software',
      school: 'SENA',
      period: '2020 — 2021',
    },
  ],
  skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Git', 'Figma'],
}

/** Hojas de vida disponibles para postularse (UI-009). */
export const SEED_RESUMES = [
  { id: 'cv-1', name: 'HV_Felipe_Hurtado_2026.pdf', size: '412 KB', updated: 'Actualizada hace 3 días', primary: true },
  { id: 'cv-2', name: 'HV_Felipe_Frontend.pdf', size: '388 KB', updated: 'Actualizada hace 2 meses', primary: false },
]

/**
 * Postulaciones previas del usuario.
 * Se incluyen dos para que "Mis postulaciones" tenga contenido demostrable
 * desde el inicio, sin ocultar el flujo de postulacion nueva.
 */
export const SEED_APPLICATIONS = [
  {
    id: 'app-seed-1',
    jobId: 'job-003',
    status: 'entrevista',
    createdAt: 'Hace 9 días',
    resumeName: 'HV_Felipe_Hurtado_2026.pdf',
    message: 'Me interesa el enfoque técnico del equipo y el trabajo con bases de datos.',
    timeline: [
      { status: 'enviada', date: 'Hace 9 días', note: 'Postulación recibida por SoftQuindío.' },
      { status: 'revision', date: 'Hace 7 días', note: 'La empresa revisó tu hoja de vida.' },
      { status: 'proceso', date: 'Hace 4 días', note: 'Tu perfil pasó a preselección.' },
      { status: 'entrevista', date: 'Hace 1 día', note: 'Entrevista técnica programada para el viernes.' },
    ],
  },
  {
    id: 'app-seed-2',
    jobId: 'job-010',
    status: 'revision',
    createdAt: 'Hace 3 días',
    resumeName: 'HV_Felipe_Frontend.pdf',
    message: '',
    timeline: [
      { status: 'enviada', date: 'Hace 3 días', note: 'Postulación recibida por Marca Viva.' },
      { status: 'revision', date: 'Hace 1 día', note: 'La empresa está revisando tu perfil.' },
    ],
  },
]

/** Notificaciones iniciales (UI-016). */
export const SEED_NOTIFICATIONS = [
  {
    id: 'ntf-1',
    type: 'entrevista',
    title: 'SoftQuindío quiere entrevistarte',
    body: 'Entrevista técnica para Ingeniero de Software el viernes a las 10:00 a. m.',
    time: 'Hace 1 día',
    read: false,
    jobId: 'job-003',
  },
  {
    id: 'ntf-2',
    type: 'perfil',
    title: 'Marca Viva revisó tu perfil',
    body: 'Tu postulación a Diseñador Gráfico Junior pasó a revisión.',
    time: 'Hace 1 día',
    read: false,
    jobId: 'job-010',
  },
  {
    id: 'ntf-3',
    type: 'recomendacion',
    title: 'Encontramos 5 empleos para ti',
    body: 'Nuevas ofertas de tecnología en Armenia que coinciden con tu perfil.',
    time: 'Hace 2 días',
    read: false,
    jobId: null,
  },
  {
    id: 'ntf-4',
    type: 'postulacion',
    title: 'Tu postulación fue recibida',
    body: 'Marca Viva recibió tu postulación a Diseñador Gráfico Junior.',
    time: 'Hace 3 días',
    read: true,
    jobId: 'job-010',
  },
  {
    id: 'ntf-5',
    type: 'recomendacion',
    title: 'TechSolutions publicó una vacante nueva',
    body: 'Desarrollador Frontend en Armenia, modalidad híbrida.',
    time: 'Hace 2 días',
    read: true,
    jobId: 'job-001',
  },
]
