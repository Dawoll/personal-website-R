import csIcon from '../assets/icons/cs_white_icon.svg'
import nirvanaIcon from '../assets/icons/nirvana_white_icon.svg'

export default function Interests() {
  return (
    <section id="interests">
      <h2 className="section-title">Zainteresowania</h2>
      <div className="information">
        <p>Jak wcześniej wspomniałem, lubię spędzać wolny czas grając w gry komputerowe, w szczególności w gry nastawione na rywalizację.</p>
        <p>
          Zdecydowanie najwięcej czasu spędziłem w grze{' '}
          <a className="icon-text" href="https://store.steampowered.com/app/730/CounterStrike_2/" target="_blank" rel="noopener noreferrer">
            <img src={csIcon} alt="" width="30" height="30" />
            Counter-Strike 2 ↗
          </a>.
        </p>
        <p>Grałem w kilku turniejach zarówno szkolnych, jak i międzyszkolnych, publikowałem także krótkie materiały w internecie.</p>
        <p className="more-info"><Link to="/counter-strike">Więcej o pasji do Counter-Strike ↵</Link></p>
      </div>
      <div className="information interest-music">
        <p>Muzyka rockowa to zdecydowanie mój ulubiony gatunek muzyczny.</p>
        <p>Najbardziej cenię w niej riffy gitarowe, dlatego sam też zacząłem grać.</p>
        <p>
          Moim ulubionym zespołem jest{' '}
          <a className="icon-text" href="https://open.spotify.com/artist/6olE6TJLqED3rqDCT0FyPh" target="_blank" rel="noopener noreferrer">
            <img src={nirvanaIcon} alt="" width="30" height="30" />
            Nirvana ↗
          </a>.
        </p>
        <p className="more-info"><Link to="/music">Więcej o ulubionej muzyce ↵</Link></p>
      </div>
    </section>
  )
}
import { Link } from 'react-router'
