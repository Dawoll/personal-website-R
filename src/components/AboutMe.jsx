import { useLanguage } from '../context/LanguageContext.jsx'
import universityIcon from '../assets/icons/pollub_white_icon.svg'

export default function AboutMe() {
  const { text } = useLanguage()
  return (
    <section id="about-me">
      <h2 className="section-title">{text('O mnie', 'About me')}</h2>
      <div className="information">
        <p>{text('Nazywam się ', 'My name is ')}<span className="white-text">Dawid Głowacki</span>{text(' i jestem studentem ', ' and I am a ')}<span className="white-text">{text('III', 'third')}</span>{text(' roku informatyki na ', '-year computer science student at ')}
          <a className="icon-text" href="https://pollub.pl/" target="_blank" rel="noopener noreferrer"><img src={universityIcon} alt="" width="30" height="30" />{text('Politechnice Lubelskiej', 'Lublin University of Technology')} ↗</a>.
        </p>
        <p>{text('W wolnym czasie gram w gry komputerowe, słucham muzyki rockowej i uczę się grać na gitarze.', 'In my free time, I play video games, listen to rock music and learn to play the guitar.')}</p>
        <p>{text('Stawiam również pierwsze kroki w tworzeniu własnej gry komputerowej.', 'I am also taking my first steps in making my own video game.')}</p>
      </div>
    </section>
  )
}
