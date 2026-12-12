import { useEffect, useState } from 'react'
import './BackToTop.css'

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    function updateVisibility() {
      setIsVisible(window.scrollY > 400)
    }
    updateVisibility()
    window.addEventListener('scroll', updateVisibility, { passive: true })
    return () => window.removeEventListener('scroll', updateVisibility)
  }, [])

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'instant' })
    document.querySelector('.navbar-brand')?.focus({ preventScroll: true })
  }

  if (!isVisible) return null

  return <button className="button back-to-top" type="button" onClick={scrollToTop} aria-label="Wróć na górę strony">↑ Na górę</button>
}
