import { useState, useCallback } from 'react'
import { useApp } from './useApp'

/**
 * Simula el flujo de vinculación y sincronización con Steam.
 * Temporalmente utiliza resultados mock; no realiza OAuth ni consulta la API.
 *
 * @returns {{
 *   steamStatus: string,
 *   isLinked: boolean,
 *   isLoading: boolean,
 *   attemptCount: number,
 *   startSteamLink: () => Promise<'warning'|'error'|'success'>
 * }}
 */
export function useSteamSync() {
  const { steamStatus, linkSteam } = useApp()
  const [isLoading, setIsLoading] = useState(false)
  const [attemptCount, setAttemptCount] = useState(0)

  const startSteamLink = useCallback(async () => {
    setIsLoading(true)

    // Simula el tiempo de respuesta de Steam.
    await new Promise((resolve) => setTimeout(resolve, 1200))

    let result

    if (attemptCount === 0) {
      result = 'warning'
    } else if (attemptCount === 1) {
      result = 'error'
    } else {
      result = 'success'
      linkSteam()
    }

    if (result !== 'success') {
      setAttemptCount((previous) => previous + 1)
    }

    setIsLoading(false)
    return result
  }, [attemptCount, linkSteam])

  return {
    steamStatus,
    isLinked: steamStatus === 'linked',
    isLoading,
    attemptCount,
    startSteamLink,
  }
}