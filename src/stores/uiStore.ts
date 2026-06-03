import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUIStore = defineStore('ui', () => {
  const isMobileNavOpen = ref(false)
  const isScrolled = ref(false)
  const activeSection = ref('hero')

  function toggleMobileNav() {
    isMobileNavOpen.value = !isMobileNavOpen.value
  }

  function closeMobileNav() {
    isMobileNavOpen.value = false
  }

  function setScrolled(value: boolean) {
    isScrolled.value = value
  }

  function setActiveSection(section: string) {
    activeSection.value = section
  }

  return {
    isMobileNavOpen,
    isScrolled,
    activeSection,
    toggleMobileNav,
    closeMobileNav,
    setScrolled,
    setActiveSection,
  }
})
