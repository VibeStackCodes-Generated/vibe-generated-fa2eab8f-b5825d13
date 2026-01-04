import { useState } from 'react'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Button,
  Input,
  Textarea,
  Alert,
} from '@/components/ui'

/**
 * Contact Card Component Example
 *
 * A reusable card component that demonstrates how to compose
 * multiple UI components together.
 *
 * This example shows:
 * - Component composition
 * - Form state management
 * - Error handling
 * - Success feedback
 */
export function ContactCard() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Reset form
      setFormData({ name: '', email: '', message: '' })
      setSubmitStatus('success')

      // Clear success message after 5 seconds
      setTimeout(() => setSubmitStatus('idle'), 5000)
    } catch (error) {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card className="w-full max-w-md" hoverable>
      <CardHeader>
        <CardTitle>Quick Contact</CardTitle>
        <CardDescription>Send us a message and we'll respond shortly</CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit}>
        <CardContent>
          <div className="space-y-4">
            {submitStatus === 'success' && (
              <Alert
                variant="success"
                title="Message sent!"
                closeable
                onClose={() => setSubmitStatus('idle')}
              >
                Thank you for reaching out. We'll get back to you soon.
              </Alert>
            )}

            {submitStatus === 'error' && (
              <Alert
                variant="error"
                title="Error"
                closeable
                onClose={() => setSubmitStatus('idle')}
              >
                Failed to send message. Please try again.
              </Alert>
            )}

            <Input
              label="Name"
              placeholder="Your name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              disabled={isSubmitting}
            />

            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              disabled={isSubmitting}
            />

            <Textarea
              label="Message"
              placeholder="Your message..."
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              disabled={isSubmitting}
              rows={4}
            />
          </div>
        </CardContent>

        <CardFooter>
          <Button
            type="submit"
            variant="primary"
            fullWidth
            isLoading={isSubmitting}
            disabled={!formData.name || !formData.email || !formData.message}
          >
            Send Message
          </Button>
        </CardFooter>
      </form>
    </Card>
  )
}
