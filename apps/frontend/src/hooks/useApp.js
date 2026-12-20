import { useContext } from 'react'
import AppContext from '../context/AppContext'

/**
 * Accede al contexto de la aplicación.
 * @returns {import('../context/AppProvider').AppContextValue}
 * @throws {Error} Si se invoca fuera de `AppProvider`.
 */
export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}