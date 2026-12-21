/**
 * Comprueba si un correo tiene un formato válido.
 *
 * @param {string} email
 * @returns {boolean}
 */
export function isValidEmail(email) {
  if (typeof email !== 'string') return false

  const normalizedEmail = email.trim()

  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)
}

/**
 * Comprueba si un nombre de jugador es válido.
 *
 * Requisitos:
 * - No estar vacío.
 * - Tener al menos 3 caracteres.
 *
 * @param {string} username
 * @returns {boolean}
 */
export function isValidUsername(username) {
  if (typeof username !== 'string') return false

  const normalizedUsername = username.trim()

  return normalizedUsername.length >= 3
}

/**
 * Comprueba si una URL corresponde a un perfil de Steam.
 *
 * Acepta perfiles mediante:
 * - steamcommunity.com/profiles/ID
 * - steamcommunity.com/id/USERNAME
 *
 * @param {string} url
 * @returns {boolean}
 */
export function isValidSteamUrl(url) {
  if (typeof url !== 'string') return false

  try {
    const parsedUrl = new URL(url.trim())

    const validDomain =
      parsedUrl.hostname === 'steamcommunity.com' ||
      parsedUrl.hostname === 'www.steamcommunity.com'

    if (!validDomain || parsedUrl.protocol !== 'https:') {
      return false
    }

    return /^\/(profiles\/[0-9]{17}|id\/[A-Za-z0-9_-]+)\/?$/.test(
      parsedUrl.pathname
    )
  } catch {
    return false
  }
}
