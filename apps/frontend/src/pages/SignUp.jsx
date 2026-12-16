import { useState, useId } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Input from '../components/ui/Input'
import ChamferButton from '../components/ui/ChamferButton'
import PasswordChecklist from '../components/ui/PasswordChecklist'

/**
 * @typedef {Object} FieldState
 * @property {'default'|'error'|'warning'|'success'} status
 * @property {string} message
 */

/** Nombres considerados ocupados (hasta integrar el backend). */
const RESERVED_USERNAMES = ['admin', 'ocupado', 'taken', 'root']

/** Expresión regular para validar el formato `usuario@dominio.ext`. */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Pantalla de registro con validación.
 * Los errores de campo vacío o corto solo se muestran tras el primer intento de envío.
 * Un registro válido guarda la sesión en el contexto y navega a `/steam-link`.
 *
 * @example
 * <Route path="/signup" element={<SignUp />} />
 *
 * @returns {import('react').JSX.Element}
 */
export default function SignUp() {
  const navigate = useNavigate()
  const { register } = useApp()
  const usernameId = useId()
  const emailId = useId()
  const passwordId = useId()
  const confirmPasswordId = useId()

  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false)

  /** @returns {FieldState} Requiere al menos 3 caracteres y no estar en `RESERVED_USERNAMES`. */
  const getUsernameState = () => {
    const trimmed = username.trim()
    if (!trimmed) {
      return hasAttemptedSubmit
        ? { status: 'error', message: 'Nombre de jugador requerido.' }
        : { status: 'default', message: '' }
    }
    if (RESERVED_USERNAMES.includes(trimmed.toLowerCase())) {
      return { status: 'error', message: 'Nombre ocupado.' }
    }
    if (trimmed.length >= 3) {
      return { status: 'success', message: 'Nombre disponible.' }
    }
    return hasAttemptedSubmit
      ? { status: 'error', message: 'Mínimo 3 caracteres.' }
      : { status: 'default', message: '' }
  }

  /** @returns {FieldState} Valida solo el formato `algo@dominio.ext`. */
  const getEmailState = () => {
    if (!email.trim()) {
      return hasAttemptedSubmit
        ? { status: 'error', message: 'Correo electrónico requerido.' }
        : { status: 'default', message: '' }
    }
    if (EMAIL_REGEX.test(email.trim())) {
      return { status: 'success', message: 'Formato de correo válido.' }
    }
    return { status: 'error', message: 'Formato de correo no válido.' }
  }

  /** Mismos requisitos que evalúa `PasswordChecklist`. */
  const isPasswordValid =
    password.length >= 8 &&
    /[A-ZÁÉÍÓÚÜÑ]/.test(password) &&
    /[0-9]/.test(password) &&
    /[^A-Za-z0-9\s]/.test(password)

  /** @returns {FieldState} `warning` mientras no cumple todos los requisitos. */
  const getPasswordState = () => {
    if (!password) {
      return hasAttemptedSubmit
        ? { status: 'error', message: 'Contraseña requerida.' }
        : { status: 'default', message: '' }
    }
    if (isPasswordValid) {
      return { status: 'success', message: '' }
    }
    return { status: 'warning', message: '' }
  }

  /** @returns {FieldState} Éxito solo si coincide con la contraseña y esta es válida. */
  const getConfirmPasswordState = () => {
    if (!confirmPassword) {
      return hasAttemptedSubmit
        ? { status: 'error', message: 'Debes repetir tu contraseña.' }
        : { status: 'default', message: '' }
    }
    if (confirmPassword === password && isPasswordValid) {
      return { status: 'success', message: '' }
    }
    return { status: 'error', message: 'Las contraseñas no coinciden.' }
  }

  const usernameState = getUsernameState()
  const emailState = getEmailState()
  const passwordState = getPasswordState()
  const confirmState = getConfirmPasswordState()

  /**
   * Registra al usuario solo si los cuatro campos están en estado `success`.
   *
   * @param {import('react').SubmitEvent<HTMLFormElement>} e
   */
  const handleSubmit = (e) => {
    e.preventDefault()
    setHasAttemptedSubmit(true)

    const canSubmit =
      usernameState.status === 'success' &&
      emailState.status === 'success' &&
      passwordState.status === 'success' &&
      confirmState.status === 'success'

    if (canSubmit) {
      register({ username: username.trim(), email: email.trim() })
      navigate('/steam-link')
    }
  }

  return (
    <div className="w-full">
      {/* Encabezado de registro */}
      <div className="mb-6">
        <h2 className="font-heading text-2xl text-(--purple-600) leading-tight">
          Crea tu cuenta
        </h2>
        <p className="text-(--neutral-600) text-[15px] mt-1.5">
          Tu próximo equipo te espera.
        </p>
      </div>

      {/* Formulario de registro */}
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Input
          id={usernameId}
          label="Nombre de jugador"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Ej: LaEminencia"
          status={usernameState.status}
          message={usernameState.message}
          autoComplete="username"
          required
        />

        <Input
          id={emailId}
          label="Correo electrónico"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="tu@correo.com"
          status={emailState.status}
          message={emailState.message}
          autoComplete="email"
          required
        />

        <div>
          <Input
            id={passwordId}
            label="Contraseña"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••••••"
            status={passwordState.status}
            autoComplete="new-password"
            required
          />
          <PasswordChecklist password={password} />
        </div>

        <Input
          id={confirmPasswordId}
          label="Repite tu contraseña"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="••••••••••••"
          status={confirmState.status}
          message={confirmState.message}
          autoComplete="new-password"
          required
        />

        <div className="pt-3">
          <ChamferButton variant="primary" type="submit" fullWidth>
            Crear cuenta
          </ChamferButton>
        </div>
      </form>

      {/* Enlace hacia inicio de sesión */}
      <div className="mt-6 pt-4 flex items-center justify-between text-[13px] border-t border-(--neutral-400)/40">
        <span className="text-(--neutral-600)">¿Ya tienes una cuenta?</span>
        <Link
          to="/signin"
          className="text-(--purple-600) font-medium hover:text-(--blue-400) transition-colors"
        >
          Inicia sesión
        </Link>
      </div>
    </div>
  )
}