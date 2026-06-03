import { defineStore } from 'pinia'
import { ref, reactive } from 'vue'
import type { ContactFormState } from '@/types'

const initialForm: ContactFormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

export const useContactStore = defineStore('contact', () => {
  const form = reactive<ContactFormState>({ ...initialForm })
  const isSubmitting = ref(false)
  const isSubmitted = ref(false)
  const error = ref<string | null>(null)

  function resetForm() {
    Object.assign(form, initialForm)
    isSubmitted.value = false
    error.value = null
  }

  async function submitForm() {
    isSubmitting.value = true
    error.value = null

    try {
      // Contact API integration will be added here
      await new Promise((resolve) => setTimeout(resolve, 1000))
      isSubmitted.value = true
      resetForm()
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to send message'
    } finally {
      isSubmitting.value = false
    }
  }

  return {
    form,
    isSubmitting,
    isSubmitted,
    error,
    resetForm,
    submitForm,
  }
})
