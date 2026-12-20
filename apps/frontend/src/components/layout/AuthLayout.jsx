import chaosLogo from '../../assets/chaos-logo.svg'
import bandaSuperiorVioleta from '../../assets/banda-superior-violeta.svg'
import bandaDerecha from '../../assets/banda-derecha.svg'
import contornoExteriorDerecho from '../../assets/contorno-exterior-derecho.svg'

/**
 * Layout principal de las pantallas de autenticación.
 * Despliega la retícula geométrica, bandas decorativas y la columna del formulario.
 *
 * @example
 * <AuthLayout>
 *   <LoginForm />
 * </AuthLayout>
 *
 * @param {Object} props
 * @param {import('react').ReactNode} props.children - Formulario o tarjeta mostrada en la columna principal.
 * @returns {import('react').JSX.Element}
 */
export default function AuthLayout({ children }) {
  return (
    <div className="relative w-full min-h-screen bg-(--neutral-300) text-(--purple-600) overflow-x-hidden">
      <div className="relative w-full min-h-screen lg:h-256 overflow-hidden">
        {/* Bandas decorativas */}
        <img
          src={bandaSuperiorVioleta}
          alt=""
          aria-hidden="true"
          className="absolute left-20 top-14 w-[281px] h-45.5 pointer-events-none select-none z-0"
        />

        <img
          src={bandaDerecha}
          alt=""
          aria-hidden="true"
          className="absolute right-0 top-0 h-256 w-auto max-w-none pointer-events-none select-none z-6"
        />

        <img
          src={contornoExteriorDerecho}
          alt=""
          aria-hidden="true"
          className="absolute right-0 top-77.5 w-[289px] h-auto pointer-events-none select-none z-7"
        />

        {/* Chaflán diagonal superior izquierdo */}
        <svg
          className="absolute left-0 top-6 w-8 h-[33px] pointer-events-none z-5"
          viewBox="0 0 32 33"
          fill="none"
          aria-hidden="true"
        >
          <line
            x1="0"
            y1="0"
            x2="32"
            y2="32"
            stroke="var(--neutral-500)"
            strokeWidth="1.2"
          />
        </svg>

        {/* Líneas estructurales de la retícula */}
        <div
          className="absolute left-8 right-5 top-14 h-0 border-t border-(--neutral-500) pointer-events-none z-5"
          aria-hidden="true"
        />

        {/* Termina en right-[481px] donde toca la figura azul derecha */}
        <div
          className="absolute left-20 right-[481px] bottom-14 h-0 border-t border-(--neutral-500) pointer-events-none z-5"
          aria-hidden="true"
        />

        <div
          className="absolute left-20 top-14 bottom-0 w-0 border-l border-(--neutral-500) pointer-events-none z-5"
          aria-hidden="true"
        />

        <div
          className="absolute left-[777px] top-27 bottom-14 w-0 border-l border-(--neutral-500) pointer-events-none z-5"
          aria-hidden="true"
        />

        <div
          className="absolute left-209 top-14 bottom-27.5 w-0 border-l border-(--neutral-500) pointer-events-none z-5"
          aria-hidden="true"
        />

        {/* Chaflanes diagonales de la columna central */}
        <svg
          className="absolute left-[726px] top-14 w-13 h-[53px] pointer-events-none z-5"
          viewBox="0 0 52 53"
          fill="none"
          aria-hidden="true"
        >
          <line
            x1="0"
            y1="0"
            x2="51"
            y2="52"
            stroke="var(--neutral-500)"
            strokeWidth="1.2"
          />
        </svg>

        <svg
          className="absolute left-209 bottom-14 w-[53px] h-13.5 pointer-events-none z-5"
          viewBox="0 0 53 54"
          fill="none"
          aria-hidden="true"
        >
          <line
            x1="0"
            y1="0"
            x2="52"
            y2="53"
            stroke="var(--neutral-500)"
            strokeWidth="1.2"
          />
        </svg>

        {/* Marco punteado */}
        <div
          className="absolute left-20 top-160 w-[275px] h-40 border border-dashed border-(--blue-600) pointer-events-none z-5"
          style={{ borderWidth: '1.5px', borderDasharray: '4 4' }}
          aria-hidden="true"
        />

        {/* Circuito geométrico inferior izquierdo */}
        <svg
          className="absolute left-20 bottom-14 pointer-events-none z-5"
          style={{ width: '697px', height: '215px' }}
          viewBox="0 0 697 215"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M475 152 L475 34 L506 2 L697 2"
            stroke="var(--neutral-500)"
            strokeWidth="1.2"
            fill="none"
          />

          <line
            x1="0"
            y1="152"
            x2="697"
            y2="152"
            stroke="var(--neutral-500)"
            strokeWidth="1.2"
          />

          <line
            x1="0"
            y1="184"
            x2="132"
            y2="184"
            stroke="var(--neutral-500)"
            strokeWidth="1.2"
          />
          <line
            x1="565"
            y1="184"
            x2="697"
            y2="184"
            stroke="var(--neutral-500)"
            strokeWidth="1.2"
          />

          {[96, 108, 120, 132].map((x) => (
            <line
              key={`l-${x}`}
              x1={x}
              y1="152"
              x2={x}
              y2="215"
              stroke="var(--neutral-500)"
              strokeWidth="1.2"
            />
          ))}

          {[565, 577, 589, 601].map((x) => (
            <line
              key={`r-${x}`}
              x1={x}
              y1="152"
              x2={x}
              y2="215"
              stroke="var(--neutral-500)"
              strokeWidth="1.2"
            />
          ))}
        </svg>

        {/* Capa de contenido principal */}
        <div className="w-full h-256 px-20 py-14 relative z-10">
          <div className="absolute left-55 top-[235px]">
            <img
              src={chaosLogo}
              alt="CHAOS"
              className="w-95 xl:w-103 h-auto select-none"
            />
          </div>

          <div className="absolute left-[255px] top-[445px] max-w-90">
            <h1 className="font-heading text-[2rem] xl:text-4xl leading-[1.15] text-(--magenta-500)">
              Tu próxima gran partida comienza aquí.
            </h1>
          </div>

          <div className="absolute left-20 top-160 w-[275px] h-40 flex items-center justify-center p-6 text-center">
            <h2 className="font-heading text-[15px] xl:text-base leading-[1.4] text-(--purple-600)">
              El caos es mejor cuando
              <br />
              se juega en equipo.
            </h2>
          </div>

          <main className="absolute left-209 right-35 top-14 bottom-14 flex items-center justify-center">
            <div className="w-full max-w-110 px-6">{children}</div>
          </main>
        </div>
      </div>
    </div>
  )
}