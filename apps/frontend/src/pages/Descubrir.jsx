import { useModal } from '../hooks/useModal'
import { ChevronDown, Search } from 'lucide-react'
import { useApp } from '../hooks/useApp'
import { usePlayerFilters } from '../hooks/usePlayerFilters'
import { PLAYERS } from '../mocks/players'
import PlayerCard from '../components/ui/PlayerCard'
import ChamferButton from '../components/ui/ChamferButton'
import FiltersSidebar from '../components/ui/FiltersSidebar'
import ProfilePreviewModal from '../components/ui/ProfilePreviewModal'

/**
 * Opciones de ordenamiento disponibles para la lista de perfiles sugeridos.
 */
const SORT_OPTIONS = [
  { value: 'compatibility', label: 'Mayor compatibilidad' },
  { value: 'hours', label: 'Más horas jugadas' },
  { value: 'name', label: 'Orden alfabético' },
]

/** Opciones de juego. */
const GAME_OPTIONS = [
  { value: '', label: 'Todos los juegos' },
  ...[...new Set(PLAYERS.flatMap((p) => p.games))].map((g) => ({
    value: g,
    label: g,
  })),
]

/** Opciones de modo de juego derivadas de `PLAYERS`, con opción inicial vacía (`''`). */
const MODE_OPTIONS = [
  { value: '', label: 'Todos los modos' },
  ...[...new Set(PLAYERS.map((p) => p.mode))].map((m) => ({
    value: m,
    label: m,
  })),
]

/** Opciones de región). */
const REGION_OPTIONS = [
  { value: '', label: 'Todas las regiones' },
  ...[...new Set(PLAYERS.map((p) => p.region))].map((r) => ({
    value: r,
    label: r,
  })),
]

/** Opciones de idioma. */
const LANGUAGE_OPTIONS = [
  { value: '', label: 'Cualquier idioma' },
  ...[...new Set(PLAYERS.map((p) => p.language))].map((l) => ({
    value: l,
    label: l,
  })),
]

/**
 * Pantalla principal de exploración: muestra banner de bienvenida, * el panel lateral de filtros y la cuadrícula de jugadore sugeridos.
 *
 * @example
 * <Route path="/descubrir" element={<Descubrir />} />
 *
 * @returns {import('react').JSX.Element}
 */
