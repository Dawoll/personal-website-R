import { Link } from 'react-router'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function Projects() {
  const { text } = useLanguage()
  return (
    <section id="projects">
      <h2 className="section-title">{text('Projekty', 'Projects')}</h2>
      <div className="information">
        <p>{text('Stawiam pierwsze kroki w tworzeniu własnej gry ', 'I am taking my first steps in creating my own ')}<span className="white-text">2D</span>{text(' z gatunku ', ' game in the ')}<a href="https://en.wikipedia.org/wiki/Roguelike" target="_blank" rel="noopener noreferrer">Roguelike ↗</a>{text('.', ' genre.')}</p>
        <p>{text('Swoją grę tworzę w ', 'I am developing my game in ')}<a href="https://en.wikipedia.org/wiki/C_Sharp_(programming_language)" target="_blank" rel="noopener noreferrer">{text('języku C#', 'C#')} ↗</a>{text(' na silniku ', ' using ')}<a href="https://en.wikipedia.org/wiki/Unity_(game_engine)" target="_blank" rel="noopener noreferrer">Unity ↗</a>{text(', a grafiki staram się tworzyć w programie ', ', and I am creating the artwork in ')}<a href="https://en.wikipedia.org/wiki/Aseprite" target="_blank" rel="noopener noreferrer">Aseprite ↗</a>.</p>
        <p className="more-info"><Link to="/my-game">{text('Więcej o projekcie mojej gry', 'More about my game project')} →</Link></p>
      </div>
    </section>
  )
}
