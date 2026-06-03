export interface ContactValidation {
  name: {
    required: boolean
    minLength: number
    maxLength: number
  }
  email: {
    required: boolean
    pattern: RegExp
  }
  subject: {
    required: boolean
    minLength: number
    maxLength: number
  }
  message: {
    required: boolean
    minLength: number
    maxLength: number
  }
}

export const contactValidation: ContactValidation = {
  name: { required: true, minLength: 2, maxLength: 100 },
  email: {
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  },
  subject: { required: true, minLength: 3, maxLength: 200 },
  message: { required: true, minLength: 10, maxLength: 2000 },
}
