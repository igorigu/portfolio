import { useEffect, useRef, useState } from 'react'

/** Marca o elemento como visível na primeira vez que ele entra na tela. */
export function useInView<T extends Element>(options: IntersectionObserverInit = {}) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  const { root = null, rootMargin = '0px 0px -5% 0px', threshold = 0.1 } = options

  useEffect(() => {
    const el = ref.current
    if (!el || inView) return
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { root, rootMargin, threshold },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [inView, root, rootMargin, threshold])

  return { ref, inView }
}
