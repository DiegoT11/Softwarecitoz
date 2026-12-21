import { useState, useId } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useForm } from '../hooks/useForm'
import Input from '../components/ui/Input'
import ChamferButton from '../components/ui/ChamferButton'
import PasswordChecklist from '../components/ui/PasswordChecklist'
import { isPasswordValid } from '../utils/passwordValidation'
import {
  isValidEmail,
  isValidUsername,
} from '../utils/validators'

/**
 * @typedef {Object} FieldState
 * @property {'default'|'error'|'warning'|'success'} status
 * @property {string} message
 */

/** Nombres considerados ocupados (hasta integrar el backend). */
const RESERVED_USERNAMES = ['admin', 'ocupado', 'taken', 'root']

/** Expresión regular para validar el formato del correo. */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Valores iniciales del formulario. */
const INITIAL_VALUES = {
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
}


/**
 * Valida todos los campos del registro.
 *
 * @param {typeof INITIAL_VALUES} values
 * @returns {Record<string, string>}
 */
function validateSignUp(values) {
  const errors = {}
  const username = values.username.trim()
  const email = values.email.trim()

  if (!username) {
    errors.username = 'Nombre de jugador requerido.'
  } else if (RESERVED_USERNAMES.includes(username.toLowerCase())) {
    errors.username = 'Nombre ocupado.'
  } else if (!isValidUsername(username)) {
  errors.username = 'Mínimo 3 caracteres.'
}

  if (!email) {
    errors.email = 'Correo electrónico requerido.'
  } else if (!isValidEmail(email)) {
    errors.email = 'Formato de correo no válido.'
  }

  if (!values.password) {
    errors.password = 'Contraseña requerida.'
  } else if (!isPasswordValid(values.password)) {
    errors.password = 'La contraseña no cumple los requisitos.'
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = 'Debes repetir tu contraseña.'
  } else if (
    values.confirmPassword !== values.password ||
    !isPasswordValid(values.password)
  ) {
    errors.confirmPassword = 'Las contraseñas no coinciden.'
  }

  return errors
}

/**
 * Pantalla de registro con validación.
 * Los errores de campos vacíos o cortos se muestran tras el primer envío.
 *
 * @returns {import('react').JSX.Element}
 */
export default function SignUp() {
  const navigate = useNavigate()
  const { register } = useAuth()

  const usernameId = useId()
  const emailId = useId()
  const passwordId = useId()
  const confirmPasswordId = useId()

  const {
    values,
    handleChange,
    handleSubmit,
  } = useForm(INITIAL_VALUES, validateSignUp)

  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false)

  const { username, email, password, confirmPassword } = values

  /** @returns {FieldState} Estado visual del nombre de jugador. */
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

    if (isValidUsername(trimmed)) {
      return { status: 'success', message: 'Nombre disponible.' }
    }

    return hasAttemptedSubmit
      ? { status: 'error', message: 'Mínimo 3 caracteres.' }
      : { status: 'default', message: '' }
  }

  /** @returns {FieldState} Estado visual del correo. */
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

  const passwordIsValid = isPasswordValid(password)

  /** @returns {FieldState} Estado visual de la contraseña. */
  const getPasswordState = () => {
    if (!password) {
      return hasAttemptedSubmit
        ? { status: 'error', message: 'Contraseña requerida.' }
        : { status: 'default', message: '' }
    }

    if (passwordIsValid) {
      return { status: 'success', message: '' }
    }

    return { status: 'warning', message: '' }
  }

  /** @returns {FieldState} Estado visual de la confirmación. */
  const getConfirmPasswordState = () => {
    if (!confirmPassword) {
      return hasAttemptedSubmit
        ? { status: 'error', message: 'Debes repetir tu contraseña.' }
        : { status: 'default', message: '' }
    }

    if (confirmPassword === password && passwordIsValid) {
      return { status: 'success', message: '' }
    }

    return { status: 'error', message: 'Las contraseñas no coinciden.' }
  }

  const usernameState = getUsernameState()
  const emailState = getEmailState()
  const passwordState = getPasswordState()
  const confirmState = getConfirmPasswordState()

  /**
   * Registra al usuario si todas las validaciones son correctas.
   */
  const onSubmit = async ({ username, email }) => {
    const success = await register({
      username: username.trim(),
      email: email.trim(),
    })

    if (success) {
      navigate('/steam-link')
    }
  }

  const submitForm = handleSubmit(onSubmit)

  /**
   * Marca el primer intento y ejecuta las validaciones del hook.
   */
  const handleFormSubmit = (event) => {
    setHasAttemptedSubmit(true)
    return submitForm(event)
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
      <form onSubmit={handleFormSubmit} noValidate className="space-y-4">
        <Input
          id={usernameId}
          label="Nombre de jugador"
          type="text"
          value={username}
          onChange={(e) => handleChange('username', e.target.value)}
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
          onChange={(e) => handleChange('email', e.target.value)}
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
            onChange={(e) => handleChange('password', e.target.value)}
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
          onChange={(e) => handleChange('confirmPassword', e.target.value)}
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
