# Frontend


## Stack

| Área                     | Tecnología    |
|--------------------------|---------------|
| **Librería de UI**       | React         |
| **Herramienta de Build** | Vite          |
| **Estilos**              | Tailwind CSS  |
| **Estado global**        | React Context |
| **Enrutamiento**         | React Router  |

## Rutas principales

Estas rutas aún no se encuentran completamente implementadas. Se coloca
un supuesto.

| Ruta | Vista | Requiere Auth |
|----|----|----|
| `/` | Landing page (Inicio) | No |
| `/login` | Inicio de sesión y vinculación OAuth (Steam OpenID) | No |
| `/app/dashboard` | Pantalla principal (Tarjetas de perfiles sugeridos/Matches) | Sí |
| `/app/profile` | Perfil del usuario, horarios y biblioteca de Steam/Juegos de mesa | Sí |
| `/app/chat` | Mensajería con usuarios vinculados | Sí |

## Estado global

Ubicado en el directorio del frontend (`apps/web`):

## Build

\`\`\`bash \# 1. Instalar dependencias npm install

# 2. Levantar servidor de desarrollo

npm run dev

# 3. Compilar para producción

npm run build
