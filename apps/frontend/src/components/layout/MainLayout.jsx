import { useState, useEffect, useRef } from 'react'
import { NavLink, useNavigate, useLocation } from 'react-router-dom'
import { Bell, ChevronDown, LogOut } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import chaosLogo from '../../assets/chaos-logo.svg'

/**
 * Layout principal de la aplicación autenticada: navbar,
 * menú desplegable de usuario, área de contenido y footer.
 *
 * @example
 * <MainLayout>
 *   <DiscoverPage />
 * </MainLayout>
 *
 * @param {Object} props
 * @param {import('react').ReactNode} props.children - Contenido principal de la vista activa.
 * @returns {import('react').JSX.Element}
 */
export default function MainLayout({ children }) {
  const { user, logout } = useApp()
  const navigate = useNavigate()
  const location = useLocation()
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const userMenuRef = useRef(null)

  const searchParams = new URLSearchParams(location.search)
  const activeTab = searchParams.get('tab')
  const isMisJuegos = activeTab === 'mis-juegos'
  const isMatches = activeTab === 'matches'
  const isDescubrir = location.pathname === '/descubrir' && !isMisJuegos && !isMatches

  /** Cierra el menú desplegable de usuario al hacer clic fuera o presionar `Escape`. */
  useEffect(() => {
    if (!isUserMenuOpen) return

    const handleClickOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setIsUserMenuOpen(false)
      }
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsUserMenuOpen(false)
    }

    document.addEventListener('mousedown', handleClickOutside)
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isUserMenuOpen])

  /** Cierra la sesión en el contexto y redirige al inicio de sesión. */
  const handleLogout = () => {
    setIsUserMenuOpen(false)
    logout()
    navigate('/signin')
  }

  return (
    <div className="relative w-full min-h-screen bg-(--lavender-400) text-(--purple-600) flex flex-col">
      {/* Navbar */}
      <header ref={userMenuRef} className="sticky top-0 z-50 w-full">
        <div className="hud-navbar-wrapper">
          <div className="hud-navbar-inner">
            <div className="hidden lg:block w-20 shrink-0" aria-hidden="true" />

            {/* Logotipo CHAOS */}
            <div className="px-6 lg:pr-10 lg:pl-4 flex items-center shrink-0 lg:border-r border-(--neutral-500)">
              <NavLink to="/descubrir" className="flex items-center">
                <img src={chaosLogo} alt="CHAOS" className="h-7 w-auto select-none" />
              </NavLink>
            </div>

            {/* Puente decorativo izquierdo */}
            <div className="hidden lg:flex nav-hud-bridge is-left" aria-hidden="true">
              <div className="hud-ticks">
                <span />
                <span />
                <span />
              </div>
            </div>

            {/* Pestañas de navegación principal */}
            <nav aria-label="Navegación principal" className="hidden md:flex items-stretch shrink-0 ml-auto lg:ml-0">
              <NavLink
                to="/descubrir"
                className={`flex items-center px-6 text-[13px] font-medium tracking-wide border-l border-(--neutral-500) transition-colors ${
                  isDescubrir
                    ? 'text-(--blue-400) font-semibold bg-white/40'
                    : 'text-(--purple-600) hover:text-(--blue-400) hover:bg-white/25'
                }`}
              >
                Descubrir
              </NavLink>
              <NavLink
                to="/descubrir?tab=mis-juegos"
                className={`flex items-center px-6 text-[13px] font-medium tracking-wide border-l border-(--neutral-500) transition-colors ${
                  isMisJuegos
                    ? 'text-(--blue-400) font-semibold bg-white/40'
                    : 'text-(--purple-600) hover:text-(--blue-400) hover:bg-white/25'
                }`}
              >
                Mis juegos
              </NavLink>
              <NavLink
                to="/descubrir?tab=matches"
                className={`flex items-center px-6 text-[13px] font-medium tracking-wide border-x border-(--neutral-500) transition-colors ${
                  isMatches
                    ? 'text-(--blue-400) font-semibold bg-white/40'
                    : 'text-(--purple-600) hover:text-(--blue-400) hover:bg-white/25'
                }`}
              >
                Matches
              </NavLink>
            </nav>

            {/* Puente decorativo derecho */}
            <div className="hidden lg:flex nav-hud-bridge is-right" aria-hidden="true">
              <div className="hud-ticks">
                <span />
                <span />
                <span />
              </div>
            </div>

            {/* Notificaciones y perfil de usuario */}
            <div className="px-6 lg:pl-10 lg:pr-4 flex items-center gap-4 shrink-0 ml-auto lg:ml-0 lg:border-l border-(--neutral-500)">
              <button
                type="button"
                className="w-9 h-9 flex items-center justify-center text-(--purple-600) hover:bg-(--neutral-400) transition-colors cursor-pointer"
                aria-label="Notificaciones"
              >
                <Bell className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setIsUserMenuOpen((prev) => !prev)}
                aria-expanded={isUserMenuOpen}
                aria-haspopup="menu"
                className="flex items-center gap-2.5 p-1 hover:bg-(--neutral-400)/60 transition-colors cursor-pointer select-none"
              >
                {/* Avatar */}
                <div className="relative w-8 h-8 flex items-center justify-center" aria-hidden="true">
                  <svg className="w-8 h-8 text-(--purple-400)" viewBox="0 0 32 32" fill="currentColor">
                    <polygon points="16,2 29,9 29,23 16,30 3,23 3,9" />
                  </svg>
                  <svg className="w-4 h-4 text-white absolute" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                </div>

                <div className="hidden sm:flex flex-col text-left leading-tight">
                  <span className="text-[13px] font-semibold text-(--purple-600)">
                    {user?.username || 'Usuario_0'}
                  </span>
                  <span className="text-[10px] text-(--success-500) font-mono font-medium flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-(--success-500) inline-block" aria-hidden="true" />
                    {user?.status || 'ONLINE'}
                  </span>
                </div>

                <ChevronDown
                  className={`w-4 h-4 text-(--neutral-600) transition-transform duration-200 ${isUserMenuOpen ? 'rotate-180' : ''}`}
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </button>
            </div>

            <div className="hidden lg:block w-20 shrink-0" aria-hidden="true" />
          </div>
        </div>

        {/* Menú desplegable de cuenta */}
        {isUserMenuOpen && (
          <div
            role="menu"
            className="absolute right-6 lg:right-24 top-19 w-48 bg-white border border-(--neutral-500) shadow-lg z-50 py-2"
          >
            <div className="px-4 py-2 border-b border-(--neutral-400)/60">
              <p className="text-[13px] font-semibold text-(--purple-600) truncate">
                {user?.username || 'Usuario_0'}
              </p>
              <p className="text-[11px] text-(--neutral-600) truncate">
                {user?.email || 'Sin correo asociado'}
              </p>
            </div>
            <button
              type="button"
              role="menuitem"
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 text-[13px] text-(--error-400) hover:bg-(--neutral-300) transition-colors flex items-center gap-2 cursor-pointer font-medium"
            >
              <LogOut className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              Cerrar sesión
            </button>
          </div>
        )}
      </header>

      {/* Contenido principal de la vista */}
      <main className="w-full flex-1">{children}</main>

      {/* Footer */}
      <footer className="hud-footer-wrapper">
        <div className="hud-footer-inner text-(--neutral-400) text-xs">
          <span className="font-heading text-white tracking-wider text-sm">
            CHAOS
          </span>
        </div>
      </footer>
    </div>
  )
}