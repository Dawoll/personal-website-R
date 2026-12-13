# Dawid Głowacki — Strona osobista

Otwórz **Projekt** na **GitHub Pages**: [personal-website-R](https://dawoll.github.io/personal-website-R/) <br>
Otwórz **repozytorium** na **GitHubie**: [personal-website-R](https://github.com/Dawoll/personal-website-R) <br>
Open **English ReadMe** [EN README](README.md)


**Krótki Opis Projektu** <br>
Responsywna strona osobista stworzona w ramach projektu zaliczeniowego podczas **III** roku studiów na przedmiot **Aplikacje Internetowe**. <br>
Strona prezentuje **moje zainteresowania** oraz **projekt gry komputerowej**. Rozwija poprzednią stronę, wykorzystując **React**, **JSX**, komponenty, **props** i **useState**. <br>
Strona jest dostępna po **polsku** i **angielsku**, w **jasnym** i **ciemnym** motywie.

## 🛠️ Technologie

- **React i JSX** — komponenty, props, stan i obsługa zdarzeń.
- **JavaScript** — interakcje i zapamiętywanie ustawień.
- **HTML5** — semantyczna struktura strony i formularze.
- **CSS3** — wygląd, responsywność oraz przejścia.
- **React Router** — nawigacja przez **HashRouter**.
- **Node.js i npm** — zależności projektu i skrypty.
- **Vite** — uruchamianie lokalne i budowanie produkcyjne.
- **Git i GitHub** — kontrola wersji i repozytorium kodu.
- **GitHub Actions** — automatyczne budowanie i publikacja po pushu na **main**.
- **GitHub Pages** — hosting statycznej strony.
- **Web3Forms** — zewnętrzna usługa przekazująca zgłoszenia z formularza na skonfigurowany adres e-mail.

## 📌 Uruchomienie lokalne

1. Pobierz repozytorium jako **ZIP** i rozpakuj lub sklonuj przez **Git**.
2. Otwórz folder zawierający **`package.json`** w **Visual Studio Code**.
3. Zainstaluj **Node.js 22.12 lub nowszy z gałęzi Node 22**, a następnie uruchom:

```sh
npm ci
npm run dev
```

Otwórz adres podany przez **Vite**. Projekt korzysta ze ścieżki bazowej **`/personal-website-R/`**. <br>
W **Windows PowerShell** użyj **`npm.cmd`** zamiast **`npm`**, jeśli wykonywanie skryptów jest blokowane.

Aby zbudować i sprawdzić wersję produkcyjną:

```sh
npm run build
npm run preview
```

Build powstaje w **`dist`**. ZIP do oddania powinien pomijać **`node_modules`**, **`dist`** i **`.git`**.

## 📖 Dokumentacja

Aby poznać główne **funkcjonalności** i **zastosowane rozwiązania**, [przeczytaj dokumentację](docs/documentation.pl.md) <br>
Zapoznaj się z **licencjami** użytych materiałów: [zasoby i licencje](docs/credits.pl.md)

Projekt zawiera **17 komponentów interfejsu** oraz **20 wywołań useState w 10 modułach**. <br>
Nowe funkcje to m.in. **wyszukiwanie i filtrowanie utworów**, **rozwijanie i zwijanie list**, **ręczny wybór animacji** oraz **licznik znaków i czyszczenie formularza**. <br>
Zachowane funkcje obejmują **zmianę motywu i języka**, **kopiowanie e-maila**, **powiększanie zdjęć**, **wybór filmów**, **przewijanie** i **formularz kontaktowy**.

## 👤 Autor

**Dawid Głowacki**<br>
Numer albumu: **103381**<br>
Specjalizacja: **Techniki Informacyjne**<br>
Rok: **III**, semestr **5**<br>
Grupa: **TI 5.9**<br>
Kierunek: **Informatyka**, **Politechnika Lubelska**
