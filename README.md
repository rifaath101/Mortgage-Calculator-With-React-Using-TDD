# Mortgage Calculator (React + TDD)

A fixed-rate **mortgage calculator** built with **React**. It estimates the **monthly payment**, **total interest**, and **total amount repaid** from loan amount, annual interest rate (%), and loan term in years.

## Test-driven development

The UI and domain logic are validated with **automated tests**:

- **Integration tests** (`src/components/MortgageCalculator.test.jsx`) use React Testing Library to drive the form like a user (fill fields, click Calculate) and assert formatted results.
- **Amortization math** is expressed as small helper functions beside the UI (`calculateMonthlyPayment`, `calculateMortgageTotals` in `MortgageCalculator.jsx`), which keeps formulas readable and is a natural place to add **focused unit tests** later if you extract them to a plain module.

Run the test suite:

```bash
npm test
```

Use `npm test -- --watchAll=false` for a single non-interactive run (e.g. in CI).

## Tech stack

- [Create React App](https://create-react-app.dev/) (React 19)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) & [Jest](https://jestjs.io/)

## Available scripts

In the project directory:

| Command       | Description                                      |
| ------------- | ------------------------------------------------ |
| `npm start`   | Dev server at [http://localhost:3000](http://localhost:3000) |
| `npm test`    | Jest + RTL in watch mode                         |
| `npm run build` | Production build into `build/`                 |

---

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app). See the [CRA documentation](https://facebook.github.io/create-react-app/docs/getting-started) for more detail on configuration and deployment.
