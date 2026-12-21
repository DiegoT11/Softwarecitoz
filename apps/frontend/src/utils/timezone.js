/**
 * Obtiene la zona horaria IANA configurada en el navegador.
 *
 * @returns {string} Ej. "America/Mexico_City".
 */
export function getUserTimeZone() {
  return Intl.DateTimeFormat().resolvedOptions().timeZone
}

/**
 * Obtiene las partes de una fecha UTC expresadas en una zona horaria.
 *
 * @param {Date} date
 * @param {string} timeZone
 * @returns {{ year: number, month: number, day: number, hour: number, minute: number }}
 */
function getDateParts(date, timeZone) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date)

  const getPart = (type) =>
    Number(parts.find((part) => part.type === type).value)

  return {
    year: getPart('year'),
    month: getPart('month'),
    day: getPart('day'),
    hour: getPart('hour'),
    minute: getPart('minute'),
  }
}

/**
 * Convierte una fecha y hora local a un instante UTC.
 *
 * Si la hora local no existe por un cambio de horario,
 * lanza un error. Si ocurre dos veces, elige la primera.
 *
 * @param {string} date - Fecha local en formato YYYY-MM-DD.
 * @param {number} hour - Hora local (0-23).
 * @param {number} minute - Minutos (0-59).
 * @param {string} timeZone - Zona horaria IANA.
 * @returns {string} Fecha y hora UTC en formato ISO.
 */
export function localTimeToUTC(date, hour, minute, timeZone) {
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    !Number.isInteger(hour) || hour < 0 || hour > 23 ||
    !Number.isInteger(minute) || minute < 0 || minute > 59
  ) {
    throw new RangeError('La fecha o la hora no son válidas.')
  }

  const [year, month, day] = date.split('-').map(Number)
  const localTimestamp = Date.UTC(year, month - 1, day, hour, minute)

  const validationDate = new Date(localTimestamp)

  if (
    validationDate.getUTCFullYear() !== year ||
    validationDate.getUTCMonth() !== month - 1 ||
    validationDate.getUTCDate() !== day
  ) {
    throw new RangeError('La fecha no existe.')
  }

  const offsets = new Set()

  // Busca las diferencias UTC posibles alrededor de la fecha.
  for (let hours = -36; hours <= 36; hours += 6) {
    const reference = new Date(localTimestamp + hours * 60 * 60 * 1000)
    const localParts = getDateParts(reference, timeZone)

    const representedAsUTC = Date.UTC(
      localParts.year,
      localParts.month - 1,
      localParts.day,
      localParts.hour,
      localParts.minute
    )

    offsets.add(representedAsUTC - reference.getTime())
  }

  const candidates = []

  for (const offset of offsets) {
    const candidate = new Date(localTimestamp - offset)

    const localParts = getDateParts(candidate, timeZone)

    if (
      localParts.year === year &&
      localParts.month === month &&
      localParts.day === day &&
      localParts.hour === hour &&
      localParts.minute === minute
    ) {
      candidates.push(candidate)
    }
  }

  if (candidates.length === 0) {
    throw new RangeError(
      'La hora local no existe debido a un cambio de horario.'
    )
  }

  // Si la hora ocurre dos veces, selecciona la primera.
  candidates.sort((a, b) => a.getTime() - b.getTime())

  return candidates[0].toISOString()
}

/**
 * Convierte una fecha y hora UTC a una zona horaria local.
 *
 * @param {string} utcDateTime - Fecha UTC en formato ISO.
 * @param {string} targetTimeZone - Zona horaria IANA de destino.
 * @returns {{ date: string, hour: number, minute: number }}
 */
export function utcToLocalTime(utcDateTime, targetTimeZone) {
  const date = new Date(utcDateTime)

  if (Number.isNaN(date.getTime())) {
    throw new RangeError('La fecha UTC no es válida.')
  }

  const parts = getDateParts(date, targetTimeZone)

  return {
    date: [
      parts.year,
      String(parts.month).padStart(2, '0'),
      String(parts.day).padStart(2, '0'),
    ].join('-'),
    hour: parts.hour,
    minute: parts.minute,
  }
}
