import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { X } from 'lucide-react'
import { useApp } from '../context/AppContext'
import InfoCard from '../components/ui/InfoCard'
import AlertModal from '../components/ui/AlertModal'

/**
 * Contenido de la alerta modal por resultado de la vinculación:
 * `warning` (cancelada por el usuario) y `error` (perfil o juegos privados).
 *
 * @type {Record<'warning'|'error', {
 *   title: import('react').ReactNode,
 *   subtitle: string,
 *   instructionsTitle: string,
 *   steps: string[],
 *   primaryLabel: string
 * }>}
 */
const STEAM_ALERTS = {
  warning: {
    title: (
      <>
        Vinculación
        <br />
        cancelada
      </>
    ),
    subtitle: 'No completaste el inicio de sesión en Steam.',
    instructionsTitle: '¿Qué puedes hacer?',
    steps: [
      'Reintenta el inicio de sesión desde tu cuenta oficial de Steam.',
      'Asegúrate de autorizar el acceso de lectura a tu perfil público.',
    ],
    primaryLabel: 'Intentar de nuevo',
  },
  error: {
    title: (
      <>
        No pudimos leer
        <br />
        tu biblioteca
      </>
    ),
    subtitle: 'Tu cuenta se vinculó, pero tu perfil o tus detalles de juego son privados.',
    instructionsTitle: 'Cómo hacerlos públicos',
    steps: [
      'En Steam ve a configuración > Cuenta > Configuración de privacidad.',
      'Pon «Perfil» y «Detalles del juego» en Público.',
      'Vuelve aquí y reintenta.',
    ],
    primaryLabel: 'Intentar de nuevo',
  },
}

/**
 * Pantalla de vinculación con Steam.
 * Gestiona el flujo de autorización, muestra alertas de error o cancelación
 * y redirige a `/descubrir` al completar la vinculación.
 *
 * @example
 * <Route path="/steam-link" element={<SteamLink />} />
 *
 * @returns {import('react').JSX.Element}
 */
export default function SteamLink() {
  const navigate = useNavigate()
  const { linkSteam } = useApp()
  const [isLinked, setIsLinked] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [modalState, setModalState] = useState(null)
  const [attemptCount, setAttemptCount] = useState(0)
  const [toastMessage, setToastMessage] = useState('')
  const timersRef = useRef([])

  /** Limpia los temporizadores de prueba pendientes si el componente se desmonta. */
  useEffect(() => {
    const timers = timersRef.current
    return () => timers.forEach(clearTimeout)
  }, [])

  /**
   * MOCK / TODO: Simulación temporal del flujo OAuth con Steam para probar los modales.
   * - 1er intento: dispara la alerta `warning` (vinculación cancelada).
   * - 2do intento: dispara la alerta `error` (perfil o juegos privados).
   * - 3er intento: vincula la cuenta con éxito y redirige a `/descubrir` tras 1,5 s.
   * TODO: Reemplazar los temporizadores y `attemptCount` por la redirección real a Steam
   * y el manejo de respuesta/callback del backend.
   */
  const handleLinkSteam = () => {
    setIsLoading(true)

    // MOCK: Temporizador de prueba para simular la latencia de respuesta de Steam
    const authTimer = setTimeout(() => {
      setIsLoading(false)
      if (attemptCount === 0) {
        setModalState('warning')
        setAttemptCount(1)
      } else if (attemptCount === 1) {
        setModalState('error')
        setAttemptCount(2)
      } else {
        setIsLinked(true)
        linkSteam()
        setToastMessage('¡Cuenta de Steam vinculada exitosamente con Chaos!')

        // MOCK: Temporizador de prueba para visualizar el toast antes de redirigir
        const navTimer = setTimeout(() => {
          navigate('/descubrir')
        }, 1500)
        timersRef.current.push(navTimer)
      }
    }, 1200)

    timersRef.current.push(authTimer)
  }

  /** Cierra la alerta y reintenta la vinculación. */
  const handleRetryFromModal = () => {
    setModalState(null)
    handleLinkSteam()
  }

  return (
    <div className="w-full">
      {/* Encabezado */}
      <div className="mb-6">
        <h2 className="font-heading text-2xl text-(--purple-600) leading-tight">
          Tu universo Steam,
          <br />
          dentro de Chaos.
        </h2>
        <p className="text-(--neutral-600) text-[15px] mt-2">
          Conecta tus juegos y horas para encontrar personas con las que sí encajas.
        </p>
      </div>

      {/* Notificación de vinculación exitosa */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="mb-4 px-4 py-2.5 rounded bg-(--success-200) border border-(--success-500) text-(--success-600) text-xs sm:text-sm font-medium flex items-center justify-between shadow-xs transition-all"
        >
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => setToastMessage('')}
            aria-label="Cerrar notificación"
            className="text-(--success-600) hover:opacity-70 ml-2 p-0.5 cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Tarjeta y acción obligatoria de vinculación */}
      <div className="w-full flex justify-center lg:justify-start">
        <InfoCard
          onLinkSteam={handleLinkSteam}
          isLinked={isLinked}
          isLoading={isLoading}
        />
      </div>

      {/* Modal ante cancelación o perfil privado */}
      <AlertModal
        isOpen={modalState !== null}
        variant={modalState || 'warning'}
        {...(modalState ? STEAM_ALERTS[modalState] : {})}
        onPrimary={handleRetryFromModal}
        onClose={() => setModalState(null)}
      />
    </div>
  )
}