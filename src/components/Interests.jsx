import { Link } from 'react-router'
import { useLanguage } from '../context/LanguageContext.jsx'
import csIcon from '../assets/icons/cs_white_icon.svg'
import nirvanaIcon from '../assets/icons/nirvana_white_icon.svg'

export default function Interests() {
  const { text } = useLanguage()
  return (
    <section id="interests">
      <h2 className="section-title">{text('Zainteresowania', 'Interests')}</h2>
      <div className="information">
        <p>{text('Jak wcześniej wspomniałem, lubię spędzać wolny czas grając w gry komputerowe, w szczególności w gry nastawione na rywalizację.', 'As mentioned earlier, I enjoy spending my free time playing video games, especially competitive games.')}</p>
        <p>{text('Zdecydowanie najwięcej czasu spędziłem w grze ', 'The game I have spent the most time playing is ')}
          <a className="icon-text" href="https://store.steampowered.com/app/730/CounterStrike_2/" target="_blank" rel="noopener noreferrer"><img src={csIcon} alt="" width="30" height="30" />Counter-Strike 2 ↗</a>.
        </p>
        <p>{text('Grałem w kilku turniejach zarówno szkolnych, jak i międzyszkolnych, publikowałem także krótkie materiały w internecie.', 'I have played in several school and interschool tournaments and posted short clips online.')}</p>
        <p className="more-info"><Link to="/counter-strike">{text('Więcej o pasji do Counter-Strike', 'More about my passion for Counter-Strike')} →</Link></p>
      </div>
      <div className="information interest-music">
        <p>{text('Muzyka rockowa to zdecydowanie mój ulubiony gatunek muzyczny.', 'Rock is definitely my favourite music genre.')}</p>
        <p>{text('Najbardziej cenię w niej riffy gitarowe, dlatego sam też zacząłem grać.', 'I particularly enjoy guitar riffs, which is why I started playing myself.')}</p>
        <p>{text('Moim ulubionym zespołem jest ', 'My favourite band is ')}
          <a className="icon-text" href="https://open.spotify.com/artist/6olE6TJLqED3rqDCT0FyPh" target="_blank" rel="noopener noreferrer"><img src={nirvanaIcon} alt="" width="30" height="30" />Nirvana ↗</a>.
        </p>
        <p className="more-info"><Link to="/music">{text('Więcej o ulubionej muzyce', 'More about my favourite music')} →</Link></p>
      </div>
    </section>
  )
}
