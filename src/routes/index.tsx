import { createBrowserRouter } from 'react-router-dom'
import { lazy } from 'react'
import App from '@/App'

// Lazy load pages for code splitting
const ComponentLibrary = lazy(() =>
  import('@/pages/ComponentLibrary').then((module) => ({
    default: module.ComponentLibrary,
  }))
)

const FormExample = lazy(() =>
  import('@/pages/FormExample').then((module) => ({
    default: module.FormExample,
  }))
)

/**
 * Get basename dynamically from window location or environment
 * Supports both preview proxy and direct deployment
 */
function getBasename(): string {
  // Check if basename is set by preview proxy script
  if (typeof window !== 'undefined') {
    const previewBasename = (window as { __PREVIEW_BASENAME__?: string }).__PREVIEW_BASENAME__
    if (previewBasename) {
      console.log('[Router] Using basename from window.__PREVIEW_BASENAME__:', previewBasename)
      return previewBasename
    }

    // Fallback: detect basename from current URL pathname
    // This handles cases where the script hasn't run yet or for preview proxy URLs
    if (window.location.pathname.startsWith('/api/preview/')) {
      const pathMatch = window.location.pathname.match(/^(\/api\/preview\/[^/]+)/)
      if (pathMatch) {
        const detectedBasename = pathMatch[1]
        console.log('[Router] Detected basename from URL pathname:', detectedBasename)
        // Also set it on window for consistency
        ;(window as { __PREVIEW_BASENAME__?: string }).__PREVIEW_BASENAME__ = detectedBasename
        return detectedBasename
      }
    }
  }

  // Check environment variable (for build-time configuration)
  if (import.meta.env.VITE_BASENAME) {
    return import.meta.env.VITE_BASENAME
  }

  // Default: no basename (root deployment)
  console.log('[Router] No basename detected, using root')
  return ''
}

/**
 * Application routes
 * Add new routes here for code splitting
 */
export const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <App />,
      children: [
        {
          index: true,
          element: (
            <div className="flex min-h-screen items-center justify-center flex-col gap-8">
              <div className="text-center">
                <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-50 mb-4">
                  Welcome to the Component Library
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mb-8">
                  Explore our reusable UI components
                </p>
              </div>
              <a
                href="/components"
                className="rounded-lg bg-[#5200ff] px-6 py-3 text-white font-medium hover:bg-[#4a00e8] transition-all duration-200"
              >
                View Component Library →
              </a>
            </div>
          ),
        },
        {
          path: 'components',
          element: <ComponentLibrary />,
        },
        {
          path: 'form-example',
          element: <FormExample />,
        },
      ],
    },
  ],
  {
    basename: getBasename(),
  }
)
