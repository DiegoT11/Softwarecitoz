import { useEffect } from 'react'
import { TriangleAlert } from 'lucide-react'
import ChamferButton from './ChamferButton'

/**
 * Paleta de color (franja lateral, esquina, icono y título) por variante de alerta.
 * @type {Record<'warning'|'error'|'info', {accent: string, titleColor: string}>}
 */
const VARIANT_THEME = {
  warning: {
    accent: 'var(--warning-400)',
    titleColor: 'var(--warning-600)',
  },
  error: {
    accent: 'var(--error-400)',
    titleColor: 'var(--error-600)',
  },
  info: {
    accent: 'var(--purple-400)',
    titleColor: 'var(--purple-600)',
  },
}

/**
 * Diálogo modal de alerta. No renderiza nada si `isOpen` es `false`.
 * Cierra al hacer clic en el fondo oscuro o al presionar la tecla `Escape`.
 *
 * @example
 * <AlertModal
 *   isOpen={showError}
 *   variant="error"
 *   title="Error de conexión"
 *   subtitle="No pudimos vincular tu cuenta de Steam."
 *   steps={['Verifica que tu perfil sea público', 'Intenta nuevamente en unos segundos']}
 *   onPrimary={() => setShowError(false)}
 *   onClose={() => setShowError(false)}
 * />
 *
 * @param {Object} props
 * @param {boolean} props.isOpen - Controla la visibilidad del modal.
 * @param {'warning'|'error'|'info'} [props.variant='error'] - Tema visual de la alerta (si es desconocida, usa `error`).
 * @param {import('react').ReactNode} props.title - Encabezado principal del modal.
 * @param {string} [props.subtitle] - Descripción.
 * @param {string} [props.instructionsTitle] - Título opcional sobre la lista de pasos.
 * @param {string[]} [props.steps=[]] - Lista numerada de instrucciones o pasos a seguir.
 * @param {string} [props.primaryLabel='Aceptar'] - Texto del botón de acción principal.
 * @param {string} [props.secondaryLabel] - Texto del enlace/botón secundario (se oculta si no se pasa).
 * @param {function(): void} props.onPrimary - Callback al pulsar el botón principal.
 * @param {function(): void} [props.onSecondary] - Callback al pulsar la acción secundaria.
 * @param {function(): void} [props.onClose] - Callback al cerrar con clic fuera o tecla `Escape`.
 * @returns {import('react').JSX.Element|null}
 */
export default function AlertModal({
  isOpen,
  variant = 'error',
  title,
  subtitle,
  instructionsTitle,
  steps = [],
  primaryLabel = 'Aceptar',
  secondaryLabel,
  onPrimary,
  onSecondary,
  onClose,
}) {

  useEffect(() => {
    if (!isOpen || !onClose) return

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const theme = VARIANT_THEME[variant] || VARIANT_THEME.error

  return (
    /* Backdrop oscuro con desenfoque */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="alert-modal-title"
      aria-describedby={subtitle ? 'alert-modal-subtitle' : undefined}
      onClick={(e) => {
        if (e.target === e.currentTarget && onClose) onClose()
      }}
    >
      {/* Contenedor relativo para alinear las piezas geométricas superpuestas */}
      <div className="relative w-full max-w-[660px] pl-[52px]">
        {/* Franja diagonal izquierda */}
        <div
          className="alert-modal-stripe absolute top-0 bottom-0 left-0 w-[94px] pointer-events-none z-10"
          style={{ backgroundColor: theme.accent }}
          aria-hidden="true"
        />

        {/* Triángulo esquina superior derecha */}
        <div
          className="alert-modal-corner absolute top-0 right-0 w-[34px] h-[34px] pointer-events-none z-10"
          style={{ backgroundColor: theme.accent }}
          aria-hidden="true"
        />

        {/* Cuerpo principal */}
        <div className="alert-modal-body relative bg-(--neutral-200) pt-10 pb-8 pl-[76px] pr-14 sm:pr-16">
          {/* Cabecera: Título + triángulo de advertencia SVG */}
          <div className="flex items-start justify-between gap-4">
            <h2
              id="alert-modal-title"
              className="font-heading text-[24px] sm:text-[28px] leading-[1.15]"
              style={{ color: theme.titleColor }}
            >
              {title}
            </h2>

            {/* Icono de alerta coloreado según la variante */}
            <TriangleAlert
                className="w-13 h-13 shrink-0 mt-1"
                style={{ color: theme.accent }}
                strokeWidth={2.5}
                aria-hidden="true"
            />
          </div>

          {/* Subtítulo opcional */}
          {subtitle && (
            <p
              id="alert-modal-subtitle"
              className="font-heading text-[14px] sm:text-[15px] text-(--purple-600) leading-snug mt-5"
            >
              {subtitle}
            </p>
          )}

          {/* Instrucciones opcionales */}
          {(instructionsTitle || steps.length > 0) && (
            <div className="mt-5">
              {instructionsTitle && (
                <p className="text-[13px] font-medium text-(--purple-600) mb-2">
                  {instructionsTitle}
                </p>
              )}
              {steps.length > 0 && (
                <ol className="list-decimal list-inside space-y-1 text-xs text-(--purple-600) font-medium">
                  {steps.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              )}
            </div>
          )}

          {/* Zona de acciones (botón primario y acción secundaria opcional) */}
          <div className="mt-7 flex flex-col items-center gap-3">
            <div className="w-full max-w-[340px]">
              <ChamferButton variant="primary" fullWidth onClick={onPrimary}>
                {primaryLabel}
              </ChamferButton>
            </div>

            {secondaryLabel && (
              <button
                type="button"
                onClick={onSecondary}
                className="text-[13px] font-medium text-(--purple-400) hover:underline focus:outline-none cursor-pointer"
              >
                {secondaryLabel}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}