# Essens perfume advisor

An interactive perfume advisor: the customer answers a few questions and gets perfume recommendations.

## Tech stack

- React 19, TypeScript, Vite
- Tailwind CSS (ESSENS colors and Roboto font)
- React Router for the screens
- react-i18next for texts (Czech for now)
- oxlint and oxfmt for linting and formatting

## Getting started

```bash
npm install
npm run dev
```

## Scripts

| Command                | Description                                |
| ---------------------- | ------------------------------------------ |
| `npm run dev`          | Starts the development server              |
| `npm run build`        | Type-checks and creates a production build |
| `npm run preview`      | Serves the production build locally        |
| `npm run lint`         | Lints the code with oxlint                 |
| `npm run format`       | Formats files with oxfmt                   |
| `npm run format:check` | Checks formatting without changing files   |

## Project structure

| Path                            | Purpose                                                 |
| ------------------------------- | ------------------------------------------------------- |
| `src/data/questions.ts`         | Questions and their options                             |
| `src/locales/cs.json`           | All texts shown in the UI                               |
| `src/components/QuestionWizard` | Holds the current step and answers, navigates the steps |
| `src/components/QuestionStep`   | Reusable form step with validation                      |
| `src/components/OptionCard`     | One selectable option (a radio button styled as a card) |
| `src/index.css`                 | Theme colors and global classes (`btn-primary`, ...)    |

## Routes

| Route               | Screen                   |
| ------------------- | ------------------------ |
| `/`                 | Intro                    |
| `/quiz/:questionId` | One question of the quiz |

## Adding a question

1. Add the question and its options to `src/data/questions.ts`.
2. Add its title to `questions` and the option labels to `options` in `src/locales/cs.json`.

Option values must be unique across all questions, because labels are looked up by value.
