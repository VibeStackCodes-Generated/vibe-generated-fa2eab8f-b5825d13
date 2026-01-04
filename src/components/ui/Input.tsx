import React from 'react'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
  fullWidth?: boolean
}

/**
 * Input Component
 *
 * A flexible text input component with optional label, error message, and helper text.
 * Supports all standard HTML input attributes.
 */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, fullWidth = true, className = '', ...props }, ref) => {
    const hasError = Boolean(error)

    const inputStyles = `
      w-${fullWidth ? 'full' : 'auto'} px-4 py-2 rounded-lg border-2 transition-all duration-200
      bg-white text-gray-900 placeholder-gray-400
      dark:bg-gray-800 dark:text-gray-50 dark:placeholder-gray-600
      focus:outline-none focus:ring-2 focus:ring-offset-2
      disabled:opacity-50 disabled:cursor-not-allowed
      ${
        hasError
          ? 'border-red-500 focus:ring-red-500 focus:border-red-500'
          : 'border-gray-300 dark:border-gray-600 focus:ring-[#5200ff] focus:border-[#5200ff]'
      }
      ${className}
    `.trim()

    return (
      <div className={fullWidth ? 'w-full' : ''}>
        {label && (
          <label className="mb-2 block text-sm font-medium text-gray-900 dark:text-gray-50">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={inputStyles}
          {...props}
        />
        {error && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">
            {error}
          </p>
        )}
        {helperText && !error && (
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {helperText}
          </p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
  helperText?: string
  fullWidth?: boolean
  rows?: number
}

/**
 * Textarea Component
 *
 * A flexible textarea component with optional label, error message, and helper text.
 */
export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, helperText, fullWidth = true, rows = 4, className = '', ...props }, ref) => {
    const hasError = Boolean(error)

    const textareaStyles = `
      w-${fullWidth ? 'full' : 'auto'} px-4 py-2 rounded-lg border-2 transition-all duration-200 resize-vertical
      bg-white text-gray-900 placeholder-gray-400
      dark:bg-gray-800 dark:text-gray-50 dark:placeholder-gray-600
      focus:outline-none focus:ring-2 focus:ring-offset-2
      disabled:opacity-50 disabled:cursor-not-allowed
      ${
        hasError
          ? 'border-red-500 focus:ring-red-500 focus:border-red-500'
          : 'border-gray-300 dark:border-gray-600 focus:ring-[#5200ff] focus:border-[#5200ff]'
      }
      ${className}
    `.trim()

    return (
      <div className={fullWidth ? 'w-full' : ''}>
        {label && (
          <label className="mb-2 block text-sm font-medium text-gray-900 dark:text-gray-50">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          rows={rows}
          className={textareaStyles}
          {...props}
        />
        {error && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">
            {error}
          </p>
        )}
        {helperText && !error && (
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {helperText}
          </p>
        )}
      </div>
    )
  }
)

Textarea.displayName = 'Textarea'

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
  helperText?: string
  fullWidth?: boolean
  options?: Array<{ value: string; label: string; disabled?: boolean }>
}

/**
 * Select Component
 *
 * A flexible select component with optional label, error message, and helper text.
 */
export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, helperText, fullWidth = true, options = [], className = '', children, ...props }, ref) => {
    const hasError = Boolean(error)

    const selectStyles = `
      w-${fullWidth ? 'full' : 'auto'} px-4 py-2 rounded-lg border-2 transition-all duration-200
      bg-white text-gray-900
      dark:bg-gray-800 dark:text-gray-50
      focus:outline-none focus:ring-2 focus:ring-offset-2
      disabled:opacity-50 disabled:cursor-not-allowed
      ${
        hasError
          ? 'border-red-500 focus:ring-red-500 focus:border-red-500'
          : 'border-gray-300 dark:border-gray-600 focus:ring-[#5200ff] focus:border-[#5200ff]'
      }
      ${className}
    `.trim()

    return (
      <div className={fullWidth ? 'w-full' : ''}>
        {label && (
          <label className="mb-2 block text-sm font-medium text-gray-900 dark:text-gray-50">
            {label}
          </label>
        )}
        <select
          ref={ref}
          className={selectStyles}
          {...props}
        >
          {options.length > 0 ? (
            options.map((option) => (
              <option
                key={option.value}
                value={option.value}
                disabled={option.disabled}
              >
                {option.label}
              </option>
            ))
          ) : null}
          {children}
        </select>
        {error && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">
            {error}
          </p>
        )}
        {helperText && !error && (
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {helperText}
          </p>
        )}
      </div>
    )
  }
)

Select.displayName = 'Select'
