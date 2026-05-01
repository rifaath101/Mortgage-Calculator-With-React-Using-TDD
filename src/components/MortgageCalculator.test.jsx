import { render, screen } from "@testing-library/react"
import MortgageCalculator from "./MortgageCalculator"
import userEvent from "@testing-library/user-event"

test("renders MortgageCalculator Form UI elements", () => {
  render(<MortgageCalculator />)
  const mortgageCalculator = screen.getByText(/Mortgage Calculator/i)
  const LoanAmountInput = screen.getByLabelText(/Loan Amount/i)
  const InterestRateInput = screen.getByLabelText(/Interest Rate/i)
  const LoanTermInput = screen.getByLabelText(/Loan Term/i)
  const CalculateButton = screen.getByRole("button", { name: /Calculate/i })
  expect(LoanAmountInput).toBeInTheDocument()
  expect(InterestRateInput).toBeInTheDocument()
  expect(LoanTermInput).toBeInTheDocument()
  expect(CalculateButton).toBeInTheDocument()
  expect(mortgageCalculator).toBeInTheDocument()
})

test("renders MortgageCalculator UI result labels", () => {
  render(<MortgageCalculator />)
  const MonthlyPaymentLabel = screen.getByText(/Monthly Payment Amount/i)
  const TotalInterestLabel = screen.getByText(/Total Interest Amount/i)
  const TotalPaymentLabel = screen.getByText(/Total Payment Amount/i)
  expect(MonthlyPaymentLabel).toBeInTheDocument()
  expect(TotalInterestLabel).toBeInTheDocument()
  expect(TotalPaymentLabel).toBeInTheDocument()
})

test("Calculates Mortgage", () => {
  render(<MortgageCalculator />)
  const LoanAmountInput = screen.getByLabelText(/Loan Amount/i)
  const InterestRateInput = screen.getByLabelText(/Interest Rate/i)
  const LoanTermInput = screen.getByLabelText(/Loan Term/i)
  const CalculateButton = screen.getByRole("button", { name: /Calculate/i })
  userEvent.type(LoanAmountInput, "100")
  userEvent.type(InterestRateInput, "3")
  userEvent.type(LoanTermInput, "3")
  userEvent.click(CalculateButton)

  const MonthlyPaymentAmount = screen.getByTestId("monthly-payment-amount")
  const TotalInterestAmount = screen.getByTestId("total-interest-amount")
  const TotalPaymentAmount = screen.getByTestId("total-payment-amount")
  expect(MonthlyPaymentAmount).toHaveTextContent("$2.91")
  expect(TotalInterestAmount).toHaveTextContent("$4.69")
  expect(TotalPaymentAmount).toHaveTextContent("$104.69")
})
