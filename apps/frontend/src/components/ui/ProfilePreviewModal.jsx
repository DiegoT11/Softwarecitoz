import { useEffect } from 'react'
import { X } from 'lucide-react'
import ChamferButton from '../ui/ChamferButton'

/**
 * @typedef {Object} PlayerPreview
 * @property {string} name - Nombre del jugador.
 * @property {string} status - Estado actual de conexión.
 * @property {number} compatibility - Porcentaje de compatibilidad calculado.
 */

/**
 * Modal con el resumen rápido de compatibilidad de un jugador sugerido.
 * No renderiza nada si `player` es `null`. Se cierra con el icono de cierre,
 * el botón "Entendido", al hacer clic en el fondo o al presionar `Escape`.
 *
 * @example
 * <ProfilePreviewModal
 *   player={selectedPlayer}
 *   onClose={() => setSelectedPlayer(null)}
 * />
 *
 * @param {Object} props
 * @param {PlayerPreview|null} props.player - Datos del jugador a previsualizar (si es `null`, oculta el modal).
 * @param {function(): void} props.onClose - Callback al cerrar el modal.
 * @returns {import('react').JSX.Element|null}
 */
export default function ProfilePreviewModal({ player, onClose }) {
  useEffect(() => {
    if (!player || !onClose) return

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [player, onClose])

  if (!player) return null

  const initial = player.name?.trim()?.[0]?.toUpperCase() || '?'

  return (
    /* Backdrop oscuro con desenfoque */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
      aria-describedby="profile-modal-description"
      onClick={(e) => {
        if (e.target === e.currentTarget && onClose) onClose()
      }}
    >
      {/* Contenedor del modal */}
      <div className="bg-white border border-(--neutral-400) max-w-md w-full p-6 shadow-xl relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar modal"
          className="absolute top-4 right-4 text-(--neutral-600) hover:text-(--purple-600) transition-colors cursor-pointer p-1"
        >
          <X className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
        </button>

        {/* Cabecera */}
        <div className="flex items-center gap-3 mb-4 pr-7">
          <div
            className="w-10 h-10 rounded-full bg-(--purple-400) flex items-center justify-center text-white font-bold shrink-0"
            aria-hidden="true"
          >
            {initial}
          </div>
          <div>
            <h3
              id="profile-modal-title"
              className="font-semibold text-lg text-(--purple-600) leading-tight"
            >
              {player.name}
            </h3>
            <span className="text-xs text-(--success-500) font-medium">
              {player.status}
            </span>
          </div>
        </div>

        {/* Descripción de compatibilidad */}
        <p
          id="profile-modal-description"
          className="text-sm text-(--neutral-600) mb-5 leading-relaxed"
        >
          Compatibilidad del{' '}
          <strong className="font-mono font-semibold text-(--purple-600)">
            {player.compatibility}%
          </strong>{' '}
          basada en tus bibliotecas de Steam compartidas y preferencias de juego.
        </p>

        {/* Acción principal */}
        <div className="pt-1">
          <ChamferButton variant="primary" fullWidth onClick={onClose}>
            Entendido
          </ChamferButton>
        </div>
      </div>
    </div>
  )
}