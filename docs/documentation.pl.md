# Dokumentacja projektu

[Działająca strona](https://dawoll.github.io/personal-website-R/) · [README](../README.pl.md) · [English documentation](documentation.en.md)

## 📁 Struktura projektu

- **`index.html`** — Dokument wejściowy Vite i domyślne metadane
- **`src/main.jsx`** — Uruchomienie korzenia React
- **`src/App.jsx`** — Wspólny układ, trasy i dostawca języka
- **`src/pages`** — Start, Counter-Strike, Muzyka i Moja gra
- **`src/components`** — Komponenty interfejsu i ich style
- **`src/context/LanguageContext.jsx`** — Wspólne ustawienie języka
- **`src/hooks/useAnimatedIcon.js`** — Wspólna obsługa animacji ikon po najechaniu i fokusie
- **`src/data`** — Dane graczy, tytuły klipów, utwory, koncerty i animacje
- **`src/utils/contactValidation.js`** — Reguły walidacji formularza
- **`src/assets`** — Zdjęcia, ikony, czcionki i GIF-y
- **`public/assets/videos`** — Filmy kopiowane do wersji produkcyjnej
- **`src/styles.css`** — Wspólne style, układ i media queries
- **`.github/workflows/deploy.yml`** — Automatyczne budowanie i publikacja Pages
- **`docs`** — Dokumentacja i opis zasobów w obu językach

## ⚙️ Główne funkcjonalności

### Komponenty React i props

W `src/components` znajduje się **17 komponentów**, oprócz komponentów podstron i dostawcy języka. Strona nie jest umieszczona w jednym komponencie.

Przykłady przekazywania danych:

- **`Header`, `Profile`** — `nickname` — Wyświetlenie nazwy profilu
- **`Footer`** — `name` — Nazwa autora
- **`Contact`** — `email` — Wyświetlenie i kopiowanie adresu
- **`VideoCarousel`** — `videos` — Odtwarzacz i lista klipów
- **`ImageGallery`** — `images`, `className` — Wspólna galeria meczów i map gry
- **`PlayerCard`** — `player` — Dane zawodnika
- **`SongList`** — `groups`, `expandAll` — Przefiltrowane utwory i rozwijanie list

Interakcje obsługują zdarzenia React, m.in. `onClick`, `onChange`, `onSubmit`, `onKeyDown`, `onMouseEnter`, `onFocus` i `onBlur`.

### useState: 20 wywołań w 10 modułach

Liczba dotyczy miejsc wywołania w kodzie, a nie liczby instancji komponentów ani pojedynczych funkcji. Kilka wartości stanu może obsługiwać jedną funkcjonalność.

- **`Header.jsx`** — 1 — Widoczność menu mobilnego
- **`ThemeToggle.jsx`** — 2 — Motyw i wersja odtwarzanej animacji GIF
- **`LanguageContext.jsx`** — 1 — Wybór PL/EN
- **`Contact.jsx`** — 2 — Wynik kopiowania i pozycja komunikatu
- **`ImageGallery.jsx`** — 1 — Indeks powiększonego zdjęcia
- **`VideoCarousel.jsx`** — 2 — Wybrany film i błąd odtwarzania
- **`CharacterAnimations.jsx`** — 1 — Wybrana animacja
- **`ContactForm.jsx`** — 4 — Kategoria, licznik znaków, komunikat i wysyłanie
- **`MusicPage.jsx`** — 3 — Szukany tekst, wykonawca i rozwijanie list
- **`useAnimatedIcon.js`** — 3 — Najechanie, fokus klawiatury i wersja GIF-a
- **Razem** — **20** — **10 obszarów interakcji/modułów**

`useEffect` aktualizuje język dokumentu, tytuł, opis i motyw; zapisuje ustawienia; rejestruje i usuwa nasłuchiwanie zdarzeń oraz anuluje oczekujące żądania. `useRef` zachowuje odniesienia do mediów, okien dialogowych, klatek animacji i żądań bez dodatkowych aktualizacji stanu.

### Zachowane i nowe funkcjonalności

Zachowano m.in. motywy, zmianę języka, animowane ikony, kopiowanie e-maila, powiększanie zdjęć, wybór i automatyczne przełączanie filmów, menu mobilne, przewijanie i formularz.

Nowe funkcje obejmują:

- Wyszukiwanie utworów po tytule lub wykonawcy i osobny filtr wykonawcy, obsługiwane przez `useState`.
- Licznik wyników, czyszczenie filtrów i rozwijanie lub zwijanie wszystkich grup utworów.
- Ręczny wybór animacji postaci zamiast wyłącznie automatycznego cyklu.
- Licznik znaków wiadomości i przycisk czyszczenia formularza.
- Nawigację React Router bez przeładowywania dokumentu.
- Link pomijania menu i zarządzanie fokusem po nawigacji oraz zamknięciu galerii.

Dane zawodników i osobne kwoty PLN/USD są wpisane ręcznie. Nie są pobierane z HLTV ani przeliczane według bieżącego kursu.

### Nawigacja i języki

HashRouter obsługuje `/`, `/counter-strike`, `/music` i `/my-game` po znaku `#` w adresie. Nie wymaga reguł przekierowań serwera na GitHub Pages.

Oba języki wykorzystują te same komponenty. `text(pl, en)` wybiera tekst, a `localStorage` zapamiętuje język i motyw. Zmiana języka aktualizuje również formularz, walidację, opisy zdjęć, animacje i waluty nagród.

### Formularz kontaktowy

`ContactForm` wysyła JSON do Web3Forms. Imię i e-mail są opcjonalne; kategoria i wiadomość są wymagane. Wiadomość musi mieć co najmniej 10 znaków po usunięciu skrajnych spacji. Kategoria Inny temat wymaga tematu o długości minimum 3 znaków po przycięciu spacji. Limit wiadomości wynosi 5000 znaków.

Formularz korzysta z walidacji przeglądarki i `validateContactMessage`. Ma ukryte pole bot-check, blokuje równoczesne wysyłanie i ogranicza czas żądania do 20 sekund. Opuszczenie podstrony anuluje żądanie. Sukces czyści pola, a błąd zachowuje treść. Komunikaty aktualizują język po przełączeniu PL/EN.

Dostarczenie wiadomości na skonfigurowaną skrzynkę wymaga rzeczywistej próby wysyłki. Test walidacji nie potwierdza dostarczenia e-maila.

## 🔧 Rozwiązania techniczne

### HTML, JSX i CSS

Zastosowano semantyczne `header`, `nav`, `main`, `section`, `article` i `footer`, hierarchię nagłówków, etykiety, teksty alternatywne, widoczny fokus i atrybuty stanu ARIA. Ikony dekoracyjne mają pusty alt. Galeria używa natywnego okna modalnego i przywraca fokus.

Zmienne CSS sterują kolorami motywu. Grid i Flexbox układają multimedia, karty oraz nawigację. Na komputerze listy mediów są po prawej, a na mniejszych ekranach pod podglądem. Przy szerokości do 800 px navbar ma układ mobilny i rozwijane odnośniki. Lista animacji przechodzi pod podgląd przy 700 px, a lista filmów przy 900 px. Pola i przyciski formularza dopasowują się do małego ekranu.

## 📱 Responsywność

### Wymagane sprawdzenie w przeglądarce

Ustaw tryb responsywny na **1366 × 900**, **390 × 844** i **375 × 812** pikseli CSS, przy powiększeniu 100%. Sprawdź każdą podstronę w obu językach i motywach.

- **Przewijanie poziome** — Treść nie wychodzi poza ekran
- **Navbar** — Przyciski mieszczą się; menu otwiera się, nawiguje i zamyka
- **Tekst i karty** — Czytelny tekst, zawijanie długich etykiet, brak nakładania
- **Multimedia** — Podgląd jest widoczny; przyciski wyboru są dostępne
- **Galeria** — Stały stos zdjęć, powiększenie mieści się na ekranie, Escape zamyka
- **Formularz** — Pola mieszczą się; wskazówki nie zasłaniają treści; błędna wysyłka jest blokowana
- **Muzyka** — Wyszukiwanie łączy się z filtrem; brak wyników ma komunikat
- **Przyciski podstrony** — Start działa; powrót na górę przewija animacją

### Stan weryfikacji

- Build produkcyjny: przeszedł lokalnie.
- Renderowanie Muzyki, Counter-Strike i Mojej gry w PL/EN: przeszło.
- Walidacja formularza: przeszło osiem sprawdzonych przypadków.
- Dziewięć lokalnych adresów filmów: HTTP 200 i `video/mp4`.
- GitHub Actions build i deploy: właściciel repozytorium potwierdził sukces; opublikowany adres działa.
- Pełna kontrola wizualna wymaganych szerokości i rzeczywiste dostarczenie e-maila nadal wymagają potwierdzenia ręcznego. Nie oznaczono ich jako wykonanych na podstawie samego kodu.

### Workflow GitHub Actions

- **`on.push.branches: [main]`** — Uruchamia proces po pushu na main
- **`workflow_dispatch`** — Pozwala uruchomić ręcznie
- **`build`** — Pobiera kod, ustawia Node 22, wykonuje `npm ci` i `npm run build`, przesyła `dist`
- **`needs: build`** — Czeka na poprawny build przed publikacją
- **`pages: write`** — Zezwala na publikację Pages
- **`id-token: write`** — Pozwala uzyskać token tożsamości wdrożenia
- **`environment: github-pages`** — Powiązuje wdrożenie z Pages i udostępnia adres
- **`concurrency`** — Zapobiega równoczesnym publikacjom

Parametr Vite `base` wynosi `/personal-website-R/` i odpowiada nazwie repozytorium. Filmy korzystają z `import.meta.env.BASE_URL`, aby działać lokalnie i na Pages.

## 📜 Zasoby i licencje

Zobacz [zasoby i licencje](credits.pl.md).

## 👤 Autor

**Dawid Głowacki**<br>
Numer albumu: **103381**, specjalizacja **Techniki Informacyjne**<br>
Rok **III**, semestr **5**, grupa **TI 5.9**<br>
Kierunek **Informatyka**, **Politechnika Lubelska**
