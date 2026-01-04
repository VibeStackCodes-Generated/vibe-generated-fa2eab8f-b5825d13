import { useState, useCallback } from 'react'

/**
 * useForm Hook
 *
 * A custom hook for managing form state and validation.
 *
 * @template T - The shape of the form data
 * @param initialValues - The initial form values
 * @param onSubmit - Callback function when form is submitted
 */
export function useForm<T extends Record<string, any>>(
  initialValues: T,
  onSubmit?: (values: T) => void | Promise<void>
) {
  const [values, setValues] = useState<T>(initialValues)
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({})
  const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { name, value, type } = e.target
      const checked = type === 'checkbox' ? (e.target as HTMLInputElement).checked : undefined

      setValues((prev) => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value,
      }))
    },
    []
  )

  const handleBlur = useCallback(
    (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { name } = e.target

      setTouched((prev) => ({
        ...prev,
        [name]: true,
      }))
    },
    []
  )

  const setFieldValue = useCallback((field: keyof T, value: any) => {
    setValues((prev) => ({
      ...prev,
      [field]: value,
    }))
  }, [])

  const setFieldError = useCallback((field: keyof T, error: string) => {
    setErrors((prev) => ({
      ...prev,
      [field]: error,
    }))
  }, [])

  const setFieldTouched = useCallback((field: keyof T, isTouched: boolean) => {
    setTouched((prev) => ({
      ...prev,
      [field]: isTouched,
    }))
  }, [])

  const resetForm = useCallback(() => {
    setValues(initialValues)
    setErrors({})
    setTouched({})
    setIsSubmitting(false)
  }, [initialValues])

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault()

      setIsSubmitting(true)
      try {
        if (onSubmit) {
          await onSubmit(values)
        }
      } finally {
        setIsSubmitting(false)
      }
    },
    [values, onSubmit]
  )

  return {
    values,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
    setFieldValue,
    setFieldError,
    setFieldTouched,
    resetForm,
    setValues,
    setErrors,
    setTouched,
  }
}

/**
 * Form validation schema helper
 *
 * @template T - The shape of the form data
 */
export type ValidationSchema<T> = {
  [K in keyof T]?: {
    required?: boolean | string
    minLength?: { value: number; message: string }
    maxLength?: { value: number; message: string }
    pattern?: { value: RegExp; message: string }
    custom?: (value: T[K]) => string | undefined
  }
}

/**
 * Validate form values against a schema
 */
export function validateForm<T extends Record<string, any>>(
  values: T,
  schema: ValidationSchema<T>
): Partial<Record<keyof T, string>> {
  const errors: Partial<Record<keyof T, string>> = {}

  Object.entries(schema).forEach(([field, rules]: [string, any]) => {
    const key = field as keyof T
    const value = values[key]

    if (rules.required) {
      if (!value || (typeof value === 'string' && value.trim() === '')) {
        errors[key] = typeof rules.required === 'string' ? rules.required : `${field} is required`
        return
      }
    }

    if (value && typeof value === 'string') {
      if (rules.minLength && value.length < rules.minLength.value) {
        errors[key] = rules.minLength.message
        return
      }

      if (rules.maxLength && value.length > rules.maxLength.value) {
        errors[key] = rules.maxLength.message
        return
      }

      if (rules.pattern && !rules.pattern.value.test(value)) {
        errors[key] = rules.pattern.message
        return
      }
    }

    if (rules.custom) {
      const customError = rules.custom(value)
      if (customError) {
        errors[key] = customError
      }
    }
  })

  return errors
}
