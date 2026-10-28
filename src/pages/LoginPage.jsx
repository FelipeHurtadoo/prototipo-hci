import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AlertCircle, Lock, Mail } from 'lucide-react'
import Button from '../components/ui/Button'
import { TextField } from '../components/ui/Field'
import { LogoMark } from '../components/brand/Logo'
import { ScreenBody, ScreenCode } from '../components/layout/Screen'
import { useApp } from '../context/AppContext'
import { useToast } from '../context/ToastContext'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function GoogleGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path fill="#4285F4" d="M17.6 9.2c0-.6-.1-1.3-.2-1.9H9v3.5h4.8a4.1 4.1 0 0 1-1.8 2.7v2.2h2.9c1.7-1.6 2.7-3.9 2.7-6.5Z" />
      <path fill="#34A853" d="M9 18c2.4 0 4.5-.8 6-2.2l-2.9-2.3c-.8.6-1.9.9-3.1.9-2.4 0-4.4-1.6-5.1-3.8H.9v2.3A9 9 0 0 0 9 18Z" />
      <path fill="#FBBC05" d="M3.9 10.6a5.4 5.4 0 0 1 0-3.4V4.9H.9a9 9 0 0 0 0 8.1l3-2.4Z" />
      <path fill="#EA4335" d="M9 3.6c1.3 0 2.5.5 3.4 1.3l2.6-2.6A9 9 0 0 0 .9 4.9l3 2.3C4.6 5.1 6.6 3.6 9 3.6Z" />
    </svg>
  )
}

/** UI-002 — Inicio de sesión. */
export default function LoginPage() {
  const navigate = useNavigate()
  // Si se llego aqui desde una ruta protegida, se vuelve a ella tras entrar.
  const returnTo = useLocation().state?.from || '/app/inicio'
  const { login } = useApp()
  const { toast } = useToast()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const next = {}
    if (!email.trim()) next.email = 'Escribe tu correo electrónico.'
    else if (!EMAIL_RE.test(email.trim())) next.email = 'El correo debe tener el formato nombre@dominio.com'
    if (!password) next.password = 'Escribe tu contraseña.'
    else if (password.length < 6) next.password = 'La contraseña debe tener al menos 6 caracteres.'
    return next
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
    // Autenticacion simulada: cualquier correo valido entra al prototipo.
    setTimeout(() => {
      login(email.trim())
      setLoading(false)
      toast('Sesión iniciada. Bienvenido de vuelta.')
      navigate(returnTo, { replace: true })
    }, 900)
  }

  return (
    <>
      <ScreenCode code="UI-002" name="Inicio de sesión" />
      <ScreenBody className="bg-paper px-6">
        <div className="pb-8 pt-8">
          <LogoMark size={52} />
          <h1 className="mt-6 font-display text-[27px] font-bold leading-tight tracking-tight text-ink">
            Entra a DreamJob
          </h1>
          <p className="mt-1.5 text-[14.5px] text-ink-mute">
            Retoma tu búsqueda donde la dejaste.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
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
            label="Correo electrónico"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="nombre@correo.com"
            icon={Mail}
            value={email}
            error={errors.email}
            onChange={(e) => {
              setEmail(e.target.value)
              if (errors.email) setErrors((p) => ({ ...p, email: undefined }))
            }}
          />

          <TextField
            label="Contraseña"
            type="password"
            autoComplete="current-password"
            placeholder="Mínimo 6 caracteres"
            icon={Lock}
            value={password}
            error={errors.password}
            onChange={(e) => {
              setPassword(e.target.value)
              if (errors.password) setErrors((p) => ({ ...p, password: undefined }))
            }}
          />

          <div className="flex justify-end">
            <Link
              to="/recuperar"
              className="rounded-lg px-1 py-2 text-[13.5px] font-semibold text-pine-600 hover:underline"
            >
              ¿Olvidaste tu contraseña?
            </Link>
          </div>

          <Button type="submit" full loading={loading}>
            Iniciar sesión
          </Button>
        </form>

        <div className="my-6 flex items-center gap-3">
          <span className="h-px flex-1 bg-ink-line" />
          <span className="text-[12.5px] text-ink-mute">o continúa con</span>
          <span className="h-px flex-1 bg-ink-line" />
        </div>

        <button
          type="button"
          onClick={() => toast('El acceso con Google no está habilitado en el prototipo.', { tone: 'info' })}
          className="flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-2xl border border-ink-line bg-white text-[14.5px] font-semibold text-ink transition-colors hover:border-ink-mute active:scale-[0.98]"
        >
          <GoogleGlyph />
          Google
        </button>

        <p className="mt-8 text-center text-[14px] text-ink-mute">
          ¿Todavía no tienes cuenta?{' '}
          <Link to="/registro" className="font-semibold text-pine-600 hover:underline">
            Crear cuenta
          </Link>
        </p>

        <p className="mt-6 rounded-xl bg-pine-50 px-4 py-3 text-center text-[12.5px] leading-relaxed text-pine-700">
          Prototipo académico: entra con cualquier correo válido y una contraseña de 6 caracteres o más.
        </p>
      </ScreenBody>
    </>
  )
}
