import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'
import { useLanguage } from '../context/LanguageContext.jsx'
const pageTitles = {
  pl: { '/': 'Strona główna', '/counter-strike': 'Counter-Strike', '/music': 'Muzyka', '/my-game': 'Moja gra' },
  en: { '/': 'Home', '/counter-strike': 'Counter-Strike', '/music': 'Music', '/my-game': 'My game' },
}
export default function PageNavigation() {
  const { pathname } = useLocation()
  const { language, text } = useLanguage()
  const previousPath = useRef(pathname)
  useEffect(() => {
    document.title = `${pageTitles[language][pathname] || (language === 'pl' ? 'Nie znaleziono strony' : 'Page not found')} | D4WOL`
  }, [pathname, language])
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    if (previousPath.current !== pathname) document.getElementById('main-content')?.focus({ preventScroll: true })
    previousPath.current = pathname
  }, [pathname])
  return <a className="skip-link" href="#main-content" onClick={event => {
    event.preventDefault()
    document.getElementById('main-content')?.focus()
  }}>{text('Przejdź do treści', 'Skip to content')}</a>
}
