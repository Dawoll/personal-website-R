import { useEffect, useRef, useState } from 'react'
import './BackToTop.css'

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false)
  const animation = useRef(null)

  useEffect(() => {
    function updateVisibility() { setIsVisible(window.scrollY > 400) }
    function stopScrolling() { cancelAnimationFrame(animation.current) }
    updateVisibility()
    window.addEventListener('scroll', updateVisibility, { passive: true })
    window.addEventListener('wheel', stopScrolling, { passive: true })
    window.addEventListener('touchstart', stopScrolling, { passive: true })
    window.addEventListener('keydown', stopScrolling)
    return () => {
      stopScrolling()
      window.removeEventListener('scroll', updateVisibility)
      window.removeEventListener('wheel', stopScrolling)
      window.removeEventListener('touchstart', stopScrolling)
      window.removeEventListener('keydown', stopScrolling)
    }
  }, [])

  function scrollToTop() {
    cancelAnimationFrame(animation.current)
    const startPosition = window.scrollY
    const startTime = performance.now()
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    function scrollUp(time) {
      const progress = reducedMotion ? 1 : Math.min((time - startTime) / 1800, 1)
      window.scrollTo({ top: startPosition * (1 - progress) ** 3, behavior: 'instant' })
      if (progress < 1) animation.current = requestAnimationFrame(scrollUp)
      else document.querySelector('.navbar-brand')?.focus({ preventScroll: true })
    }
    animation.current = requestAnimationFrame(scrollUp)
  }

  if (!isVisible) return null
  return <button className="button back-to-top" type="button" onClick={scrollToTop} aria-label="Wróć na górę strony">↑ Na górę</button>
}
