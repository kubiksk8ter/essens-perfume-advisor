# Essens perfume advisor

An interactive perfume advisor: the customer answers a few questions and gets perfume recommendations.

## Contents

- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Scripts](#scripts)
- [Tests](#tests)
- [Project structure](#project-structure)
- [Routes](#routes)
- [Product data](#product-data)
- [Adding a question](#adding-a-question)
- [Use of AI](#use-of-ai)

## Tech stack

- React 19, TypeScript, Vite
- Tailwind CSS (ESSENS colors and Roboto font)
- React Router for the screens
- react-i18next for texts (Czech for now)
- oxlint and oxfmt for linting and formatting
- Vitest for unit tests and Playwright for end-to-end tests

## Getting started

```bash
npm install
npm run dev
```

To run the end-to-end tests, install the Playwright browser once with
`npx playwright install chromium`.

## Scripts

| Command                | Description                                |
| ---------------------- | ------------------------------------------ |
| `npm run dev`          | Starts the development server              |
| `npm run build`        | Type-checks and creates a production build |
| `npm run preview`      | Serves the production build locally        |
| `npm run lint`         | Lints the code with oxlint                 |
| `npm test`             | Runs the unit tests with Vitest            |
| `npm run test:e2e`     | Runs the end-to-end tests with Playwright  |
| `npm run format`       | Formats files with oxfmt                   |
| `npm run format:check` | Checks formatting without changing files   |

## Tests

- **Unit test** (`src/utils/recommend.test.ts`, Vitest): the `recommend` function returns only exact
  matches, drops the least important answers when nothing matches and returns at most 3 products.
- **End-to-end test** (`e2e/quiz.spec.ts`, Playwright): goes through the whole quiz in the browser,
  checks the validation of an unanswered question and the recommended product, and restarts the quiz.
  Playwright starts the dev server itself.

## Project structure

| Path                                | Purpose                                                 |
| ----------------------------------- | ------------------------------------------------------- |
| `src/data/questions/questions.json` | Questions, options and their texts per language (`cs`)  |
| `src/data/questions/questions.ts`   | Types of the questions and answers                      |
| `src/data/products/products.json`   | Products, their texts and prices per language (`cs`)    |
| `src/data/products/products.ts`     | Type of a product                                       |
| `src/locales/cs.json`               | All texts shown in the UI                               |
| `src/utils/recommend.ts`            | Picks the recommended products from the answers         |
| `src/utils/recommend.test.ts`       | Unit test of `recommend`                                |
| `e2e/`                              | End-to-end tests (Playwright)                           |
| `src/components/QuestionWizard`     | Holds the current step and answers, navigates the steps |
| `src/components/QuestionStep`       | Reusable form step with validation                      |
| `src/components/OptionCard`         | One selectable option (a radio button styled as a card) |
| `src/components/Results`            | Results screen with the recommended products            |
| `src/components/ProductCard`        | Photo, name, description and price of one product       |
| `public/images/products`            | Two bottle images, one for women and one for men        |
| `src/index.css`                     | Theme colors and global classes (`btn-primary`, ...)    |

## Routes

| Route               | Screen                                   |
| ------------------- | ---------------------------------------- |
| `/`                 | Intro                                    |
| `/quiz/:questionId` | One question of the quiz                 |
| `/result`           | Recommended products (needs all answers) |

## Product data

The 20 products (10 women's, 10 men's) are taken from the ESSENS e-shop. Descriptions, prices and
images are used only for the purpose of this task.

To keep the project small, all women's products share one bottle image and all men's products share
another one, instead of a separate photo for each product.

Occasion and intensity are not published by ESSENS, so they are **my own estimates** based on the
fragrance notes. The scent types are mapped from the ESSENS categories (citrus, green and water
become `fresh`, wood and chypre become `woody`).

## Adding a question

1. Add the question, its options and their texts to `src/data/questions/questions.json`.
2. Add its id and option values to `OptionValues` in `src/data/questions/questions.ts`.

Option values must be unique across all questions.

## Use of AI

Claude Code was used as a coding assistant.
