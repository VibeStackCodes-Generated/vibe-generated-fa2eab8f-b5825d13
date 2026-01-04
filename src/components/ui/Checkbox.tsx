import React from 'react'

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

/**
 * Checkbox Component
 *
 * A styled checkbox input component with optional label and error message.
 */
export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, error, id, className = '', ...props }, ref) => {
    const checkboxId = id || `checkbox-${Math.random().toString(36).substr(2, 9)}`

    return (
      <div>
        <div className="flex items-center gap-3">
          <input
            ref={ref}
            id={checkboxId}
            type="checkbox"
            className={`h-4 w-4 rounded border-2 border-gray-300 accent-[#5200ff] cursor-pointer dark:border-gray-600 ${className}`.trim()}
            {...props}
          />
          {label && (
            <label
              htmlFor={checkboxId}
              className="cursor-pointer select-none text-sm text-gray-900 dark:text-gray-50"
            >
              {label}
            </label>
          )}
        </div>
        {error && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">
            {error}
          </p>
        )}
      </div>
    )
  }
)

Checkbox.displayName = 'Checkbox'

interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

/**
 * Radio Component
 *
 * A styled radio input component with optional label and error message.
 */
export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
  ({ label, error, id, className = '', ...props }, ref) => {
    const radioId = id || `radio-${Math.random().toString(36).substr(2, 9)}`

    return (
      <div>
        <div className="flex items-center gap-3">
          <input
            ref={ref}
            id={radioId}
            type="radio"
            className={`h-4 w-4 border-2 border-gray-300 accent-[#5200ff] cursor-pointer dark:border-gray-600 ${className}`.trim()}
            {...props}
          />
          {label && (
            <label
              htmlFor={radioId}
              className="cursor-pointer select-none text-sm text-gray-900 dark:text-gray-50"
            >
              {label}
            </label>
          )}
        </div>
        {error && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">
            {error}
          </p>
        )}
      </div>
    )
  }
)

Radio.displayName = 'Radio'

interface ToggleProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
}

/**
 * Toggle Component
 *
 * A styled toggle switch component with optional label.
 */
export const Toggle = React.forwardRef<HTMLInputElement, ToggleProps>(
  ({ label, id, className = '', ...props }, ref) => {
    const toggleId = id || `toggle-${Math.random().toString(36).substr(2, 9)}`

    return (
      <div className="flex items-center gap-3">
        <input
          ref={ref}
          id={toggleId}
          type="checkbox"
          className={`h-6 w-11 cursor-pointer appearance-none rounded-full bg-gray-300 transition-all duration-300 dark:bg-gray-600 checked:bg-[#5200ff] after:absolute after:top-0.5 after:left-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-all after:duration-300 checked:after:translate-x-5 ${className}`.trim()}
          {...props}
        />
        {label && (
          <label
            htmlFor={toggleId}
            className="cursor-pointer select-none text-sm text-gray-900 dark:text-gray-50"
          >
            {label}
          </label>
        )}
      </div>
    )
  }
)

Toggle.displayName = 'Toggle'
