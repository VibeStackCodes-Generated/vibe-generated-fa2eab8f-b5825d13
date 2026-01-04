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
  Alert,
  Divider,
} from '@/components/ui'
import { useForm, validateForm, type ValidationSchema } from '@/hooks'

interface ContactFormData {
  fullName: string
  email: string
  phone: string
  category: string
  message: string
  subscribe: boolean
}

/**
 * Form Example Page
 *
 * Demonstrates form validation, error handling, and form submission.
 */
export function FormExample() {
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const validationSchema: ValidationSchema<ContactFormData> = {
    fullName: {
      required: 'Full name is required',
      minLength: { value: 2, message: 'Name must be at least 2 characters' },
    },
    email: {
      required: 'Email is required',
      pattern: {
        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        message: 'Please enter a valid email',
      },
    },
    phone: {
      pattern: {
        value: /^[\d\s\-\+\(\)]+$/,
        message: 'Please enter a valid phone number',
      },
    },
    category: {
      required: 'Please select a category',
    },
    message: {
      required: 'Message is required',
      minLength: { value: 10, message: 'Message must be at least 10 characters' },
    },
    subscribe: {},
  }

  const form = useForm<ContactFormData>(
    {
      fullName: '',
      email: '',
      phone: '',
      category: '',
      message: '',
      subscribe: false,
    },
    async (values) => {
      // Validate form
      const errors = validateForm(values, validationSchema)

      if (Object.keys(errors).length > 0) {
        form.setErrors(errors)
        return
      }

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      setSubmitSuccess(true)
      form.resetForm()
      setTimeout(() => setSubmitSuccess(false), 5000)
    }
  )

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-8 px-4">
      <div className="mx-auto max-w-2xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-4xl font-bold text-gray-900 dark:text-gray-50">
            Contact Form Example
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Form validation and submission with error handling
          </p>
        </div>

        {/* Success Alert */}
        {submitSuccess && (
          <Alert
            variant="success"
            title="Form submitted successfully!"
            closeable
            onClose={() => setSubmitSuccess(false)}
            className="mb-6"
          >
            Thank you for your message. We'll get back to you soon!
          </Alert>
        )}

        {/* Form Card */}
        <Card hoverable>
          <form onSubmit={form.handleSubmit}>
            <CardHeader>
              <CardTitle>Get in Touch</CardTitle>
              <CardDescription>
                Please fill out the form below and we'll respond within 24 hours
              </CardDescription>
            </CardHeader>

            <CardContent>
              <div className="space-y-6">
                {/* Full Name */}
                <Input
                  label="Full Name *"
                  placeholder="John Doe"
                  name="fullName"
                  value={form.values.fullName}
                  onChange={form.handleChange}
                  onBlur={form.handleBlur}
                  error={form.touched.fullName ? form.errors.fullName : undefined}
                  fullWidth
                />

                {/* Email */}
                <Input
                  label="Email Address *"
                  type="email"
                  placeholder="you@example.com"
                  name="email"
                  value={form.values.email}
                  onChange={form.handleChange}
                  onBlur={form.handleBlur}
                  error={form.touched.email ? form.errors.email : undefined}
                  fullWidth
                />

                {/* Phone */}
                <Input
                  label="Phone Number (Optional)"
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  name="phone"
                  value={form.values.phone}
                  onChange={form.handleChange}
                  onBlur={form.handleBlur}
                  error={form.touched.phone ? form.errors.phone : undefined}
                  helperText="Include country code for international numbers"
                  fullWidth
                />

                <Divider />

                {/* Category */}
                <Select
                  label="Category *"
                  name="category"
                  value={form.values.category}
                  onChange={form.handleChange}
                  onBlur={form.handleBlur}
                  error={form.touched.category ? form.errors.category : undefined}
                  options={[
                    { value: '', label: 'Select a category' },
                    { value: 'general', label: 'General Inquiry' },
                    { value: 'support', label: 'Technical Support' },
                    { value: 'sales', label: 'Sales Inquiry' },
                    { value: 'feedback', label: 'Feedback' },
                  ]}
                  fullWidth
                />

                <Divider />

                {/* Message */}
                <Textarea
                  label="Message *"
                  placeholder="Tell us more about your inquiry..."
                  name="message"
                  value={form.values.message}
                  onChange={form.handleChange}
                  onBlur={form.handleBlur}
                  error={form.touched.message ? form.errors.message : undefined}
                  rows={5}
                  fullWidth
                />

                {/* Subscribe Checkbox */}
                <Checkbox
                  label="Subscribe to our mailing list"
                  name="subscribe"
                  checked={form.values.subscribe}
                  onChange={form.handleChange}
                />
              </div>
            </CardContent>

            <CardFooter>
              <Button
                type="button"
                variant="secondary"
                onClick={form.resetForm}
                disabled={form.isSubmitting}
              >
                Clear
              </Button>
              <Button
                type="submit"
                variant="primary"
                isLoading={form.isSubmitting}
                disabled={Object.keys(form.errors).length > 0 && Object.keys(form.touched).length > 0}
              >
                Send Message
              </Button>
            </CardFooter>
          </form>
        </Card>

        {/* Form State Debug (Development Only) */}
        {import.meta.env.DEV && (
          <Card className="mt-8">
            <CardHeader>
              <CardTitle level="h3">Form State (Development Only)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 text-sm font-mono">
                <div>
                  <p className="text-gray-600 dark:text-gray-400">Touched Fields:</p>
                  <pre className="mt-1 rounded bg-gray-100 p-2 dark:bg-gray-800">
                    {JSON.stringify(form.touched, null, 2)}
                  </pre>
                </div>
                <div>
                  <p className="text-gray-600 dark:text-gray-400">Errors:</p>
                  <pre className="mt-1 rounded bg-gray-100 p-2 dark:bg-gray-800">
                    {JSON.stringify(form.errors, null, 2)}
                  </pre>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
