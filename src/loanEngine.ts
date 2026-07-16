import type { LoanInputs, LoanSummary, AmortizationPeriod } from './types.js';

/**
 * Calculates a comprehensive loan breakdown and amortization schedule.
 */
export function calculateLoan(inputs: LoanInputs): LoanSummary {
  const { loanAmount, annualInterestRate, loanTermYears } = inputs;

  if (loanAmount <= 0 || loanTermYears <= 0) {
    return createEmptySummary();
  }

  const totalPayments = loanTermYears * 12;
  const monthlyRate = annualInterestRate / 100 / 12;

  let monthlyPayment = 0;
  if (monthlyRate === 0) {
    monthlyPayment = loanAmount / totalPayments;
  } else {
    monthlyPayment = 
      (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / 
      (Math.pow(1 + monthlyRate, totalPayments) - 1);
  }

  monthlyPayment = Math.round(monthlyPayment * 100) / 100;

  let remainingBalance = loanAmount;
  let totalInterestAccumulated = 0;
  const schedule: AmortizationPeriod[] = [];

  for (let i = 1; i <= totalPayments; i++) {
    const interestPaid = Math.round(remainingBalance * monthlyRate * 100) / 100;
    
    let principalPaid = i === totalPayments 
      ? remainingBalance 
      : Math.round((monthlyPayment - interestPaid) * 100) / 100;

    remainingBalance = Math.round((remainingBalance - principalPaid) * 100) / 100;
    totalInterestAccumulated += interestPaid;

    schedule.push({
      periodNumber: i,
      payment: Math.round((principalPaid + interestPaid) * 100) / 100,
      principalPaid,
      interestPaid,
      remainingBalance: Math.max(0, remainingBalance)
    });
  }

  const totalInterest = Math.round(totalInterestAccumulated * 100) / 100;

  return {
    monthlyPayment,
    totalPrincipal: loanAmount,
    totalInterest,
    totalCost: Math.round((loanAmount + totalInterest) * 100) / 100,
    schedule
  };
}

export interface AnnualSummary {
  year: number;
  principalPaid: number;
  interestPaid: number;
  remainingBalance: number;
}

export function aggregateScheduleToYears(monthlySchedule: AmortizationPeriod[]): AnnualSummary[] {
  const annualSchedule: AnnualSummary[] = [];
  let yearPrincipal = 0;
  let yearInterest = 0;

  monthlySchedule.forEach((month) => {
    yearPrincipal += month.principalPaid;
    yearInterest += month.interestPaid;

    if (month.periodNumber % 12 === 0 || month.periodNumber === monthlySchedule.length) {
      const currentYear = Math.ceil(month.periodNumber / 12);
      annualSchedule.push({
        year: currentYear,
        principalPaid: Math.round(yearPrincipal * 100) / 100,
        interestPaid: Math.round(yearInterest * 100) / 100,
        remainingBalance: month.remainingBalance
      });
      yearPrincipal = 0;
      yearInterest = 0;
    }
  });

  return annualSchedule;
}

function createEmptySummary(): LoanSummary {
  return {
    monthlyPayment: 0,
    totalPrincipal: 0,
    totalInterest: 0,
    totalCost: 0,
    schedule: []
  };
}