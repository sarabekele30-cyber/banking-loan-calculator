export interface LoanInputs {
  loanAmount: number;
  annualInterestRate: number; // e.g., 5.5 for 5.5%
  loanTermYears: number;
}

export interface AmortizationPeriod {
  periodNumber: number; // Month or Year number
  payment: number;
  principalPaid: number;
  interestPaid: number;
  remainingBalance: number;
}

export interface LoanSummary {
  monthlyPayment: number;
  totalPrincipal: number;
  totalInterest: number;
  totalCost: number;
  schedule: AmortizationPeriod[];
}