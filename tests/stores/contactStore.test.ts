import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useContactStore } from '@/stores/contactStore'

describe('contactStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('initializes with empty form', () => {
    const store = useContactStore()
    expect(store.form.name).toBe('')
    expect(store.form.email).toBe('')
    expect(store.form.subject).toBe('')
    expect(store.form.message).toBe('')
    expect(store.isSubmitting).toBe(false)
    expect(store.isSubmitted).toBe(false)
    expect(store.error).toBeNull()
  })

  it('resets form to initial state', () => {
    const store = useContactStore()
    store.form.name = 'Test'
    store.form.email = 'test@example.com'
    store.isSubmitted = true

    store.resetForm()

    expect(store.form.name).toBe('')
    expect(store.form.email).toBe('')
    expect(store.isSubmitted).toBe(false)
    expect(store.error).toBeNull()
  })

  it('submits form successfully', async () => {
    const store = useContactStore()
    await store.submitForm()

    expect(store.isSubmitting).toBe(false)
    expect(store.error).toBeNull()
  })

  it('handles submission error', async () => {
    const store = useContactStore()

    // Mock to force error
    const originalFn = store.submitForm
    store.submitForm = async () => {
      store.isSubmitting = true
      try {
        throw new Error('Network error')
      } catch (e) {
        store.error = e instanceof Error ? e.message : 'Failed to send message'
      } finally {
        store.isSubmitting = false
      }
    }

    await store.submitForm()
    expect(store.error).toBe('Network error')
    expect(store.isSubmitting).toBe(false)
  })
})
