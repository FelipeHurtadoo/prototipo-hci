import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertCircle, Mail, MapPin, Pencil, Phone, Plus, Trash2, User, X } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useToast } from '../context/ToastContext'
import { ScreenBody, ScreenCode, ScreenHeader } from '../components/layout/Screen'
import { TextAreaField, TextField } from '../components/ui/Field'
import Button from '../components/ui/Button'
import { Sheet } from '../components/ui/Primitives'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const MAX_ABOUT = 400

/** Campos de cada tipo de registro del historial (experiencia y educacion). */
const ENTRY_FIELDS = {
  experience: {
    noun: 'experiencia',
    title: 'role',
    subtitle: 'company',
    fields: [
      { key: 'role', label: 'Cargo', placeholder: 'Desarrollador Frontend', required: 'Escribe el cargo.' },
      { key: 'company', label: 'Empresa', placeholder: 'Nombre de la empresa', required: 'Escribe la empresa.' },
      { key: 'period', label: 'Periodo', placeholder: '2023 — Actualidad', required: 'Escribe el periodo.' },
      { key: 'detail', label: 'Descripción (opcional)', placeholder: 'Qué hiciste en este cargo', multiline: true },
    ],
  },
  education: {
    noun: 'estudio',
    title: 'program',
    subtitle: 'school',
    fields: [
      { key: 'program', label: 'Programa', placeholder: 'Ingeniería de Sistemas', required: 'Escribe el programa.' },
      { key: 'school', label: 'Institución', placeholder: 'Universidad del Quindío', required: 'Escribe la institución.' },
      { key: 'period', label: 'Periodo', placeholder: '2021 — Actualidad', required: 'Escribe el periodo.' },
    ],
  },
}

/** Lista editable de experiencia o educacion. */
function EntryList({ title, kind, items, onAdd, onEdit, onRemove }) {
  const cfg = ENTRY_FIELDS[kind]
  return (
    <div>
      <p className="mb-1.5 text-[13px] font-semibold text-ink-soft">{title}</p>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-1 rounded-xl border border-ink-line bg-white py-1.5 pl-3.5 pr-1">
            <div className="min-w-0 flex-1">
              <p className="truncate text-[14px] font-semibold text-ink">{item[cfg.title]}</p>
              <p className="truncate text-[12.5px] text-ink-mute">
                {item[cfg.subtitle]} · {item.period}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onEdit(item)}
              aria-label={`Editar ${item[cfg.title]}`}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-ink-mute transition-colors hover:bg-paper hover:text-pine-600"
            >
              <Pencil size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onRemove(item.id)}
              aria-label={`Quitar ${item[cfg.title]}`}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-ink-mute transition-colors hover:bg-danger/10 hover:text-danger"
            >
              <Trash2 size={16} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
      <Button size="md" variant="secondary" icon={Plus} className="mt-2.5" onClick={onAdd}>
        Agregar {cfg.noun}
      </Button>
    </div>
  )
}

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
    experience: profile.experience,
    education: profile.education,
  })
  // Registro en edicion: { kind, id, values } o null
  const [entry, setEntry] = useState(null)
  const [entryErrors, setEntryErrors] = useState({})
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
      experience: profile.experience,
      education: profile.education,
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

  const openEntry = (kind, item) => {
    const empty = Object.fromEntries(ENTRY_FIELDS[kind].fields.map((f) => [f.key, '']))
    setEntry({ kind, id: item?.id, values: item ? { ...empty, ...item } : empty })
    setEntryErrors({})
  }

  const saveEntry = () => {
    const { kind, id, values } = entry
    const e = {}
    ENTRY_FIELDS[kind].fields.forEach((f) => {
      if (f.required && !values[f.key].trim()) e[f.key] = f.required
    })
    setEntryErrors(e)
    if (Object.keys(e).length > 0) return

    const clean = Object.fromEntries(Object.entries(values).map(([k, v]) => [k, typeof v === 'string' ? v.trim() : v]))
    setForm((f) => ({
      ...f,
      [kind]: id
        ? f[kind].map((it) => (it.id === id ? { ...clean, id } : it))
        : [...f[kind], { ...clean, id: `${kind}-${Date.now()}` }],
    }))
    setEntry(null)
  }

  const removeEntry = (kind) => (id) => setForm((f) => ({ ...f, [kind]: f[kind].filter((it) => it.id !== id) }))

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
        experience: form.experience,
        education: form.education,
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

          <EntryList
            title="Experiencia laboral"
            kind="experience"
            items={form.experience}
            onAdd={() => openEntry('experience')}
            onEdit={(item) => openEntry('experience', item)}
            onRemove={removeEntry('experience')}
          />

          <EntryList
            title="Educación"
            kind="education"
            items={form.education}
            onAdd={() => openEntry('education')}
            onEdit={(item) => openEntry('education', item)}
            onRemove={removeEntry('education')}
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

      {/* Agregar o editar un registro de experiencia o educacion */}
      <Sheet
        open={Boolean(entry)}
        onClose={() => setEntry(null)}
        title={entry ? `${entry.id ? 'Editar' : 'Agregar'} ${ENTRY_FIELDS[entry.kind].noun}` : ''}
        footer={
          <div className="flex gap-2.5">
            <Button variant="outline" className="flex-1" onClick={() => setEntry(null)}>
              Cancelar
            </Button>
            <Button className="flex-[1.4]" onClick={saveEntry}>
              {entry?.id ? 'Actualizar' : 'Agregar'}
            </Button>
          </div>
        }
      >
        {entry ? (
          <div className="space-y-4">
            {ENTRY_FIELDS[entry.kind].fields.map((f) => {
              const onChange = (e) => {
                const value = e.target.value
                setEntry((en) => ({ ...en, values: { ...en.values, [f.key]: value } }))
                if (entryErrors[f.key]) setEntryErrors((p) => ({ ...p, [f.key]: undefined }))
              }
              return f.multiline ? (
                <TextAreaField
                  key={f.key}
                  label={f.label}
                  rows={3}
                  value={entry.values[f.key]}
                  placeholder={f.placeholder}
                  onChange={onChange}
                />
              ) : (
                <TextField
                  key={f.key}
                  label={f.label}
                  value={entry.values[f.key]}
                  placeholder={f.placeholder}
                  error={entryErrors[f.key]}
                  onChange={onChange}
                />
              )
            })}
          </div>
        ) : null}
      </Sheet>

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
