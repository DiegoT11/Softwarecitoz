import { utcToLocalTime } from './timezone'

/**
 * Convierte minutos de juego a un formato legible.
 *
 * @param {number} minutes - Tiempo total en minutos.
 * @returns {string}
 */
export function formatPlaytime(minutes) {
  if (!Number.isFinite(minutes) || minutes < 0) {
    return '0 min'
  }

  const totalMinutes = Math.floor(minutes)
  const hours = Math.floor(totalMinutes / 60)
  const remainingMinutes = totalMinutes % 60

  if (hours === 0) {
    return `${remainingMinutes} min`
  }

  if (remainingMinutes === 0) {
    return `${hours} h`
  }

  return `${hours} h ${remainingMinutes} min`
}

/**
 * Convierte un rango horario UTC a la zona horaria del usuario.
 *
 * Cada extremo del rango debe contener una fecha y hora UTC
 * en formato ISO.
 *
 * @param {{ start: string, end: string }} utcRange
 * @param {string} viewerTimeZone - Zona horaria IANA.
 * @returns {string}
 */
export function formatSchedule(utcRange, viewerTimeZone) {
  if (
    !utcRange ||
    typeof utcRange.start !== 'string' ||
    typeof utcRange.end !== 'string'
  ) {
    return 'Horario no disponible'
  }

  try {
    const start = utcToLocalTime(utcRange.start, viewerTimeZone)
    const end = utcToLocalTime(utcRange.end, viewerTimeZone)

    const formatTime = ({ hour, minute }) =>
      `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`

    return `${formatTime(start)} - ${formatTime(end)}`
  } catch {
    return 'Horario no disponible'
  }
}

/**
 * Recorta un texto cuando supera la longitud máxima.
 *
 * @param {string} text - Texto original.
 * @param {number} maxLength - Longitud máxima incluyendo puntos suspensivos.
 * @returns {string}
 */
export function truncateText(text, maxLength) {
  if (typeof text !== 'string') return ''

  if (!Number.isInteger(maxLength) || maxLength < 0) {
    return text
  }

  if (text.length <= maxLength) {
    return text
  }

  if (maxLength <= 3) {
    return '.'.repeat(maxLength)
  }

  return `${text.slice(0, maxLength - 3)}...`
}
