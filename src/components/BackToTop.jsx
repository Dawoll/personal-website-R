import { useLanguage } from '../context/LanguageContext.jsx'
import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router'
import './BackToTop.css'

export default function BackToTop() {
  const { text } = useLanguage()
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
    function scrollUp(time) {
      const progress = Math.min((time - startTime) / 1100, 1)
      window.scrollTo({ top: startPosition * (1 - progress) ** 3, behavior: 'instant' })
      if (progress < 1) animation.current = requestAnimationFrame(scrollUp)
      else document.querySelector('.navbar-brand')?.focus({ preventScroll: true })
    }
    animation.current = requestAnimationFrame(scrollUp)
  }

  return (
    <nav className="page-actions" aria-label={text('Nawigacja na dole strony', 'Page navigation')}>
      <button className="button" type="button" onClick={scrollToTop}>{text('↑ Powrót na górę', '↑ Back to top')}</button>
      <Link className="button" to="/" onClick={() => {
        cancelAnimationFrame(animation.current)
        window.scrollTo({ top: 0, behavior: 'instant' })
      }}>{text('Strona główna', 'Home')}</Link>
    </nav>
  )
}