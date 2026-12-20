/**
 * @file Estado global de sesión y vinculación con Steam.
 *
 * Versión inicial con datos simulados: no hay conexión con el backend, no se
 * validan credenciales y el estado vive solo en memoria (se pierde al recargar
 * la página).
 *
 * TODO: reemplazar por sesión real al integrar la API.
 */

/**
 * @typedef {Object} User
 * @property {string} username
 * @property {string} email
 * @property {string} status
 */

/**
 * Estado de la vinculación con Steam:
 * - `'unlinked'`: aún no se ha vinculado.
 * - `'linked'`: el usuario vinculó su cuenta.
 * @typedef {'unlinked'|'linked'} SteamStatus
 */

/**
 * @typedef {Object} AppContextValue
 * @property {User} user
 * @property {SteamStatus} steamStatus
 * @property {function(string): void} login - Recibe el correo, `username` se deriva de la parte previa a `@`.
 * @property {function({username?: string, email?: string}): void} register - Reemplaza el usuario; sin `username` usa `'Usuario_0'`.
 * @property {function(): void} linkSteam - Marca Steam como `'linked'`.
 * @property {function(): void} logout - Restablece usuario y Steam a sus valores iniciales.
 */

import { useState } from 'react'
import AppContext from './AppContext'

/**
 * Usuario por defecto, usado al iniciar, al cerrar sesión y como respaldo en
 * `register`.
 * @type {Readonly<User>}
 */
const INITIAL_USER = Object.freeze({
  username: 'Usuario_0',
  email: '',
  status: 'ONLINE',
})

/** @type {SteamStatus} */
const INITIAL_STEAM_STATUS = 'unlinked'

/**
 * Provee el estado de sesión a todo el árbol.
 * @param {Object} props
 * @param {import('react').ReactNode} props.children
 * @returns {import('react').JSX.Element}
 */
export function AppProvider({ children }) {
  const [user, setUser] = useState(INITIAL_USER)
  const [steamStatus, setSteamStatus] = useState(INITIAL_STEAM_STATUS)

  /**
   * Simula el inicio de sesión: no valida credenciales.
   * @param {string} email
   */
  const login = (email) => {
    setUser((prev) => ({
      ...prev,
      email,
      username: email ? email.split('@')[0] : prev.username,
      status: 'ONLINE',
    }))
  }

  /**
   * Simula el registro: reemplaza el usuario actual.
   * @param {{username?: string, email?: string}} data
   */
  const register = ({ username, email }) => {
    setUser({
      username: username?.trim() || INITIAL_USER.username,
      email: email?.trim() || INITIAL_USER.email,
      status: 'ONLINE',
    })
  }

  /** Marca la cuenta de Steam como vinculada. */
  const linkSteam = () => {
    setSteamStatus('linked')
  }

  /** Restablece usuario y estado de Steam a sus valores iniciales. */
  const logout = () => {
    setUser(INITIAL_USER)
    setSteamStatus(INITIAL_STEAM_STATUS)
  }

  return (
    <AppContext.Provider
      value={{
        user,
        steamStatus,
        login,
        register,
        linkSteam,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}