export function useScrollTo() {
  function scrollToElement(elementId: string) {
    const element = document.getElementById(elementId)
    if (!element) return

    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  return { scrollToElement, scrollToTop }
}
