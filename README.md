# PIROSMANI

A static tribute website to Niko Pirosmani, the self-taught Georgian painter known for his works on black oilcloth.

**Live site:** https://anipiro.github.io/PIROSMANI-JS/

![Home page](screenshots/home-desktop.png)

## What it does

- **Home page.** A greeting that changes with the time of day, a visit counter kept in a cookie, and a "painting of the day" picked from the gallery data by date.
- **Light and dark theme.** The ☀/☾ button switches the theme. The choice is saved in a cookie and applied before the page is drawn, so there is no flash.
- **Biography.** A short life story and a timeline whose years open and close.
- **Gallery.** Eight paintings loaded from a JSON file. Filter by subject, search by title, sort A–Z or Z–A, or press "Surprise me".
- **Favorites.** The ♡ on each card saves the painting in `localStorage`. Favorites stay after the browser is closed and stay in sync between open tabs.
- **Recently viewed.** The last four paintings opened in this tab, kept in `sessionStorage`.
- **Image viewer.** Clicking a painting opens it large with its caption. Previous and next buttons, the arrow keys and Escape all work, and the next picture is loaded in the background.
- **Style page with a quiz.** Six cards describe Pirosmani's technique, followed by a four-question quiz. The best score is saved.
- **Contact form.** Each field is checked on blur and again on submit. The painting list is filled from the JSON data. A draft is kept in `sessionStorage` while the tab is open (without the email address). The form is a front-end demo: it shows a success message but does not send anything.

![Gallery page with filters, search and sorting](screenshots/gallery-desktop.png)

![Quiz on the style page](screenshots/style-quiz-desktop.png)

## How it is built

| Part | Technology |
| --- | --- |
| Pages | HTML5, one file per page |
| Styling | CSS3, one stylesheet (`css/style.css`) with a light theme |
| Behaviour | Vanilla JavaScript, ES modules, no framework |
| Gallery logic | TypeScript in `src/`, compiled by `tsc` into `js/lib/` |
| Data | `data/paintings.json`, loaded with `fetch` |
| Tests | Jest |
| Code quality | ESLint, Prettier, Husky and lint-staged |
| Hosting | GitHub Pages |

The compiled files in `js/lib/` are in the repository, so the site runs without a build. After changing a `.ts` file, run `npm run build`. The five pages all load `js/main.js`, which imports the other modules and starts each one.

| File | What it does |
| --- | --- |
| `js/main.js` | Entry point; loads the quiz with a dynamic `import()` |
| `js/nav.js` | Mobile menu, active link, back-to-top button |
| `js/theme-init.js`, `js/theme.js` | Theme cookie and the theme button |
| `js/cookies.js` | `setCookie`, `getCookie` |
| `js/storage.js` | `StorageBox` constructor function for JSON in Web Storage |
| `js/lists.js` | `SavedList` class and its subclasses `Favorites` and `RecentList` |
| `js/painting.js` | `Painting` class and loading the JSON data |
| `js/gallery.js` | Cards, filters, search, sorting, favorites, recently viewed |
| `js/modal.js` | The large image viewer |
| `js/home.js` | Greeting, visit counter, painting of the day |
| `js/timeline.js` | Opening and closing the biography timeline |
| `js/form.js` | Contact form checks and draft |
| `js/quiz.js` | `Quiz` class with private fields |
| `js/utils.js` | `createElement`, `debounce`, `wait`, `loadImage` |
| `src/*.ts` | Filtering, sorting and validation, written in TypeScript |
| `js/lib/*.js` | The same files compiled to JavaScript, not edited by hand |
| `tests/*.test.js` | Jest tests for `js/lib/` |
| `scripts/stats.js` | Node script that prints a coloured report of the data with chalk |

## Run it locally

The scripts use ES modules and `fetch`, so the pages must be served over HTTP. Opening `index.html` straight from the file system will not load them.

```sh
git clone https://github.com/anipiro/PIROSMANI-JS.git
cd PIROSMANI-JS
npx serve .
```

Any static server works, for example `python -m http.server 8000` or the Live Server extension in VS Code.

## Development

Node 22 is listed in `.nvmrc` (`nvm use`).

```sh
npm install        # also sets up the Git hooks (Husky)
npm run build      # compile src/*.ts into js/lib/
npm test           # run the Jest tests
npm run lint       # ESLint
npm run format     # Prettier
npm run stats      # coloured report of the painting data
```

Before each commit, Husky runs lint-staged, which runs ESLint and Prettier on the changed files only. Before each push it runs the tests.

## Credits

- Subject: Niko Pirosmani (1862–1918).
- Images: public domain, from Wikimedia Commons, as noted in the gallery footer.
