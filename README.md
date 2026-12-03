# htdocs

A structured collection of **35 vanilla JavaScript and front-end web development projects** organized into **15 directories**, covering DOM manipulation, accessibility, debugging, regular expressions, form validation, dates, audio events, Maps and Sets, `localStorage` CRUD operations, object-oriented classes, functional programming, and asynchronous API integration.

---

## Table of Contents

- [Project Description](#project-description)
- [Project Background and Purpose](#project-background-and-purpose)
- [Project Features](#project-features)
- [Technologies Used](#technologies-used)
- [Project Structure](#project-structure)
- [Installation and Setup](#installation-and-setup)
- [How to Run](#how-to-run)
- [Usage](#usage)
- [Project Information](#project-information)
- [Future Improvements](#future-improvements)
- [License](#license)

---

## Project Description

**htdocs** is a self-contained repository of browser-based mini-applications and standalone JavaScript programs designed to practice and demonstrate core front-end programming concepts without relying on external frameworks or build tools.

- **What it is:** A multi-project workspace containing **28 interactive web applications** (`index.html`, `styles.css`, `script.js`) and **7 standalone JavaScript modules/programs** (`script.js`).
- **What problem it solves:** Consolidates practical, working examples of everyday front-end behaviors—such as filtering, modal lightboxes, accessible tabs and menus, regex matching, client-side validation, persistent browser storage, audio playback, sorting visualization, and REST/JSON API fetching—into one navigable repository.
- **Primary purpose:** Serve as an educational portfolio and hands-on code reference demonstrating progressive JavaScript mastery from basic DOM events to asynchronous programming.
- **Intended users:** Students, instructors, and beginner-to-intermediate web developers studying core HTML, CSS, and vanilla JavaScript concepts.

---

## Project Background and Purpose

This repository was developed iteratively between **November 19, 2026** and **December 3, 2026** (as recorded in the Git commit history) under a standard `htdocs` web-root workspace. Many of the exercises and applications follow the **freeCodeCamp JavaScript** curriculum labs and projects (evidenced by references in page titles, footers, and freeCodeCamp-hosted datasets/assets).

Rather than keeping exercises scattered across isolated files, each topic is grouped into dedicated folders—or placed as a standalone capstone-style project—to highlight how specific language features and browser APIs apply to real interactive interfaces.

---

## Project Features

All features listed below are implemented in the current repository:

### 1. DOM Manipulation and Events
| Project | Implemented Features |
| :--- | :--- |
| **Storytelling App** | Displays short stories across three genres (*Scary*, *Funny*, *Adventure*) and dynamically changes the story container border color. |
| **Emojie Reactor** | Four interactive emoji reaction buttons (`😊`, `😕`, `😠`, `😍`) that increment individual counters up to a `10/10` cap. |
| **Favorite Icon Toggler** | Interactive device list (*PC*, *Phone*, *Laptop*) with clickable heart icons toggling between `♡` and filled `❤` states. |
| **Music Instrument Filter** | Dropdown filter displaying 10 student instruments with prices across *All*, *Woodwinds*, *Brass*, and *Percussion* categories. |
| **Rock Paper Scissor Game** | Player-vs-computer game with collapsible rules (`<details>`), live score tracking, first-to-3 victory detection, and game reset. |
| **Real Time Counter** | Live textarea character counter (`0/50`) that enforces a 50-character maximum and turns the counter text red at the limit. |
| **Lightbox Viewer** | Three-image exhibition gallery that opens full-size artwork inside a modal lightbox overlay and closes via button or backdrop click. |
| **Football Team Cards** | Renders 1986 Argentina team statistics (team, year, head coach), marks the team captain, and filters player cards by position. |

### 2. JavaScript and Accessibility
| Project | Implemented Features |
| :--- | :--- |
| **Planets Tablist** | Accessible ARIA `tablist` / `tab` / `tabpanel` interface switching between *Earth*, *Saturn*, and *Mars* using `aria-selected`, `aria-controls`, and `hidden`. |
| **Note Taking App** | Editable card (`contenteditable="true"`) that detects changes between `focus` and `blur` and announces `"Note saved successfully!"` via an `aria-live="polite"` region. |
| **Theme Switcher** | Accessible dropdown menu (`aria-haspopup`, `aria-expanded`, `role="menu"`, `role="menuitem"`) switching between *light*, *dark*, and *ocean* themes with live status announcements. |

### 3. Debugging & Error Handling
| Project | Implemented Features |
| :--- | :--- |
| **Library Book Search** | Searches an array of 9 book titles using `try` / `catch` / `finally` blocks to handle empty inputs, missing titles, and post-scan status updates. |
| **Random Background Color Changer** | Randomly selects a dark hex color from a predefined array, updates the page background color, and displays the active hex code. |

### 4. Basic Regex
| Project | Implemented Features |
| :--- | :--- |
| **Spam Filter** | Evaluates text against five regular expressions covering common spam phrases and leetspeak obfuscations (e.g., `free money`, `stock alert`, `dear friend`). |
| **Palindrome Checker** | Strips non-alphanumeric characters, ignores case, and checks whether input reads the same forward and backward (via button click or `Enter` key). |
| **RegEx Sandbox** | Tests custom regular expression patterns with optional `i` and `g` flags against a `contenteditable` test string and highlights matched substrings. |
| **Spinal Case Converter** | Standalone JS function `spinalCase(str)` converting camelCase, spaces, and underscores into lowercase hyphenated spinal case. |
| **Pig Latin Translator** | Standalone JS function `translatePigLatin(str)` converting vowel- and consonant-cluster-initial words into Pig Latin. |
| **Smart Word Replacement Function** | Standalone JS function `myReplace(str, before, after)` replacing a target word while preserving its original leading capitalization. |

### 5. Form Validation
| Project | Implemented Features |
| :--- | :--- |
| **Envelope Budget App** | Tracks monthly income, rent, and dynamically added expense entries under *Food*, *Utilities*, and *Entertainment*; rejects scientific-notation inputs (`\d+e\d+`) and computes surplus or deficit. |
| **Customer Complaint Form** | Validates full name, email format, order number (`2024######`), product code (`XX##-X###-XX#`), positive integer quantity, complaint checkboxes, solution radio selection, and conditional 20+ character descriptions with red/green border feedback. |

### 6. Dates, Media, Data Structures, and Persistence
| Project | Implemented Features |
| :--- | :--- |
| **Date Conversion Program** | Standalone JS module logging the current date/time and exposing `formatDateMMDDYYYY(date)` and `formatDateLong(date)` helpers. |
| **Music Player** | HTML5 `Audio` player with a 5-song playlist, play/pause/next/previous buttons, active track highlighting (`aria-current="true"`), dynamic `aria-label` updates, and automatic advance on track end. |
| **Build a Drum Machine** | Nine-pad drum machine (`Q`, `W`, `E`, `A`, `S`, `D`, `Z`, `X`, `C`) playable by click or keyboard `keydown`, displaying the active sound label and brief pad highlight. |
| **Plant Nursery Catalog** | Standalone JS program using a `Map` to track lavender cultivar pot stock (`sellPlants`, `removePlant`, `displayCatalog`) and a `Set` to list unique common names (`displayPlantsSet`). |
| **Todo App using Local Storage** | Full CRUD task manager storing tasks (`title`, `date`, `description`) in `localStorage` (`"data"`), featuring edit/delete actions and a `<dialog>` confirmation modal for unsaved changes. |
| **Bookmark Manager App** | Category-organized bookmark manager (*News*, *Entertainment*, *Work*, *Miscellaneous*) supporting add, view, and delete operations persisted in `localStorage` (`"bookmarks"`) with validation. |

### 7. Object-Oriented Programming, Functional Programming, and Asynchronous JavaScript
| Project | Implemented Features |
| :--- | :--- |
| **Shopping Cart** | Dessert storefront built with `Dessert` and `ShoppingCart` ES6 classes; supports 12 items, toggleable cart view, per-item quantity tracking, 8.25% tax calculation, and clear-cart confirmation. |
| **Project Idea Board** | Standalone JS classes (`ProjectIdea`, `ProjectIdeaBoard`) and status enum (`projectStatus`) for pinning/unpinning ideas, updating statuses, and formatting board summaries. |
| **Bank Account Management Program** | Standalone `BankAccount` class supporting `deposit`, `withdraw`, `checkBalance`, `listAllDeposits`, and `listAllWithdrawals` with validation and transaction history. |
| **Recipe Ingredient Converter** | Uses curried functions (`convertQuantity`, `adjustForServings`) to scale and convert ingredient quantities across *cup*, *gram*, *ounce*, and *teaspoon*. |
| **Sorting Visualizer** | Generates a 5-element random array (`1–100`) and visualizes each comparison and swap of a bubble sort pass-by-pass with dashed red borders on compared elements. |
| **fCC Authors Page** | Fetches author profiles asynchronously from `authors.json` and paginates them 8 cards at a time with a **Load More Authors** control. |
| **fCC Forum Leaderboard** | Fetches live topics from `latest.json` and renders a table with topic links, category badges, participant avatars, reply counts, abbreviated view counts (`k`), and relative activity times. |
| **Weather App** | Fetches current weather data for 6 selectable cities (*New York*, *Los Angeles*, *Chicago*, *Paris*, *Tokyo*, *London*) and displays weather icon, condition, temperature, feels-like, humidity, wind, and gust with `N/A` fallbacks. |

---

## Technologies Used

| Category | Technologies & APIs |
| :--- | :--- |
| **Core Languages** | HTML5, CSS3, JavaScript (ES6+: classes, arrow functions, destructuring, spread syntax, template literals, optional chaining `?.`, nullish coalescing `??`, `async`/`await`) |
| **Browser & Web APIs** | DOM Manipulation & Event API, HTML5 `Audio` API, Web Storage API (`localStorage`), `<dialog>` Modal API, `Fetch` API, `contenteditable`, WAI-ARIA (`role`, `aria-live`, `aria-selected`, `aria-expanded`, `aria-controls`, `aria-current`) |
| **Built-in JS Structures** | `RegExp`, `Date`, `Map`, `Set`, `JSON`, `Error` (`try`/`catch`/`finally`) |
| **External Assets & APIs** | Google Fonts (`Lato`, `Roboto Mono`), freeCodeCamp CDN (`cdn.freecodecamp.org` images, audio clips, and JSON feeds), freeCodeCamp Weather Proxy API (`weather-proxy.freecodecamp.rocks`) |
| **Tooling & Environment** | Git, any modern web browser, optional local static HTTP server (Apache/XAMPP `htdocs` or Python `http.server`), optional Node.js (for standalone `.js` scripts) |

> **Note:** This repository uses zero third-party npm packages, bundlers, or front-end frameworks.

---

## Project Structure

Directories below are sorted **chronologically from oldest to newest** based on filesystem creation timestamps (`stat`) and verified against the Git commit history. Repetitive web application triplets (`index.html`, `styles.css`, `script.js`) are grouped for readability.

```text
htdocs/
├── DOM Manipulation and Events/
│   ├── Storytelling App/
│   │   └── index.html, styles.css, script.js
│   ├── Emojie Reactor/
│   │   └── index.html, styles.css, script.js
│   ├── Favorite Icon Toggler/
│   │   └── index.html, styles.css, script.js
│   ├── Music Instrument Filter/
│   │   └── index.html, styles.css, script.js
│   ├── Rock Paper Scissor Game/
│   │   └── index.html, styles.css, script.js
│   ├── Real Time Counter/
│   │   └── index.html, styles.css, script.js
│   ├── Lightbox Viewer/
│   │   └── index.html, styles.css, script.js
│   └── Football Team Cards/
│       └── index.html, styles.css, script.js
│
├── JavaScript and Accessibility/
│   ├── Planets Tablist/
│   │   └── index.html, styles.css, script.js
│   ├── Note Taking App/
│   │   └── index.html, styles.css, script.js
│   └── Theme Switcher/
│       └── index.html, styles.css, script.js
│
├── Debugging/
│   ├── Library Book Search/
│   │   └── index.html, styles.css, script.js
│   └── Random Background Color Changer/
│       └── index.html, styles.css, script.js
│
├── Basic Regex/
│   ├── Spam Filter/
│   │   └── index.html, styles.css, script.js
│   ├── Palindrome Checker/
│   │   └── index.html, styles.css, script.js
│   ├── RegEx Sandbox/
│   │   └── index.html, styles.css, script.js
│   ├── Spinal Case Converter/
│   │   └── script.js
│   ├── Pig Latin Translator/
│   │   └── script.js
│   └── Smart Word Replacement Function/
│       └── script.js
│
├── Form Validation/
│   ├── Envelope Budget App/
│   │   └── index.html, styles.css, script.js
│   └── Customer Complaint Form/
│       └── index.html, styles.css, script.js
│
├── Dates/
│   └── Date Conversion Program/
│       └── script.js
│
├── Audio and Video Events/
│   └── Music Player/
│       └── index.html, styles.css, script.js
│
├── Build a Drum Machine/
│   └── index.html, styles.css, script.js
│
├── Maps and Sets/
│   └── Plant Nursery Catalog/
│       └── script.js
│
├── localStorage and CRUD Operations/
│   ├── Todo App using Local Storage/
│   │   └── index.html, styles.css, script.js
│   └── Bookmark Manager App/
│       └── index.html, styles.css, script.js
│
├── Classes/
│   ├── Shopping Cart/
│   │   └── index.html, styles.css, script.js
│   └── Project Idea Board/
│       └── script.js
│
├── Bank Account Management Program/
│   └── script.js
│
├── Functional Programming/
│   ├── Recipe Ingredient Converter/
│   │   └── index.html, styles.css, script.js
│   └── Sorting Visualizer/
│       └── index.html, styles.css, script.js
│
├── Asynchronous JavaScript/
│   ├── fCC Authors Page/
│   │   └── index.html, styles.css, script.js
│   └── fCC Forum Leaderboard/
│       └── index.html, styles.css, script.js
│
├── Weather App/
│   └── index.html, styles.css, script.js
│
└── README.md
```

### Purpose of Key Directories and Files

- **Topic Directories (`DOM Manipulation and Events/`, `JavaScript and Accessibility/`, `Debugging/`, `Basic Regex/`, `Form Validation/`, `Dates/`, `Audio and Video Events/`, `Maps and Sets/`, `localStorage and CRUD Operations/`, `Classes/`, `Functional Programming/`, `Asynchronous JavaScript/`):** Group related labs and exercises by JavaScript concept or browser API.
- **Standalone Project Directories (`Build a Drum Machine/`, `Bank Account Management Program/`, `Weather App/`):** Root-level projects that stand on their own outside a multi-project topic folder.
- **`index.html`:** Page markup and semantic/ARIA structure for each of the 28 browser applications.
- **`styles.css`:** Dedicated styling and layout rules for each web application.
- **`script.js`:** Client-side interactivity for web applications, or standalone logic/classes for the 7 script-only exercises.
- **`README.md`:** Repository documentation (this file).

---

## Installation and Setup

### Prerequisites
- A modern web browser (Chrome, Firefox, Edge, or Safari)
- **Git** (to clone the repository)
- *(Optional)* **Python 3**, **Apache / XAMPP**, or **VS Code Live Server** to serve files over `http://localhost`
- *(Optional)* **Node.js** to run the 7 standalone `script.js` programs from the command line
- **Internet connection** for projects that load remote images, audio files, fonts, or JSON APIs (*Lightbox Viewer*, *Music Player*, *Build a Drum Machine*, *fCC Authors Page*, *fCC Forum Leaderboard*, *Weather App*)

### Setup Steps
1. Clone the repository:
   ```bash
   git clone git@github.com:Cee-Ry/htdocs.git
   ```
2. Navigate into the project root:
   ```bash
   cd htdocs
   ```
3. No dependency installation or build step (`npm install`, compilation, etc.) is required.

---

## How to Run

### Running the Web Applications (28 Projects)

#### Option 1: Using a Local Static HTTP Server (Recommended)
Serving the repository over HTTP ensures `fetch` requests and `localStorage` behave consistently under a proper localhost origin:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/` in your browser and select any project directory (for example, `http://localhost:8000/Weather%20App/`).

> If placed inside an Apache/XAMPP `htdocs` directory, start Apache and browse to `http://localhost/<folder-path>/`.

#### Option 2: Opening Directly in a Browser
Open any project's `index.html` file directly in your browser (for example, from your file manager or via terminal on Linux):

```bash
xdg-open "Weather App/index.html"
```

### Running the Standalone JavaScript Programs (7 Projects)

Execute any script-only exercise with Node.js (wrap paths containing spaces in quotes):

```bash
node "Basic Regex/Pig Latin Translator/script.js"
node "Dates/Date Conversion Program/script.js"
node "Maps and Sets/Plant Nursery Catalog/script.js"
```

> **Note:** Four scripts—`Basic Regex/Spinal Case Converter/script.js`, `Basic Regex/Smart Word Replacement Function/script.js`, `Classes/Project Idea Board/script.js`, and `Bank Account Management Program/script.js`—define functions or classes without printing output on load. You can test them interactively in a browser DevTools console or preload them in Node.js (e.g., `node -i -e "$(cat 'Bank Account Management Program/script.js')"`).

---

## Usage

- **Interactive UI & Accessibility Apps:** Open the corresponding `index.html` and interact via buttons, `<select>` dropdowns, `contenteditable` fields, or ARIA tab/menu controls.
- **Validation & Storage Apps:**
  - *Customer Complaint Form*: Fill out fields and change focus (`change` event) or click **Submit** to see valid (green) and invalid (red) border indicators.
  - *Envelope Budget App*: Enter total monthly income, rent, and add dynamic expense rows by category before clicking **Calculate Remaining Budget**.
  - *Todo App using Local Storage* & *Bookmark Manager App*: Create, view, edit, or delete entries; changes persist automatically in your browser's `localStorage`.
- **Audio Projects:**
  - *Music Player*: Click any song in the playlist or use the **Play**, **Pause**, **Previous**, and **Next** buttons.
  - *Build a Drum Machine*: Click any of the 9 pads or press keys `Q`, `W`, `E`, `A`, `S`, `D`, `Z`, `X`, or `C` on your keyboard.
- **API-Driven Projects:**
  - *fCC Authors Page*: Loads the first 8 authors automatically; click **Load More Authors** to paginate through the rest.
  - *fCC Forum Leaderboard*: Automatically fetches and renders the latest forum topics on page load.
  - *Weather App*: Choose a city from the dropdown and click **Get Weather** to display live conditions.

---

## Project Information

| Field | Details |
| :--- | :--- |
| **Project Type** | Academic / Practice Repository (Web Development & JavaScript Labs) |
| **Course / Subject** | `[Course / Subject Name]` *(not specified inside repository files)* |
| **Institution** | `[School / University Name]` *(not specified inside repository files)* |
| **Development Status** | Completed (35 projects across 15 directories; latest commit `f2d7683` on 2026-12-03) |
| **Author / Contributor** | `Cee-Ry` (`eduaveceasar@gmail.com`) |

---

## Future Improvements

The following enhancements are suggested extensions and are **not** currently implemented:

- **Root Navigation Portal:** Add a top-level `index.html` dashboard linking to all 28 web apps and summarizing the 7 standalone scripts.
- **Data Persistence Upgrades:** Persist edits in the *Note Taking App* and cart items in the *Shopping Cart* using `localStorage`.
- **Expanded Keyboard Accessibility:** Add arrow-key navigation to *Planets Tablist* and `Escape`-key dismissal to *Lightbox Viewer* and *Theme Switcher*.
- **Weather App Enhancements:** Add custom city text search, loading indicators, and a Celsius/Fahrenheit toggle.
- **Automated Testing:** Add unit tests (e.g., via Node's built-in `node:test` runner) for the standalone algorithm and class modules (`spinalCase`, `translatePigLatin`, `myReplace`, `BankAccount`, `ProjectIdeaBoard`, and `Plant Nursery Catalog`).
- **Consistency Cleanup:** Standardize minor folder name spellings (e.g., `Emojie Reactor`, `Rock Paper Scissor Game`) and add an explicit license file.

---

## License

No license has been specified for this repository.
