/**
 * UI Component Library Guide
 *
 * This comprehensive component library provides a set of reusable, accessible,
 * and themeable React components built with TypeScript and Tailwind CSS.
 *
 * ## Quick Start
 *
 * Import components from '@/components/ui':
 *
 * ```tsx
 * import { Button, Card, Input, Modal, useModal } from '@/components/ui'
 *
 * export function MyComponent() {
 *   const modal = useModal()
 *
 *   return (
 *     <>
 *       <Button onClick={modal.onOpen}>Open Modal</Button>
 *       <Modal isOpen={modal.isOpen} onClose={modal.onClose}>
 *         <p>Modal content</p>
 *       </Modal>
 *     </>
 *   )
 * }
 * ```
 *
 * ## Available Components
 *
 * ### Buttons
 * - `Button` - Versatile button with variants and sizes
 *   - Variants: primary, secondary, destructive, outline, ghost
 *   - Sizes: sm, md, lg
 *   - Props: isLoading, fullWidth, disabled
 *
 * ### Cards
 * - `Card` - Main card container with optional hover effect
 * - `CardHeader` - Header section with border
 * - `CardTitle` - Semantic heading (h1, h2, h3)
 * - `CardDescription` - Subtitle text
 * - `CardContent` - Main content area
 * - `CardFooter` - Footer section with border and flex layout
 *
 * ### Form Inputs
 * - `Input` - Text input with label, error, helper text
 * - `Textarea` - Multi-line text input
 * - `Select` - Dropdown select with options
 *   All support error messages and helper text
 *
 * ### Form Controls
 * - `Checkbox` - Checkbox with label and error
 * - `Radio` - Radio button with label and error
 * - `Toggle` - Switch toggle with label
 *
 * ### Modals
 * - `Modal` - Dialog box with header, content, footer
 *   - Sizes: sm, md, lg, xl
 *   - Features: ESC key close, backdrop click close, close button
 * - `useModal` - Hook for managing modal state
 *   - Methods: onOpen(), onClose(), toggle()
 *
 * ### Badges
 * - `Badge` - Tag/status indicator
 *   - Variants: default, primary, secondary, success, warning, destructive
 *   - Sizes: sm, md
 *
 * ### Alerts
 * - `Alert` - Notification message
 *   - Variants: info, success, warning, error
 *   - Features: Optional title, closeable, built-in icons
 *
 * ### Pagination
 * - `Pagination` - Page navigation component
 *   - Features: Previous/Next buttons, page numbers, ellipsis for large ranges
 *
 * ### Loading
 * - `Spinner` - Loading indicator
 *   - Sizes: sm, md, lg
 *   - Features: Optional label
 *
 * ### Layout
 * - `Divider` - Visual separator
 *   - Orientations: horizontal, vertical
 *   - Features: Optional centered label
 *
 * ## Brand Colors
 *
 * - Primary: #5200ff (Purple)
 * - Accent: #f5e942 (Yellow)
 * - Font: Inter
 *
 * All components use these colors in their default styling.
 *
 * ## Dark Mode Support
 *
 * All components include built-in dark mode support using Tailwind's
 * dark: prefix. No additional configuration needed.
 *
 * ## Accessibility Features
 *
 * - Semantic HTML (proper headings, labels, roles)
 * - ARIA attributes (aria-label, aria-current, aria-modal, etc.)
 * - Keyboard navigation support
 * - Focus management
 * - Screen reader friendly
 *
 * ## TypeScript Support
 *
 * All components are fully typed with strict TypeScript. No `any` types used.
 * Forward refs supported for all components.
 *
 * ## Custom Styling
 *
 * All components accept a `className` prop for additional Tailwind classes:
 *
 * ```tsx
 * <Button className="mt-4">Custom Spacing</Button>
 * <Card className="shadow-2xl">Custom Shadow</Card>
 * ```
 *
 * ## Form Hooks
 *
 * The library includes a custom `useForm` hook for form state management:
 *
 * ```tsx
 * import { useForm, validateForm } from '@/hooks'
 *
 * const form = useForm(initialValues, onSubmit)
 *
 * // Use validation schema
 * const errors = validateForm(values, schema)
 * ```
 *
 * ## Examples
 *
 * ### Simple Button
 * ```tsx
 * <Button>Click me</Button>
 * <Button variant="primary" size="lg">Large Primary</Button>
 * <Button isLoading>Loading...</Button>
 * ```
 *
 * ### Card Layout
 * ```tsx
 * <Card>
 *   <CardHeader>
 *     <CardTitle>Title</CardTitle>
 *     <CardDescription>Subtitle</CardDescription>
 *   </CardHeader>
 *   <CardContent>Content here</CardContent>
 *   <CardFooter>
 *     <Button>Action</Button>
 *   </CardFooter>
 * </Card>
 * ```
 *
 * ### Form with Validation
 * ```tsx
 * const form = useForm({ email: '' }, async (values) => {
 *   const errors = validateForm(values, {
 *     email: {
 *       required: 'Email is required',
 *       pattern: { value: /@/, message: 'Invalid email' }
 *     }
 *   })
 *   if (Object.keys(errors).length === 0) {
 *     // Submit
 *   }
 * })
 *
 * <Input
 *   label="Email"
 *   name="email"
 *   value={form.values.email}
 *   onChange={form.handleChange}
 *   error={form.errors.email}
 * />
 * ```
 *
 * ### Modal Dialog
 * ```tsx
 * const modal = useModal()
 *
 * <Button onClick={modal.onOpen}>Open</Button>
 * <Modal isOpen={modal.isOpen} onClose={modal.onClose} title="Dialog">
 *   <p>Modal content</p>
 * </Modal>
 * ```
 *
 * ## Pages Using Components
 *
 * - `/components` - Full component library showcase
 * - `/form-example` - Form validation example
 *
 * ## File Structure
 *
 * ```
 * src/components/ui/
 * ├── Alert.tsx           # Alert/notification component
 * ├── Badge.tsx           # Badge/tag component
 * ├── Button.tsx          # Button component
 * ├── Card.tsx            # Card layout components
 * ├── Checkbox.tsx        # Form control components
 * ├── Divider.tsx         # Divider/separator component
 * ├── Input.tsx           # Form input components
 * ├── Modal.tsx           # Modal dialog component
 * ├── Pagination.tsx      # Pagination component
 * ├── Spinner.tsx         # Loading spinner component
 * └── index.ts            # Main export file
 *
 * src/hooks/
 * ├── useForm.ts          # Form state management hook
 * └── index.ts            # Hook exports
 *
 * src/pages/
 * ├── ComponentLibrary.tsx # Component showcase page
 * └── FormExample.tsx      # Form validation example
 * ```
 *
 * ## Contributing
 *
 * When adding new components:
 * 1. Follow the existing component patterns
 * 2. Use React.forwardRef for all components
 * 3. Include TypeScript interfaces for all props
 * 4. Add JSDoc comments
 * 5. Support className prop for customization
 * 6. Include dark mode support
 * 7. Ensure accessibility with proper ARIA attributes
 * 8. Add component to ui/index.ts exports
 *
 * ## Browser Support
 *
 * All components are compatible with modern browsers that support:
 * - ES2020+
 * - CSS Grid and Flexbox
 * - CSS Variables
 * - CSS Custom Properties
 *
 * ## Performance
 *
 * - All components use React.forwardRef
 * - No unnecessary re-renders
 * - Optimized event handlers with useCallback
 * - Code splitting enabled for pages
 *
 * ## Testing Recommendations
 *
 * When testing components:
 * - Use React Testing Library
 * - Test accessibility features
 * - Test keyboard navigation
 * - Test all variant/size combinations
 * - Test error states
 * - Test dark mode rendering
 */

export type ComponentsGuide = never
