import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { useApp } from '../context/AppContext'
import Input from '../components/ui/Input'
import ChamferButton from '../components/ui/ChamferButton'

/**
 * Pantalla de inicio de sesión con correo y contraseña.
 * Tras validar las credenciales, inicia sesión en el contexto y navega a `/steam-link`.
 *
 * @example
 * <Route path="/signin" element={<SignIn />} />
 *
 * @returns {import('react').JSX.Element}
 */
export default function SignIn() {
  const navigate = useNavigate()
  const { login } = useApp()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [hasError, setHasError] = useState(false)

  /**
   * Valida las credenciales y, si son válidas, inicia sesión.
   * MOCK: la validación es local hasta integrar la autenticación con el backend.
   *
   * @param {import('react').SubmitEvent<HTMLFormElement>} e
   */
  const handleSubmit = (e) => {
    e.preventDefault()

    const isSimulatedInvalid =
      !email.trim() ||
      !password.trim() ||
      email === 'ejemplo@gmail.com' ||
      !email.includes('@') ||
      password.length < 6

    if (isSimulatedInvalid) {
      setHasError(true)
      return
    }

    setHasError(false)
    login(email)
    navigate('/steam-link')
  }

  /** Actualiza el correo y limpia el error de credenciales. */
  const handleEmailChange = (e) => {
    setEmail(e.target.value)
    if (hasError) setHasError(false)
  }

  /** Actualiza la contraseña y limpia el error de credenciales. */
  const handlePasswordChange = (e) => {
    setPassword(e.target.value)
    if (hasError) setHasError(false)
  }

  return (
    <div className="w-full">
      {/* Encabezado de bienvenida */}
      <div className="mb-8">
        <h2 className="font-heading text-2xl text-(--purple-600) leading-tight">
          Vuelve a conectar con tu squad.
        </h2>
        <p className="text-(--neutral-600) text-[15px] mt-2">
          Inicia sesión para continuar tu exploración.
        </p>
      </div>

      {/* Formulario de acceso */}
      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <Input
          id="signin-email"
          label="Correo electrónico"
          type="email"
          value={email}
          onChange={handleEmailChange}
          placeholder="tu@correo.com"
          status={hasError ? 'error' : 'default'}
          message={hasError ? 'Correo o contraseña incorrectos' : ''}
          autoComplete="email"
          required
        />

        <Input
          id="signin-password"
          label="Contraseña"
          type="password"
          value={password}
          onChange={handlePasswordChange}
          placeholder="••••••••••••"
          status={hasError ? 'error' : 'default'}
          autoComplete="current-password"
          required
        />

        <div className="pt-2">
          <ChamferButton variant="primary" type="submit" fullWidth>
            Iniciar sesión
          </ChamferButton>
        </div>
      </form>

      {/* Enlace hacia registro */}
      <div className="mt-8 pt-4 flex items-center justify-between text-[13px] border-t border-(--neutral-400)/40">
        <span className="text-(--neutral-600)">¿Primera vez aquí?</span>
        <Link
          to="/signup"
          className="inline-flex items-center gap-1.5 text-(--purple-600) font-medium hover:text-(--blue-400) transition-colors"
        >
          Crear una cuenta
          <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}