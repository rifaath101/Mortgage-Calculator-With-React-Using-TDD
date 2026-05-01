import { useState } from "react"

const MortgageCalculator = () => {
  const [loanAmount, setLoanAmount] = useState(0)
  const [loanTerm, setLoanTerm] = useState(0)
  const [interestRate, setInterestRate] = useState(0)
  const [monthlyPaymentAmount, setMonthlyPaymentAmount] = useState(0)
  const [totalInterestAmount, setTotalInterestAmount] = useState(0)
  const [totalPaymentAmount, setTotalPaymentAmount] = useState(0)

  const calculateMonthlyPayment = (
    principal,
    monthlyInterestRate,
    totalPayments,
  ) => {
    if (monthlyInterestRate === 0) {
      return principal / totalPayments
    }
    const compounded = (1 + monthlyInterestRate) ** totalPayments
    return (principal * monthlyInterestRate * compounded) / (compounded - 1)
  }

  const calculateMortgageTotals = ({ principal, annualRatePercent, years }) => {
    const monthlyInterestRate = annualRatePercent / 100 / 12
    const totalPayments = years * 12

    if (totalPayments <= 0 || principal <= 0) {
      return null
    }

    const monthlyPayment = calculateMonthlyPayment(
      principal,
      monthlyInterestRate,
      totalPayments,
    )
    const totalPaid = monthlyPayment * totalPayments
    const totalInterest = totalPaid - principal

    return { monthlyPayment, totalPaid, totalInterest }
  }

  const handleCalculate = () => {
    const result = calculateMortgageTotals({
      principal: Number(loanAmount),
      annualRatePercent: Number(interestRate),
      years: Number(loanTerm),
    })

    if (!result) {
      setMonthlyPaymentAmount(0)
      setTotalInterestAmount(0)
      setTotalPaymentAmount(0)
      return
    }

    const { monthlyPayment, totalPaid, totalInterest } = result
    setMonthlyPaymentAmount(monthlyPayment.toFixed(2))
    setTotalInterestAmount(totalInterest.toFixed(2))
    setTotalPaymentAmount(totalPaid.toFixed(2))
  }

  return (
    <div>
      <h1>Mortgage Calculator</h1>
      <form>
        <div className="margins">
          <label htmlFor="loan-amount" className="form-label">
            Loan Amount
          </label>
          <input
            type="number"
            id="loan-amount"
            value={loanAmount}
            onChange={(e) => setLoanAmount(e.target.value)}
          />
        </div>
        <div className="margins">
          <label htmlFor="interest-rate" className="form-label">
            Interest Rate (%)
          </label>
          <input
            type="number"
            id="interest-rate"
            value={interestRate}
            onChange={(e) => setInterestRate(e.target.value)}
          />
        </div>
        <div className="margins">
          <label htmlFor="loan-term" className="form-label">
            Loan Term (years)
          </label>
          <input
            type="number"
            id="loan-term"
            value={loanTerm}
            onChange={(e) => setLoanTerm(e.target.value)}
          />
        </div>
        <div className="margins">
          <button type="button" onClick={handleCalculate}>
            Calculate
          </button>
        </div>
      </form>

      <div className="margins">
        <h2>Monthly Payment Amount</h2>
        <p data-testid="monthly-payment-amount">${monthlyPaymentAmount}</p>
      </div>
      <div className="margins">
        <h2>Total Interest Amount</h2>
        <p data-testid="total-interest-amount">${totalInterestAmount}</p>
      </div>
      <div className="margins">
        <h2>Total Payment Amount</h2>
        <p data-testid="total-payment-amount">${totalPaymentAmount}</p>
      </div>
    </div>
  )
}

export default MortgageCalculator
