# Dawid Głowacki - Personal website

Open the **website**: [GitHub Pages](https://dawoll.github.io/personal-website-R/) <br>
Open the **code**: [GitHub repository](https://github.com/Dawoll/personal-website-R) <br>
Otwórz **polskie README**: [PL README](README.pl.md)


**About the project** <br>
This is my personal website for the **Internet Applications** course in my **third** year at university. <br>
It presents **my interests**, **favourite music**, **Counter-Strike clips** and **my game project**. <br>
This project is a **React** version of my previous website. The code uses **components**, **props**, **useState** and **React events**. <br>
The website works in **Polish** and **English** and has a **light** and **dark** theme.

## 🛠️ Technologies

- **React and JSX** - build the page with components.
- **JavaScript** - make buttons, filters and other features work.
- **HTML5 and CSS3** - organise the content and style the page for different screen sizes.
- **Node.js and npm** - install the packages and run the project.
- **Vite** - run the website locally and build the final version.
- **Git and GitHub** - save the code and keep a history of changes.
- **GitHub Actions** - build and publish the website after a push to **main**.
- **GitHub Pages** - host the website online.
- **Web3Forms** - send messages from the contact form to my email address.

## 📌 Run locally

First, install **Node.js version 22.12 or a newer version from the Node 22 series**. This also installs **npm**.

1. **Download the project.** Clone the repository:

   ```sh
   git clone https://github.com/Dawoll/personal-website-R.git
   cd personal-website-R
   ```

   You can also choose **Code → Download ZIP** on GitHub and extract the ZIP file.

2. **Open the project folder in Visual Studio Code.** Use the folder that contains **`package.json`** and open **Terminal → New Terminal**.

3. **Install the packages:**

   ```sh
   npm install
   ```

   This command downloads the packages the project needs, such as React and Vite. It saves them in **`node_modules`**.

4. **Start the local server:**

   ```sh
   npm run dev
   ```

   Open the address shown in the terminal, usually **http://localhost:5173/personal-website-R/**. Keep the terminal open while using the website. Press **Ctrl+C** to stop the server.

5. **Build the final version (optional):**

   ```sh
   npm run build
   ```

   The files are saved in **`dist`**. To preview this version, run:

   ```sh
   npm run preview
   ```

**Windows PowerShell:** if `npm` is blocked, use **`npm.cmd`** instead:

```powershell
npm.cmd install
npm.cmd run dev
```

GitHub Actions uses **`npm ci`** to install the exact package versions from **`package-lock.json`** before building the website.

## 📖 Documentation

Read about the **features** and **code**: [English documentation](docs/documentation.en.md) <br>
Read about the **assets and licenses**: [credits](docs/credits.en.md)

**Additional features using useState:**

- **Search for songs and filter them by artist.**
- **Expand or collapse all song lists.**
- **Choose a character animation from a list.**
- **Count message characters and clear the contact form.**

**Features kept from the previous website:**

- **Switch between light and dark themes.**
- **Switch between Polish and English.**
- **Animated icons.**
- **Copy the email address.**
- **Open larger images.**
- **Choose a video and play the next clip automatically.**
- **Scroll smoothly to the top.**
- **Open and close the mobile menu.**
- **Send a message through the contact form.**

The code has **17 interface components** and calls **useState 20 times in 10 modules**. You can read what they do in the documentation.

## 👤 Author

**Dawid Głowacki**<br>
Student at **Lublin University of Technology**, **third** year, semester **5**.
