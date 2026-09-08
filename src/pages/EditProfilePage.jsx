import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertCircle, Mail, MapPin, Phone, Plus, User, X } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useToast } from '../context/ToastContext'
import { ScreenBody, ScreenCode, ScreenHeader } from '../components/layout/Screen'
import { TextAreaField, TextField } from '../components/ui/Field'
import Button from '../components/ui/Button'
import { Sheet } from '../components/ui/Primitives'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const MAX_ABOUT = 400

/** UI-015 — Editar perfil. */
export default function EditProfilePage() {
  const navigate = useNavigate()
  const { profile, updateProfile } = useApp()
  const { toast } = useToast()

  const [form, setForm] = useState({
    firstName: profile.firstName,
    lastName: profile.lastName,
    headline: profile.headline,
    city: profile.city,
    email: profile.email,
    phone: profile.phone,
    about: profile.about,
    skills: profile.skills,
  })
  const [newSkill, setNewSkill] = useState('')
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [saving, setSaving] = useState(false)
  const [leaveOpen, setLeaveOpen] = useState(false)

  const dirty =
    JSON.stringify({ ...form, skills: [...form.skills] }) !==
    JSON.stringify({
      firstName: profile.firstName,
      lastName: profile.lastName,
      headline: profile.headline,
      city: profile.city,
      email: profile.email,
      phone: profile.phone,
      about: profile.about,
      skills: [...profile.skills],
    })

  const set = (key) => (value) => {
    setForm((f) => ({ ...f, [key]: value }))
    if (errors[key]) setErrors((p) => ({ ...p, [key]: undefined }))
  }

  const addSkill = () => {
    const clean = newSkill.trim()
    if (!clean) return
    if (form.skills.some((s) => s.toLowerCase() === clean.toLowerCase())) {
      toast('Esa habilidad ya está en tu perfil', { tone: 'info' })
      setNewSkill('')
      return
    }
    setForm((f) => ({ ...f, skills: [...f.skills, clean] }))
    setNewSkill('')
  }

  const save = () => {
    const e = {}
    if (!form.firstName.trim()) e.firstName = 'Escribe tu nombre.'
    if (!form.lastName.trim()) e.lastName = 'Escribe tu apellido.'
    if (!form.headline.trim()) e.headline = 'Escribe tu cargo profesional.'
    if (!EMAIL_RE.test(form.email.trim())) e.email = 'El correo debe tener el formato nombre@dominio.com'
    if (form.phone.replace(/\D/g, '').length < 7) e.phone = 'Escribe un número de contacto válido.'

    setErrors(e)
    if (Object.keys(e).length > 0) {
      setFormError('Completa los campos requeridos.')
      return
    }

    setFormError('')
    setSaving(true)
    setTimeout(() => {
      updateProfile({
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        headline: form.headline.trim(),
        city: form.city.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        about: form.about.trim(),
        skills: form.skills,
      })
      setSaving(false)
      toast('Perfil actualizado')
      navigate('/app/perfil')
    }, 850)
  }

  const tryLeave = () => (dirty ? setLeaveOpen(true) : navigate('/app/perfil'))

  return (
    <>
      <ScreenCode code="UI-015" name="Editar perfil" />
      <ScreenHeader
        title="Editar perfil"
        subtitle={dirty ? 'Tienes cambios sin guardar' : 'Todo está guardado'}
        onBack={tryLeave}
      />

      <ScreenBody>
        <div className="space-y-4 py-5">
          {formError ? (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-danger/25 bg-danger/[0.06] px-3.5 py-3 text-[13.5px] font-medium text-danger"
            >
              <AlertCircle size={17} className="mt-px shrink-0" aria-hidden="true" />
              {formError}
            </div>
          ) : null}

          <TextField
            label="Nombre"
            icon={User}
            value={form.firstName}
            error={errors.firstName}
            onChange={(e) => set('firstName')(e.target.value)}
          />
          <TextField
            label="Apellido"
            icon={User}
            value={form.lastName}
            error={errors.lastName}
            onChange={(e) => set('lastName')(e.target.value)}
          />
          <TextField
            label="Cargo profesional"
            placeholder="Desarrollador Full Stack"
            value={form.headline}
            error={errors.headline}
            hint="Aparece debajo de tu nombre en las postulaciones."
            onChange={(e) => set('headline')(e.target.value)}
          />
          <TextField
            label="Ciudad"
            icon={MapPin}
            value={form.city}
            onChange={(e) => set('city')(e.target.value)}
          />
          <TextField
            label="Correo electrónico"
            type="email"
            inputMode="email"
            icon={Mail}
            value={form.email}
            error={errors.email}
            onChange={(e) => set('email')(e.target.value)}
          />
          <TextField
            label="Teléfono"
            type="tel"
            inputMode="tel"
            icon={Phone}
            value={form.phone}
            error={errors.phone}
            onChange={(e) => set('phone')(e.target.value)}
          />

          <TextAreaField
            label="Acerca de mí"
            rows={5}
            counter
            maxLength={MAX_ABOUT}
            value={form.about}
            onChange={(e) => set('about')(e.target.value)}
            hint="Un párrafo breve sobre tu perfil y lo que buscas."
          />

          {/* Habilidades */}
          <div>
            <p className="mb-1.5 text-[13px] font-semibold text-ink-soft">Habilidades</p>
            <div className="flex flex-wrap gap-2">
              {form.skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1.5 rounded-full border border-ink-line bg-white py-1.5 pl-3 pr-1.5 text-[13px] font-medium text-ink-soft"
                >
                  {skill}
                  <button
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, skills: f.skills.filter((s) => s !== skill) }))}
                    aria-label={`Quitar ${skill}`}
                    className="grid h-7 w-7 place-items-center rounded-full text-ink-mute transition-colors hover:bg-danger/10 hover:text-danger"
                  >
                    <X size={13} aria-hidden="true" />
                  </button>
                </span>
              ))}
            </div>

            <div className="mt-2.5 flex gap-2">
              <input
                type="text"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    addSkill()
                  }
                }}
                placeholder="Agregar habilidad"
                aria-label="Agregar habilidad"
                className="min-h-[48px] flex-1 rounded-xl border border-ink-line bg-white px-3.5 text-[14px] text-ink outline-none transition-colors placeholder:text-ink-mute/70 focus:border-pine-500"
              />
              <Button size="md" variant="secondary" icon={Plus} onClick={addSkill} disabled={!newSkill.trim()}>
                Agregar
              </Button>
            </div>
          </div>
        </div>

        <div className="h-2" />
      </ScreenBody>

      <div className="shrink-0 border-t border-ink-line bg-white px-4 pb-4 pt-3">
        <div className="flex gap-2.5">
          <Button variant="outline" className="flex-1" onClick={tryLeave}>
            Cancelar
          </Button>
          <Button className="flex-[1.4]" loading={saving} disabled={!dirty} onClick={save}>
            Guardar cambios
          </Button>
        </div>
      </div>

      {/* Prevencion de perdida de datos */}
      <Sheet open={leaveOpen} onClose={() => setLeaveOpen(false)} title="Descartar cambios">
        <p className="text-[14px] leading-relaxed text-ink-soft">
          Editaste tu perfil y todavía no guardaste. Si sales ahora, los cambios se pierden.
        </p>
        <div className="mt-4 flex gap-2.5 pb-2">
          <Button variant="outline" className="flex-1" onClick={() => setLeaveOpen(false)}>
            Seguir editando
          </Button>
          <Button variant="danger" className="flex-1" onClick={() => navigate('/app/perfil')}>
            Descartar
          </Button>
        </div>
      </Sheet>
    </>
  )
}
