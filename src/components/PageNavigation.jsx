import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'

const pageTitles = {
  '/': 'Strona główna',
  '/counter-strike': 'Counter-Strike',
  '/music': 'Muzyka',
  '/my-game': 'Moja gra',
}

export default function PageNavigation() {
  const { pathname } = useLocation()
  const previousPath = useRef(pathname)

  useEffect(() => {
    document.title = `${pageTitles[pathname] || 'Nie znaleziono strony'} | D4WOL`
    window.scrollTo({ top: 0, behavior: 'instant' })

    if (previousPath.current !== pathname) {
      document.getElementById('main-content')?.focus({ preventScroll: true })
    }
    previousPath.current = pathname
  }, [pathname])

  function skipNavigation(event) {
    event.preventDefault()
    document.getElementById('main-content')?.focus()
  }

  return <a className="skip-link" href="#main-content" onClick={skipNavigation}>Przejdź do treści</a>
}
