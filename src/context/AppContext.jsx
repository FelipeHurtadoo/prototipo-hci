import { createContext, useCallback, useContext, useMemo } from 'react'
import { usePersistentState, clearPrototypeState } from '../hooks/usePersistentState'
import { SEED_APPLICATIONS, SEED_NOTIFICATIONS, SEED_PROFILE, SEED_RESUMES } from '../data/seed'
import { getJobById } from '../data/jobs'
import { EMPTY_FILTERS } from '../data/catalog'

const AppContext = createContext(null)

/**
 * Estado global del prototipo. Sustituye al backend:
 * autenticacion, favoritos, postulaciones, perfil y notificaciones
 * viven aqui y se comportan como si existiera un servidor real.
 */
export function AppProvider({ children }) {
  const [session, setSession] = usePersistentState('session', null)
  const [profile, setProfile] = usePersistentState('profile', SEED_PROFILE)
  const [resumes, setResumes] = usePersistentState('resumes', SEED_RESUMES)
  const [favorites, setFavorites] = usePersistentState('favorites', [])
  const [applications, setApplications] = usePersistentState('applications', SEED_APPLICATIONS)
  const [notifications, setNotifications] = usePersistentState('notifications', SEED_NOTIFICATIONS)
  const [filters, setFilters] = usePersistentState('filters', EMPTY_FILTERS)
  const [query, setQuery] = usePersistentState('query', '')
  const [sort, setSort] = usePersistentState('sort', 'recientes')
  const [recentSearches, setRecentSearches] = usePersistentState('recent', [
    'Desarrollador Frontend',
    'Diseño UX',
    'Práctica profesional',
  ])
  const [docMode, setDocMode] = usePersistentState('docMode', false)

  /* ---------------------------------------------------------- sesion */

  const login = useCallback(
    (email) => {
      const guessName = email.split('@')[0].split(/[._-]/)[0] || 'Felipe'
      const display = guessName.charAt(0).toUpperCase() + guessName.slice(1)
      setSession({ email, loggedAt: Date.now() })
      setProfile((p) => ({ ...p, email, firstName: p.firstName || display }))
    },
    [setSession, setProfile],
  )

  const register = useCallback(
    (data) => {
      setSession({ email: data.email, loggedAt: Date.now() })
      setProfile((p) => ({
        ...p,
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        city: data.city,
        headline: p.headline,
      }))
    },
    [setSession, setProfile],
  )

  const logout = useCallback(() => setSession(null), [setSession])

  /* -------------------------------------------------------- favoritos */

  const isFavorite = useCallback((jobId) => favorites.includes(jobId), [favorites])

  const toggleFavorite = useCallback(
    (jobId) => {
      let added = false
      setFavorites((list) => {
        added = !list.includes(jobId)
        return added ? [jobId, ...list] : list.filter((id) => id !== jobId)
      })
      return !favorites.includes(jobId)
    },
    [favorites, setFavorites],
  )

  const favoriteJobs = useMemo(
    () => favorites.map(getJobById).filter(Boolean),
    [favorites],
  )

  /* ----------------------------------------------------- postulaciones */

  const hasApplied = useCallback(
    (jobId) => applications.some((a) => a.jobId === jobId),
    [applications],
  )

  const applyToJob = useCallback(
    ({ jobId, resumeName, message }) => {
      const job = getJobById(jobId)
      const application = {
        id: `app-${Date.now()}`,
        jobId,
        status: 'enviada',
        createdAt: 'Hace un momento',
        resumeName,
        message,
        timeline: [
          {
            status: 'enviada',
            date: 'Hace un momento',
            note: `Postulación recibida por ${job?.company || 'la empresa'}.`,
          },
        ],
      }
      setApplications((list) => [application, ...list])
      setNotifications((list) => [
        {
          id: `ntf-${Date.now()}`,
          type: 'postulacion',
          title: 'Tu postulación fue recibida',
          body: `${job?.company} recibió tu postulación a ${job?.title}.`,
          time: 'Hace un momento',
          read: false,
          jobId,
        },
        ...list,
      ])
      return application
    },
    [setApplications, setNotifications],
  )

  const withdrawApplication = useCallback(
    (applicationId) => setApplications((list) => list.filter((a) => a.id !== applicationId)),
    [setApplications],
  )

  const applicationById = useCallback(
    (id) => applications.find((a) => a.id === id) || null,
    [applications],
  )

  const applicationForJob = useCallback(
    (jobId) => applications.find((a) => a.jobId === jobId) || null,
    [applications],
  )

  /* ---------------------------------------------------- notificaciones */

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications],
  )

  const markNotificationRead = useCallback(
    (id) =>
      setNotifications((list) => list.map((n) => (n.id === id ? { ...n, read: true } : n))),
    [setNotifications],
  )

  const markAllNotificationsRead = useCallback(
    () => setNotifications((list) => list.map((n) => ({ ...n, read: true }))),
    [setNotifications],
  )

  /* ----------------------------------------------------------- perfil */

  const updateProfile = useCallback(
    (patch) => setProfile((p) => ({ ...p, ...patch })),
    [setProfile],
  )

  const setPrimaryResume = useCallback(
    (resumeId) =>
      setResumes((list) => list.map((r) => ({ ...r, primary: r.id === resumeId }))),
    [setResumes],
  )

  const primaryResume = useMemo(
    () => resumes.find((r) => r.primary) || resumes[0],
    [resumes],
  )

  /* --------------------------------------------------------- busqueda */

  const pushRecentSearch = useCallback(
    (term) => {
      const clean = term.trim()
      if (!clean) return
      setRecentSearches((list) => [clean, ...list.filter((t) => t !== clean)].slice(0, 6))
    },
    [setRecentSearches],
  )

  const clearFilters = useCallback(() => setFilters(EMPTY_FILTERS), [setFilters])

  const activeFilterCount = useMemo(() => {
    let n = 0
    if (filters.city !== EMPTY_FILTERS.city) n += 1
    if (filters.maxDistance !== EMPTY_FILTERS.maxDistance) n += 1
    if (filters.minSalary > 0) n += 1
    n += filters.modalities.length + filters.contracts.length + filters.levels.length + filters.areas.length
    return n
  }, [filters])

  /* ------------------------------------------------------ prototipo */

  const resetPrototype = useCallback(() => {
    clearPrototypeState()
    window.location.href = '/'
  }, [])

  const value = useMemo(
    () => ({
      session,
      isAuthenticated: Boolean(session),
      login,
      register,
      logout,
      profile,
      updateProfile,
      resumes,
      primaryResume,
      setPrimaryResume,
      favorites,
      favoriteJobs,
      isFavorite,
      toggleFavorite,
      applications,
      hasApplied,
      applyToJob,
      withdrawApplication,
      applicationById,
      applicationForJob,
      notifications,
      unreadCount,
      markNotificationRead,
      markAllNotificationsRead,
      filters,
      setFilters,
      clearFilters,
      activeFilterCount,
      query,
      setQuery,
      sort,
      setSort,
      recentSearches,
      pushRecentSearch,
      docMode,
      setDocMode,
      resetPrototype,
    }),
    [
      session, login, register, logout,
      profile, updateProfile, resumes, primaryResume, setPrimaryResume,
      favorites, favoriteJobs, isFavorite, toggleFavorite,
      applications, hasApplied, applyToJob, withdrawApplication, applicationById, applicationForJob,
      notifications, unreadCount, markNotificationRead, markAllNotificationsRead,
      filters, setFilters, clearFilters, activeFilterCount,
      query, setQuery, sort, setSort, recentSearches, pushRecentSearch,
      docMode, setDocMode, resetPrototype,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp debe usarse dentro de AppProvider')
  return ctx
}
