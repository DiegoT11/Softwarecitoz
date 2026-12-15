/**
 * @file Datos simulados de jugadores sugeridos para la vista Descubrir.
 * MOCK: Reemplazar por la respuesta de la API de matches al conectar el backend.
 */

/**
 * @typedef {Object} Player
 * @property {string} id - Identificador único del jugador.
 * @property {string} name - Nombre de usuario mostrado en la tarjeta.
 * @property {string} status - Estado actual de conexión.
 * @property {number} compatibility - Porcentaje de afinidad.
 * @property {string[]} games - Lista de videojuegos destacados.
 * @property {string} mainGame - Videojuego principal del perfil.
 * @property {string} mode - Modo de juego preferido.
 * @property {string} region - Región de servidor.
 * @property {string} language - Idioma principal del jugador.
 * @property {number} hours - Horas acumuladas en `mainGame`.
 * @property {string} hoursContext - Etiqueta debajo de las horas.
 * @property {string} sharedGamesCount - Texto del contador de juegos en común.
 * @property {string} sharedGamesContext - Etiqueta de juegos compartidos.
 * @property {string} languageRegion - Resumen corto de idioma y región.
 * @property {string} languageContext - Preferencia de comunicación.
 * @property {string} schedule - Rango horario habitualmente activo.
 * @property {boolean} availableToday - Indica si está disponible para jugar hoy.
 */

/**
 * Lista de jugadores para pruebas de interfaz y filtrado local.
 * @type {Player[]}
 */
export const PLAYERS = [
  {
    id: 'vectorfox',
    name: 'VectorFox',
    status: 'Disponible esta noche',
    compatibility: 96,
    games: ['Fortnite', "Don't Starve Together", 'Helldivers 2'],
    mainGame: 'Fortnite',
    mode: 'Cooperativo',
    region: 'NA',
    language: 'Español',
    hours: 428,
    hoursContext: 'en Fortnite',
    sharedGamesCount: '3 juegos',
    sharedGamesContext: 'en común contigo',
    languageRegion: 'ES / NA',
    languageContext: 'voz - cooperativo',
    schedule: 'Horario: 20:00 - 00:00',
    availableToday: true,
  },
  {
    id: 'lunabyte',
    name: 'LunaByte',
    status: 'Disponible esta noche',
    compatibility: 94,
    games: ['Fortnite', "Don't Starve Together", 'Helldivers 2'],
    mainGame: 'Fortnite',
    mode: 'Casual',
    region: 'NA',
    language: 'Español',
    hours: 356,
    hoursContext: 'en Fortnite',
    sharedGamesCount: '3 juegos',
    sharedGamesContext: 'en común contigo',
    languageRegion: 'ES / NA',
    languageContext: 'voz - cooperativo',
    schedule: 'Horario: 20:00 - 00:00',
    availableToday: true,
  },
  {
    id: 'echopilot',
    name: 'EchoPilot',
    status: 'Disponible esta noche',
    compatibility: 91,
    games: ['Fortnite', "Don't Starve Together"],
    mainGame: 'Fortnite',
    mode: 'Casual',
    region: 'NA',
    language: 'Español',
    hours: 215,
    hoursContext: 'en Fortnite',
    sharedGamesCount: '2 juegos',
    sharedGamesContext: 'en común contigo',
    languageRegion: 'ES / NA',
    languageContext: 'voz - cooperativo',
    schedule: 'Horario: 20:00 - 00:00',
    availableToday: true,
  },
  {
    id: 'kobalt',
    name: 'Kobalt',
    status: 'Disponible esta noche',
    compatibility: 89,
    games: ['Fortnite', "Don't Starve Together"],
    mainGame: 'Fortnite',
    mode: 'Competitivo',
    region: 'NA',
    language: 'Español',
    hours: 184,
    hoursContext: 'en Fortnite',
    sharedGamesCount: '2 juegos',
    sharedGamesContext: 'en común contigo',
    languageRegion: 'ES / NA',
    languageContext: 'voz - cooperativo',
    schedule: 'Horario: 20:00 - 00:00',
    availableToday: true,
  },
  {
    id: 'aerostrike',
    name: 'AeroStrike',
    status: 'Disponible esta noche',
    compatibility: 85,
    games: ['Helldivers 2', 'Fortnite'],
    mainGame: 'Helldivers 2',
    mode: 'Cooperativo',
    region: 'EU',
    language: 'Inglés',
    hours: 310,
    hoursContext: 'en Helldivers 2',
    sharedGamesCount: '2 juegos',
    sharedGamesContext: 'en común contigo',
    languageRegion: 'EN / EU',
    languageContext: 'voz - cooperativo',
    schedule: 'Horario: 18:00 - 22:00',
    availableToday: true,
  },
  {
    id: 'pixelnomad',
    name: 'PixelNomad',
    status: 'Desconectado hace 2h',
    compatibility: 78,
    games: ["Don't Starve Together"],
    mainGame: "Don't Starve Together",
    mode: 'Casual',
    region: 'LATAM',
    language: 'Español',
    hours: 142,
    hoursContext: "en Don't Starve",
    sharedGamesCount: '1 juego',
    sharedGamesContext: 'en común contigo',
    languageRegion: 'ES / LATAM',
    languageContext: 'chat de texto',
    schedule: 'Horario: 22:00 - 01:00',
    availableToday: false,
  },
]