import { ShieldCheck, Library, Eye } from 'lucide-react'
import ChamferButton from './ChamferButton'

/**
 * Lista de garantías y requisitos informativos mostrados dentro de la tarjeta.
 * Declarada fuera del componente para evitar recrearla en cada renderizado.
 */
const STEAM_PERMISSIONS = [
  {
    id: 'secure',
    title: 'Inicio de sesión seguro',
    description: 'Steam confirma tu identidad. Chaos nunca recibe tu contraseña.',
    Icon: ShieldCheck,
  },
  {
    id: 'import',
    title: 'Qué importamos',
    description:
      'La biblioteca, tus juegos y horas jugadas se importan mediante la API de Steam.',
    Icon: Library,
  },
  {
    id: 'privacy',
    title: 'Perfil público',
    description:
      'Tu perfil y tus detalles de juego deben ser públicos. Cámbialo en tu configuración de privacidad.',
    Icon: Eye,
  },
]

/**
 * Tarjeta sobre qué datos importamos desde Steam, acompañada del botón de vinculación.
 * El botón se deshabilita automáticamente mientras `isLoading` o `isLinked` sean verdaderos.
 *
 * @example
 * <InfoCard
 *   onLinkSteam={handleSteamAuth}
 *   isLoading={isRedirecting}
 *   isLinked={user.hasSteam}
 * />
 *
 * @param {Object} props
 * @param {function(): void} props.onLinkSteam - Manejador ejecutado al pulsar "Vincular Steam".
 * @param {boolean} [props.isLinked=false] - Indica si la cuenta de Steam ya está vinculada.
 * @param {boolean} [props.isLoading=false] - Indica si está en curso la redirección a Steam.
 * @param {string} [props.className=''] - Clases adicionales para el contenedor externo.
 * @returns {import('react').JSX.Element}
 */
export default function InfoCard({
  onLinkSteam,
  isLinked = false,
  isLoading = false,
  className = '',
}) {
  return (
    /* Contenedor */
    <div className={`chamfer-card w-full max-w-[455px] ${className}`}>
      {/* Interior de la tarjeta */}
      <div className="card-inner p-7 sm:p-8 flex flex-col justify-between min-h-[485px]">
        <div>
          {/* Encabezado principal */}
          <h3 className="font-heading text-xl leading-tight text-(--neutral-200) mb-6">
            Vincula tu cuenta.
            <br />
            Conserva el control.
          </h3>

          {/* Lista de puntos*/}
          <div className="space-y-5">
            {STEAM_PERMISSIONS.map(({ id, title, description, Icon }) => (
              <div key={id} className="flex items-start gap-3.5">
                <div className="flex items-center justify-center h-[21px] shrink-0">
                  <Icon
                    className="w-5 h-5 text-(--success-400)"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </div>

                <div>
                  <h4 className="text-(--neutral-200) text-[15px] font-medium leading-[21px]">
                    {title}
                  </h4>
                  <p className="text-(--neutral-400) text-xs leading-relaxed mt-0.5">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Botón de vinculación con Steam */}
        <div className="mt-8 flex justify-end">
          <div className="w-full sm:w-65">
            <ChamferButton
              variant="steam"
              fullWidth
              disabled={isLinked}
              loading={isLoading}
              loadingText="Redirigiendo..."
              onClick={onLinkSteam}
              className="font-heading text-[13px]"
            >
              {isLinked ? 'Steam Vinculado' : 'Vincular Steam'}
            </ChamferButton>
          </div>
        </div>
      </div>
    </div>
  )
}