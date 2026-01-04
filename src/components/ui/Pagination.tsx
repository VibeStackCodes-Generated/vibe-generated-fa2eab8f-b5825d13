import React from 'react'
import { Button } from './Button'

interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
  maxVisible?: number
}

/**
 * Pagination Component
 *
 * A pagination component for navigating through pages.
 * Shows previous/next buttons and page numbers.
 */
export const Pagination = React.forwardRef<HTMLDivElement, PaginationProps>(
  ({ currentPage, totalPages, onPageChange, maxVisible = 5 }, ref) => {
    const getPageNumbers = (): (number | string)[] => {
      const pages: (number | string)[] = []
      const halfVisible = Math.floor(maxVisible / 2)

      let startPage = Math.max(1, currentPage - halfVisible)
      let endPage = Math.min(totalPages, currentPage + halfVisible)

      if (currentPage - halfVisible < 1) {
        endPage = Math.min(totalPages, endPage + (halfVisible - currentPage + 1))
      }
      if (currentPage + halfVisible > totalPages) {
        startPage = Math.max(1, startPage - (currentPage + halfVisible - totalPages))
      }

      if (startPage > 1) {
        pages.push(1)
        if (startPage > 2) {
          pages.push('...')
        }
      }

      for (let i = startPage; i <= endPage; i++) {
        pages.push(i)
      }

      if (endPage < totalPages) {
        if (endPage < totalPages - 1) {
          pages.push('...')
        }
        pages.push(totalPages)
      }

      return pages
    }

    const pages = getPageNumbers()

    return (
      <div
        ref={ref}
        className="flex items-center justify-center gap-2"
        role="navigation"
        aria-label="Pagination"
      >
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          aria-label="Previous page"
        >
          ← Previous
        </Button>

        <div className="flex gap-1">
          {pages.map((page, index) => {
            if (page === '...') {
              return (
                <span
                  key={`ellipsis-${index}`}
                  className="px-2 py-1 text-gray-500"
                >
                  …
                </span>
              )
            }

            const pageNum = page as number
            const isCurrentPage = pageNum === currentPage

            return (
              <button
                key={page}
                onClick={() => onPageChange(pageNum)}
                className={`rounded-lg px-3 py-1 text-sm font-medium transition-all duration-200 ${
                  isCurrentPage
                    ? 'bg-[#5200ff] text-white'
                    : 'border border-gray-300 text-gray-900 hover:bg-gray-100 dark:border-gray-600 dark:text-gray-50 dark:hover:bg-gray-800'
                }`}
                aria-current={isCurrentPage ? 'page' : undefined}
              >
                {page}
              </button>
            )
          })}
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          aria-label="Next page"
        >
          Next →
        </Button>
      </div>
    )
  }
)

Pagination.displayName = 'Pagination'
