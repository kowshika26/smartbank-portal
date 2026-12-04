# SmartBank Customer Service and Loan Eligibility Portal

**Live Demo:** https://smartbank-portal-navy.vercel.app
A responsive, role-based BFSI (Banking, Financial Services, and Insurance) web application built with **React**, **Vite**, **React Router**, **Recharts**, and **JSON Server**. Designed as an educational prototype demonstrating customer banking workflows, rule-based loan EMI estimation, and staff service-request operations using fictional data.

## Demo Credentials

| Role | Email | Password | Access Scope |
| :--- | :--- | :--- | :--- |
| **Customer** | `customer@smartbank.test` | `pass123` | Dashboard, Accounts, Transactions, Loan Eligibility, Service Requests |
| **Staff** | `staff@smartbank.test` | `admin123` | Staff Operations Console (Queue & SLA Status Management) |

## Features

- **Role-Based Authentication & Protected Routes:** Separate Customer and Staff workflows with session persistence (`localStorage`) and automatic route redirection.
- **Customer Dashboard:** Available balance summary, active request counts, quick-action shortcuts, recent transactions, and a **Recharts** Credit vs. Debit bar chart.
- **Accounts & Transactions Ledger:** Account summary cards, keyword search, Credit/Debit and category filters, date filtering, pagination, and downloadable CSV mock statements.
- **Loan Eligibility & EMI Estimator:** Validated application form applying age (21–60), minimum income (₹25,000), credit-score band, max amount (20x income), and 50% EMI-to-income cap rules using $EMI = \frac{P \times r \times (1+r)^n}{(1+r)^n - 1}$.
- **Service Requests & Staff Console:** Customers raise support tickets and track status timelines (`New` $\rightarrow$ `In Review` $\rightarrow$ `Resolved` / `Rejected`), while Staff filter queues and update statuses in real time.

## Local Setup & Execution

1. **Install dependencies:**
   ```bash
   npm install