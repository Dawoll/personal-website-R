import useAnimatedIcon from '../hooks/useAnimatedIcon.js'
import githubAnimation from '../assets/icons/github_white_icon.gif'
import ThemeToggle from './ThemeToggle.jsx'
import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import './Navigation.css'
import githubIcon from '../assets/icons/github_white_icon.svg'

export default function Header({ nickname }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const github = useAnimatedIcon(githubIcon, githubAnimation)

  function closeMenu() {
    setIsMenuOpen(false)
  }

  return (
    <header>
      <nav className="navbar" aria-label="Nawigacja" onKeyDown={event => {
        if (event.key === 'Escape' && isMenuOpen) {
          closeMenu()
          event.currentTarget.querySelector('.menu-toggle').focus()
        }
      }}>
        <Link className="navbar-brand" to="/" onClick={closeMenu}>{nickname}</Link>
        <button className="button menu-toggle" type="button" aria-expanded={isMenuOpen} aria-controls="navigation-links" onClick={() => setIsMenuOpen(current => !current)}>
          Menu {isMenuOpen ? '▴' : '▾'}
        </button>
        <div id="navigation-links" className={`navigation-links${isMenuOpen ? ' is-open' : ''}`}>
          <NavLink to="/" end onClick={closeMenu}>Start</NavLink>
          <NavLink to="/counter-strike" onClick={closeMenu}>Counter-Strike</NavLink>
          <NavLink to="/music" onClick={closeMenu}>Muzyka</NavLink>
          <NavLink to="/my-game" onClick={closeMenu}>Moja gra</NavLink>
        </div>
        <div className="navbar-tools"><a {...github.handlers} className="navbar-github" href="https://github.com/Dawoll" target="_blank" rel="noopener noreferrer">
          GitHub
          <img src={github.src} alt="" width="28" height="28" />
        </a><ThemeToggle /></div>
      </nav>
    </header>
  )
}
