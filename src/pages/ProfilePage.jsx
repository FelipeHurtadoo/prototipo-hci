import { Link, useNavigate } from 'react-router-dom'
import {
  Bell, ChevronRight, Download, FileText, GraduationCap, LogOut,
  Mail, MapPin, Pencil, Phone, RotateCcw, Star,
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useToast } from '../context/ToastContext'
import { ScreenBody, ScreenCode } from '../components/layout/Screen'
import Button from '../components/ui/Button'
import { SectionTitle } from '../components/ui/Primitives'
import { initials } from '../utils/format'

function Row({ icon: Icon, label, value, to, onClick, badge }) {
  const inner = (
    <>
      <Icon size={18} className="shrink-0 text-ink-soft" aria-hidden="true" />
      <span className="min-w-0 flex-1 text-left">
        <span className="block truncate text-[14px] font-medium text-ink">{label}</span>
        {value ? <span className="block truncate text-[12.5px] text-ink-mute">{value}</span> : null}
      </span>
      {badge ? (
        <span className="grid h-[19px] min-w-[19px] shrink-0 place-items-center rounded-full bg-danger px-1 text-[10.5px] font-bold text-white">
          {badge}
        </span>
      ) : null}
      <ChevronRight size={17} className="shrink-0 text-ink-mute" aria-hidden="true" />
    </>
  )

  const styles =
    'flex min-h-[56px] w-full items-center gap-3 rounded-xl bg-white px-3.5 transition-colors hover:bg-pine-50'

  return to ? (
    <Link to={to} className={styles}>
      {inner}
    </Link>
  ) : (
    <button type="button" onClick={onClick} className={styles}>
      {inner}
    </button>
  )
}

