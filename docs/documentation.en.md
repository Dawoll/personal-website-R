# Project documentation

[Live website](https://dawoll.github.io/personal-website-R/) · [README](../README.md) · [Polska dokumentacja](documentation.pl.md)

## 📁 Project structure

- **`index.html`** — Vite entry document and default metadata
- **`src/main.jsx`** — React root
- **`src/App.jsx`** — Shared page layout, routes and language provider
- **`src/pages`** — Home, Counter-Strike, Music and My game pages
- **`src/components`** — Reusable interface components and their styles
- **`src/context/LanguageContext.jsx`** — Shared language preference
- **`src/hooks/useAnimatedIcon.js`** — Reusable hover and focus animation state
- **`src/data`** — Player data, clip titles, songs, concerts and animations
- **`src/utils/contactValidation.js`** — Contact form validation rules
- **`src/assets`** — Photos, icons, fonts and animated GIFs
- **`public/assets/videos`** — Video files copied into the production build
- **`src/styles.css`** — Shared styles, layout and media queries
- **`.github/workflows/deploy.yml`** — Automatic build and Pages deployment
- **`docs`** — Documentation and asset information in both languages

## ⚙️ Main features

### React components and props

There are **17 components in `src/components`**, plus the page components and shared language provider. The page is not implemented as a single component.

Examples of data passed through props:

- **`Header`, `Profile`** — `nickname` — Display the profile name
- **`Footer`** — `name` — Display the author's name
- **`Contact`** — `email` — Display and copy the address
- **`VideoCarousel`** — `videos` — Render the player and clip selection
- **`ImageGallery`** — `images`, `className` — Reuse the gallery for matches and game maps
- **`PlayerCard`** — `player` — Display a player's information
- **`SongList`** — `groups`, `expandAll` — Display filtered songs and expand lists

Interactions use React handlers such as `onClick`, `onChange`, `onSubmit`, `onKeyDown`, `onMouseEnter`, `onFocus` and `onBlur`.

### useState: 20 calls in 10 modules

This count describes calls in source code, not the number of component instances or individual features. Several state values can support one feature.

- **`Header.jsx`** — 1 — Mobile menu visibility
- **`ThemeToggle.jsx`** — 2 — Selected theme and GIF replay version
- **`LanguageContext.jsx`** — 1 — Polish/English selection
- **`Contact.jsx`** — 2 — Copy result and feedback position
- **`ImageGallery.jsx`** — 1 — Index of the enlarged image
- **`VideoCarousel.jsx`** — 2 — Selected clip and playback error
- **`CharacterAnimations.jsx`** — 1 — Selected animation
- **`ContactForm.jsx`** — 4 — Category, character count, status and sending state
- **`MusicPage.jsx`** — 3 — Search text, artist filter and expand/collapse selection
- **`useAnimatedIcon.js`** — 3 — Hover, keyboard focus and GIF replay version
- **Total** — **20** — **10 interactive areas/modules**

`useEffect` updates document language, title, description and theme; saves preferences; registers and cleans up listeners; and cancels pending requests. `useRef` retains references to media, dialogs, animation frames and requests without introducing unnecessary state updates.

### Preserved and added features

Preserved interactions include light/dark themes, language selection, animated icons, email copying, enlarged photos, video selection and progression, a mobile menu, smooth scrolling and the contact form.

Added features include:

- Song search by title or artist and a separate artist filter, using `useState`.
- Result counting, clearing filters and expanding/collapsing all song groups.
- Manual selection of a character animation instead of only automatic cycling.
- A message character counter and a form reset button.
- React Router navigation without full document reloads.
- A skip-to-content link and focus handling after navigation and closing the gallery.

Player data and separate PLN/USD amounts are stored manually. They are not fetched from HLTV and are not converted using a live exchange rate.

### Routing and languages

HashRouter handles `/`, `/counter-strike`, `/music` and `/my-game` after the `#` in the URL. It avoids requiring server rewrite rules on GitHub Pages.

Both languages use the same React components. `text(pl, en)` chooses the displayed wording; `localStorage` stores the language and theme. Components update when language changes, including form labels, validation messages, image descriptions, animation labels and player prize currencies.

### Contact form

`ContactForm` sends JSON to Web3Forms. Name and email are optional; category and a message are required. The message needs at least 10 characters after trimming spaces. The Other category requires a custom subject of at least 3 trimmed characters. The maximum message length is 5,000 characters.

The form uses browser validation and `validateContactMessage`. It includes a hidden bot-check field, prevents concurrent sends and limits requests to 20 seconds. Leaving the page aborts a pending request. Success clears the form; failure preserves its contents. Status messages are translated when the language changes.

Delivery to the configured mailbox must be verified with a real submission. Local validation tests do not establish email delivery.

## 🔧 Technical choices

### HTML, JSX and CSS

The site uses semantic `header`, `nav`, `main`, `section`, `article` and `footer` elements, heading levels, labels, descriptive image text, visible keyboard focus and ARIA state attributes. Decorative icons use empty alt text. The gallery is a native modal dialog with focus restoration.

CSS variables control theme colours. Grid and Flexbox handle media, cards and navigation. The media controls use a side list on desktop and a layout below the preview on smaller screens. At widths of 800 px or less, the navbar uses an explicit mobile grid and collapsible links. Animation controls move below the preview at 700 px; video controls move below at 900 px. Form inputs and action buttons fit smaller viewports.

## 📱 Responsive layout

### Required browser checks

Use the browser's responsive mode at **1366 × 900**, **390 × 844** and **375 × 812** CSS pixels, with 100% page zoom. Visit every page in both languages and both themes.

- **Horizontal scrolling** — No page content extends beyond the viewport
- **Navbar** — Controls fit; mobile links open, navigate and close correctly
- **Text and cards** — Readable text, wrapped long labels and no overlapping content
- **Media** — Preview remains visible; selection buttons stay usable
- **Gallery** — Fixed tilted stack, enlarged image contained in viewport, Escape closes it
- **Form** — Fields fit; hints do not cover the entered text; invalid submissions are blocked
- **Music** — Query and artist filters combine; empty results are explained
- **Page controls** — Home navigates correctly; back-to-top visibly scrolls

### Verification status

- Production build: passed locally.
- Server-side rendering of Music, Counter-Strike and My game in both languages: passed.
- Contact validation: eight tested cases passed.
- All nine local video URLs: returned HTTP 200 with `video/mp4`.
- GitHub Actions build and deployment: reported successful by the repository owner; the published link works.
- The full visual matrix at the required widths and delivery of an actual email still need manual confirmation. These have not been marked as passed based only on code inspection.

### GitHub Actions workflow

- **`on.push.branches: [main]`** — Start on pushes to main
- **`workflow_dispatch`** — Allow a manual run
- **`build`** — Check out code, set up Node 22, run `npm ci` and `npm run build`, upload `dist`
- **`needs: build`** — Wait for a successful build before deployment
- **`pages: write`** — Allow publication to Pages
- **`id-token: write`** — Allow the deployment identity token
- **`environment: github-pages`** — Associate the deployment with Pages and expose its URL
- **`concurrency`** — Avoid simultaneous Pages deployments

Vite's `base` is `/personal-website-R/`, matching the repository name. Public videos use `import.meta.env.BASE_URL` so their URLs work locally and on Pages.

## 📜 Assets and licenses

See [assets and licenses](credits.en.md).

## 👤 Author

**Dawid Głowacki**<br>
Student at **Lublin University of Technology**, **third** year, semester **5**.
