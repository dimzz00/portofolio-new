import { describe, it, expect } from 'vitest'
import { validateContactForm } from '@/lib/validators'

const validForm = {
  name: 'John Doe',
  email: 'john@example.com',
  subject: 'Job Opportunity',
  message: 'Hello, I would like to discuss a frontend developer role at our company.',
}

describe('validateContactForm', () => {
  it('returns valid for a correctly filled form', () => {
    const result = validateContactForm(validForm)
    expect(result.valid).toBe(true)
    expect(Object.keys(result.errors)).toHaveLength(0)
  })

  it('returns error for empty name', () => {
    const result = validateContactForm({ ...validForm, name: '' })
    expect(result.valid).toBe(false)
    expect(result.errors.name).toBeDefined()
  })

  it('returns error for invalid email', () => {
    const result = validateContactForm({ ...validForm, email: 'not-an-email' })
    expect(result.valid).toBe(false)
    expect(result.errors.email).toBeDefined()
  })

  it('returns error for empty subject', () => {
    const result = validateContactForm({ ...validForm, subject: '' })
    expect(result.valid).toBe(false)
    expect(result.errors.subject).toBeDefined()
  })

  it('returns error for short message', () => {
    const result = validateContactForm({ ...validForm, message: 'Hi' })
    expect(result.valid).toBe(false)
    expect(result.errors.message).toBeDefined()
  })

  it('returns multiple errors for multiple invalid fields', () => {
    const result = validateContactForm({
      name: '',
      email: 'bad',
      subject: '',
      message: 'Hi',
    })
    expect(result.valid).toBe(false)
    expect(Object.keys(result.errors)).toHaveLength(4)
  })
})
