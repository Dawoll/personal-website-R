# Dawid Głowacki — Personal website

Open the **Project** on **GitHub Pages**: [personal-website-R](https://dawoll.github.io/personal-website-R/) <br>
Open the **repository** on **GitHub**: [personal-website-R](https://github.com/Dawoll/personal-website-R) <br>
Otwórz **polskie ReadMe** [PL README](README.pl.md)


**Brief Project Description** <br>
A responsive personal website created as a course project during my **third** year of study for **Internet Applications**. <br>
The website presents **my interests** and **my game project**. It develops the previous website using **React**, **JSX**, reusable components, **props** and **useState**. <br>
The website is available in **Polish** and **English**, with **light** and **dark** themes.

## 🛠️ Technologies

- **React and JSX** — components, props, state and event handlers.
- **JavaScript** — website interactions and saved preferences.
- **HTML5** — semantic page structure and forms.
- **CSS3** — styling, responsive layouts and transitions.
- **React Router** — navigation using **HashRouter**.
- **Node.js and npm** — project dependencies and scripts.
- **Vite** — local development and production builds.
- **Git and GitHub** — version control and source repository.
- **GitHub Actions** — automatic building and deployment after a push to **main**.
- **GitHub Pages** — static website hosting.
- **Web3Forms** — an external service that forwards form submissions to the configured email address.

## 📌 Run locally

1. Download the repository as a **ZIP** and extract it, or clone it with **Git**.
2. Open the project folder containing **`package.json`** in **Visual Studio Code**.
3. Install **Node.js 22.12 or later in the Node 22 release line**, then run:

```sh
npm ci
npm run dev
```

Open the address printed by **Vite**. The project uses the base path **`/personal-website-R/`**. <br>
In **Windows PowerShell**, use **`npm.cmd`** instead of **`npm`** if script execution is blocked.

To build and preview the production version:

```sh
npm run build
npm run preview
```

The build is generated in **`dist`**. The ZIP submitted for the course should omit **`node_modules`**, **`dist`** and **`.git`**.

## 📖 Documentation

To learn about the **main features** and **technical choices**, [read the documentation](docs/documentation.en.md) <br>
Read about the **licenses** of the materials used: [assets and licenses](docs/credits.en.md)

The project contains **17 interface components** and **20 useState calls in 10 modules**. <br>
New features include **song search and artist filtering**, **expanding and collapsing song lists**, **manual animation selection**, and **a message counter and form reset control**. <br>
Existing features include **theme and language switching**, **email copying**, **image previews**, **video selection**, **smooth scrolling** and **the contact form**.

## 👤 Author

**Dawid Głowacki**<br>
Student at **Lublin University of Technology**, **third** year, semester **5**.
