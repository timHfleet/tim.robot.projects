import { useEffect, useRef, useState } from 'react'

export const reduceMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
export const finePointer = typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches

// Fade an element in the first time it scrolls into view.
export function useReveal(delay = 0) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || reduceMotion || !('IntersectionObserver' in window)) return
    el.classList.add('reveal')
    el.style.setProperty('--d', `${delay}ms`)
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.classList.add('in')
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [delay])
  return ref
}

// Count a number up from 0 the first time it scrolls into view.
export function useCountUp(target, duration = 1100) {
  const ref = useRef(null)
  const [value, setValue] = useState(reduceMotion ? target : 0)
  useEffect(() => {
    const el = ref.current
    if (!el || reduceMotion || !('IntersectionObserver' in window)) {
      setValue(target)
      return
    }
    let raf = 0
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return
        io.disconnect()
        const t0 = performance.now()
        const step = (now) => {
          const k = Math.min(1, (now - t0) / duration)
          setValue(Math.round(target * (1 - Math.pow(1 - k, 3))))
          if (k < 1) raf = requestAnimationFrame(step)
        }
        raf = requestAnimationFrame(step)
      },
      { threshold: 0.6 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [target, duration])
  return [ref, value]
}

// Scroll to a section or card and flash it so the eye lands on it.
export function jumpTo(id) {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: id === 'top' ? 'start' : 'center' })
  el.classList.remove('flash')
  void el.offsetWidth
  el.classList.add('flash')
  setTimeout(() => el.classList.remove('flash'), 1800)
}