/** UI-014 — Perfil. */
export default function ProfilePage() {
  const navigate = useNavigate()
  const { profile, resumes, primaryResume, unreadCount, logout, resetPrototype, applications, favorites } = useApp()
  const { toast } = useToast()

  return (
    <>
      <ScreenCode code="UI-014" name="Perfil" />

      <ScreenBody padded={false}>
        {/* Cabecera de identidad */}
        <section className="bg-pine-700 px-4 pb-6 pt-4 text-white">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3.5">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-amber-400 font-display text-[22px] font-bold text-pine-800">
                {initials(profile.firstName, profile.lastName)}
              </span>
              <div className="min-w-0">
                <h1 className="truncate font-display text-[19px] font-bold leading-tight">
                  {profile.firstName} {profile.lastName}
                </h1>
                <p className="truncate text-[13.5px] text-pine-100">{profile.headline}</p>
                <p className="mt-0.5 flex items-center gap-1 truncate text-[12.5px] text-pine-100/75">
                  <MapPin size={12} aria-hidden="true" />
                  {profile.city}
                </p>
              </div>
            </div>

            <Link
              to="/app/perfil/editar"
              aria-label="Editar perfil"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/12 text-white transition-colors hover:bg-white/22"
            >
              <Pencil size={17} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2 rounded-card bg-white/10 p-3 text-center">
            <div>
              <p className="font-display text-[18px] font-bold leading-none">{applications.length}</p>
              <p className="mt-1 text-[11.5px] text-pine-100/80">Postulaciones</p>
            </div>
            <div className="border-x border-white/15">
              <p className="font-display text-[18px] font-bold leading-none">{favorites.length}</p>
              <p className="mt-1 text-[11.5px] text-pine-100/80">Guardados</p>
            </div>
            <div>
              <p className="font-display text-[18px] font-bold leading-none">{profile.skills.length}</p>
              <p className="mt-1 text-[11.5px] text-pine-100/80">Habilidades</p>
            </div>
          </div>
        </section>

        <div className="px-4 py-5">
          {/* Acerca de mi */}
          <section className="pb-6">
            <SectionTitle>Acerca de mí</SectionTitle>
            <p className="rounded-card bg-white p-4 text-[14px] leading-relaxed text-ink-soft">{profile.about}</p>
          </section>

          {/* Contacto */}
          <section className="pb-6">
            <SectionTitle>Contacto</SectionTitle>
            <div className="space-y-2 rounded-card bg-white p-4">
              <p className="flex items-center gap-2.5 text-[13.5px] text-ink-soft">
                <Mail size={16} className="shrink-0 text-ink-mute" aria-hidden="true" />
                <span className="truncate">{profile.email}</span>
              </p>
              <p className="flex items-center gap-2.5 text-[13.5px] text-ink-soft">
                <Phone size={16} className="shrink-0 text-ink-mute" aria-hidden="true" />
                <span className="truncate">{profile.phone}</span>
              </p>
            </div>
          </section>

          {/* Experiencia */}
          <section className="pb-6">
            <SectionTitle>Experiencia laboral</SectionTitle>
            <ul className="space-y-2.5">
              {profile.experience.map((item) => (
                <li key={item.id} className="rounded-card bg-white p-4">
                  <p className="font-display text-[14.5px] font-semibold text-ink">{item.role}</p>
                  <p className="text-[13px] font-medium text-pine-600">{item.company}</p>
                  <p className="mt-0.5 text-[12.5px] text-ink-mute">{item.period}</p>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-ink-soft">{item.detail}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* Educacion */}
          <section className="pb-6">
            <SectionTitle>Educación</SectionTitle>
            <ul className="space-y-2.5">
              {profile.education.map((item) => (
                <li key={item.id} className="flex items-start gap-3 rounded-card bg-white p-4">
                  <GraduationCap size={19} className="mt-0.5 shrink-0 text-pine-500" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="font-display text-[14.5px] font-semibold leading-snug text-ink">{item.program}</p>
                    <p className="text-[13px] text-ink-soft">{item.school}</p>
                    <p className="mt-0.5 text-[12.5px] text-ink-mute">{item.period}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* Habilidades */}
          <section className="pb-6">
            <SectionTitle>Habilidades</SectionTitle>
            <div className="flex flex-wrap gap-2">
              {profile.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-ink-line bg-white px-3 py-1.5 text-[13px] font-medium text-ink-soft"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>

          {/* Hoja de vida */}
          <section className="pb-6">
            <SectionTitle>Hoja de vida</SectionTitle>
            <ul className="space-y-2">
              {resumes.map((cv) => (
                <li key={cv.id} className="flex items-center gap-3 rounded-card bg-white p-3.5">
                  <FileText size={19} className="shrink-0 text-pine-600" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-1.5 truncate text-[13.5px] font-semibold text-ink">
                      {cv.name}
                      {cv.id === primaryResume.id ? (
                        <Star size={13} className="shrink-0 fill-amber-400 text-amber-400" aria-label="Principal" />
                      ) : null}
                    </p>
                    <p className="truncate text-[12px] text-ink-mute">
                      {cv.size} · {cv.updated}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toast('La descarga no está habilitada en el prototipo.', { tone: 'info' })}
                    aria-label={`Descargar ${cv.name}`}
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-ink-mute transition-colors hover:bg-paper hover:text-ink"
                  >
                    <Download size={17} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          </section>

          {/* Accesos y sesion */}
          <section className="space-y-2 pb-6">
            <SectionTitle>Cuenta</SectionTitle>
            <Row icon={Bell} label="Notificaciones" value="Alertas de tus procesos" to="/app/notificaciones" badge={unreadCount || null} />
            <Row icon={Pencil} label="Editar perfil" value="Datos, experiencia y habilidades" to="/app/perfil/editar" />
            <Row icon={RotateCcw} label="Reiniciar prototipo" value="Borra favoritos y postulaciones de prueba" onClick={resetPrototype} />
          </section>

          <Button
            full
            variant="outline"
            icon={LogOut}
            onClick={() => {
              logout()
              navigate('/login', { replace: true })
            }}
          >
            Cerrar sesión
          </Button>

          <p className="mt-6 text-center text-[11.5px] leading-relaxed text-ink-mute">
            DreamJob · Prototipo académico de HCI
            <br />
            Los datos mostrados son simulados.
          </p>
        </div>
      </ScreenBody>
    </>
  )
}
