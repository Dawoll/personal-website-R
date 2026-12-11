import { Link } from 'react-router'

export default function Projects() {
  return (
    <section id="projects">
      <h2 className="section-title">Projekty</h2>
      <div className="information">
        <p>
          Stawiam pierwsze kroki w tworzeniu własnej gry <span className="white-text">2D</span>{' '}
          z gatunku{' '}
          <a href="https://en.wikipedia.org/wiki/Roguelike" target="_blank" rel="noopener noreferrer">Roguelike ↗</a>.
        </p>
        <p>
          Swoją grę tworzę w{' '}
          <a href="https://en.wikipedia.org/wiki/C_Sharp_(programming_language)" target="_blank" rel="noopener noreferrer">języku C# ↗</a>{' '}
          na silniku{' '}
          <a href="https://en.wikipedia.org/wiki/Unity_(game_engine)" target="_blank" rel="noopener noreferrer">Unity ↗</a>,{' '}
          a grafiki staram się tworzyć w programie{' '}
          <a href="https://en.wikipedia.org/wiki/Aseprite" target="_blank" rel="noopener noreferrer">Aseprite ↗</a>.
        </p>
        <p className="more-info"><Link to="/my-game">Więcej o projekcie mojej gry ↵</Link></p>
      </div>
    </section>
  )
}
