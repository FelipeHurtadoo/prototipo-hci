import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Mail, MailCheck } from 'lucide-react'
import Button from '../components/ui/Button'
import { TextField } from '../components/ui/Field'
import { ScreenBody, ScreenCode, ScreenHeader } from '../components/layout/Screen'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** UI-017 — Recuperar contraseña. */
export default function ForgotPasswordPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim()) return setError('Escribe tu correo electrónico.')
    if (!EMAIL_RE.test(email.trim())) return setError('El correo debe tener el formato nombre@dominio.com')
    setError('')
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSent(true)
    }, 900)
    return undefined
  }

  if (sent) {
    return (
      <>
        <ScreenCode code="UI-017" name="Recuperar contraseña" />
        <ScreenHeader title="Revisa tu correo" onBack={() => navigate('/login')} />
        <ScreenBody className="px-6">
          <div className="flex flex-col items-center pt-12 text-center">
            <div className="grid h-20 w-20 animate-ring-grow place-items-center rounded-full bg-pine-50">
              <MailCheck size={32} className="text-pine-600" aria-hidden="true" />
            </div>
            <h2 className="mt-6 font-display text-[21px] font-bold text-ink">Enlace enviado</h2>
            <p className="mt-2 max-w-[290px] text-[14.5px] leading-relaxed text-ink-mute">
              Enviamos un enlace de recuperación a <span className="font-semibold text-ink">{email}</span>. El enlace
              vence en 30 minutos.
            </p>

            <div className="mt-8 w-full space-y-3">
              <Button full onClick={() => navigate('/login')}>
                Volver a iniciar sesión
              </Button>
              <Button full variant="ghost" onClick={() => setSent(false)}>
                Usar otro correo
              </Button>
            </div>
          </div>
        </ScreenBody>
      </>
    )
  }

  return (
    <>
      <ScreenCode code="UI-017" name="Recuperar contraseña" />
      <ScreenHeader title="Recuperar contraseña" onBack={() => navigate('/login')} />
      <ScreenBody className="px-6">
        <div className="py-6">
          <p className="text-[14.5px] leading-relaxed text-ink-soft">
            Escribe el correo con el que creaste tu cuenta y te enviamos un enlace para restablecer la contraseña.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <TextField
            label="Correo electrónico"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="nombre@correo.com"
            icon={Mail}
            value={email}
            error={error}
            onChange={(e) => {
              setEmail(e.target.value)
              if (error) setError('')
            }}
          />
          <Button type="submit" full loading={loading}>
            Enviar enlace
          </Button>
        </form>
      </ScreenBody>
    </>
  )
}
