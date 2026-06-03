import { contactValidation } from '@/modules/contact/types'

export interface ValidationResult {
  valid: boolean
  errors: Record<string, string>
}

export function validateContactForm(form: {
  name: string
  email: string
  subject: string
  message: string
}): ValidationResult {
  const errors: Record<string, string> = {}

  if (form.name.length < contactValidation.name.minLength) {
    errors.name = `Name must be at least ${contactValidation.name.minLength} characters`
  }

  if (!contactValidation.email.pattern.test(form.email)) {
    errors.email = 'Please enter a valid email address'
  }

  if (form.subject.length < contactValidation.subject.minLength) {
    errors.subject = `Subject must be at least ${contactValidation.subject.minLength} characters`
  }

  if (form.message.length < contactValidation.message.minLength) {
    errors.message = `Message must be at least ${contactValidation.message.minLength} characters`
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  }
}
