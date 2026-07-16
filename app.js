import { calculateLoan, aggregateScheduleToYears } from './loanEngine.js';
const loanAmountInput = document.getElementById('loanAmount');
const loanAmountRange = document.getElementById('loanAmountRange');
const interestRateInput = document.getElementById('interestRate');
const interestRateRange = document.getElementById('interestRateRange');
const loanTermRange = document.getElementById('loanTerm');
const termDisplay = document.getElementById('term-display');
const monthlyPaymentVal = document.getElementById('monthly-payment-val');
const totalPrincipalVal = document.getElementById('total-principal-val');
const totalInterestVal = document.getElementById('total-interest-val');
const totalCostVal = document.getElementById('total-cost-val');
const ratioPrincipal = document.getElementById('ratio-principal');
const ratioInterest = document.getElementById('ratio-interest');
const principalPct = document.getElementById('principal-pct');
const interestPct = document.getElementById('interest-pct');
const amortizationTbody = document.getElementById('amortization-tbody');
function setupSyncedInputs(numberInput, rangeInput, onUpdate) {
    numberInput.addEventListener('input', () => {
        rangeInput.value = numberInput.value;
        onUpdate();
    });
    rangeInput.addEventListener('input', () => {
        numberInput.value = rangeInput.value;
        onUpdate();
    });
}
function formatCurrency(val) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(val);
}
function updateDashboard() {
    const inputs = {
        loanAmount: parseFloat(loanAmountInput.value) || 0,
        annualInterestRate: parseFloat(interestRateInput.value) || 0,
        loanTermYears: parseInt(loanTermRange.value, 10) || 0
    };
    termDisplay.textContent = `${inputs.loanTermYears} ${inputs.loanTermYears === 1 ? 'Year' : 'Years'}`;
    const summary = calculateLoan(inputs);
    monthlyPaymentVal.textContent = formatCurrency(summary.monthlyPayment);
    totalPrincipalVal.textContent = formatCurrency(summary.totalPrincipal);
    totalInterestVal.textContent = formatCurrency(summary.totalInterest);
    totalCostVal.textContent = formatCurrency(summary.totalCost);
    updateVisualRatios(summary);
    renderAmortizationTable(summary);
}
function updateVisualRatios(summary) {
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
function renderAmortizationTable(summary) {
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
function init() {
    setupSyncedInputs(loanAmountInput, loanAmountRange, updateDashboard);
    setupSyncedInputs(interestRateInput, interestRateRange, updateDashboard);
    loanTermRange.addEventListener('input', updateDashboard);
    updateDashboard();
}
document.addEventListener('DOMContentLoaded', init);
//# sourceMappingURL=app.js.map