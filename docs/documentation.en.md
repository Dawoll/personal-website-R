# Project documentation

[Live website](https://dawoll.github.io/personal-website-R/) · [README](../README.md) · [Polska dokumentacja](documentation.pl.md)

## 📁 Project structure

- **`index.html`** - Main HTML file.
- **`src/main.jsx`** - Starts React.
- **`src/App.jsx`** - Page layout and navigation.
- **`src/pages`** - Home, Counter-Strike, Music and My game.
- **`src/components`** - Interface components and styles.
- **`src/context`** - Shared language setting.
- **`src/hooks`** - Icon animation logic.
- **`src/data`** - Players, videos, songs and animations.
- **`src/utils`** - Form validation.
- **`src/assets`** - Images, icons, fonts and GIFs.
- **`public/assets/videos`** - Video files.
- **`src/styles.css`** - Shared styles and mobile layouts.
- **`.github/workflows/deploy.yml`** - Build and publishing.
- **`docs`** - Documentation and licenses.

## ⚙️ Main features

### Components and props

The website is split into React components. Props pass data between them:

- **`Header`, `Profile`** - `nickname`.
- **`Footer`** - `name`.
- **`Contact`** - `email`.
- **`VideoCarousel`** - `videos`.
- **`ImageGallery`** - `images`, `className`.
- **`PlayerCard`** - `player`.
- **`SongList`** - `groups`, `expandAll`.

React events handle clicks, typing, keyboard controls and mouse actions.

### State

**useState** handles the menu, theme, language, email copying, gallery, videos, animation selection, form and song filters.

### Features

**Kept from the previous website:**

- Themes and languages.
- Animated icons and email copying.
- Image previews and video selection.
- Automatic next video, mobile menu and smooth scrolling.
- Contact form.

**Added:**

- Song search and artist filtering.
- Result count, clear filters and expand/collapse lists.
- Manual character animation selection.
- Message counter and form reset.
- Page navigation without a full reload.
- Skip-to-content link and keyboard focus support.

Player information and PLN/USD amounts are entered by hand, without live HLTV data or exchange rates.

### Languages and form

React Router is used for navigation. **`text(pl, en)`** selects the language. **localStorage** saves language and theme.

The form uses **Web3Forms**. Name and email are optional. Category and message are required. The message needs **10–5000 characters**; a custom subject needs **3 characters**. Leading and trailing spaces do not count towards the minimum.

The form blocks repeated sends and stops requests after **20 seconds** or when leaving the page. Success clears the fields; errors keep the message. Labels and messages work in both languages.

## 🔧 Technical choices

The page uses semantic HTML, JSX, labels, image descriptions, ARIA attributes and visible keyboard focus. Decorative icons have empty alt text. The gallery supports Escape and returns focus after closing.

**CSS variables** control colours. **Grid, Flexbox and media queries** adjust the layout. Mobile menu starts at **800 px**. Animation lists move below the preview at **700 px**, and video lists at **900 px**.

## 📱 Responsive layout

The layout adapts to computer and phone screens.

### GitHub Actions

A push to **main** automatically builds the website and publishes it on **GitHub Pages**.

## 📜 Assets and licenses

See [assets and licenses](credits.en.md).

## 👤 Author

**Dawid Głowacki**<br>
Student at **Lublin University of Technology**, **third** year, semester **5**.
