# QA Training Starter Pack

Practice code for Weeks 2-4 of the QA to AI Quality Engineering programme.

## One-time setup (Session 3 homework)
1. Install **Node.js LTS** from https://nodejs.org, **VS Code** from https://code.visualstudio.com and **Git** from https://git-scm.com
2. In VS Code install the extension **Playwright Test for VSCode** (by Microsoft).
3. Unzip this folder, open it in VS Code, then open a terminal (Terminal > New Terminal) and run:
   ```
   npm install
   npx playwright install chromium
   npm run setup:check
   ```
4. You should see `1 passed`. Take a screenshot - that is your proof of setup.

## Daily commands
| Command | What it does |
| --- | --- |
| `npm run check:s04` | Runs the checker for Session 4 (change the number for other sessions) |
| `npx playwright test tests/s05-playwright-basics.spec.ts --headed` | Runs one file and shows the browser |
| `npx playwright test --ui` | Opens UI mode: pick tests, watch them, time-travel through steps |
| `npx playwright test --debug` | Step through a test line by line |
| `npm run report` | Opens the HTML report of the last run |

## Folder map
| Folder | Used in | Contents |
| --- | --- | --- |
| `src/` | S04, S11 | TypeScript exercises and AI text checks |
| `tests/` | S04-S12 | All test files. `sNN-*.spec.ts` = session NN |
| `data/` | S06 | Test data (JSON) |
| `pages/`, `fixtures/`, `utils/` | S07 | Page objects, custom fixtures, helpers |
| `sql/` | S08 | SQL practice database and questions |
| `ci/` | S09 | CI workflow template |
| `ai/` | S10-S12 | Knowledge base, prompt template, AI test datasets |

## Rules
- A checker that is green means the exercise works. Red means keep going.
- Never edit a checker file unless the exercise tells you to.
- Never commit `test.only`. Never "fix" a test with `waitForTimeout`.
