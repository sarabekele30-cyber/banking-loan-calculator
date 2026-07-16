import type { LoanInputs, LoanSummary, AmortizationPeriod } from './types.js';
/**
 * Calculates a comprehensive loan breakdown and amortization schedule.
 */
export declare function calculateLoan(inputs: LoanInputs): LoanSummary;
export interface AnnualSummary {
    year: number;
    principalPaid: number;
    interestPaid: number;
    remainingBalance: number;
}
export declare function aggregateScheduleToYears(monthlySchedule: AmortizationPeriod[]): AnnualSummary[];
//# sourceMappingURL=loanEngine.d.ts.map