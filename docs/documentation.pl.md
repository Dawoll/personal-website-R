# Dokumentacja projektu

[Działająca strona](https://dawoll.github.io/personal-website-R/) · [README](../README.pl.md) · [English documentation](documentation.en.md)

## 📁 Struktura projektu

- **`index.html`** - Główny plik HTML.
- **`src/main.jsx`** - Uruchamia React.
- **`src/App.jsx`** - Układ i nawigacja.
- **`src/pages`** - Start, Counter-Strike, Muzyka i Moja gra.
- **`src/components`** - Komponenty interfejsu i style.
- **`src/context`** - Wspólne ustawienie języka.
- **`src/hooks`** - Obsługa animowanych ikon.
- **`src/data`** - Gracze, filmy, utwory i animacje.
- **`src/utils`** - Walidacja formularza.
- **`src/assets`** - Zdjęcia, ikony, czcionki i GIF-y.
- **`public/assets/videos`** - Filmy.
- **`src/styles.css`** - Wspólne style i układ mobilny.
- **`.github/workflows/deploy.yml`** - Budowanie i publikacja.
- **`docs`** - Dokumentacja i licencje.

## ⚙️ Główne funkcjonalności

### Komponenty i props

Strona jest podzielona na komponenty React. Props przekazują dane między nimi:

- **`Header`, `Profile`** - `nickname`.
- **`Footer`** - `name`.
- **`Contact`** - `email`.
- **`VideoCarousel`** - `videos`.
- **`ImageGallery`** - `images`, `className`.
- **`PlayerCard`** - `player`.
- **`SongList`** - `groups`, `expandAll`.

Zdarzenia React obsługują kliknięcia, wpisywanie tekstu, klawiaturę i mysz.

### Stan

**useState** obsługuje menu, motyw, język, kopiowanie e-maila, galerię, filmy, wybór animacji, formularz i filtry utworów.

### Funkcje

**Zachowane z poprzedniej strony:**

- Motywy i języki.
- Animowane ikony i kopiowanie e-maila.
- Powiększanie zdjęć i wybór filmów.
- Automatyczny kolejny film, menu mobilne i płynne przewijanie.
- Formularz kontaktowy.

**Dodane:**

- Wyszukiwanie utworów i filtr wykonawcy.
- Licznik wyników, czyszczenie filtrów i rozwijanie list.
- Ręczny wybór animacji postaci.
- Licznik znaków i czyszczenie formularza.
- Nawigacja bez przeładowywania całej strony.
- Link pomijania menu i obsługa fokusu klawiatury.

Dane graczy i kwoty PLN/USD wpisano ręcznie, bez pobierania danych z HLTV ani bieżącego kursu.

### Języki i formularz

Do nawigacji użyto React Router. **`text(pl, en)`** wybiera język. **localStorage** zapisuje język i motyw.

Formularz korzysta z **Web3Forms**. Imię i e-mail są opcjonalne. Kategoria i wiadomość są wymagane. Wiadomość musi mieć **10–5000 znaków**, a własny temat **3 znaki** lub więcej. Skrajne spacje nie liczą się do minimum.

Formularz blokuje równoczesne wysyłanie i zatrzymuje żądanie po **20 sekundach** lub opuszczeniu podstrony. Sukces czyści pola, a błąd zachowuje treść. Etykiety i komunikaty działają w obu językach.

## 🔧 Rozwiązania techniczne

Strona używa semantycznego HTML, JSX, etykiet, opisów zdjęć, ARIA i widocznego fokusu. Ikony dekoracyjne mają pusty alt. Galerię zamyka Escape, a fokus wraca do zdjęcia.

**Zmienne CSS** sterują kolorami. **Grid, Flexbox i media queries** dopasowują układ. Menu mobilne działa od **800 px** w dół. Lista animacji przechodzi pod podgląd przy **700 px**, a lista filmów przy **900 px**.

## 📱 Responsywność

Układ dopasowuje się do ekranów komputerów i telefonów.

### GitHub Actions

Push na **main** automatycznie buduje stronę i publikuje ją na **GitHub Pages**.

## 📜 Zasoby i licencje

Zobacz [zasoby i licencje](credits.pl.md).

## 👤 Autor

**Dawid Głowacki**<br>
Student **Politechniki Lubelskiej**, **III** rok, semestr **5**.
