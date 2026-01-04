import React from 'react'

interface DividerProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: 'horizontal' | 'vertical'
  withLabel?: boolean
  label?: string
}

/**
 * Divider Component
 *
 * A visual divider component that can be horizontal or vertical.
 * Optionally supports displaying a label in the middle.
 */
export const Divider = React.forwardRef<HTMLDivElement, DividerProps>(
  ({ orientation = 'horizontal', withLabel = false, label, className = '', ...props }, ref) => {
    if (orientation === 'vertical') {
      return (
        <div
          ref={ref}
          className={`h-full w-px bg-gray-200 dark:bg-gray-800 ${className}`.trim()}
          {...props}
        />
      )
    }

    if (withLabel && label) {
      return (
        <div
          ref={ref}
          className={`flex items-center gap-4 ${className}`.trim()}
          {...props}
        >
          <div className="flex-1 h-px bg-gray-200 dark:bg-gray-800" />
          <span className="whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
            {label}
          </span>
          <div className="flex-1 h-px bg-gray-200 dark:bg-gray-800" />
        </div>
      )
    }

    return (
      <div
        ref={ref}
        className={`h-px bg-gray-200 dark:bg-gray-800 ${className}`.trim()}
        {...props}
      />
    )
  }
)

Divider.displayName = 'Divider'
