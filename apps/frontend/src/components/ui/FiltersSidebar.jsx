import ChamferButton from '../ui/ChamferButton'
import Select, { FIELD_CLASS } from '../ui/Select'

/** Clases compartidas por las etiquetas de los filtros. */
const LABEL_CLASS = 'text-xs font-semibold text-(--magenta-300)'

/**
 * @typedef {Object} SelectOption
 * @property {string} value - Valor interno de la opción.
 * @property {string} label - Texto en el desplegable.
 */

/**
 * @typedef {Object} FilterValues
 * @property {string} game - Juego seleccionado.
 * @property {string} mode - Modo de juego seleccionado.
 * @property {string} region - Región seleccionada.
 * @property {string} language - Idioma seleccionado.
 * @property {string} schedule - Rango horario.
 * @property {number} minComp - Porcentaje mínimo de afinidad (0 a 100).
 * @property {boolean} availableToday - Filtra únicamente jugadores disponibles hoy.
 */

/**
 * Panel lateral de filtros.
 * Edita el estado borrador mediante `onChange`; los filtros solo se aplican al pulsar "Aplicar filtros" (`onApply`).
 *
 * @example
 * <FiltersSidebar
 *   gameOptions={gameOptions}
 *   modeOptions={modeOptions}
 *   regionOptions={regionOptions}
 *   languageOptions={languageOptions}
 *   filters={draftFilters}
 *   onChange={(field, value) => setDraftFilters((prev) => ({ ...prev, [field]: value }))}
 *   onApply={() => applyFilters(draftFilters)}
 *   onReset={resetFilters}
 * />
 *
 * @param {Object} props
 * @param {SelectOption[]} [props.gameOptions=[]] - Opciones para el selector de juego principal.
 * @param {SelectOption[]} [props.modeOptions=[]] - Opciones para el selector de modo de juego.
 * @param {SelectOption[]} [props.regionOptions=[]] - Opciones para el selector de región.
 * @param {SelectOption[]} [props.languageOptions=[]] - Opciones para el selector de idioma.
 * @param {FilterValues} props.filters - Estado borrador actual de los filtros.
 * @param {function(keyof FilterValues, *): void} props.onChange - Actualiza un campo del borrador.
 * @param {function(): void} props.onApply - Aplica los filtros.
 * @param {function(): void} props.onReset - Restablece los filtros a sus valores iniciales.
 * @returns {import('react').JSX.Element}
 */
export default function FiltersSidebar({
  gameOptions = [],
  modeOptions = [],
  regionOptions = [],
  languageOptions = [],
  filters,
  onChange,
  onApply,
  onReset,
}) {
  return (
    <aside
      aria-label="Filtros de búsqueda"
      className="col-span-12 lg:col-span-3 pt-6 lg:px-6 pb-6 relative"
    >
      {/* Divisor derecho */}
      <div
        className="hidden lg:block absolute right-0 top-0 bottom-0 w-0 border-r border-(--neutral-500)"
        aria-hidden="true"
      />

      {/* Contenedor de la tarjeta con pestaña */}
      <div className="relative pt-9.5">
        <div className="absolute top-0 left-0 filter-tab-chamfer w-39 h-9.5 px-5 flex items-center z-10">
          <span className="font-heading text-white text-sm tracking-wide">
            Filtros
          </span>
        </div>

        {/* Franja de acento atrás de la esquina izquierda */}
        <div
          className="absolute top-0 left-0 w-[30px] h-17 bg-(--magenta-600)"
          aria-hidden="true"
        />

        {/* Cuerpo del formulario de filtros */}
        <div className="relative bg-white filter-body-chamfer p-5 pt-6 space-y-4 text-[13px]">
          <Select
            id="filter-game"
            label="Juego principal"
            value={filters.game}
            onChange={(v) => onChange('game', v)}
            options={gameOptions}
          />
          <Select
            id="filter-mode"
            label="Modo de juego"
            value={filters.mode}
            onChange={(v) => onChange('mode', v)}
            options={modeOptions}
          />
          <Select
            id="filter-region"
            label="Región"
            value={filters.region}
            onChange={(v) => onChange('region', v)}
            options={regionOptions}
          />
          <Select
            id="filter-language"
            label="Idioma"
            value={filters.language}
            onChange={(v) => onChange('language', v)}
            options={languageOptions}
          />

          {/* Campo de horario */}
          <div>
            <label htmlFor="filter-schedule" className={`block mb-1 ${LABEL_CLASS}`}>
              Horario
            </label>
            <input
              id="filter-schedule"
              type="text"
              value={filters.schedule}
              onChange={(e) => onChange('schedule', e.target.value)}
              placeholder="22:00 - 00:00"
              className={`${FIELD_CLASS} font-mono`}
            />
          </div>

          {/* Control deslizante de afinidad mínima */}
          <div className="pt-2">
            <div className={`flex items-center justify-between mb-1.5 ${LABEL_CLASS}`}>
              <label htmlFor="filter-min-comp">Afinidad mínima</label>
              <span className="font-mono text-(--purple-400) font-bold">
                {filters.minComp}%
              </span>
            </div>
            <input
              id="filter-min-comp"
              type="range"
              min="0"
              max="100"
              step="1"
              value={filters.minComp}
              onChange={(e) => onChange('minComp', Number(e.target.value))}
              className="custom-range-slider cursor-pointer"
            />
          </div>

          {/* Casilla "Disponibles hoy" */}
          <div className="pt-2 flex items-center gap-2.5">
            <input
              type="checkbox"
              id="filter-available"
              checked={filters.availableToday}
              onChange={(e) => onChange('availableToday', e.target.checked)}
              className="w-4 h-4 rounded border-(--neutral-400) accent-(--purple-400) focus:ring-0 cursor-pointer"
            />
            <label
              htmlFor="filter-available"
              className={`select-none cursor-pointer ${LABEL_CLASS}`}
            >
              Disponibles hoy
            </label>
          </div>

          {/* Botones de acción */}
          <div className="pt-4 space-y-2.5 border-t border-(--neutral-400)/40">
            <ChamferButton variant="primary" fullWidth onClick={onApply}>
              Aplicar filtros
            </ChamferButton>
            <button
              type="button"
              onClick={onReset}
              className="w-full text-center text-xs text-(--blue-400) hover:underline font-medium cursor-pointer py-1"
            >
              Restablecer filtros
            </button>
          </div>
        </div>
      </div>
    </aside>
  )
}