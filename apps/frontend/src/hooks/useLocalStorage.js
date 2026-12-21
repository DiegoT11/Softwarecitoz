import { useState, useEffect, useCallback } from 'react'
import { getItem, setItem } from '../utils/storage'

/**
 * Hook que sincroniza un estado de React con localStorage.
 *
 * @template T
 * @param {string} key - Clave con la que se guardará el valor.
 * @param {T} initialValue - Valor inicial si no existe información guardada.
 * @returns {[T, (value: T | ((prev: T) => T)) => void]}
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    const savedValue = getItem(key)

    if (savedValue !== null) {
      return savedValue
    }

    return typeof initialValue === 'function'
      ? initialValue()
      : initialValue
  })

  useEffect(() => {
    setItem(key, storedValue)
  }, [key, storedValue])

  const setValue = useCallback((value) => {
    setStoredValue((previousValue) => {
      return typeof value === 'function'
        ? value(previousValue)
        : value
    })
  }, [])

  return [storedValue, setValue]
}
