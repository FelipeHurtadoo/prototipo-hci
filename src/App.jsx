import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import DeviceFrame from './components/layout/DeviceFrame'
import BottomNav from './components/layout/BottomNav'
import { useApp } from './context/AppContext'

import SplashPage from './pages/SplashPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import HomePage from './pages/HomePage'
import SearchPage from './pages/SearchPage'
import FiltersPage from './pages/FiltersPage'
import JobDetailPage from './pages/JobDetailPage'
import ApplyPage from './pages/ApplyPage'
import ApplySuccessPage from './pages/ApplySuccessPage'
import FavoritesPage from './pages/FavoritesPage'
import ApplicationsPage from './pages/ApplicationsPage'
import ApplicationDetailPage from './pages/ApplicationDetailPage'
import ProfilePage from './pages/ProfilePage'
import EditProfilePage from './pages/EditProfilePage'
import NotificationsPage from './pages/NotificationsPage'
import NearbyPage from './pages/NearbyPage'
import NavigationMapPage from './pages/NavigationMapPage'
import TracingPage from './pages/TracingPage'
import ProjectInfoPage from './pages/ProjectInfoPage'

/** Envuelve cada pantalla en el chasis del telefono. */
function DeviceLayout() {
  return (
    <DeviceFrame>
      <Outlet />
    </DeviceFrame>
  )
}

/** Solo se entra al tramo principal con sesion iniciada. */
function RequireSession() {
  const { isAuthenticated } = useApp()
  const location = useLocation()
  if (!isAuthenticated) return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />
  return <Outlet />
}

/** Pantallas con navegacion inferior permanente. */
function TabsLayout() {
  return (
    <>
      <Outlet />
      <BottomNav />
    </>
  )
}

export default function App() {
  return (
    <Routes>
      {/* Documentacion: pantalla completa, fuera del telefono */}
      <Route path="/mapa-navegacion" element={<NavigationMapPage />} />
      <Route path="/calcado" element={<TracingPage />} />
      <Route path="/proyecto" element={<ProjectInfoPage />} />

      <Route element={<DeviceLayout />}>
        {/* Tramo de acceso */}
        <Route index element={<SplashPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="registro" element={<RegisterPage />} />
        <Route path="recuperar" element={<ForgotPasswordPage />} />

        {/* Tramo principal */}
        <Route path="app" element={<RequireSession />}>
          <Route index element={<Navigate to="/app/inicio" replace />} />

          <Route element={<TabsLayout />}>
            <Route path="inicio" element={<HomePage />} />
            <Route path="buscar" element={<SearchPage />} />
            <Route path="favoritos" element={<FavoritesPage />} />
            <Route path="postulaciones" element={<ApplicationsPage />} />
            <Route path="perfil" element={<ProfilePage />} />
          </Route>

          {/* Pantallas de profundidad: sin barra inferior, con boton de regreso */}
          <Route path="filtros" element={<FiltersPage />} />
          <Route path="cerca" element={<NearbyPage />} />
          <Route path="notificaciones" element={<NotificationsPage />} />
          <Route path="oferta/:id" element={<JobDetailPage />} />
          <Route path="postular/:id" element={<ApplyPage />} />
          <Route path="postulacion-enviada/:id" element={<ApplySuccessPage />} />
          <Route path="postulaciones/:id" element={<ApplicationDetailPage />} />
          <Route path="perfil/editar" element={<EditProfilePage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
