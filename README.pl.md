# Dawid Głowacki - Strona osobista

Otwórz **stronę**: [GitHub Pages](https://dawoll.github.io/personal-website-R/) <br>
Otwórz **kod projektu**: [repozytorium GitHub](https://github.com/Dawoll/personal-website-R) <br>
Open **English README**: [EN README](README.md)


**O projekcie** <br>
To moja strona osobista na przedmiot **Aplikacje Internetowe**, przygotowana na **III** roku studiów. <br>
Przedstawia **moje zainteresowania**, **ulubioną muzykę**, **klipy z Counter-Strike** i **projekt mojej gry**. <br>
Rozwinąłem poprzednią stronę, używając **Reacta**. Kod wykorzystuje **komponenty**, **props**, **useState** i **zdarzenia React**. <br>
Strona działa po **polsku** i **angielsku** oraz ma **jasny** i **ciemny** motyw.

## 🛠️ Technologie

- **React i JSX** - budowanie strony z komponentów.
- **JavaScript** - obsługa przycisków, filtrów i innych funkcji.
- **HTML5 i CSS3** - układ treści i wygląd na różnych ekranach.
- **Node.js i npm** - instalacja pakietów i uruchamianie projektu.
- **Vite** - uruchamianie lokalne i budowanie gotowej strony.
- **Git i GitHub** - przechowywanie kodu i historii zmian.
- **GitHub Actions** - budowanie i publikacja po pushu na **main**.
- **GitHub Pages** - udostępnianie strony w internecie.
- **Web3Forms** - przesyłanie wiadomości z formularza na mój adres e-mail.

## 📌 Uruchomienie lokalne

Najpierw zainstaluj **Node.js 22.12 lub nowszy z serii Node 22**. Razem z nim instalowany jest **npm**.

1. **Pobierz projekt.** Sklonuj repozytorium:

   ```sh
   git clone https://github.com/Dawoll/personal-website-R.git
   cd personal-website-R
   ```

   Możesz też wybrać na GitHubie **Code → Download ZIP** i rozpakować plik.

2. **Otwórz folder projektu w Visual Studio Code.** Wybierz folder zawierający **`package.json`** i otwórz **Terminal → New Terminal**.

3. **Zainstaluj pakiety:**

   ```sh
   npm install
   ```

   Polecenie pobierze potrzebne pakiety, w tym React i Vite, do folderu **`node_modules`**.

4. **Uruchom lokalny serwer:**

   ```sh
   npm run dev
   ```

   Otwórz adres podany w terminalu, zwykle **http://localhost:5173/personal-website-R/**. Podczas korzystania ze strony zostaw terminal otwarty. Aby zatrzymać serwer, naciśnij **Ctrl+C**.

5. **Zbuduj gotową wersję strony (opcjonalnie):**

   ```sh
   npm run build
   ```

   Pliki pojawią się w folderze **`dist`**. Aby sprawdzić tę wersję, uruchom:

   ```sh
   npm run preview
   ```

**Windows PowerShell:** jeśli polecenie `npm` jest blokowane, użyj **`npm.cmd`**:

```powershell
npm.cmd install
npm.cmd run dev
```

GitHub Actions używa **`npm ci`**, aby przed budowaniem zainstalować dokładne wersje pakietów zapisane w **`package-lock.json`**.

## 📖 Dokumentacja

Przeczytaj o **funkcjach** i **kodzie**: [polska dokumentacja](docs/documentation.pl.md) <br>
Przeczytaj o **zasobach i licencjach**: [credits](docs/credits.pl.md)

**Dodatkowe funkcjonalności wykorzystujące useState:**

- **Wyszukiwanie utworów i filtrowanie według wykonawcy.**
- **Rozwijanie i zwijanie wszystkich list utworów.**
- **Wybór animacji postaci z listy.**
- **Liczenie znaków wiadomości i czyszczenie formularza.**

**Funkcjonalności zachowane z poprzedniej strony:**

- **Zmiana jasnego i ciemnego motywu.**
- **Przełączanie języka polskiego i angielskiego.**
- **Animowane ikony.**
- **Kopiowanie adresu e-mail.**
- **Powiększanie zdjęć.**
- **Wybór filmu i automatyczne odtwarzanie kolejnego klipu.**
- **Płynny powrót na górę strony.**
- **Otwieranie i zamykanie menu mobilnego.**
- **Wysyłanie wiadomości przez formularz.**

Kod zawiera **17 komponentów interfejsu** i **20 wywołań useState w 10 modułach**. Ich działanie jest opisane w dokumentacji.

## 👤 Autor

**Dawid Głowacki**<br>
Numer albumu: **103381**<br>
Specjalizacja: **Techniki Informacyjne**<br>
Rok: **III**, semestr **5**<br>
Grupa: **TI 5.9**<br>
Kierunek: **Informatyka**, **Politechnika Lubelska**
