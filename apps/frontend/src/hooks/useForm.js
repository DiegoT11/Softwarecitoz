import { useState, useCallback } from 'react'

/**
 * Hook reutilizable para manejar formularios y sus validaciones.
 *
 * @template T
 * @param {T} initialValues - Valores iniciales del formulario.
 * @param {(values: T) => Record<string, string>} [validate]
 *   Función que devuelve los errores encontrados.
 */
export function useForm(initialValues, validate = () => ({})) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})

  /**
   * Actualiza el valor de un campo y limpia su error.
   *
   * @param {keyof T} field - Nombre del campo.
   * @param {string} value - Nuevo valor.
   */
  const handleChange = useCallback((field, value) => {
    setValues((previous) => ({
      ...previous,
      [field]: value,
    }))

    setErrors((previous) => ({
      ...previous,
      [field]: '',
    }))
  }, [])

  /**
   * Valida el formulario y ejecuta el envío si es válido.
   *
   * @param {(values: T) => void|Promise<void>} onSubmit
   */
  const handleSubmit = useCallback((onSubmit) => {
    return async (event) => {
      event.preventDefault()

      const validationErrors = validate(values)
      setErrors(validationErrors)

      const hasErrors = Object.values(validationErrors).some(Boolean)

      if (hasErrors) return

      await onSubmit(values)
    }
  }, [values, validate])

  /** Restaura los valores iniciales y limpia los errores. */
  const resetForm = useCallback(() => {
    setValues(initialValues)
    setErrors({})
  }, [initialValues])

  return {
    values,
    errors,
    handleChange,
    handleSubmit,
    resetForm,
  }
}
