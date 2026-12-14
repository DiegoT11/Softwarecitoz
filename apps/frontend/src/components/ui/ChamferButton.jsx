import steamIcon from '../../assets/steam-icon.svg'

/**
 * Botón reutilizable con esquinas recortadas (chamfer).
 *
 * Variante:
 * - primary: Botón octagonal con esquinas biseladas.
 * - secondary: Botón hexagonal alargado con borde fino.
 * - outline: Variante octogonal con borde y esquinas biseladas.
 * - steam / dark: Variante octogonal oscura con borde, incluye automáticamente el ícono de Steam si no se pasa `icon`.
 *
 * @example
 * // Uso estándar
 * <ChamferButton variant="primary" onClick={handleSave}>Texto</ChamferButton>
 *
 * @example
 * // Cambio dinámico según hover en una tarjeta padre
 * <ChamferButton variant={isHovered ? 'primary' : 'secondary'}>Texto</ChamferButton>
 *
 * @param {Object} props
 * @param {import('react').ReactNode} props.children - Contenido del botón.
 * @param {'primary'|'secondary'|'outline'|'steam'|'dark'} [props.variant='primary'] - Estilo visual del botón.
 * @param {'button'|'submit'|'reset'} [props.type='button'] - Tipo de botón HTML.
 * @param {boolean} [props.disabled=false] - Deshabilita la interacción y reduce la opacidad.
 * @param {boolean} [props.loading=false] - Activa el estado de carga.
 * @param {string} [props.loadingText='Redirigiendo a Steam...'] - Texto mostrado mientras `loading` es true.
 * @param {boolean} [props.fullWidth=true] - Si es true, ocupa el 100% del ancho de su contenedor.
 * @param {function(): void} [props.onClick] - Manejador del evento clic.
 * @param {string} [props.className=''] - Clases adicionales para personalizar estilos.
 * @param {import('react').ReactNode} [props.icon=null] - Ícono personalizado a la izquierda del texto (sobrescribe el de Steam).
 * @returns {import('react').JSX.Element}
 */
export default function ChamferButton({
  children,
  variant = 'primary',
  type = 'button',
  disabled = false,
  loading = false,
  loadingText = 'Redirigiendo a Steam...',
  fullWidth = true,
  onClick,
  className = '',
  icon = null,
}) {
  
  const isOutline = variant === 'outline'
  const isSecondary = variant === 'secondary'
  const isSteam = variant === 'steam' || variant === 'dark'

  const effectiveIcon = isSteam && !icon ? (
    <img src={steamIcon} alt="" className="w-5 h-5 shrink-0" />
  ) : (
    icon
  )

  const variantClass = loading
    ? 'variant-loading h-[48px]'
    : isOutline
    ? 'variant-outline h-[40px]'
    : isSecondary
    ? 'variant-secondary h-[44px]'
    : isSteam
    ? 'variant-steam h-[52px]'
    : 'variant-primary h-[52px]'

  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading}
      onClick={onClick}
      className={`chamfer-btn ${variantClass} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      {loading ? (
        /* Estado de carga */
        <span className="flex items-center justify-center gap-2.5 px-6 tracking-wide text-[14px] font-medium">
          <svg
            className="animate-spin w-4 h-4 text-white"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
            />
          </svg>
          {loadingText}
        </span>
      ) : isOutline || isSecondary || isSteam ? (
        /* Variantes con borde */
        <span className="btn-inner">
          {effectiveIcon}
          <span className="tracking-wide text-[14px] font-medium">{children}</span>
        </span>
      ) : (
        /* Variante primaria */
        <span className="flex items-center justify-center gap-2 px-6 tracking-wide text-[15px] font-medium">
          {effectiveIcon}
          {children}
        </span>
      )}
    </button>
  )
}