import { useState } from 'react'
import { Eye, EyeOff, Check } from 'lucide-react'

/**
 * Campo de texto con etiqueta, mensajes de validación por estado
 * y botón para alternar visibilidad cuando `type="password"`.
 *
 * @example
 * <Input
 *   id="email"
 *   label="Correo electrónico"
 *   type="email"
 *   value={email}
 *   onChange={(e) => setEmail(e.target.value)}
 *   status={hasError ? 'error' : 'default'}
 *   message={hasError ? 'Formato de correo inválido' : ''}
 * />
 *
 * @param {Object} props
 * @param {string} [props.label] - Texto de la etiqueta superior vinculada al input.
 * @param {string} props.id - Identificador único (vincula `<label>`, `<input>` y `aria-describedby`).
 * @param {string} [props.type='text'] - Tipo de input (`text`, `password`, `email`, etc.).
 * @param {string} props.value - Valor del campo.
 * @param {function(import('react').ChangeEvent<HTMLInputElement>): void} props.onChange - Manejador del cambio de valor.
 * @param {string} [props.placeholder] - Texto de ayuda cuando el campo está vacío.
 * @param {'default'|'error'|'warning'|'success'} [props.status='default'] - Estado visual.
 * @param {string} [props.message=''] - Mensaje auxiliar debajo del campo.
 * @param {boolean} [props.required=false] - Marca el campo como obligatorio en formularios HTML.
 * @param {string} [props.className=''] - Clases adicionales para el contenedor externo.
 * @param {string} [props.autoComplete] - Sugerencia de autocompletado del navegador.
 * @returns {import('react').JSX.Element}
 */
export default function Input({
  label,
  id,
  type = 'text',
  value,
  onChange,
  placeholder,
  status = 'default',
  message = '',
  required = false,
  className = '',
  autoComplete,
}) {
  const [showPassword, setShowPassword] = useState(false)

  const isPasswordField = type === 'password'
  const computedType = isPasswordField && showPassword ? 'text' : type
  const hasTrailingIcons = status === 'success' || isPasswordField
  const messageId = message ? `${id}-message` : undefined

  // Mapea el status a las clases en el CSS
  const stateClass =
    {
      default: 'state-default',
      error: 'state-error',
      warning: 'state-warning',
      success: 'state-success',
    }[status] || 'state-default'

  // Mapea el status al color del mensaje inferior
  const messageClass =
    {
      error: 'msg-error',
      warning: 'msg-warning',
      success: 'msg-success',
    }[status] || ''

  // Ajusta el color del texto escrito
  const inputTextColorClass =
    status === 'error'
      ? 'text-error'
      : status === 'warning'
      ? 'text-warning'
      : 'text-(--purple-600)'

  return (
    <div className={`input-container w-full ${className}`}>
      {label && (
        <label htmlFor={id} className="input-label">
          {label}
        </label>
      )}

      {/* Caja del input */}
      <div className={`input-box ${stateClass}`}>
        <input
          id={id}
          type={computedType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          autoComplete={autoComplete}
          aria-invalid={status === 'error'}
          aria-describedby={messageId}
          className={inputTextColorClass}
        />

        {/* Contenedor de iconos */}
        {hasTrailingIcons && (
          <div className="flex items-center gap-1.5 ml-2">
            {status === 'success' && (
              <Check
                className="w-4 h-4 text-(--success-500) shrink-0"
                strokeWidth={2.5}
                aria-hidden="true"
              />
            )}

            {/* Botón para mostrar/ocultar contraseña */}
            {isPasswordField && (
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Ocultar contraseña' : 'Ver contraseña'}
                className="input-icon-btn"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Eye className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            )}
          </div>
        )}
      </div>

      {/* Mensaje inferior */}
      {message && (
        <span id={messageId} className={`input-message ${messageClass}`}>
          {message}
        </span>
      )}
    </div>
  )
}