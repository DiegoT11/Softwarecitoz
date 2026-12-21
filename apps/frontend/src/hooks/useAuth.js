import { useState, useCallback } from 'react'
import { useApp } from './useApp'
import { setToken, removeToken } from '../utils/storage'

/**
 * Centraliza las operaciones de autenticación de la aplicación.
 *
 * Actualmente utiliza el AppContext y un token simulado.
 * No realiza peticiones al backend ni autentica credenciales.
 *
 * @returns {{
 *   user: Object,
 *   steamStatus: string,
 *   isLoading: boolean,
 *   error: string|null,
 *   login: (credentials: {email: string, password: string}) => Promise<boolean>,
 *   register: (userData: {username: string, email: string}) => Promise<boolean>,
 *   logout: () => void
 * }}
 */
export function useAuth() {
  const {
    user,
    steamStatus,
    login: contextLogin,
    register: contextRegister,
    logout: contextLogout,
  } = useApp()

  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  /**
   * Inicia una sesión simulada.
   *
   * @param {{email: string, password: string}} credentials
   * @returns {Promise<boolean>}
   */
  const login = useCallback(async (credentials) => {
    setIsLoading(true)
    setError(null)

    try {
      const { email, password } = credentials ?? {}

      if (!email?.trim() || !password) {
        throw new Error('Debes proporcionar correo y contraseña.')
      }

      // El contexto actual recibe únicamente el correo.
      contextLogin(email.trim())

      // Token temporal para simular una sesión.
      setToken(`mock-${Date.now()}`)

      return true
    } catch (err) {
      setError(err.message || 'No se pudo iniciar sesión.')
      return false
    } finally {
      setIsLoading(false)
    }
  }, [contextLogin])

  /**
   * Registra un usuario de manera simulada.
   *
   * @param {{username: string, email: string}} userData
   * @returns {Promise<boolean>}
   */
  const register = useCallback(async (userData) => {
    setIsLoading(true)
    setError(null)

    try {
      const { username, email } = userData ?? {}

      if (!username?.trim() || !email?.trim()) {
        throw new Error('Debes proporcionar nombre de usuario y correo.')
      }

      contextRegister({
        username: username.trim(),
        email: email.trim(),
      })

      setToken(`mock-${Date.now()}`)

      return true
    } catch (err) {
      setError(err.message || 'No se pudo completar el registro.')
      return false
    } finally {
      setIsLoading(false)
    }
  }, [contextRegister])

  /**
   * Cierra la sesión y elimina el token almacenado.
   */
  const logout = useCallback(() => {
    setError(null)
    removeToken()
    contextLogout()
  }, [contextLogout])

  return {
    user,
    steamStatus,
    isLoading,
    error,
    login,
    register,
    logout,
  }
}
