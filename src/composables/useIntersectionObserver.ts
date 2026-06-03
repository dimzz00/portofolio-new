import { ref, onMounted, onUnmounted, type Ref } from 'vue'

export function useIntersectionObserver(
  target: Ref<Element | null>,
  options?: IntersectionObserverInit,
) {
  const isIntersecting = ref(false)

  let observer: IntersectionObserver | null = null

  function cleanup() {
    if (observer) {
      observer.disconnect()
      observer = null
    }
  }

  onMounted(() => {
    if (!target.value) return

    observer = new IntersectionObserver(([entry]) => {
      if (entry) {
        isIntersecting.value = entry.isIntersecting
      }
    }, options)

    observer.observe(target.value)
  })

  onUnmounted(cleanup)

  return { isIntersecting }
}
