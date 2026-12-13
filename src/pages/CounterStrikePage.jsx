import { useLanguage } from '../context/LanguageContext.jsx'
import ImageGallery from '../components/ImageGallery.jsx'

import PlayerCard from '../components/PlayerCard.jsx'
import VideoCarousel from '../components/VideoCarousel.jsx'
import { players, videos } from '../data/counterStrike.js'
import snaxPhoto from '../assets/photos/snax.png'
import zweihPhoto from '../assets/photos/zweih_magnojez.png'

export default function CounterStrikePage() {
  const { text } = useLanguage()
  return (
    <>
      <h1 className="cs-title">Counter-Strike</h1>
      <section>
        <h2 className="section-title">{text("Pasja do Counter-Strike", "My passion for Counter-Strike")}</h2>
        <div className="information">
          <p>{text("W ", "I have played ")}<span className="white-text">Counter-Strike</span>{text(" gram od ", " since ")}<span className="white-text">{text("2015 roku", "2015")}</span>{text(". Choć dziś poświęcam mu znacznie mniej czasu niż kiedyś, nadal chętnie do niego wracam.", ". Although I spend much less time on it these days, I still enjoy coming back to it.")}</p>
          <p>{text("Przez ponad 11 lat spędziłem w niej blisko ", "Over more than 11 years, I have spent nearly ")}<span className="white-text">{text("7000 godzin", "7,000 hours")}</span>{text(". Jak wspomniałem na stronie głównej, miałem okazję uczestniczyć w kilku turniejach szkolnych i międzyszkolnych, reprezentując swoją klasę w technikum.", ". As mentioned on the home page, I took part in several school and interschool tournaments, representing my technical school class.")}</p>
          <p>{text("Wygrałem także parę indywidualnych turniejów online na platformie FACEIT w formie 1vs1 z symbolicznymi nagrodami na stronach zewnętrznych.", "I also won a few individual 1v1 tournaments on FACEIT with small prizes on external websites.")}</p>
          <p>{text("Zawsze marzyłem o grze na profesjonalnym poziomie, jednak grając nieregularnie i często zmieniając drużynę, na platformie FACEIT osiągnąłem jedynie blisko ", "I always dreamed of playing professionally, but with irregular play and frequent team changes, I only reached around ")}<span className="white-text">2500 ELO</span>{text(", co na tamten moment odpowiadało blisko 2800 pozycji w polskim rankingu (TOP ~53000 EU), a wynik ten nigdy mnie w pełni nie satysfakcjonował.", ", which at the time placed me around 2,800th in Poland (top ~53,000 in Europe). I was never fully satisfied with that result.")}</p>
          <p>{text("Przez pewien czas próbowałem również rozwijać swój kanał na YouTube, publikując Shortsy z najlepszymi zagraniami z moich meczów. Szybko jednak okazało się, że trudno znaleźć mi czas zarówno na grę, jak i montaż filmów.", "For a while, I also tried growing my YouTube channel by posting Shorts of my best plays. I soon found it hard to make time for both playing and editing.")}</p>
          <p>{text("Podczas mojej przygody z Counter-Strikiem miałem również okazję zagrać z trzema profesjonalnymi zawodnikami, w tym jednym Polakiem.", "During my time playing Counter-Strike, I also had the chance to play with three professional players, including one from Poland.")}</p>
        </div>
      </section>
      <section aria-labelledby="recordings-title">
        <h2 className="section-title" id="recordings-title">{text("Moje nagrania", "My clips")}</h2>
        <div className="information recordings-content">
          <p>{text("Poniżej zamieszczam parę krótkich przykładowych nagrań z moimi zagraniami z Counter-Strike’a wraz ze spisem filmów!", "Here are a few short clips of my Counter-Strike plays, along with a list of videos!")}</p>
          <VideoCarousel videos={videos} />
        </div>
      </section>
      <section>
        <h2 className="section-title">{text("ProGracze których spotkałem", "Pro players I have met")}</h2>
        <div className="information">
          <p>{text("Poniżej zamieszczam dwa zdjęcia przedstawiające mecze, w których miałem okazję zagrać z profesjonalnymi zawodnikami.", "Below are two screenshots of matches where I had the chance to play with professional players.")}</p>
          <p>{text("Na pierwszym zdjęciu widać dwóch rosyjskich graczy — Zweiha oraz Magnojeza, którzy grali w mojej drużynie.", "The first screenshot shows two Russian players, Zweih and Magnojez, who were on my team.")}</p>
          <p>{text("Na drugim zdjęciu można zobaczyć legendarnego polskiego zawodnika — Snaxa, który grał w przeciwnej drużynie. To właśnie wtedy po raz pierwszy przekonałem się, jak duża jest różnica między codzienną grą a graniem przeciwko zawodnikowi na profesjonalnym poziomie.", "The second screenshot shows the legendary Polish player Snax on the opposing team. That was when I first experienced the huge difference between everyday matches and playing against a professional.")}</p>
          <ImageGallery images={[
            { src: zweihPhoto, alt: text("Mecz z Zweihem i Magnojezem", "Match with Zweih and Magnojez") },
            { src: snaxPhoto, alt: text("Mecz ze Snaxem", "Match against Snax") },
          ]} />
          <p>{text("Mecz z Zweihem oraz Magnojezem miałem okazję zagrać pod koniec kwietnia 2026 roku. Był to moment, gdy zawodnicy testowali nowo dodaną mapę — Cache.", "I played with Zweih and Magnojez in late April 2026, when they were testing the newly added Cache map.")}</p>
          <p>{text("Natomiast mecz ze Snaxem miałem okazję zagrać w kwietniu 2022 roku.", "The match against Snax took place in April 2022.")}</p>
        </div>
        <div className="player-cards">{players.map(player => <PlayerCard key={player.id} player={player} />)}</div>
        <p className="data-update">{text("Dane zaktualizowano: 11.2026", "Last updated: 11/2026")}</p>
      </section>
    </>
  )
}
