import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router'
import './BackToTop.css'

export default function BackToTop() {
  const { pathname } = useLocation()
  const animation = useRef(null)

  useEffect(() => {
    function stopScrolling() { cancelAnimationFrame(animation.current) }
    window.addEventListener('wheel', stopScrolling, { passive: true })
    window.addEventListener('touchstart', stopScrolling, { passive: true })
    window.addEventListener('keydown', stopScrolling)
    return () => {
      stopScrolling()
      window.removeEventListener('wheel', stopScrolling)
      window.removeEventListener('touchstart', stopScrolling)
      window.removeEventListener('keydown', stopScrolling)
    }
  }, [pathname])

  function scrollToTop() {
    cancelAnimationFrame(animation.current)
    const startPosition = window.scrollY
    const startTime = performance.now()
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    function scrollUp(time) {
      const progress = reducedMotion ? 1 : Math.min((time - startTime) / 900, 1)
      window.scrollTo({ top: startPosition * (1 - progress) ** 3, behavior: 'instant' })
      if (progress < 1) animation.current = requestAnimationFrame(scrollUp)
      else document.querySelector('.navbar-brand')?.focus({ preventScroll: true })
    }
    animation.current = requestAnimationFrame(scrollUp)
  }

  return (
    <nav className="page-actions" aria-label="Nawigacja na dole strony">
      <button className="button" type="button" onClick={scrollToTop}>↑ Powrót na górę</button>
      <Link className="button" to="/" onClick={() => {
        cancelAnimationFrame(animation.current)
        window.scrollTo({ top: 0, behavior: 'instant' })
      }}>⌂ Strona główna</Link>
    </nav>
  )
}