import githubIcon from '../assets/icons/github_white_icon.svg'

export default function Header({ nickname }) {
  return (
    <header>
      <nav className="navbar" aria-label="Nawigacja">
        <a className="navbar-brand" href="#home">{nickname}</a>
        <a href="#about-me">O mnie</a>
        <a className="navbar-github" href="https://github.com/Dawoll" target="_blank" rel="noopener noreferrer">
          GitHub
          <img src={githubIcon} alt="" width="28" height="28" />
        </a>
      </nav>
    </header>
  )
}
