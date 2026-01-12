# Modelo 210 Helper

A React application to calculate Spanish non-resident income tax (Modelo 210) for short-term rentals.

## Prerequisites

You need **Node.js** installed on your computer to run this application.
1. Download it from: [https://nodejs.org/](https://nodejs.org/)
2. Install the LTS version.

## How to Run

1. Open a terminal/command prompt in this folder.
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Start the application:
   ```bash
   npm run dev
   ```
4. Open the link shown in the terminal (usually `http://localhost:5173`).

## Features

- **Residency Toggle**: Switch between EU (19% tax + expenses) and Non-EU (24% tax, no expenses).
- **Expense Proration**: Automatically prorates annual expenses (IBI, Community Fees) based on days rented.
- **Depreciation Calc**: Calculates 3% deduction on Construction Value.
- **Tax Summary**: Shows gross income, total deductions, tax base, and final tax due.
