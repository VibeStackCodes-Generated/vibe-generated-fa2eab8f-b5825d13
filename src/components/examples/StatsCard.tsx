import { Card, CardContent, Badge } from '@/components/ui'

interface StatsCardProps {
  title: string
  value: string | number
  change?: {
    value: number
    isPositive: boolean
  }
  icon?: React.ReactNode
  className?: string
}

/**
 * Stats Card Component Example
 *
 * A reusable card component for displaying statistics and metrics.
 *
 * This example shows:
 * - Composing UI components for specific use cases
 * - Conditional rendering
 * - Variant usage
 */
export function StatsCard({
  title,
  value,
  change,
  icon,
  className = '',
}: StatsCardProps) {
  return (
    <Card className={`${className}`.trim()} hoverable>
      <CardContent className="pt-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {title}
            </p>
            {icon && (
              <div className="text-2xl text-[#5200ff]">
                {icon}
              </div>
            )}
          </div>

          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-50">
              {value}
            </h3>

            {change && (
              <Badge
                variant={change.isPositive ? 'success' : 'destructive'}
                size="sm"
              >
                <span className="mr-1">
                  {change.isPositive ? '↑' : '↓'}
                </span>
                {Math.abs(change.value)}%
              </Badge>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

/**
 * Example of using StatsCard
 *
 * ```tsx
 * import { StatsCard } from '@/components/examples'
 *
 * export function Dashboard() {
 *   return (
 *     <div className="grid grid-cols-4 gap-4">
 *       <StatsCard
 *         title="Total Users"
 *         value="24,580"
 *         change={{ value: 12, isPositive: true }}
 *         icon="👥"
 *       />
 *       <StatsCard
 *         title="Revenue"
 *         value="$124,560"
 *         change={{ value: 5, isPositive: false }}
 *         icon="💰"
 *       />
 *     </div>
 *   )
 * }
 * ```
 */
