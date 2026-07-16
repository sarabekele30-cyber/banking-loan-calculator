# 🏦 Banking Loan Calculator & Amortization Dashboard

An interactive, responsive single-page web application that calculates fixed-rate mortgage payments and generates a complete, year-by-year amortization schedule. Built as a modern front-end project to practice state management, precise financial math, and responsive UI layout.

---

## 🚀 Live Demo
[👉 Click here to use the Live Calculator!](https://sarabekele30-cyber.github.io/banking-loan-calculator/)

---

## ✨ Features
* **Real-Time Calculations:** Instantly updates monthly payments and total costs as you slide or type values.
* **Dual Input Controls:** Adjust parameters smoothly using either interactive range sliders or precise number inputs.
* **Visual Composition Breakdown:** A dynamic color-coded bar chart showing the exact ratio of Principal paid vs. Interest paid over the life of the loan.
* **Comprehensive Amortization Schedule:** Scrollable annual table calculating Year, Principal Paid, Interest Paid, and Remaining Balance.
* **Financial Accuracy:** Programmed to handle micro-rounding to ensure the final year's remaining balance depreciates to exactly `$0.00`.

---

## 🛠️ Tech Stack
* **Language:** TypeScript (for type-safe financial calculations and robust DOM manipulation)
* **Styling:** CSS3 (featuring custom properties, modern CSS grid layout, and a clean card-based responsive design)
* **Structure:** HTML5

---

## 🔢 The Math Behind It
The monthly payment $M$ is calculated using the standard amortization formula:

$$M = P \frac{r(1+r)^n}{(1+r)^n - 1}$$

Where:
* **$P$** = Principal loan amount
* **$r$** = Monthly interest rate (Annual Rate / 12 / 100)
* **$n$** = Total number of monthly payments (Years × 12)

---

## ⚙️ How to Run Locally

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/sarabekele30-cyber/banking-loan-calculator.git](https://github.com/sarabekele30-cyber/banking-loan-calculator.git)
