import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Check, FileText, Mail, MapPin, Pencil, Phone, ShieldCheck, Upload } from 'lucide-react'
import { getJobById } from '../data/jobs'
import { useApp } from '../context/AppContext'
import { useToast } from '../context/ToastContext'
import { ScreenBody, ScreenCode, ScreenHeader } from '../components/layout/Screen'
import { CompanyMark } from '../components/jobs/JobCard'
import Button from '../components/ui/Button'
import { TextAreaField, TextField } from '../components/ui/Field'
import { EmptyState, Sheet } from '../components/ui/Primitives'
import { initials, placeText } from '../utils/format'

const MAX_MESSAGE = 300
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** UI-009 — Postulación. */
export default function ApplyPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const job = getJobById(id)
  const { profile, updateProfile, resumes, primaryResume, setPrimaryResume, applyToJob, hasApplied } = useApp()
  const { toast } = useToast()

  const [message, setMessage] = useState('')
  const [resumeOpen, setResumeOpen] = useState(false)
  const [sending, setSending] = useState(false)
  // Edicion rapida de contacto en una hoja: no se sale del flujo ni se pierde el mensaje
  const [contactOpen, setContactOpen] = useState(false)
  const [contact, setContact] = useState({ email: '', phone: '' })
  const [contactErrors, setContactErrors] = useState({})

  if (!job) {
    return (
      <>
        <ScreenHeader title="Postulación" />
        <ScreenBody>
          <EmptyState
            icon={FileText}
            title="No encontramos la oferta"
            body="Vuelve a la búsqueda y elige una oferta activa."
            action={<Button full onClick={() => navigate('/app/buscar')}>Ir a buscar</Button>}
          />
        </ScreenBody>
      </>
    )
  }

  if (hasApplied(job.id)) {
    return (
      <>
        <ScreenHeader title="Postulación" />
        <ScreenBody>
          <EmptyState
            icon={Check}
            title="Ya te postulaste aquí"
            body={`Tu postulación a ${job.title} en ${job.company} ya está registrada. Puedes seguir su estado desde Mis postulaciones.`}
            action={<Button full onClick={() => navigate('/app/postulaciones')}>Ver mis postulaciones</Button>}
          />
        </ScreenBody>
      </>
    )
  }

  const openContact = () => {
    setContact({ email: profile.email, phone: profile.phone })
    setContactErrors({})
    setContactOpen(true)
  }

  const saveContact = () => {
    const e = {}
    if (!EMAIL_RE.test(contact.email.trim())) e.email = 'El correo debe tener el formato nombre@dominio.com'
    if (contact.phone.replace(/\D/g, '').length < 7) e.phone = 'Escribe un número de contacto válido.'
    setContactErrors(e)
    if (Object.keys(e).length > 0) return
    updateProfile({ email: contact.email.trim(), phone: contact.phone.trim() })
    setContactOpen(false)
    toast('Datos de contacto actualizados')
  }

  const send = () => {
    setSending(true)
    setTimeout(() => {
      const application = applyToJob({
        jobId: job.id,
        resumeName: primaryResume.name,
        message: message.trim(),
      })
      setSending(false)
      navigate(`/app/postulacion-enviada/${application.id}`, { replace: true })
    }, 1100)
  }

  return (
    <>
      <ScreenCode code="UI-009" name="Postulación" />
      <ScreenHeader title={`Postularme a ${job.title}`} subtitle={job.company} />

      <ScreenBody>
        {/* Oferta a la que se postula: reconocimiento antes que recuerdo */}
        <section className="mt-4 flex items-center gap-3 rounded-card border border-ink-line bg-white p-3.5">
          <CompanyMark job={job} size={44} />
          <div className="min-w-0">
            <p className="truncate font-display text-[15px] font-semibold text-ink">{job.title}</p>
            <p className="truncate text-[13px] text-ink-mute">
              {job.company} · {placeText(job)}
            </p>
          </div>
        </section>

        {/* Paso 1 */}
        <section className="pt-6">
          <div className="mb-3 flex items-baseline justify-between">
            <h2 className="font-display text-[15.5px] font-semibold text-ink">Tus datos</h2>
            <button
              type="button"
              onClick={openContact}
              className="flex items-center gap-1 rounded-lg px-1 py-1 text-[13px] font-semibold text-pine-600 hover:underline"
            >
              <Pencil size={13} aria-hidden="true" />
              Editar
            </button>
          </div>

          <div className="rounded-card border border-ink-line bg-white p-4">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-pine-600 font-display text-[16px] font-bold text-white">
                {initials(profile.firstName, profile.lastName)}
              </span>
              <div className="min-w-0">
                <p className="truncate font-display text-[15px] font-semibold text-ink">
                  {profile.firstName} {profile.lastName}
                </p>
                <p className="truncate text-[13px] text-ink-mute">{profile.headline}</p>
              </div>
            </div>

            <dl className="mt-3.5 space-y-2 border-t border-ink-line/70 pt-3.5">
              <div className="flex items-center gap-2 text-[13.5px] text-ink-soft">
                <Mail size={15} className="shrink-0 text-ink-mute" aria-hidden="true" />
                <dd className="truncate">{profile.email}</dd>
              </div>
              <div className="flex items-center gap-2 text-[13.5px] text-ink-soft">
                <Phone size={15} className="shrink-0 text-ink-mute" aria-hidden="true" />
                <dd className="truncate">{profile.phone}</dd>
              </div>
              <div className="flex items-center gap-2 text-[13.5px] text-ink-soft">
                <MapPin size={15} className="shrink-0 text-ink-mute" aria-hidden="true" />
                <dd className="truncate">{profile.city}</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Paso 2 */}
        <section className="pt-6">
          <h2 className="mb-3 font-display text-[15.5px] font-semibold text-ink">Hoja de vida</h2>

          <div className="flex items-center gap-3 rounded-card border border-pine-200 bg-pine-50 p-3.5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-pine-600">
              <FileText size={20} aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[14px] font-semibold text-ink">{primaryResume.name}</p>
              <p className="truncate text-[12.5px] text-ink-mute">
                {primaryResume.size} · {primaryResume.updated}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="shrink-0 rounded-lg px-2 py-2 text-[13px] font-semibold text-pine-700 hover:underline"
            >
              Cambiar
            </button>
          </div>
        </section>

        {/* Paso 3 */}
        <section className="pt-6">
          <TextAreaField
            label="Mensaje para el empleador (opcional)"
            rows={4}
            counter
            maxLength={MAX_MESSAGE}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Cuéntale a la empresa por qué te interesa esta vacante."
            hint="Las postulaciones con un mensaje breve reciben más respuestas."
          />
        </section>

        <p className="mt-5 flex items-start gap-2 rounded-xl bg-white px-3.5 py-3 text-[12.5px] leading-relaxed text-ink-mute">
          <ShieldCheck size={16} className="mt-px shrink-0 text-pine-500" aria-hidden="true" />
          {job.company} recibirá tu hoja de vida y tus datos de contacto. Podrás retirar la postulación cuando quieras.
        </p>

        <div className="h-4" />
      </ScreenBody>

      <div className="shrink-0 border-t border-ink-line bg-white px-4 pb-4 pt-3">
        <Button full loading={sending} onClick={send}>
          Enviar postulación
        </Button>
      </div>

      {/* Edicion rapida de contacto */}
      <Sheet
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        title="Editar datos de contacto"
        footer={
          <div className="flex gap-2.5">
            <Button variant="outline" className="flex-1" onClick={() => setContactOpen(false)}>
              Cancelar
            </Button>
            <Button className="flex-[1.4]" onClick={saveContact}>
              Guardar
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          <TextField
            label="Correo electrónico"
            type="email"
            inputMode="email"
            icon={Mail}
            value={contact.email}
            error={contactErrors.email}
            onChange={(e) => setContact((c) => ({ ...c, email: e.target.value }))}
          />
          <TextField
            label="Teléfono"
            type="tel"
            inputMode="tel"
            icon={Phone}
            value={contact.phone}
            error={contactErrors.phone}
            onChange={(e) => setContact((c) => ({ ...c, phone: e.target.value }))}
          />
          <p className="text-[12.5px] text-ink-mute">Tu mensaje para el empleador se conserva.</p>
        </div>
      </Sheet>

      {/* Selector de hoja de vida */}
      <Sheet open={resumeOpen} onClose={() => setResumeOpen(false)} title="Elegir hoja de vida">
        <ul className="space-y-2">
          {resumes.map((cv) => (
            <li key={cv.id}>
              <button
                type="button"
                onClick={() => {
                  setPrimaryResume(cv.id)
                  setResumeOpen(false)
                  toast(`Hoja de vida seleccionada: ${cv.name}`)
                }}
                aria-pressed={cv.primary}
                className={[
                  'flex w-full items-center gap-3 rounded-xl border p-3.5 text-left transition-colors',
                  cv.primary ? 'border-pine-500 bg-pine-50' : 'border-ink-line bg-white hover:border-pine-300',
                ].join(' ')}
              >
                <FileText size={20} className="shrink-0 text-pine-600" aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[14px] font-semibold text-ink">{cv.name}</span>
                  <span className="block truncate text-[12.5px] text-ink-mute">
                    {cv.size} · {cv.updated}
                  </span>
                </span>
                {cv.primary ? <Check size={18} className="shrink-0 text-pine-600" aria-hidden="true" /> : null}
              </button>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => {
            setResumeOpen(false)
            toast('La carga de archivos no está habilitada en el prototipo.', { tone: 'info' })
          }}
          className="mt-3 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl border border-dashed border-ink-line text-[14px] font-semibold text-ink-soft transition-colors hover:border-pine-400 hover:text-pine-600"
        >
          <Upload size={17} aria-hidden="true" />
          Subir otra hoja de vida
        </button>
      </Sheet>
    </>
  )
}
