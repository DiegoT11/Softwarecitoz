import { useState, useEffect } from 'react'

/**
 * Devuelve un valor que se actualiza después de que transcurre
 * un tiempo determinado sin que el valor original cambie.
 *
 * @template T
 * @param {T} value - Valor original.
 * @param {number} [delay=300] - Tiempo de espera en milisegundos.
 * @returns {T} Valor retrasado.
 */
export function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => {
      clearTimeout(timer)
    }
  }, [value, delay])

  return debouncedValue
}
