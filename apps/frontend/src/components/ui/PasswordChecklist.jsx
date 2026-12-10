import { Check } from 'lucide-react'

/**
 * Lista de requisitos de contraseña:
 * - Mínimo 8 caracteres
 * - Al menos una letra mayúscula
 * - Al menos un número
 * - Al menos un carácter especial (excluyendo espacios)
 *
 * Permanece en tono neutro hasta que el usuario empieza a escribir.
 *
 * @example
 * <PasswordChecklist password={formData.password} />
 *
 * @param {Object} props
 * @param {string} [props.password=''] - Contraseña actual ingresada por el usuario.
 * @param {string} [props.className=''] - Clases adicionales para el contenedor externo.
 * @returns {import('react').JSX.Element}
 */
export default function PasswordChecklist({ password = '', className = '' }) {
  
  const rules = [
    {
      id: 'length',
      label: 'Mínimo 8 caracteres',
      valid: password.length >= 8,
    },
    {
      id: 'uppercase',
      label: 'Una letra mayúscula',
      valid: /[A-ZÁÉÍÓÚÜÑ]/.test(password),
    },
    {
      id: 'number',
      label: 'Un número',
      valid: /[0-9]/.test(password),
    },
    {
      id: 'special',
      label: 'Un carácter especial',
      valid: /[^A-Za-z0-9\s]/.test(password),
    },
  ]

  const hasTyped = password.length > 0

  return (
    <div
      aria-live="polite"
      className={`mt-2 text-xs space-y-1.5 font-normal ${className}`}
    >
      <p className="text-(--neutral-500) mb-1 font-medium">
        La contraseña debe contener:
      </p>

      <ul className="space-y-1">
        {rules.map((rule) => {
          const isPassed = rule.valid

          const colorClass = !hasTyped
            ? 'text-(--neutral-500)'
            : isPassed
            ? 'text-(--success-500)'
            : 'text-(--error-400)'

          return (
            <li
              key={rule.id}
              className={`flex items-center gap-1.5 transition-colors duration-150 ${colorClass}`}
            >
              {/* Indicador visual */}
              <span
                className="w-3.5 h-3.5 flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                {isPassed ? (
                  <Check
                    className="w-3 h-3 text-(--success-500)"
                    strokeWidth={2.5}
                  />
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-current" />
                )}
              </span>

              <span>{rule.label}</span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}