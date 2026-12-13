import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'
import { useLanguage } from '../context/LanguageContext.jsx'
const pageTitles = {
  pl: { '/': 'Strona główna', '/counter-strike': 'Counter-Strike', '/music': 'Muzyka', '/my-game': 'Moja gra' },
  en: { '/': 'Home', '/counter-strike': 'Counter-Strike', '/music': 'Music', '/my-game': 'My game' },
}
const pageDescriptions = {
  "pl": {
    "/": "Strona osobista Dawida Głowackiego — zainteresowania, muzyka, Counter-Strike i własny projekt gry.",
    "/counter-strike": "Moja pasja do Counter-Strike, nagrania z meczów i spotkania z profesjonalnymi graczami.",
    "/music": "Moje ulubione utwory rockowe, wykonawcy i nagrania koncertowe.",
    "/my-game": "Mój projekt gry 2D: animacje postaci, generator pomieszczeń i formularz kontaktowy."
  },
  "en": {
    "/": "Dawid Głowacki’s personal website — interests, music, Counter-Strike and my own game project.",
    "/counter-strike": "My passion for Counter-Strike, match clips and encounters with professional players.",
    "/music": "My favourite rock songs, artists and live performances.",
    "/my-game": "My 2D game project: character animations, a room generator and a contact form."
  }
}

export default function PageNavigation() {
  const { pathname } = useLocation()
  const { language, text } = useLanguage()
  const previousPath = useRef(pathname)
  useEffect(() => {
    document.title = `${pageTitles[language][pathname] || (language === 'pl' ? 'Nie znaleziono strony' : 'Page not found')} | D4WOL`
    const description = document.querySelector('meta[name="description"]')
    if (description) description.content = pageDescriptions[language][pathname] || pageDescriptions[language]['/']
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
