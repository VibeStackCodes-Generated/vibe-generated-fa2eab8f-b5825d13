import React from 'react'

type SpinnerSize = 'sm' | 'md' | 'lg'

interface SpinnerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: SpinnerSize
  label?: string
}

/**
 * Spinner Component
 *
 * A loading spinner component with different sizes.
 */
export const Spinner = React.forwardRef<HTMLDivElement, SpinnerProps>(
  ({ size = 'md', label, className = '', ...props }, ref) => {
    const sizeClasses: Record<SpinnerSize, string> = {
      sm: 'h-4 w-4 border-2',
      md: 'h-8 w-8 border-2',
      lg: 'h-12 w-12 border-4',
    }

    return (
      <div
        ref={ref}
        className={`inline-flex flex-col items-center justify-center gap-2 ${className}`.trim()}
        {...props}
      >
        <div
          className={`animate-spin rounded-full border-current border-t-transparent ${sizeClasses[size]}`}
          style={{
            borderColor: 'rgba(82, 0, 255, 0.2)',
            borderTopColor: '#5200ff',
          }}
          role="status"
          aria-live="polite"
        />
        {label && (
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {label}
          </p>
        )}
      </div>
    )
  }
)

Spinner.displayName = 'Spinner'
