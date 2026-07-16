export interface LoanInputs {
    loanAmount: number;
    annualInterestRate: number;
    loanTermYears: number;
}
export interface AmortizationPeriod {
    periodNumber: number;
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
//# sourceMappingURL=types.d.ts.map