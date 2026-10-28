import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { LogoMark } from '../components/brand/Logo'
import { ScreenCode } from '../components/layout/Screen'
import { useApp } from '../context/AppContext'

/** UI-001 — Splash / bienvenida. */
export default function SplashPage() {
  const navigate = useNavigate()
  const { isAuthenticated } = useApp()
  const destination = isAuthenticated ? '/app/inicio' : '/login'

  useEffect(() => {
    const timer = setTimeout(() => navigate(destination, { replace: true }), 2100)
    return () => clearTimeout(timer)
  }, [navigate, destination])

  return (
    <div className="relative flex h-full flex-col bg-pine-700">
      <ScreenCode code="UI-001" name="Splash" />

      <button
        type="button"
        onClick={() => navigate(destination, { replace: true })}
        className="flex flex-1 flex-col items-center justify-center px-10 text-center"
        aria-label="Entrar a DreamJob"
      >
        <span className="animate-ring-grow">
          <LogoMark size={92} tone="light" />
        </span>

        <h1 className="mt-7 font-display text-[42px] font-bold leading-none tracking-tight text-white">
          Dream<span className="text-amber-400">Job</span>
        </h1>

        <p className="mt-4 max-w-[250px] text-[15px] leading-relaxed text-pine-100">
          Tu próxima oportunidad ya está buscándote.
        </p>
      </button>

      <div className="px-10 pb-12 text-center">
        <div
          className="mx-auto h-1 w-28 overflow-hidden rounded-full bg-white/20"
          role="progressbar"
          aria-label="Cargando DreamJob"
        >
          <span className="block h-full w-1/3 animate-[shimmer_1.4s_linear_infinite] rounded-full bg-amber-400" />
        </div>
        <p className="mt-4 text-[12px] text-pine-100/70">Empleos verificados en Colombia</p>
      </div>
    </div>
  )
}
