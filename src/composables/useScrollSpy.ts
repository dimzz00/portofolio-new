import { ref, onMounted, onUnmounted } from 'vue'
import { NAV_ITEMS } from '@/config/constants'

const sectionIds = NAV_ITEMS.map((item) => item.href.replace('#', ''))

export function useScrollSpy() {
  const activeId = ref('hero')

  function updateActiveSection() {
    const scrollPosition = window.scrollY + 120

    for (let i = sectionIds.length - 1; i >= 0; i--) {
      const id = sectionIds[i]
      if (!id) continue
      const element = document.getElementById(id)
      if (element && element.offsetTop <= scrollPosition) {
        activeId.value = id
        return
      }
    }

    activeId.value = 'hero'
  }

  let ticking = false

  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateActiveSection()
        ticking = false
      })
      ticking = true
    }
  }

  onMounted(() => {
    updateActiveSection()
    window.addEventListener('scroll', onScroll, { passive: true })
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', onScroll)
  })

  return { activeId }
}
