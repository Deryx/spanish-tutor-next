# Spanish Tutor

A web-based Spanish learning application built with Next.js. Spanish
Tutor helps learners build vocabulary, practice verb conjugations, and
track learning progress through focused, interactive activities.

## Overview

Spanish Tutor organizes practice into two learning areas:

-   **Verbs:** Study common Spanish verbs and practice their
    conjugations across five indicative tenses.
-   **Vocabulary:** Build Spanish-to-English word recognition and recall
    using a categorized vocabulary library.
-   **Progress:** Review learning results, accuracy, and items that need
    more practice.

The application currently provides a library of **106 common verbs**,
**1,000+ vocabulary words**, and **9 practice activities**.

## Features

### Verb practice

  -----------------------------------------------------------------------
  Activity                            Description
  ----------------------------------- -----------------------------------
  Verb flashcards                     Review Spanish verbs and their
                                      conjugated forms.

  Conjugator                          Practice entering the correct
                                      conjugation for each subject
                                      pronoun.

  Verb slider                         Match conjugated verb forms with
                                      the appropriate Spanish pronouns.
  -----------------------------------------------------------------------

The verb library is organized around five tenses:

-   Present
-   Preterite
-   Imperfect
-   Conditional
-   Future

### Vocabulary practice

  -----------------------------------------------------------------------
  Activity                            Description
  ----------------------------------- -----------------------------------
  Vocabulary flashcards               Study Spanish words and their
                                      English translations.

  Completion                          Complete missing letters in Spanish
                                      words, including accented
                                      characters.

  Fill in                             Recall and enter the complete
                                      Spanish word from its translation.

  Quiz                                Select the correct translation from
                                      multiple choices.

  Scramble                            Rearrange letters to form the
                                      correct Spanish word.

  Vocabulary slider                   Match Spanish words with their
                                      English translations.
  -----------------------------------------------------------------------

Vocabulary entries include the Spanish word, English translation,
pronunciation, and category.

### Progress tracking

The Progress area provides a view of learning results for vocabulary and
verbs. The application describes a review progression in which correctly
answered items move up a box, helping learners identify mastered
material and items due for review.

