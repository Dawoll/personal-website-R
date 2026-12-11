import { Link } from 'react-router'
import PlayerCard from '../components/PlayerCard.jsx'
import VideoCarousel from '../components/VideoCarousel.jsx'
import { players, videos } from '../data/counterStrike.js'
import snaxPhoto from '../assets/photos/snax.png'
import zweihPhoto from '../assets/photos/zweih_magnojez.png'

export default function CounterStrikePage() {
  return (
    <>
      <h1 className="cs-title">Counter-Strike</h1>
      <section>
        <h2 className="section-title">Pasja do Counter-Strike</h2>
        <div className="information">
          <p>W <span className="white-text">Counter-Strike</span> gram od <span className="white-text">2015 roku</span>. Choć dziś poświęcam mu znacznie mniej czasu niż kiedyś, nadal chętnie do niego wracam.</p>
          <p>Przez ponad 11 lat spędziłem w niej blisko <span className="white-text">7000 godzin</span>. Jak wspomniałem na stronie głównej, miałem okazję uczestniczyć w kilku turniejach szkolnych i międzyszkolnych, reprezentując swoją klasę w technikum.</p>
          <p>Wygrałem także parę indywidualnych turniejów online na platformie FACEIT w formie 1vs1 z symbolicznymi nagrodami na stronach zewnętrznych.</p>
          <p>Zawsze marzyłem o grze na profesjonalnym poziomie, jednak grając nieregularnie i często zmieniając drużynę, na platformie FACEIT osiągnąłem jedynie blisko <span className="white-text">2500 ELO</span>, co na tamten moment odpowiadało blisko 2800 pozycji w polskim rankingu (TOP ~53000 EU), a wynik ten nigdy mnie w pełni nie satysfakcjonował.</p>
          <p>Przez pewien czas próbowałem również rozwijać swój kanał na YouTube, publikując Shortsy z najlepszymi zagraniami z moich meczów. Szybko jednak okazało się, że trudno znaleźć mi czas zarówno na grę, jak i montaż filmów.</p>
          <p>Podczas mojej przygody z Counter-Strikiem miałem również okazję zagrać z trzema profesjonalnymi zawodnikami, w tym jednym Polakiem.</p>
        </div>
      </section>
      <section aria-labelledby="recordings-title">
        <h2 className="section-title" id="recordings-title">Moje nagrania</h2>
        <div className="information recordings-content">
          <p>Poniżej zamieszczam parę krótkich przykładowych nagrań z moimi zagraniami z Counter-Strike’a wraz ze spisem filmów!</p>
          <VideoCarousel videos={videos} />
        </div>
      </section>
      <section>
        <h2 className="section-title">ProGracze których spotkałem</h2>
        <div className="information">
          <p>Poniżej zamieszczam dwa zdjęcia przedstawiające mecze, w których miałem okazję zagrać z profesjonalnymi zawodnikami.</p>
          <p>Na pierwszym zdjęciu widać dwóch rosyjskich graczy — Zweiha oraz Magnojeza, którzy grali w mojej drużynie.</p>
          <p>Na drugim zdjęciu można zobaczyć legendarnego polskiego zawodnika — Snaxa, który grał w przeciwnej drużynie. To właśnie wtedy po raz pierwszy przekonałem się, jak duża jest różnica między codzienną grą a graniem przeciwko zawodnikowi na profesjonalnym poziomie.</p>
          <div className="match-gallery">
            <a href={zweihPhoto} target="_blank" rel="noopener noreferrer" aria-label="Otwórz zdjęcie meczu z Zweihem i Magnojezem"><img src={zweihPhoto} alt="Mecz z Zweihem i Magnojezem" loading="lazy" /></a>
            <a href={snaxPhoto} target="_blank" rel="noopener noreferrer" aria-label="Otwórz zdjęcie meczu ze Snaxem"><img src={snaxPhoto} alt="Mecz ze Snaxem" loading="lazy" /></a>
          </div>
          <p>Mecz z Zweihem oraz Magnojezem miałem okazję zagrać pod koniec kwietnia 2026 roku. Był to moment, gdy zawodnicy testowali nowo dodaną mapę — Cache.</p>
          <p>Natomiast mecz ze Snaxem miałem okazję zagrać w kwietniu 2022 roku.</p>
        </div>
        <div className="player-cards">{players.map(player => <PlayerCard key={player.id} player={player} />)}</div>
        <p className="data-update">Dane zaktualizowano: 11.2026</p>
      </section>
      <p className="more-info"><Link to="/">← Powrót na stronę główną</Link></p>
    </>
  )
}
