import { useLanguage } from '../context/LanguageContext.jsx'
import ContactForm from '../components/ContactForm.jsx'
import ImageGallery from '../components/ImageGallery.jsx'

import CharacterAnimations from '../components/CharacterAnimations.jsx'
import gameIcon from '../assets/icons/game_white_icon.svg'
import idleAnimation from '../assets/game_gifs/game_character_idle.gif'
import rooms50 from '../assets/photos/game_rooms_50.png'
import rooms12 from '../assets/photos/game_rooms_12.png'

export default function GamePage() {
  const { text } = useLanguage()
  return (
    <>
      <div className="subpage-header">
        <img src={gameIcon} alt="" width="64" height="64" />
        <h1>{text("Moja gra", "My game")}</h1>
      </div>
            <section>
                <h2 className="section-title">{text(" Moja gra komputerowa ", " My video game ")}</h2>
                <div className="information">
                    <p>{text(" Zawsze marzyłem o tym, żeby utworzyć własną grę komputerową. Dlatego też teraz w wolnym czasie uczę się tworzyć własny projekt. Jest to moja pierwsza gra więc bardzo powoli się rozwija. Planowany gatunek gry to ", " I have always dreamed of making my own video game. I am now learning and working on my own project in my free time. As my first game, it is progressing slowly. The planned genre is ")}<span className="white-text">{text("2D RogueLike z widokiem Top-Down", "a top-down 2D roguelike")}</span>. </p>
                    <p>{text(" Pierwsze grafiki oraz animacje staram się tworzyć samodzielnie w programie ", " I am creating the first graphics and animations myself in ")}<span className="white-text">Aseprite</span>{text(", mimo że to uciążliwe i bardzo czasochłonne. ", ", even though it takes a lot of time and effort. ")}</p>
                    <p>{text(" Silnik jakiego używam to ", " The engine I use is ")}<span className="white-text">Unity</span>{text(". Kod natomiast pisany jest w języku\n                    ", ". The code is written in ")}<span className="white-text">C#</span>{text(" przy wykorzystaniu ", " using ")}<span className="white-text">Visual Studio</span>. </p>
                    <p>{text(" Kod projektu przechowuję i aktualizuję w prywatnym repozytorium na ", " I store and update the code in a private repository on ")}<span className="white-text">{text("GitHubie", "GitHub")}</span>. </p>
                </div>
            </section>

            <section>
                <h2 className="section-title">{text(" Aktualny stan projektu ", " Current project status ")}</h2>
                <div className="information">
                    <p>{text(" Projekt trwa zaledwie kilka tygodni zatem jest w bardzo wczesnej fazie. Nie ma w nim jeszcze zbyt wiele do przedstawienia. ", " The project is only a few weeks old and is still at an early stage, so there is not much to show yet. ")}</p>
                    <p><strong className="white-text">{text("Krótka lista aktualnych funkcjonalności:", "A short list of current features:")}</strong></p>
                    <div className="features-overview">
                        <ul className="project-features">
                            <li><strong>{text("Gracz", "Player")}</strong>
                                <ul>
                                    <li>{text("Sprite postaci i animacje", "Character sprite and animations")}</li>
                                    <li>{text("Obsługa sterowania", "Input handling")}</li>
                                    <li>{text("Poruszanie się po mapie ", "Movement around the map ")}</li>
                                    <li>{text("Podstawowe statystyki", "Basic stats")}</li>
                                    <li>{text("Tworzenie postaci na scenie z prefabu i dodawanie do listy graczy", "Spawning a character from a prefab and adding it to the player list")}</li>
                                </ul>
                            </li>
                            <li><strong>{text("Przeciwnicy", "Enemies")}</strong>
                                <ul>
                                    <li>{text("Zastępczy sprite postaci i animacje", "Placeholder character sprite and animations")}</li>
                                    <li>{text("Podstawowe poruszanie się po mapie bez zaawansowanych zasad", "Basic map movement without advanced rules")}</li>
                                    <li>{text("Ściganie gracza", "Chasing the player")}</li>
                                </ul>
                            </li>
                            <li><strong>{text("Skrypt proceduralnego generowania pomieszczeń", "Procedural room generation script")}</strong>
                                <ul>
                                    <li>{text("Utworzenie Sprite'ów dla Tile'ów", "Creating tile sprites")}</li>
                                    <li>{text("Nadanie im odpowiednich rozmiarów oraz przypisanie Pivotów", "Setting their sizes and assigning pivots")}</li>
                                    <li>{text("Wybieranie wielkości pokoi z listy", "Selecting room sizes from a list")}</li>
                                    <li>{text("Losowe rozmieszczanie drzwi pokoju", "Randomly placing room doors")}</li>
                                    <li>{text("Dopasowanie podłóg, ścian oraz drzwi do wygenerowanego rozmiaru pokoju", "Fitting floors, walls and doors to the generated room size")}</li>
                                </ul>
                            </li>
                            <li><strong>{text("Przedmioty", "Items")}</strong>
                                <ul>
                                    <li>{text("Utworzenie pliku z podstawowymi danymi przedmiotu", "Creating a file with basic item data")}</li>
                                    <li>{text("Utworzenie assetów przedmiotów poprzez ScriptableObjects", "Creating item assets with ScriptableObjects")}</li>
                                    <li>{text("Utworzenie Prefabu przedmiotu", "Creating an item prefab")}</li>
                                    <li>{text("Tworzenie przedmiotów na scenie", "Spawning items in the scene")}</li>
                                    <li>{text("Wykrywanie gracza w pobliżu przedmiotu", "Detecting the player near an item")}</li>
                                    <li>{text("Wyświetlanie komunikatu o możliwości podniesienia", "Displaying a pickup prompt")}</li>
                                    <li>{text("Obsługa podnoszenia przedmiotu", "Handling item pickup")}</li>
                                    <li>{text("Obsługa usuwania przedmiotu ze sceny", "Removing items from the scene")}</li>
                                </ul>
                            </li>
                            <li><strong>{text("Ekwipunek", "Inventory")}</strong>
                                <ul>
                                    <li>{text("Początkowy wygląd ekwipunku utworzony w UI Builderze z Unity", "Initial inventory interface made in Unity UI Builder")}</li>
                                    <li>{text("Przygotowanie skryptów do obsługi ekwipunku", "Preparing inventory scripts")}</li>
                                </ul>
                            </li>
                        </ul>
                        <div className="character-showcase">
                            <img src={idleAnimation} alt={text("Postać gracza w animacji bezczynności", "Player character idle animation")} />
                        </div>
                    </div>

                    <p>{text(" Najwięcej czasu spędziłem nad proceduralnym generowaniem mapy, które niestety tworzy póki co puste pomieszczenia. Sporo zajęło mi samodzielne zrozumienie obsługi obiektów 2D o różnych rozmiarach tak aby dopasowywać ze sobą konkretne Tile'e. ", " I have spent the most time on procedural map generation, which currently creates empty rooms. It took me a while to understand how to fit together 2D tiles of different sizes. ")}</p>
                    <p>{text("Skrypt nie korzysta z gotowych szablonów pomieszczeń, tylko pobiera ich wymiary i odpowiednio rozmieszcza Tile'e. Dzięki temu tworzy unikalny układ mapy, co jest jedną z charakterystycznych cech gatunku RogueLike.", "The script does not use predefined room templates. It takes room dimensions and places tiles accordingly, producing a unique map layout, a characteristic feature of roguelikes.")}</p>
                    <p>{text(" Wykorzystałem osobne Tile'e dla podłogi, drzwi, ścian głównych, ścian bocznych oraz narożników. Praktycznie każdy element różni się rozmiarem, a ich warianty dodatkowo orientacją. Przykładowo narożniki występują nawet w ośmiu wariantach, czterech wewnętrznych i czterech zewnętrznych, odpowiadających różnym kierunkom obrotu. ", " I use separate tiles for floors, doors, main walls, side walls and corners. Almost every element has a different size, and variants also differ in orientation. Corners have up to eight variants: four inner and four outer, with different rotations. ")}</p>

                    <ul className="project-features">
                        <li><strong>{text("Przykładowe rozmiary poszczególnych Tile'ów", "Example tile sizes")}</strong>
                            <ul>
                                <li>{text("Podłoga, Drzwi, Główne ściany - 6x6", "Floor, doors, main walls - 6x6")}</li>
                                <li>{text("Ściany boczne - 1x6", "Side walls - 1x6")}</li>
                                <li>{text("Narożniki - 1x1", "Corners - 1x1")}</li>
                            </ul>
                        </li>
                    </ul>
                    <p>{text(" Pomysł na taki generator wydaje się prosty, jednak jego implementacja okazała się całkiem skomplikowana. ", " The idea behind this generator seems simple, but implementing it turned out to be quite complex. ")}</p>
                    <p>{text(" Podczas pisania kodu trzeba zadbać o wiele offsetów które spowodowane są różnymi rozmiarami Tile'ów. Generator pozwala tworzyć mapy składające się nawet ze ", " The code needs to account for many offsets caused by different tile sizes. The generator can create maps with up to ")}<span className="white-text">{text("100 pokoi", "100 rooms")}</span>. </p>
                    <p>{text(" Kolejnym krokiem będzie dodanie do niego rozgałęzień, dzięki którym z jednego pomieszczenia będzie można przejść do kilku kolejnych. Ponieważ aktualnie pokoje tworzą jeden długi nienaturalny ciąg. ", " The next step is to add branches so a room can lead to several others. Currently, rooms form one long, unnatural chain. ")}</p>
                    <p>{text(" Aktualnie staram się wprowadzić ", " I am currently working on ")}<span className="white-text">{text("system walki", "combat")}</span>, <span className="white-text">{text("zdrowia", "health")}</span>{text(" oraz ", " and ")}<span className="white-text">{text("ekwipunek gracza", "player inventory")}</span>{text(", który będzie przechowywać podniesione przedmioty ze sceny.", ", which will store items picked up from the scene.")}</p>
                </div>
            </section>

      <section>
        <h2 className="section-title">{text("Animacje postaci", "Character animations")}</h2>
        <div className="information">
          <p>{text("Przedstawiam kilka autorskich animacji mojej głównej postaci!", "Here are a few animations I made for my main character!")}</p>
          <CharacterAnimations />
        </div>
      </section>
      <section>
        <h2 className="section-title">{text("Generator pomieszczeń", "Room generator")}</h2>
        <div className="information">
          <p>{text("Przedstawiam zachowanie generatora pomieszczeń ze względu na iteracje.", "Here is how the room generator behaves with different iteration counts.")}</p>
          <p>{text("Przykład dla i = 50 oraz i = 12, gdzie i oznacza liczbę pomieszczeń.", "Examples for i = 50 and i = 12, where i is the number of rooms.")}</p>
          <ImageGallery className="generator-gallery" images={[
            { src: rooms50, alt: text("Przykładowa mapa wygenerowana dla 50 pomieszczeń", "Example map generated with 50 rooms") },
            { src: rooms12, alt: text("Przykładowa mapa wygenerowana dla 12 pomieszczeń", "Example map generated with 12 rooms") },
          ]} />
        </div>
      </section>
      <section aria-labelledby="game-contact-title">
        <h2 className="section-title" id="game-contact-title">{text("Kontakt w sprawie gry", "Contact about the game")}</h2>
        <div className="information">
          <p>{text("Masz pomysł na nową funkcjonalność lub chcesz zapytać o projekt? Napisz do mnie.", "Have a feature idea or a question about the project? Send me a message.")}</p>
          <ContactForm />
        </div>
      </section>
    </>
  )
}