## Technology stack

  -----------------------------------------------------------------------------------
  Technology                                      Purpose
  ----------------------------------------------- -----------------------------------
  [Next.js 16](https://nextjs.org/)               Application framework and routing

  [React 19](https://react.dev/)                  User interface

  [TypeScript](https://www.typescriptlang.org/)   Static typing

  [Tailwind CSS 4](https://tailwindcss.com/)      Styling

  [dnd-kit](https://dndkit.com/)                  Drag-and-drop and sortable
                                                  interactions

  [ESLint](https://eslint.org/)                   Code quality and linting
  -----------------------------------------------------------------------------------

### Backend

Spanish Tutor retrieves its learning data from a separate Spanish API.
The frontend uses the API to load dictionary entries, categories, verbs,
tenses, and conjugation data.

The frontend expects the API to expose routes under `/api`, including:

-   `/api/Dictionary`
-   `/api/Categories`
-   `/api/Verbs`
-   `/api/Tenses`
-   `/api/verbs/conjugations-wide`
-   `/api/verbs/{verbId}/conjugations-wide/tense/{tenseId}`

The API base URL is configured through the `NEXT_PUBLIC_API_URL`
environment variable.

## Getting started

### Prerequisites

Install the following before running the application:

-   [Node.js](https://nodejs.org/) 20.9 or later
-   npm (included with Node.js)
-   Access to a running Spanish API instance

### 1. Clone the repository

``` bash
git clone https://github.com/Deryx/spanish-tutor-next.git
cd spanish-tutor-next
```

### 2. Install dependencies

``` bash
npm install
```

### 3. Configure the API connection

Create a `.env.local` file in the project root:

``` env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Replace the example URL with the base URL of your running Spanish API.

For example, if your API is hosted at `https://api.example.com`,
configure:

``` env
NEXT_PUBLIC_API_URL=https://api.example.com
```

Use the API's base URL only; do not append `/api` to the value. The
application adds the API route paths itself.

Make sure the API is running and accessible before starting the
frontend. The application retrieves data from the API when its learning
pages load.

> **Note:** `NEXT_PUBLIC_` variables are included in the browser bundle
> by Next.js. Do not put passwords, private keys, or other secrets in
> this variable.

### 4. Start the development server

``` bash
npm run dev
```

Open <http://localhost:3000> in your browser.

The development server supports hot reloading as you modify the source
files.

## Available scripts

  -----------------------------------------------------------------------
  Command                             Description
  ----------------------------------- -----------------------------------
  `npm run dev`                       Start the Next.js development
                                      server.

  `npm run build`                     Create an optimized production
                                      build.

  `npm run start`                     Start the production server. Run
                                      after building.

  `npm run lint`                      Run ESLint.

  `npm run lint:fix`                  Run ESLint and automatically fix
                                      supported issues.
  -----------------------------------------------------------------------

### Production build

To build and run the application in production mode:

``` bash
npm run build
npm run start
```

By default, the production server listens on port `3000`.

## Project structure

The repository is organized around the Next.js App Router.

``` text
spanish-tutor-next/
├── app/
│   ├── verbs/
│   │   ├── flashcard/
│   │   ├── conjugator/
│   │   └── slider/
│   ├── vocabulary/
│   │   ├── flashcard/
│   │   ├── completion/
│   │   ├── fill-in/
│   │   ├── quiz/
│   │   ├── scramble/
│   │   └── slider/
│   ├── stats/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
├── lib/
│   ├── database.ts
│   └── helpers.ts
├── public/
├── types/
│   ├── verbs.ts
│   └── vocabulary.ts
├── .gitignore
├── next.config.ts
├── package.json
├── package-lock.json
└── tsconfig.json
```

### Key directories

-   **`app/`** --- Application routes and page-level components. The App
    Router organizes the verb, vocabulary, and progress experiences.
-   **`components/`** --- Shared interface components used across the
    application.
-   **`lib/`** --- Shared application logic, including API data-access
    functions and helpers.
-   **`public/`** --- Static assets.
-   **`types/`** --- TypeScript definitions for verbs, conjugations,
    tenses, vocabulary, and categories.

## API data access

API requests are centralized in `lib/database.ts`.

The `getDatabaseData<T>()` helper retrieves typed data from the
configured API. Additional helpers retrieve conjugation sets, handle
missing conjugations, and select random conjugation sets for practice.

The frontend uses the following core data models:

-   **Verb:** Infinitive, English translation, and pronunciation.
-   **Tense:** Tense identifier and display name.
-   **Conjugation:** A conjugated form associated with a verb, subject,
    and tense.
-   **ConjugationSet:** Conjugated forms grouped by subject pronoun.
-   **Category:** A vocabulary category.
-   **Vocabulary:** Spanish word, English translation, pronunciation,
    and category.

If learning content does not load, verify that the API is running,
`NEXT_PUBLIC_API_URL` points to the correct host, and the required API
routes are responding successfully.

## Development notes

-   The application uses the Next.js App Router.
-   Page-level data loading uses asynchronous server components.
-   Shared API access logic is maintained in `lib/database.ts`.
-   TypeScript interfaces and types are maintained in `types/`.
-   Tailwind CSS is used for responsive styling.
-   The API and frontend are maintained as separate projects.

## Deployment

The application can be deployed to a hosting platform that supports
Next.js, such as [Vercel](https://vercel.com/), or to a Node.js hosting
environment.

For production deployment:

1.  Configure `NEXT_PUBLIC_API_URL` with the production API base URL.
2.  Ensure the API is publicly reachable from the deployed application
    and browser where applicable.
3.  Configure the API's CORS policy to allow requests from the frontend
    origin if browser-side requests require it.
4.  Install dependencies with `npm ci`.
5.  Build the application with `npm run build`.
6.  Start the production server with `npm run start`, or use the hosting
    platform's supported Next.js deployment workflow.

Because the application uses `NEXT_PUBLIC_API_URL`, configure the
correct value for the environment in which the Next.js build is
produced. Do not expose API credentials or other secrets through public
environment variables.

For more information, see the [Next.js deployment
documentation](https://nextjs.org/docs/app/building-your-application/deploying).

## Contributing

Contributions, suggestions, and bug reports are welcome.

1.  Fork the repository.
2.  Create a feature branch.
3.  Make your changes.
4.  Run the linter and production build.
5.  Submit a pull request describing the changes.

## License

No license is currently specified in this repository. Unless a license
is added, the project should be treated as having all rights reserved;
check with the repository owner before redistributing or reusing its
code.
