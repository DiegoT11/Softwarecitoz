/**
 * @file Utilidades para persistir datos en localStorage.
 *
 * Centraliza el almacenamiento del token y otros datos de la aplicación.
 * Actualmente se utiliza con datos simulados; no representa una sesión real
 * autenticada por el backend.
 */

const TOKEN_KEY = 'chaos_auth_token'

/**
 * Obtiene el almacenamiento local de forma segura.
 * Evita errores si localStorage no está disponible.
 *
 * @returns {Storage|null}
 */
function getStorage() {
  try {
    if (typeof window === 'undefined') {
      return null
    }

    return window.localStorage
  } catch {
    return null
  }
}

/**
 * Recupera un elemento y convierte su contenido de JSON a JavaScript.
 *
 * @param {string} key
 * @returns {any|null} El valor almacenado o null si no existe o hay un error.
 */
export function getItem(key) {
  try {
    const storage = getStorage()

    if (!storage) return null

    const value = storage.getItem(key)

    if (value === null) return null

    return JSON.parse(value)
  } catch {
    return null
  }
}

/**
 * Convierte un valor a JSON y lo almacena.
 *
 * @param {string} key
 * @param {any} value
 * @returns {boolean} Indica si se pudo almacenar.
 */
export function setItem(key, value) {
  try {
    const storage = getStorage()

    if (!storage) return false

    const serializedValue = JSON.stringify(value)

    if (serializedValue === undefined) return false

    storage.setItem(key, serializedValue)

    return true
  } catch {
    return false
  }
}

/**
 * Elimina un elemento del almacenamiento local.
 *
 * @param {string} key
 * @returns {boolean} Indica si se pudo eliminar.
 */
export function removeItem(key) {
  try {
    const storage = getStorage()

    if (!storage) return false

    storage.removeItem(key)

    return true
  } catch {
    return false
  }
}

/** Recupera el token de sesión simulado. */
export function getToken() {
  return getItem(TOKEN_KEY)
}

/**
 * Guarda el token de sesión simulado.
 *
 * @param {string} token
 * @returns {boolean}
 */
export function setToken(token) {
  return setItem(TOKEN_KEY, token)
}

/** Elimina el token de sesión simulado. */
export function removeToken() {
  return removeItem(TOKEN_KEY)
}
