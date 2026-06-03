export interface UIState {
  isMobileNavOpen: boolean
  isScrolled: boolean
  activeSection: string
}

export interface ContactFormState {
  name: string
  email: string
  subject: string
  message: string
}

export interface ContactState {
  form: ContactFormState
  isSubmitting: boolean
  isSubmitted: boolean
  error: string | null
}
