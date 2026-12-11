import githubIcon from '../assets/icons/github_white_icon.svg'

export default function Header({ nickname }) {
  return (
    <header>
      <nav className="navbar" aria-label="Nawigacja">
        <Link className="navbar-brand" to="/">{nickname}</Link>
        <NavLink to="/" end>Start</NavLink>
        <NavLink to="/counter-strike">Counter-Strike</NavLink>
        <NavLink to="/music">Muzyka</NavLink>
        <NavLink to="/my-game">Moja gra</NavLink>
        <a className="navbar-github" href="https://github.com/Dawoll" target="_blank" rel="noopener noreferrer">
          GitHub
          <img src={githubIcon} alt="" width="28" height="28" />
        </a>
      </nav>
    </header>
  )
}
import { Link, NavLink } from 'react-router'
