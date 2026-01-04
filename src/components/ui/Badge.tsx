import React from 'react'

export type BadgeVariant = 'default' | 'primary' | 'secondary' | 'destructive' | 'success' | 'warning'
export type BadgeSize = 'sm' | 'md'

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: BadgeVariant
  size?: BadgeSize
  children: React.ReactNode
}

/**
 * Badge Component
 *
 * A versatile badge component for displaying tags, status, or labels.
 */
export const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ variant = 'default', size = 'md', className = '', children, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center rounded-full font-medium'

    const variantStyles: Record<BadgeVariant, string> = {
      default: 'bg-gray-200 text-gray-900 dark:bg-gray-700 dark:text-gray-50',
      primary: 'bg-[#5200ff] text-white',
      secondary: 'bg-[#f5e942] text-gray-900',
      destructive: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      success: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      warning: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    }

    const sizeStyles: Record<BadgeSize, string> = {
      sm: 'px-2 py-1 text-xs',
      md: 'px-3 py-1.5 text-sm',
    }

    const classes = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`.trim()

    return (
      <div
        ref={ref}
        className={classes}
        {...props}
      >
        {children}
      </div>
    )
  }
)

Badge.displayName = 'Badge'
