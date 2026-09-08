import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AlertCircle, Lock, Mail, MapPin, User } from 'lucide-react'
import Button from '../components/ui/Button'
import { CheckboxField, SelectField, TextField } from '../components/ui/Field'
import { ScreenBody, ScreenCode, ScreenHeader } from '../components/layout/Screen'
import { useApp } from '../context/AppContext'
import { useToast } from '../context/ToastContext'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const CITY_OPTIONS = ['Armenia', 'Pereira', 'Manizales', 'Bogotá', 'Medellín', 'Cali', 'Otra ciudad']

function strengthOf(password) {
  let score = 0
  if (password.length >= 6) score += 1
  if (password.length >= 10) score += 1
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1
  if (/\d/.test(password) || /[^\w\s]/.test(password)) score += 1
  return Math.min(score, 4)
}

const STRENGTH_LABEL = ['Muy débil', 'Débil', 'Aceptable', 'Buena', 'Fuerte']
const STRENGTH_COLOR = ['#B3261E', '#B3261E', '#B26A00', '#0F7A63', '#0B5C4B']

/** UI-003 — Registro. */
export default function RegisterPage() {
  const navigate = useNavigate()
  const { register } = useApp()
  const { toast } = useToast()

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirm: '',
    city: 'Armenia',
    terms: false,
  })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [loading, setLoading] = useState(false)

  const set = (key) => (value) => {
    setForm((f) => ({ ...f, [key]: value }))
    if (errors[key]) setErrors((p) => ({ ...p, [key]: undefined }))
  }

  const strength = useMemo(() => strengthOf(form.password), [form.password])

  const validate = () => {
    const e = {}
    if (!form.firstName.trim()) e.firstName = 'Escribe tu nombre.'
    else if (form.firstName.trim().length < 2) e.firstName = 'El nombre debe tener al menos 2 caracteres.'
    if (!form.lastName.trim()) e.lastName = 'Escribe tu apellido.'
    if (!form.email.trim()) e.email = 'Escribe tu correo electrónico.'
    else if (!EMAIL_RE.test(form.email.trim())) e.email = 'El correo debe tener el formato nombre@dominio.com'
    if (!form.password) e.password = 'Crea una contraseña.'
    else if (form.password.length < 6) e.password = 'La contraseña debe tener al menos 6 caracteres.'
    if (!form.confirm) e.confirm = 'Repite la contraseña.'
    else if (form.confirm !== form.password) e.confirm = 'Las dos contraseñas no coinciden.'
    if (!form.terms) e.terms = 'Debes aceptar los términos para crear la cuenta.'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setFormError('')
    const found = validate()
    setErrors(found)

    if (Object.keys(found).length > 0) {
      setFormError('Completa los campos requeridos.')
      return
    }

    setLoading(true)
    setTimeout(() => {
      register({
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim(),
        city: `${form.city}${form.city === 'Armenia' ? ', Quindío' : ''}`,
      })
      setLoading(false)
      toast(`Cuenta creada. Hola, ${form.firstName.trim()}.`)
      navigate('/app/inicio', { replace: true })
    }, 1000)
  }

  return (
    <>
      <ScreenCode code="UI-003" name="Registro" />
      <ScreenHeader title="Crear cuenta" subtitle="Toma menos de un minuto" onBack={() => navigate('/login')} />

      <ScreenBody className="px-6">
        <form onSubmit={handleSubmit} noValidate className="space-y-4 py-5">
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
            placeholder="Juan Felipe"
            autoComplete="given-name"
            icon={User}
            value={form.firstName}
            error={errors.firstName}
            valid={form.firstName.trim().length >= 2}
            onChange={(e) => set('firstName')(e.target.value)}
          />

          <TextField
            label="Apellido"
            placeholder="Hurtado"
            autoComplete="family-name"
            icon={User}
            value={form.lastName}
            error={errors.lastName}
            valid={form.lastName.trim().length >= 2}
            onChange={(e) => set('lastName')(e.target.value)}
          />

          <TextField
            label="Correo electrónico"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="nombre@correo.com"
            icon={Mail}
            value={form.email}
            error={errors.email}
            valid={EMAIL_RE.test(form.email.trim())}
            onChange={(e) => set('email')(e.target.value)}
          />

          <div>
            <TextField
              label="Contraseña"
              type="password"
              autoComplete="new-password"
              placeholder="Mínimo 6 caracteres"
              icon={Lock}
              value={form.password}
              error={errors.password}
              onChange={(e) => set('password')(e.target.value)}
            />
            {form.password ? (
              <div className="mt-2 flex items-center gap-2">
                <div className="flex flex-1 gap-1" aria-hidden="true">
                  {[0, 1, 2, 3].map((i) => (
                    <span
                      key={i}
                      className="h-1.5 flex-1 rounded-full transition-colors"
                      style={{ background: i < strength ? STRENGTH_COLOR[strength] : '#DDE3DF' }}
                    />
                  ))}
                </div>
                <span className="text-[12px] font-semibold" style={{ color: STRENGTH_COLOR[strength] }}>
                  {STRENGTH_LABEL[strength]}
                </span>
              </div>
            ) : null}
          </div>

          <TextField
            label="Confirmar contraseña"
            type="password"
            autoComplete="new-password"
            placeholder="Repite la contraseña"
            icon={Lock}
            value={form.confirm}
            error={errors.confirm}
            valid={Boolean(form.confirm) && form.confirm === form.password}
            onChange={(e) => set('confirm')(e.target.value)}
          />

          <SelectField
            label="Ciudad"
            options={CITY_OPTIONS}
            value={form.city}
            onChange={(e) => set('city')(e.target.value)}
          />

          <div className="flex items-center gap-2 rounded-xl bg-white px-3.5 py-3 text-[12.5px] text-ink-mute">
            <MapPin size={15} className="shrink-0 text-pine-500" aria-hidden="true" />
            Usamos tu ciudad para mostrarte primero los empleos cercanos.
          </div>

          <CheckboxField
            label="Acepto los términos y condiciones y la política de tratamiento de datos personales."
            checked={form.terms}
            onChange={set('terms')}
            error={errors.terms}
          />

          <Button type="submit" full loading={loading}>
            Crear cuenta
          </Button>

          <p className="pb-2 text-center text-[14px] text-ink-mute">
            ¿Ya tienes cuenta?{' '}
            <Link to="/login" className="font-semibold text-pine-600 hover:underline">
              Iniciar sesión
            </Link>
          </p>
        </form>
      </ScreenBody>
    </>
  )
}
