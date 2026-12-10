import { ChevronDown } from 'lucide-react'

/**
 * Clases base de los campos del formulario de filtros.
 */
const FIELD_CLASS =
  'w-full h-10 px-3 bg-(--neutral-300) border border-(--neutral-400) text-(--magenta-400) text-[13px] rounded-xs outline-none focus:border-(--blue-400)'

/**
 * Lista desplegable etiquetada.
 *
 * @example
 * <Select
 *   id="region-filter"
 *   label="Región"
 *   value={region}
 *   onChange={setRegion}
 *   options={[{ value: 'na', label: 'Norteamérica' }]}
 * />
 *
 * @param {Object} props
 * @param {string} props.id - Identificador único.
 * @param {string} [props.label] - Texto de la etiqueta superior.
 * @param {string} props.value - Valor seleccionado.
 * @param {function(string): void} props.onChange - Callback que recibe el valor seleccionado.
 * @param {import('../../constants/filters.js').Option[]} [props.options=[]] - Arreglo de opciones.
 * @param {string} [props.placeholder] - Opción inicial deshabilitada cuando aún no hay valor seleccionado.
 * @param {boolean} [props.disabled=false] - Deshabilita el selector.
 * @param {string} [props.className=''] - Clases adicionales para el contenedor externo.
 * @returns {import('react').JSX.Element}
 */
export default function Select({
  id,
  label,
  value,
  onChange,
  options = [],
  placeholder,
  disabled = false,
  className = '',
}) {
  return (
    <div className={className}>
      {/* Etiqueta superior del select */}
      {label && (
        <label
          htmlFor={id}
          className="block text-xs font-semibold text-(--magenta-300) mb-1"
        >
          {label}
        </label>
      )}

      {/* Wrapper para superponer el icono de flecha */}
      <div className="relative">
        <select
          id={id}
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          className={`${FIELD_CLASS} appearance-none pr-9 font-medium cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed`}
        >
          {/* Opción placeholder opcional */}
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}

          {/* Renderizado de opciones */}
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>

        {/* Flecha a la derecha */}
        <ChevronDown
          className="w-4 h-4 text-(--magenta-400) pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
          aria-hidden="true"
        />
      </div>
    </div>
  )
}

export { FIELD_CLASS }