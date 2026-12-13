import LanguageToggle from './LanguageToggle.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import useAnimatedIcon from '../hooks/useAnimatedIcon.js'
import githubAnimation from '../assets/icons/github_white_icon.gif'
import ThemeToggle from './ThemeToggle.jsx'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import './Navigation.css'
import githubIcon from '../assets/icons/github_white_icon.svg'

export default function Header({ nickname }) {
  const { text } = useLanguage()
  const { pathname } = useLocation()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const github = useAnimatedIcon(githubIcon, githubAnimation)

  useEffect(() => { setIsMenuOpen(false) }, [pathname])

  function closeMenu() {
    setIsMenuOpen(false)
  }

  return (
    <header>
      <nav className="navbar" aria-label={text('Nawigacja', 'Navigation')} onKeyDown={event => {
        if (event.key === 'Escape' && isMenuOpen) {
          closeMenu()
          event.currentTarget.querySelector('.menu-toggle').focus()
        }
      }}>
        <Link className="navbar-brand" to="/" onClick={closeMenu}>{nickname}</Link>
        <button className="button menu-toggle" type="button" aria-label={isMenuOpen ? text('Zamknij menu', 'Close menu') : text('Otwórz menu', 'Open menu')} aria-expanded={isMenuOpen} aria-controls="navigation-links" onClick={() => setIsMenuOpen(current => !current)}>
          <span className="burger-icon" aria-hidden="true"><span /><span /><span /></span>
        </button>
        <div id="navigation-links" className={`navigation-links${isMenuOpen ? ' is-open' : ''}`}>
          <NavLink to="/" end onClick={closeMenu}>{text('Start', 'Home')}</NavLink>
          <NavLink to="/counter-strike" onClick={closeMenu}>Counter-Strike</NavLink>
          <NavLink to="/music" onClick={closeMenu}>{text('Muzyka', 'Music')}</NavLink>
          <NavLink to="/my-game" onClick={closeMenu}>{text('Moja gra', 'My game')}</NavLink>
        </div>
        <div className="navbar-tools"><a {...github.handlers} className="navbar-github" aria-label="GitHub" href="https://github.com/Dawoll" target="_blank" rel="noopener noreferrer">
          <span className="navbar-github-label">GitHub</span>
          <img src={github.src} alt="" width="28" height="28" />
        </a><ThemeToggle /><LanguageToggle /></div>
      </nav>
    </header>
  )
}
