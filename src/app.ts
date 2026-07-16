import { calculateLoan, aggregateScheduleToYears } from './loanEngine.js';
import type { LoanInputs, LoanSummary } from './types.js';

const loanAmountInput = document.getElementById('loanAmount') as HTMLInputElement;
const loanAmountRange = document.getElementById('loanAmountRange') as HTMLInputElement;
const interestRateInput = document.getElementById('interestRate') as HTMLInputElement;
const interestRateRange = document.getElementById('interestRateRange') as HTMLInputElement;
const loanTermRange = document.getElementById('loanTerm') as HTMLInputElement;
const termDisplay = document.getElementById('term-display') as HTMLSpanElement;

const monthlyPaymentVal = document.getElementById('monthly-payment-val') as HTMLElement;
const totalPrincipalVal = document.getElementById('total-principal-val') as HTMLElement;
const totalInterestVal = document.getElementById('total-interest-val') as HTMLElement;
const totalCostVal = document.getElementById('total-cost-val') as HTMLElement;

const ratioPrincipal = document.getElementById('ratio-principal') as HTMLElement;
const ratioInterest = document.getElementById('ratio-interest') as HTMLElement;
const principalPct = document.getElementById('principal-pct') as HTMLElement;
const interestPct = document.getElementById('interest-pct') as HTMLElement;
const amortizationTbody = document.getElementById('amortization-tbody') as HTMLElement;

function setupSyncedInputs(numberInput: HTMLInputElement, rangeInput: HTMLInputElement, onUpdate: () => void) {
  numberInput.addEventListener('input', () => {
    rangeInput.value = numberInput.value;
    onUpdate();
  });
  rangeInput.addEventListener('input', () => {
    numberInput.value = rangeInput.value;
    onUpdate();
  });
}

function formatCurrency(val: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(val);
}

function updateDashboard(): void {
  const inputs: LoanInputs = {
    loanAmount: parseFloat(loanAmountInput.value) || 0,
    annualInterestRate: parseFloat(interestRateInput.value) || 0,
    loanTermYears: parseInt(loanTermRange.value, 10) || 0
  };

  termDisplay.textContent = `${inputs.loanTermYears} ${inputs.loanTermYears === 1 ? 'Year' : 'Years'}`;
  const summary: LoanSummary = calculateLoan(inputs);

  monthlyPaymentVal.textContent = formatCurrency(summary.monthlyPayment);
  totalPrincipalVal.textContent = formatCurrency(summary.totalPrincipal);
  totalInterestVal.textContent = formatCurrency(summary.totalInterest);
  totalCostVal.textContent = formatCurrency(summary.totalCost);

  updateVisualRatios(summary);
  renderAmortizationTable(summary);
}

function updateVisualRatios(summary: LoanSummary): void {
  const total = summary.totalCost;
  if (total === 0) {
    ratioPrincipal.style.width = '0%';
    ratioInterest.style.width = '0%';
    principalPct.textContent = '0%';
    interestPct.textContent = '0%';
    return;
  }
  const principalPercentage = Math.round((summary.totalPrincipal / total) * 100);
  const interestPercentage = 100 - principalPercentage;

  ratioPrincipal.style.width = `${principalPercentage}%`;
  ratioInterest.style.width = `${interestPercentage}%`;
  principalPct.textContent = `${principalPercentage}%`;
  interestPct.textContent = `${interestPercentage}%`;
}

function renderAmortizationTable(summary: LoanSummary): void {
  amortizationTbody.innerHTML = '';
  if (summary.schedule.length === 0) {
    amortizationTbody.innerHTML = `<tr><td colspan="4" class="empty-state">Adjust inputs to generate schedule.</td></tr>`;
    return;
  }

  const yearlySchedule = aggregateScheduleToYears(summary.schedule);
  const fragment = document.createDocumentFragment();

  yearlySchedule.forEach((row) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>Year ${row.year}</strong></td>
      <td>${formatCurrency(row.principalPaid)}</td>
      <td>${formatCurrency(row.interestPaid)}</td>
      <td>${formatCurrency(row.remainingBalance)}</td>
    `;
    fragment.appendChild(tr);
  });
  amortizationTbody.appendChild(fragment);
}

function init(): void {
  setupSyncedInputs(loanAmountInput, loanAmountRange, updateDashboard);
  setupSyncedInputs(interestRateInput, interestRateRange, updateDashboard);
  loanTermRange.addEventListener('input', updateDashboard);
  updateDashboard();
}

document.addEventListener('DOMContentLoaded', init);