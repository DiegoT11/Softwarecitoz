/**
 * Evalúa las reglas de seguridad de una contraseña.
 *
 * @param {string} password - Contraseña que se desea evaluar.
 * @returns {{
 *   minLength: boolean,
 *   hasUpperCase: boolean,
 *   hasNumber: boolean,
 *   hasSpecialChar: boolean
 * }}
 */
export function checkPasswordRules(password = '') {
  return {
    minLength: password.length >= 8,
    hasUpperCase: /[A-ZÁÉÍÓÚÜÑ]/.test(password),
    hasNumber: /[0-9]/.test(password),
    hasSpecialChar: /[^A-Za-z0-9\s]/.test(password),
  }
}

/**
 * Comprueba si una contraseña cumple todas las reglas.
 *
 * @param {string} password - Contraseña que se desea validar.
 * @returns {boolean}
 */
export function isPasswordValid(password = '') {
  const rules = checkPasswordRules(password)

  return Object.values(rules).every(Boolean)
}
