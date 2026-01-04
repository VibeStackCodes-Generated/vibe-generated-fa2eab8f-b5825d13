import { useState } from 'react'
import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Input,
  Textarea,
  Select,
  Checkbox,
  Radio,
  Toggle,
  Modal,
  useModal,
  Badge,
  Alert,
  Pagination,
  Spinner,
  Divider,
} from '@/components/ui'

/**
 * Component Library Showcase Page
 *
 * Demonstrates all available UI components with various configurations.
 */
export function ComponentLibrary() {
  const [currentPage, setCurrentPage] = useState(1)
  const modalState = useModal()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    category: '',
    subscribe: false,
    notifications: 'all',
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    const checked = type === 'checkbox' ? (e.target as HTMLInputElement).checked : undefined

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-8 px-4">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="mb-2 text-4xl font-bold text-gray-900 dark:text-gray-50">
            UI Component Library
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            A comprehensive collection of reusable React components
          </p>
        </div>

        {/* Buttons Section */}
        <Card className="mb-8" hoverable>
          <CardHeader>
            <CardTitle>Buttons</CardTitle>
            <CardDescription>
              Various button styles and sizes for different use cases
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h4 className="mb-3 font-semibold text-gray-900 dark:text-gray-50">Variants</h4>
                <div className="flex flex-wrap gap-3">
                  <Button variant="primary">Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="destructive">Delete</Button>
                </div>
              </div>

              <Divider />

              <div>
                <h4 className="mb-3 font-semibold text-gray-900 dark:text-gray-50">Sizes</h4>
                <div className="flex flex-wrap gap-3 items-center">
                  <Button size="sm">Small</Button>
                  <Button size="md">Medium</Button>
                  <Button size="lg">Large</Button>
                </div>
              </div>

              <Divider />

              <div>
                <h4 className="mb-3 font-semibold text-gray-900 dark:text-gray-50">States</h4>
                <div className="flex flex-wrap gap-3">
                  <Button isLoading>Loading</Button>
                  <Button disabled>Disabled</Button>
                  <Button fullWidth>Full Width</Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Cards Section */}
        <Card className="mb-8" hoverable>
          <CardHeader>
            <CardTitle>Cards</CardTitle>
            <CardDescription>
              Flexible card layout with header, content, and footer
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              <Card className="border-2 border-[#5200ff]">
                <CardHeader>
                  <CardTitle level="h3">Featured Card</CardTitle>
                  <CardDescription>With custom styling</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    This card demonstrates the flexible card component system with all available subcomponents.
                  </p>
                </CardContent>
                <CardFooter>
                  <Button variant="primary" size="sm">
                    Action
                  </Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle level="h3">Simple Card</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    A minimal card with just header and content.
                  </p>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>

        {/* Form Inputs Section */}
        <Card className="mb-8" hoverable>
          <CardHeader>
            <CardTitle>Form Inputs</CardTitle>
            <CardDescription>
              Text inputs, textareas, and select dropdowns
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <Input
                label="Full Name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleInputChange}
                name="name"
              />

              <Input
                label="Email Address"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleInputChange}
                name="email"
                helperText="We'll never share your email"
              />

              <Textarea
                label="Message"
                placeholder="Enter your message here..."
                rows={4}
                value={formData.message}
                onChange={handleInputChange}
                name="message"
              />

              <Select
                label="Category"
                value={formData.category}
                onChange={handleInputChange}
                name="category"
                options={[
                  { value: '', label: 'Select a category' },
                  { value: 'bug', label: 'Bug Report' },
                  { value: 'feature', label: 'Feature Request' },
                  { value: 'other', label: 'Other' },
                ]}
              />
            </div>
          </CardContent>
        </Card>

        {/* Form Controls Section */}
        <Card className="mb-8" hoverable>
          <CardHeader>
            <CardTitle>Form Controls</CardTitle>
            <CardDescription>
              Checkboxes, radio buttons, and toggles
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h4 className="mb-3 font-semibold text-gray-900 dark:text-gray-50">Checkboxes</h4>
                <div className="space-y-2">
                  <Checkbox
                    label="Subscribe to emails"
                    checked={formData.subscribe}
                    onChange={handleInputChange}
                    name="subscribe"
                  />
                  <Checkbox label="Agree to terms" />
                  <Checkbox label="Disabled option" disabled />
                </div>
              </div>

              <Divider />

              <div>
                <h4 className="mb-3 font-semibold text-gray-900 dark:text-gray-50">Radio Buttons</h4>
                <div className="space-y-2">
                  <Radio label="All notifications" name="notifications" value="all" />
                  <Radio label="Important only" name="notifications" value="important" />
                  <Radio label="No notifications" name="notifications" value="none" />
                </div>
              </div>

              <Divider />

              <div>
                <h4 className="mb-3 font-semibold text-gray-900 dark:text-gray-50">Toggles</h4>
                <div className="space-y-2">
                  <Toggle label="Enable notifications" />
                  <Toggle label="Dark mode" defaultChecked />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Badges Section */}
        <Card className="mb-8" hoverable>
          <CardHeader>
            <CardTitle>Badges</CardTitle>
            <CardDescription>
              Tags and status indicators
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h4 className="mb-3 font-semibold text-gray-900 dark:text-gray-50">Variants</h4>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="default">Default</Badge>
                  <Badge variant="primary">Primary</Badge>
                  <Badge variant="secondary">Secondary</Badge>
                  <Badge variant="success">Success</Badge>
                  <Badge variant="warning">Warning</Badge>
                  <Badge variant="destructive">Error</Badge>
                </div>
              </div>

              <Divider />

              <div>
                <h4 className="mb-3 font-semibold text-gray-900 dark:text-gray-50">Sizes</h4>
                <div className="flex flex-wrap gap-2 items-center">
                  <Badge size="sm" variant="primary">
                    Small
                  </Badge>
                  <Badge size="md" variant="primary">
                    Medium
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Alerts Section */}
        <Card className="mb-8" hoverable>
          <CardHeader>
            <CardTitle>Alerts</CardTitle>
            <CardDescription>
              Notification and alert messages
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Alert variant="info" title="Information">
                This is an informational alert message
              </Alert>
              <Alert variant="success" title="Success" closeable>
                Your changes have been saved successfully
              </Alert>
              <Alert variant="warning" title="Warning">
                Please review your input before proceeding
              </Alert>
              <Alert variant="error" title="Error" closeable>
                An error occurred while processing your request
              </Alert>
            </div>
          </CardContent>
        </Card>

        {/* Modal Section */}
        <Card className="mb-8" hoverable>
          <CardHeader>
            <CardTitle>Modals</CardTitle>
            <CardDescription>
              Dialog boxes for important interactions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="primary" onClick={modalState.onOpen}>
              Open Modal
            </Button>

            <Modal
              isOpen={modalState.isOpen}
              onClose={modalState.onClose}
              title="Example Modal"
              size="md"
              footer={
                <>
                  <Button variant="secondary" onClick={modalState.onClose}>
                    Cancel
                  </Button>
                  <Button variant="primary" onClick={modalState.onClose}>
                    Confirm
                  </Button>
                </>
              }
            >
              <p className="text-gray-600 dark:text-gray-400">
                This is a modal dialog component. It supports custom titles, sizes, and footer actions.
              </p>
            </Modal>
          </CardContent>
        </Card>

        {/* Pagination Section */}
        <Card className="mb-8" hoverable>
          <CardHeader>
            <CardTitle>Pagination</CardTitle>
            <CardDescription>
              Navigation for paginated content
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Pagination
              currentPage={currentPage}
              totalPages={10}
              onPageChange={setCurrentPage}
            />
            <p className="mt-4 text-center text-sm text-gray-600 dark:text-gray-400">
              Current page: {currentPage}
            </p>
          </CardContent>
        </Card>

        {/* Loading Section */}
        <Card className="mb-8" hoverable>
          <CardHeader>
            <CardTitle>Loading States</CardTitle>
            <CardDescription>
              Spinners for loading indicators
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-8 items-center justify-center">
              <Spinner size="sm" />
              <Spinner size="md" label="Loading..." />
              <Spinner size="lg" />
            </div>
          </CardContent>
        </Card>

        {/* Dividers Section */}
        <Card hoverable>
          <CardHeader>
            <CardTitle>Dividers</CardTitle>
            <CardDescription>
              Visual separators for content
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <p className="mb-3 text-sm text-gray-600 dark:text-gray-400">Simple divider</p>
                <Divider />
              </div>

              <div>
                <p className="mb-3 text-sm text-gray-600 dark:text-gray-400">Divider with label</p>
                <Divider withLabel label="or continue with" />
              </div>

              <div className="flex items-center gap-4">
                <p className="text-sm text-gray-600 dark:text-gray-400">Vertical divider</p>
                <Divider orientation="vertical" />
                <p className="text-sm text-gray-600 dark:text-gray-400">with content</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