export default function Descubrir() {
  const { user } = useApp()
  const { draft, updateDraft, apply, reset, sortBy, setSortBy, results } =
    usePlayerFilters(PLAYERS)
  const {
  modalData: selectedProfile,
    openModal,
    closeModal,
  } = useModal()

  const bestCompatibility =
    PLAYERS.length > 0 ? Math.max(...PLAYERS.map((p) => p.compatibility)) : 0

  return (
    <div className="relative w-full min-h-[calc(100vh-4.5rem)] bg-(--lavender-400)">
      <div className="mx-6 sm:mx-12 lg:mx-20 border-x border-(--neutral-500)">
        {/* Franja superior */}
        <div
          className="w-full h-7 border-b border-(--neutral-500)"
          aria-hidden="true"
        />

        {/* Banner principal */}
        <section className="w-full p-6 border-b border-(--neutral-500)">
          <div className="hero-banner-chamfer p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h1 className="font-heading text-2xl sm:text-[1.75rem] text-(--purple-600) leading-tight">
                Tu próximo squad está aquí.
              </h1>
              <p className="text-sm sm:text-[15px] text-(--neutral-600) mt-1.5 font-medium">
                {user?.username || 'Usuario_0'}, encontramos jugadores que comparten tu forma de jugar.
              </p>
            </div>

            {/* MOCK: Estas métricas vendrán de la API al integrar el backend */}
            <div className="flex items-center gap-6 sm:gap-10 pt-4 lg:pt-0">
              <Stat value="128" label="juegos cargados" />
              <Stat value={String(PLAYERS.length)} label="perfiles sugeridos" />
              <Stat
                value={`${bestCompatibility}%`}
                label="mejor afinidad"
                accent
              />
            </div>
          </div>
        </section>

        {/* Contenedor principal con barra lateral de filtros + resultados */}
        <div className="grid grid-cols-12 gap-0">
          <FiltersSidebar
            gameOptions={GAME_OPTIONS}
            modeOptions={MODE_OPTIONS}
            regionOptions={REGION_OPTIONS}
            languageOptions={LANGUAGE_OPTIONS}
            filters={draft}
            onChange={updateDraft}
            onApply={apply}
            onReset={reset}
          />

          <section className="col-span-12 lg:col-span-9">
            {/* Cabecera de resultados y selector de orden */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 pt-6 pb-4 border-b border-(--neutral-500)">
              <h2 className="font-heading text-lg sm:text-xl text-(--purple-600)">
                Perfiles sugeridos
              </h2>

              <div className="relative flex items-center">
                <select
                  aria-label="Ordenar por"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-transparent pr-6 py-1 text-[13px] font-semibold text-(--purple-600) cursor-pointer outline-none"
                >
                  {SORT_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="w-4 h-4 text-(--purple-600) absolute right-0 pointer-events-none"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Cuadrícula de tarjetas */}
            {results.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2">
                {results.map((player) => (
                  <div
                    key={player.id}
                    className="border-b md:odd:border-r border-(--neutral-500) p-5 bg-(--lavender-400)"
                  >
                    <PlayerCard
                      player={player}
                      onViewProfile={openModal}
                    />
                  </div>
                ))}
                {results.length % 2 !== 0 && (
                  <div
                    className="hidden md:block border-b border-(--neutral-500) bg-(--lavender-400)"
                    aria-hidden="true"
                  />
                )}
              </div>
            ) : (
              <div className="p-6">
                <EmptyResults onReset={reset} />
              </div>
            )}
          </section>
        </div>
      </div>

      {/* Modal de vista previa rápida del jugador */}
      <ProfilePreviewModal
        player={selectedProfile}
        onClose={closeModal}
      />
    </div>
  )
}

/**
 * Métrica con etiqueta para el banner superior.
 *
 * @param {Object} props
 * @param {string} props.value - Valor a destacar.
 * @param {string} props.label - Descripción breve de la métrica.
 * @param {boolean} [props.accent=false] - Resalta el valor en verde de éxito.
 * @returns {import('react').JSX.Element}
 */
function Stat({ value, label, accent = false }) {
  return (
    <div>
      <div
        className={`font-mono text-2xl sm:text-3xl font-semibold leading-none ${
          accent ? 'text-(--success-500)' : 'text-(--purple-600)'
        }`}
      >
        {value}
      </div>
      <div className="text-[11px] sm:text-xs text-(--neutral-600) mt-1 font-medium">
        {label}
      </div>
    </div>
  )
}

/**
 * Estado vacío mostrado cuando ningún jugador cumple los criterios aplicados.
 *
 * @param {Object} props
 * @param {function(): void} props.onReset - Restablece todos los filtros activos.
 * @returns {import('react').JSX.Element}
 */
function EmptyResults({ onReset }) {
  return (
    <div className="bg-white p-12 text-center border border-(--neutral-500)">
      <div
        className="w-12 h-12 mx-auto mb-3 rounded-full bg-(--neutral-300) flex items-center justify-center text-(--neutral-600)"
        aria-hidden="true"
      >
        <Search className="w-6 h-6" strokeWidth={2} />
      </div>
      <h3 className="font-heading text-lg text-(--purple-600)">
        No encontramos perfiles con estos filtros
      </h3>
      <p className="text-[13px] text-(--neutral-600) mt-1.5 max-w-90 mx-auto">
        Prueba relajando la afinidad mínima o seleccionando «Todos los juegos».
      </p>
      <div className="mt-5 w-45 mx-auto">
        <ChamferButton variant="primary" fullWidth onClick={onReset}>
          Restablecer filtros
        </ChamferButton>
      </div>
    </div>
  )
}