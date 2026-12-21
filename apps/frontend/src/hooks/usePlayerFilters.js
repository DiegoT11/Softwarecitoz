/**
 * @file Estado y lógica de filtrado y ordenamiento para la lista de jugadores sugeridos.
 */

import { useMemo, useState } from 'react'
import { useDebounce } from './useDebounce'
import { useLocalStorage } from './useLocalStorage'

/** @typedef {import('../mocks/players.js').Player} Player */

/**
 * @typedef {Object} FilterValues
 * @property {string} game - Juego seleccionado.
 * @property {string} mode - Modo de juego seleccionado.
 * @property {string} region - Región seleccionada.
 * @property {string} language - Idioma seleccionado.
 * @property {string} schedule - Filtro de horario en texto libre.
 * @property {number} minComp - Porcentaje mínimo de afinidad.
 * @property {boolean} availableToday - Filtra únicamente jugadores disponibles hoy.
 */

/**
 * Estado inicial vacío para los filtros.
 * @type {FilterValues}
 */
export const EMPTY_FILTERS = {
  game: '',
  mode: '',
  region: '',
  language: '',
  schedule: '',
  minComp: 0,
  availableToday: false,
}

/**
 * Comparadores indexados por clave de ordenamiento.
 * @type {Record<string, function(Player, Player): number>}
 */
const SORTERS = {
  compatibility: (a, b) => b.compatibility - a.compatibility,
  hours: (a, b) => b.hours - a.hours,
  name: (a, b) => a.name.localeCompare(b.name),
}

/**
 * Evalúa si un jugador cumple con todos los filtros activos.
 *
 * @param {Player} player - Jugador a evaluar.
 * @param {FilterValues} f - Conjunto de filtros aplicados.
 * @returns {boolean}
 */
function matches(player, f) {
  if (f.game && !player.games?.includes(f.game)) return false
  if (f.mode && player.mode !== f.mode) return false
  if (f.region && player.region !== f.region) return false
  if (f.language && player.language !== f.language) return false

  if (f.schedule.trim()) {
    const query = f.schedule.trim().toLowerCase()
    const playerSchedule = (player.schedule ?? '').toLowerCase()
    if (!playerSchedule.includes(query)) return false
  }

  if (player.compatibility < f.minComp) return false
  if (f.availableToday && !player.availableToday) return false

  return true
}

/**
 * Separa el estado borrador del formulario de los filtros aplicados
 * al pulsar "Aplicar filtros" y expone la lista resultante filtrada y ordenada.
 *
 * @example
 * const {
 *   draft,
 *   updateDraft,
 *   apply,
 *   reset,
 *   sortBy,
 *   setSortBy,
 *   results,
 * } = usePlayerFilters(PLAYERS)
 *
 * @param {Player[]} [players=[]] - Lista completa de jugadores disponibles.
 * @param {Partial<FilterValues>} [initialFilters] - Valores iniciales opcionales para sobrescribir `EMPTY_FILTERS`.
 * @returns {{
 *   draft: FilterValues,
 *   updateDraft: function(keyof FilterValues, *): void,
 *   apply: function(): void,
 *   reset: function(): void,
 *   sortBy: string,
 *   setSortBy: function(string): void,
 *   results: Player[]
 * }}
 */

export function usePlayerFilters(players = [], initialFilters = {}) {
  const defaultState = { ...EMPTY_FILTERS, ...initialFilters }

  const [draft, setDraft] = useLocalStorage(
    'chaos_player_filters_draft',
    defaultState
  )

  const [applied, setApplied] = useLocalStorage(
    'chaos_player_filters_applied',
    defaultState
  )

  const [sortBy, setSortBy] = useState('compatibility')

  const debouncedSchedule = useDebounce(applied.schedule, 300)

  const updateDraft = (key, value) =>
    setDraft((prev) => ({ ...prev, [key]: value }))

  const apply = () => setApplied(draft)

  const reset = () => {
    setDraft(EMPTY_FILTERS)
    setApplied(EMPTY_FILTERS)
  }

  const results = useMemo(() => {
    const filtersForSearch = {
      ...applied,
      schedule: debouncedSchedule,
    }

    const sorter = SORTERS[sortBy] ?? SORTERS.compatibility

    return players
      .filter((player) => matches(player, filtersForSearch))
      .sort(sorter)
  }, [players, applied, debouncedSchedule, sortBy])

  return { draft, updateDraft, apply, reset, sortBy, setSortBy, results }
}
