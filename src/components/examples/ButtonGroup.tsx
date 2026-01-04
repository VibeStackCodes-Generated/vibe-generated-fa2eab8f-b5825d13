import React from 'react'
import { Button, type ButtonVariant } from '@/components/ui'

interface ButtonGroupProps {
  buttons: Array<{
    label: string
    onClick: () => void
    variant?: ButtonVariant
    disabled?: boolean
  }>
  vertical?: boolean
  className?: string
}

/**
 * Button Group Component Example
 *
 * A reusable component that groups multiple buttons together.
 *
 * This example shows:
 * - Creating composite components
 * - Handling multiple configurations
 * - Flexible layouts
 */
export const ButtonGroup = React.forwardRef<HTMLDivElement, ButtonGroupProps>(
  ({ buttons, vertical = false, className = '' }, ref) => {
    const layoutClass = vertical ? 'flex flex-col gap-2' : 'flex flex-wrap gap-2'

    return (
      <div
        ref={ref}
        className={`${layoutClass} ${className}`.trim()}
      >
        {buttons.map((button, index) => (
          <Button
            key={index}
            variant={button.variant || 'primary'}
            onClick={button.onClick}
            disabled={button.disabled}
          >
            {button.label}
          </Button>
        ))}
      </div>
    )
  }
)

ButtonGroup.displayName = 'ButtonGroup'

/**
 * Example of using ButtonGroup
 *
 * ```tsx
 * import { ButtonGroup } from '@/components/examples'
 *
 * export function DialogFooter() {
 *   return (
 *     <ButtonGroup
 *       buttons={[
 *         {
 *           label: 'Cancel',
 *           variant: 'secondary',
 *           onClick: () => handleCancel()
 *         },
 *         {
 *           label: 'Delete',
 *           variant: 'destructive',
 *           onClick: () => handleDelete()
 *         },
 *         {
 *           label: 'Confirm',
 *           variant: 'primary',
 *           onClick: () => handleConfirm()
 *         }
 *       ]}
 *     />
 *   )
 * }
 * ```
 */
