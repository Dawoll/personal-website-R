# Project documentation

[Live website](https://dawoll.github.io/personal-website-R/) · [README](../README.md) · [Polska dokumentacja](documentation.pl.md)

## 📁 Project structure

- **`index.html`** — Main HTML file for Vite, with the default page information
- **`src/main.jsx`** — React root
- **`src/App.jsx`** — Common page layout, page addresses and language settings
- **`src/pages`** — Home, Counter-Strike, Music and My game pages
- **`src/components`** — Interface components used in different places and their styles
- **`src/context/LanguageContext.jsx`** — Language setting used across the website
- **`src/hooks/useAnimatedIcon.js`** — State for icon animations when using the mouse or keyboard
- **`src/data`** — Player data, clip titles, songs, concerts and animations
- **`src/utils/contactValidation.js`** — Contact form validation rules
- **`src/assets`** — Photos, icons, fonts and animated GIFs
- **`public/assets/videos`** — Video files copied to the final website
- **`src/styles.css`** — Shared styles, layout and media queries
- **`.github/workflows/deploy.yml`** — Automatic building and publishing on Pages
- **`docs`** — Documentation and information about the files used, in both languages

## ⚙️ Main features

### React components and props

There are **17 components in `src/components`**. There are also separate page components and a component that shares the language setting. The website is split into components instead of being placed in one component.

Examples of data sent to components through props:

- **`Header`, `Profile`** — `nickname` — Display the profile name
- **`Footer`** — `name` — Display the author's name
- **`Contact`** — `email` — Display and copy the address
- **`VideoCarousel`** — `videos` — Show the video player and the list of clips
- **`ImageGallery`** — `images`, `className` — Use the same gallery component for matches and game maps
- **`PlayerCard`** — `player` — Display a player's information
- **`SongList`** — `groups`, `expandAll` — Display filtered songs and expand lists

The website responds to actions through React events such as `onClick`, `onChange`, `onSubmit`, `onKeyDown`, `onMouseEnter`, `onFocus` and `onBlur`.

### useState: 20 calls in 10 modules

This is the number of times `useState` appears as a call in the code. It is not the number of features or the number of times a component is shown. One feature can use several state values.

- **`Header.jsx`** — 1 — Whether the mobile menu is open
- **`ThemeToggle.jsx`** — 2 — The chosen theme and a number used to restart the GIF
- **`LanguageContext.jsx`** — 1 — Polish/English selection
- **`Contact.jsx`** — 2 — The copy message and its position
- **`ImageGallery.jsx`** — 1 — The number of the image opened in the preview
- **`VideoCarousel.jsx`** — 2 — The chosen clip and any error while playing it
- **`CharacterAnimations.jsx`** — 1 — Selected animation
- **`ContactForm.jsx`** — 4 — The category, character count, message status and whether it is being sent
- **`MusicPage.jsx`** — 3 — The search text, artist filter and whether all lists are open
- **`useAnimatedIcon.js`** — 3 — Whether the pointer is over the icon, whether it has keyboard focus and a number used to restart the GIF
- **Total** — **20** — **10 interactive areas/modules**

`useEffect` changes the page language, title, description and theme. It also saves settings, adds and removes event listeners, and cancels requests that are still running. `useRef` keeps references to media, dialogs, animation frames and requests. Updating a ref does not cause the component to render again.

### Preserved and added features

Features kept from the previous website include light and dark themes, language switching, animated icons, email copying, larger image previews, choosing videos and playing the next clip, a mobile menu, smooth scrolling and the contact form.

Added features include:

- Song search by title or artist and a separate artist filter, using `useState`.
- Counting results, clearing filters and opening or closing all song lists.
- Choosing a character animation from a list instead of only watching an automatic sequence.
- A message character counter and a form reset button.
- Moving between pages with React Router without reloading the whole website.
- A link that skips the menu and moves to the main content, plus keyboard focus moved to the right place after changing pages or closing the gallery.

Player information and the PLN/USD amounts are entered by hand. The website does not download them from HLTV or calculate them using a current exchange rate.

### Routing and languages

HashRouter uses `/`, `/counter-strike`, `/music` and `/my-game` after the `#` in the address. This allows the pages to work on GitHub Pages without extra server rules.

Both languages use the same React components. `text(pl, en)` chooses the text to show. `localStorage` saves the language and theme. Changing the language also changes form labels, validation messages, image descriptions, animation names and the currency used for player prizes.

### Contact form

`ContactForm` sends the form data to Web3Forms as JSON. The user can leave the name and email empty, but must choose a category and write a message. The message must have at least 10 characters, without counting spaces at the beginning and end. For the Other category, the user must enter a subject with at least 3 characters, again without counting these spaces. A message can have up to 5,000 characters.

The browser and `validateContactMessage` check the form. A hidden bot-check field helps detect bots. The form cannot send several messages at the same time. A request can take up to 20 seconds. Leaving the page stops a request that is still running. After a successful send, the form is cleared. If sending fails, the text stays in the form. Status messages change with the selected language.

To check that messages reach the chosen email address, send a real test message. Local form tests alone do not prove that the email arrives.

## 🔧 Technical choices

### HTML, JSX and CSS

The site uses `header`, `nav`, `main`, `section`, `article` and `footer` to describe the parts of each page. It also uses heading levels, form labels, image descriptions, visible keyboard focus and ARIA attributes that describe the current state. Decorative icons have empty alt text. The gallery opens in a native modal dialog. After it closes, keyboard focus returns to the image button.

CSS variables set the theme colours. Grid and Flexbox arrange media, cards and navigation. On desktop, the media buttons are beside the preview. On smaller screens, they move below it. At 800 px or less, the navbar uses a mobile grid and a menu that opens and closes. Animation buttons move below the preview at 700 px, and video buttons move below it at 900 px. Form fields and buttons also fit smaller screens.

## 📱 Responsive layout

### Required browser checks

Use the browser's responsive mode with sizes of **1366 × 900**, **390 × 844** and **375 × 812** CSS pixels. Keep page zoom at 100%. Check every page in both languages and both themes.

- **Horizontal scrolling** — The content does not go outside the screen
- **Navbar** — Buttons fit, and the mobile menu opens, changes pages and closes correctly
- **Text and cards** — Text is easy to read, long labels wrap and elements do not cover each other
- **Media** — The preview is visible and the selection buttons work
- **Gallery** — Tilted images keep the same order, the larger image fits the screen and Escape closes it
- **Form** — Fields fit, hints do not cover the message and the form blocks invalid data
- **Music** — Search and artist filters work together, and a message appears when nothing matches
- **Page controls** — Home opens the main page and the top button scrolls up with an animation

### Verification status

- Final build: completed successfully on the local computer.
- Rendering Music, Counter-Strike and My game on the server in both languages: passed.
- Contact form checks: all eight tested cases passed.
- All nine local video addresses: returned HTTP 200 with the type `video/mp4`.
- GitHub Actions build and publishing: the repository owner confirmed that both worked, and the website link opens correctly.
- All pages still need to be checked by hand at the required widths. A real email also needs to be sent and received. These checks are not marked as passed just because the code was reviewed.

### GitHub Actions workflow

- **`on.push.branches: [main]`** — Run after a push to main
- **`workflow_dispatch`** — Allow the user to start it by hand
- **`build`** — Download the code, prepare Node 22, run `npm ci` and `npm run build`, then upload `dist`
- **`needs: build`** — Wait until the build works before publishing
- **`pages: write`** — Allow publishing to Pages
- **`id-token: write`** — Allow a token that identifies the publishing job
- **`environment: github-pages`** — Connect the publishing job to Pages and show the website address
- **`concurrency`** — Stop several Pages publishing jobs from running at the same time

Vite's `base` is `/personal-website-R/`, the same as the repository name. Public videos use `import.meta.env.BASE_URL` so their addresses work both locally and on Pages.

## 📜 Assets and licenses

See [assets and licenses](credits.en.md).

## 👤 Author

**Dawid Głowacki**<br>
Student at **Lublin University of Technology**, **third** year, semester **5**.
