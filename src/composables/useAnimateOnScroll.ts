import { ref, onMounted, onUnmounted, type Ref } from 'vue'

interface AnimateOnScrollOptions {
  threshold?: number
  rootMargin?: string
  repeat?: boolean
}

export function useAnimateOnScroll(
  target: Ref<Element | null>,
  options: AnimateOnScrollOptions = {},
) {
  const isVisible = ref(false)
  const { threshold = 0.1, rootMargin = '0px 0px -50px 0px', repeat = false } = options

  let observer: IntersectionObserver | null = null

  function cleanup() {
    if (observer) {
      observer.disconnect()
      observer = null
    }
  }

  onMounted(() => {
    if (!target.value) return

    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry) {
          if (entry.isIntersecting) {
            isVisible.value = true
            if (!repeat) {
              cleanup()
            }
          } else if (repeat) {
            isVisible.value = false
          }
        }
      },
      { threshold, rootMargin },
    )

    observer.observe(target.value)
  })

  onUnmounted(cleanup)

  return { isVisible }
}
