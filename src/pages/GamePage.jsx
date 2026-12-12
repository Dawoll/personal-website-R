import ContactForm from '../components/ContactForm.jsx'
import ImageGallery from '../components/ImageGallery.jsx'
import { Link } from 'react-router'
import CharacterAnimations from '../components/CharacterAnimations.jsx'
import gameIcon from '../assets/icons/game_white_icon.svg'
import idleAnimation from '../assets/game_gifs/game_character_idle.gif'
import rooms50 from '../assets/photos/game_rooms_50.png'
import rooms12 from '../assets/photos/game_rooms_12.png'

export default function GamePage() {
  return (
    <>
      <div className="subpage-header">
        <img src={gameIcon} alt="" width="64" height="64" />
        <h1>Moja gra</h1>
      </div>
            <section>
                <h2 className="section-title"> Moja gra komputerowa </h2>
                <div className="information">
                    <p> Zawsze marzyłem o tym, żeby utworzyć własną grę komputerową. Dlatego też teraz w wolnym czasie uczę się tworzyć własny projekt. Jest to moja pierwsza gra więc bardzo powoli się rozwija. Planowany gatunek gry to <span className="white-text">2D RogueLike z widokiem Top-Down</span>. </p>
                    <p> Pierwsze grafiki oraz animacje staram się tworzyć samodzielnie w programie <span className="white-text">Aseprite</span>, mimo że to uciążliwe i bardzo czasochłonne. </p>
                    <p> Silnik jakiego używam to <span className="white-text">Unity</span>. Kod natomiast pisany jest w języku
                    <span className="white-text">C#</span> przy wykorzystaniu <span className="white-text">Visual Studio</span>. </p>
                    <p> Kod projektu przechowuję i aktualizuję w prywatnym repozytorium na <span className="white-text">GitHubie</span>. </p>
                </div>
            </section>

            <section>
                <h2 className="section-title"> Aktualny stan projektu </h2>
                <div className="information">
                    <p> Projekt trwa zaledwie kilka tygodni zatem jest w bardzo wczesnej fazie. Nie ma w nim jeszcze zbyt wiele do przedstawienia. </p>
                    <p><strong className="white-text">Krótka lista aktualnych funkcjonalności:</strong></p>
                    <div className="features-overview">
                        <ul className="project-features">
                            <li><strong>Gracz</strong>
                                <ul>
                                    <li>Sprite postaci i animacje</li>
                                    <li>Obsługa sterowania</li>
                                    <li>Poruszanie się po mapie </li>
                                    <li>Podstawowe statystyki</li>
                                    <li>Tworzenie postaci na scenie z prefabu i dodawanie do listy graczy</li>
                                </ul>
                            </li>
                            <li><strong>Przeciwnicy</strong>
                                <ul>
                                    <li>Zastępczy sprite postaci i animacje</li>
                                    <li>Podstawowe poruszanie się po mapie bez zaawansowanych zasad</li>
                                    <li>Ściganie gracza</li>
                                </ul>
                            </li>
                            <li><strong>Skrypt proceduralnego generowania pomieszczeń</strong>
                                <ul>
                                    <li>Utworzenie Sprite&#x27;ów dla Tile&#x27;ów</li>
                                    <li>Nadanie im odpowiednich rozmiarów oraz przypisanie Pivotów</li>
                                    <li>Wybieranie wielkości pokoi z listy</li>
                                    <li>Losowe rozmieszczanie drzwi pokoju</li>
                                    <li>Dopasowanie podłóg, ścian oraz drzwi do wygenerowanego rozmiaru pokoju</li>
                                </ul>
                            </li>
                            <li><strong>Przedmioty</strong>
                                <ul>
                                    <li>Utworzenie pliku z podstawowymi danymi przedmiotu</li>
                                    <li>Utworzenie assetów przedmiotów poprzez ScriptableObjects</li>
                                    <li>Utworzenie Prefabu przedmiotu</li>
                                    <li>Tworzenie przedmiotów na scenie</li>
                                    <li>Wykrywanie gracza w pobliżu przedmiotu</li>
                                    <li>Wyświetlanie komunikatu o możliwości podniesienia</li>
                                    <li>Obsługa podnoszenia przedmiotu</li>
                                    <li>Obsługa usuwania przedmiotu ze sceny</li>
                                </ul>
                            </li>
                            <li><strong>Ekwipunek</strong>
                                <ul>
                                    <li>Początkowy wygląd ekwipunku utworzony w UI Builderze z Unity</li>
                                    <li>Przygotowanie skryptów do obsługi ekwipunku</li>
                                </ul>
                            </li>
                        </ul>
                        <div className="character-showcase">
                            <img src={idleAnimation} alt="Postać gracza w animacji bezczynności" />
                        </div>
                    </div>

                    <p> Najwięcej czasu spędziłem nad proceduralnym generowaniem mapy, które niestety tworzy póki co puste pomieszczenia. Sporo zajęło mi samodzielne zrozumienie obsługi obiektów 2D o różnych rozmiarach tak aby dopasowywać ze sobą konkretne Tile&#x27;e. </p>
                    <p>Skrypt nie korzysta z gotowych szablonów pomieszczeń, tylko pobiera ich wymiary i odpowiednio rozmieszcza Tile&#x27;e. Dzięki temu tworzy unikalny układ mapy, co jest jedną z charakterystycznych cech gatunku RogueLike.</p>
                    <p> Wykorzystałem osobne Tile&#x27;e dla podłogi, drzwi, ścian głównych, ścian bocznych oraz narożników. Praktycznie każdy element różni się rozmiarem, a ich warianty dodatkowo orientacją. Przykładowo narożniki występują nawet w ośmiu wariantach, czterech wewnętrznych i czterech zewnętrznych, odpowiadających różnym kierunkom obrotu. </p>

                    <ul className="project-features">
                        <li><strong>Przykładowe rozmiary poszczególnych Tile&#x27;ów</strong>
                            <ul>
                                <li>Podłoga, Drzwi, Główne ściany - 6x6</li>
                                <li>Ściany boczne - 1x6</li>
                                <li>Narożniki - 1x1</li>
                            </ul>
                        </li>
                    </ul>
                    <p> Pomysł na taki generator wydaje się prosty, jednak jego implementacja okazała się całkiem skomplikowana. </p>
                    <p> Podczas pisania kodu trzeba zadbać o wiele offsetów które spowodowane są różnymi rozmiarami Tile&#x27;ów. Generator pozwala tworzyć mapy składające się nawet ze <span className="white-text">100 pokoi</span>. </p>
                    <p> Kolejnym krokiem będzie dodanie do niego rozgałęzień, dzięki którym z jednego pomieszczenia będzie można przejść do kilku kolejnych. Ponieważ aktualnie pokoje tworzą jeden długi nienaturalny ciąg. </p>
                    <p> Aktualnie staram się wprowadzić <span className="white-text">system walki</span>, <span className="white-text">zdrowia</span> oraz <span className="white-text">ekwipunek gracza</span>, który będzie przechowywać podniesione przedmioty ze sceny.</p>
                </div>
            </section>

      <section>
        <h2 className="section-title">Animacje postaci</h2>
        <div className="information">
          <p>Przedstawiam kilka autorskich animacji mojej głównej postaci!</p>
          <CharacterAnimations />
        </div>
      </section>
      <section>
        <h2 className="section-title">Generator pomieszczeń</h2>
        <div className="information">
          <p>Przedstawiam zachowanie generatora pomieszczeń ze względu na iteracje.</p>
          <p>Przykład dla i = 50 oraz i = 12, gdzie i oznacza liczbę pomieszczeń.</p>
          <ImageGallery className="generator-gallery" images={[
            { src: rooms50, alt: 'Przykładowa mapa wygenerowana dla 50 pomieszczeń' },
            { src: rooms12, alt: 'Przykładowa mapa wygenerowana dla 12 pomieszczeń' },
          ]} />
        </div>
      </section>
      <section aria-labelledby="game-contact-title">
        <h2 className="section-title" id="game-contact-title">Kontakt w sprawie gry</h2>
        <div className="information">
          <p>Masz pomysł na nową funkcjonalność lub chcesz zapytać o projekt? Napisz do mnie.</p>
          <ContactForm />
        </div>
      </section>
      <p className="more-info"><Link to="/">← Powrót na stronę główną</Link></p>
    </>
  )
}
