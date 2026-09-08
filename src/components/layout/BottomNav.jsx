import { NavLink } from 'react-router-dom'
import { FileText, Heart, Home, Search, User } from 'lucide-react'
import { useApp } from '../../context/AppContext'

const ITEMS = [
  { to: '/app/inicio', label: 'Inicio', icon: Home },
  { to: '/app/buscar', label: 'Buscar', icon: Search },
  { to: '/app/favoritos', label: 'Favoritos', icon: Heart },
  { to: '/app/postulaciones', label: 'Postulaciones', icon: FileText },
  { to: '/app/perfil', label: 'Perfil', icon: User },
]

/**
 * Navegacion principal fija.
 * Cada destino combina icono + etiqueta (no depender solo del icono)
 * y el destino activo se marca con color, peso tipografico e indicador
 * superior, de modo que no dependa unicamente del color.
 */
export default function BottomNav() {
  const { favorites, applications } = useApp()

  const counts = {
    '/app/favoritos': favorites.length,
    '/app/postulaciones': applications.length,
  }

  return (
    <nav
      aria-label="Navegación principal"
      className="z-30 shrink-0 border-t border-ink-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur"
    >
      <ul className="flex items-stretch justify-around px-1">
        {ITEMS.map(({ to, label, icon: Icon }) => {
          const count = counts[to]
          return (
            <li key={to} className="flex-1">
              <NavLink
                to={to}
                className={({ isActive }) =>
                  [
                    'relative flex min-h-[58px] flex-col items-center justify-center gap-1 rounded-xl px-1 py-2 transition-colors',
                    isActive ? 'text-pine-600' : 'text-ink-mute hover:text-ink-soft',
                  ].join(' ')
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      aria-hidden="true"
                      className={[
                        'absolute top-0 h-[3px] rounded-b-full bg-pine-600 transition-all duration-200',
                        isActive ? 'w-8 opacity-100' : 'w-0 opacity-0',
                      ].join(' ')}
                    />
                    <span className="relative">
                      <Icon
                        size={21}
                        strokeWidth={isActive ? 2.4 : 1.9}
                        fill={isActive && label === 'Favoritos' ? 'currentColor' : 'none'}
                        aria-hidden="true"
                      />
                      {count > 0 ? (
                        <span className="absolute -right-2 -top-1.5 grid h-[15px] min-w-[15px] place-items-center rounded-full bg-amber-400 px-1 text-[9.5px] font-bold text-ink">
                          {count > 9 ? '9+' : count}
                        </span>
                      ) : null}
                    </span>
                    <span className={['text-[10.5px] leading-none', isActive ? 'font-bold' : 'font-medium'].join(' ')}>
                      {label}
                    </span>
                  </>
                )}
              </NavLink>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
