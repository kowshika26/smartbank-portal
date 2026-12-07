/**
 * FILE PURPOSE:
 * Renders the "Loan Eligibility & EMI Estimator" screen for customers.
 * It takes basic financial details (age, monthly income, existing monthly EMIs,
 * desired loan amount, and repayment tenure), checks whether the customer
 * qualifies under SmartBank's lending rules, calculates the estimated monthly
 * payment (EMI), and saves the assessment to browser storage.
 */

import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import Layout from '../components/Layout';
import ErrorBanner from '../components/ErrorBanner';

// Annual interest rate assumed for personal loan calculations (10.5% per year)
const ANNUAL_INTEREST_RATE = 10.5;

export default function LoanEligibilityPage() {
  // Get the currently signed-in customer so we can tag the saved application with their ID and name
  const { user } = useAuth();

  // Store everything the user types into the form
  const [formData, setFormData] = useState({
    age: '28',
    monthlyIncome: '65000',
    existingEmi: '5000',
    loanAmount: '300000',
    tenureMonths: '36',
  });

  // Store the calculated eligibility result, loading status, and any validation/API errors
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Update the matching field in formData whenever the user types into an input box
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /**
   * Standard Banking EMI (Equated Monthly Installment) Formula:
   * EMI = [P x R x (1 + R)^N] / [(1 + R)^N - 1]
   *   - P = Principal (the total loan amount borrowed)
   *   - R = Monthly interest rate (Annual Rate / 12 months / 100)
   *   - N = Total number of monthly payments (tenure in months)
   */
  const calculateMonthlyEmi = (principal, annualRate, months) => {
    const monthlyRate = annualRate / 12 / 100;
    const growthFactor = Math.pow(1 + monthlyRate, months);
    const emi = (principal * monthlyRate * growthFactor) / (growthFactor - 1);
    return Math.round(emi);
  };

  // Runs when the customer clicks the "Check Eligibility" button
  const handleSubmit = async (event) => {
    event.preventDefault(); // Stop the browser from refreshing the whole page
    setError('');
    setResult(null);

    // Convert text inputs from the form into numbers for math checks
    const age = Number(formData.age);
    const monthlyIncome = Number(formData.monthlyIncome);
    const existingEmi = Number(formData.existingEmi) || 0;
    const loanAmount = Number(formData.loanAmount);
    const tenureMonths = Number(formData.tenureMonths);

    // Step 1: Basic input validation before running any banking calculations
    if (age < 21 || age > 60) {
      setError('Applicant age must be between 21 and 60 years.');
      return;
    }
    if (monthlyIncome <= 0 || loanAmount <= 0 || tenureMonths <= 0) {
      setError('Please enter valid positive amounts for income, loan, and tenure.');
      return;
    }

    // Step 2: Calculate the estimated monthly EMI for the requested loan
    const estimatedEmi = calculateMonthlyEmi(
      loanAmount,
      ANNUAL_INTEREST_RATE,
      tenureMonths
    );

    // Step 3: Check SmartBank's Debt-to-Income (DTI) lending rule:
    // Total monthly EMIs (existing + new) must not exceed 50% of monthly income
    const maxAllowedEmi = Math.round(monthlyIncome * 0.5);
    const totalMonthlyObligation = existingEmi + estimatedEmi;
    const isEligible = totalMonthlyObligation <= maxAllowedEmi;

    // Build a clear summary object to display on screen and store in our mock database
    const assessment = {
      customerId: user?.id || 'guest',
      customerName: user?.name || 'Customer',
      age,
      monthlyIncome,
      existingEmi,
      loanAmount,
      tenureMonths,
      interestRate: ANNUAL_INTEREST_RATE,
      estimatedEmi,
      maxAllowedEmi,
      eligible: isEligible,
      reason: isEligible
        ? 'Your total monthly obligations fit comfortably within SmartBank’s 50% income limit.'
        : `Total monthly EMIs (₹${totalMonthlyObligation.toLocaleString('en-IN')}) exceed your safe limit of ₹${maxAllowedEmi.toLocaleString('en-IN')}.`,
      createdAt: new Date().toISOString().split('T')[0],
    };

    try {
      setLoading(true);
      // Step 4: Save the assessment record into browser localStorage via api.js
      await api.saveLoanApplication(assessment);
      setResult(assessment);
    } catch (err) {
      setError(err.message || 'Unable to evaluate loan eligibility right now.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      {/* Page Title and Subtitle */}
      <div className="page-header">
        <div>
          <h1>Loan Eligibility &amp; EMI Estimator</h1>
          <p>
            Evaluate indicative personal loan eligibility using SmartBank credit
            and income rules.
          </p>
        </div>
      </div>

      {/* Show a red alert banner if validation fails or saving throws an error */}
      <ErrorBanner message={error} />

      {/* Two-column layout: Form inputs on the left, live assessment result on the right */}
      <div className="grid-2">
        {/* Left Card: Customer Financial Inputs */}
        <form className="card" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="age">Applicant Age (Years)</label>
            <input
              id="age"
              name="age"
              type="number"
              min="18"
              max="75"
              value={formData.age}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="monthlyIncome">Net Monthly Income (₹)</label>
            <input
              id="monthlyIncome"
              name="monthlyIncome"
              type="number"
              min="5000"
              value={formData.monthlyIncome}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="existingEmi">Existing Monthly EMIs (₹)</label>
            <input
              id="existingEmi"
              name="existingEmi"
              type="number"
              min="0"
              value={formData.existingEmi}
              onChange={handleChange}
            />
          </div>

          <div className="form-field">
            <label htmlFor="loanAmount">Requested Loan Amount (₹)</label>
            <input
              id="loanAmount"
              name="loanAmount"
              type="number"
              min="10000"
              value={formData.loanAmount}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="tenureMonths">Repayment Tenure (Months)</label>
            <input
              id="tenureMonths"
              name="tenureMonths"
              type="number"
              min="6"
              max="84"
              value={formData.tenureMonths}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Calculating...' : 'Check Eligibility'}
          </button>
        </form>

        {/* Right Card: Assessment Result & Monthly EMI Breakdown */}
        <div className="card">
          <h2>Assessment Result</h2>

          {/* Before the user submits, show a helpful placeholder prompt */}
          {!result ? (
            <p className="section-note">
              Fill in your financial details on the left and submit to view
              estimated EMI and eligibility.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginTop: '0.75rem' }}>
              {/* Eligibility Status Banner */}
              <div
                className={result.eligible ? 'badge badge-green' : 'badge badge-red'}
                style={{ padding: '0.75rem 1rem', borderRadius: '8px', display: 'block' }}
              >
                <strong>
                  {result.eligible
                    ? 'Eligible for Indicative Offer'
                    : 'Not Eligible at Requested Amount'}
                </strong>
                <p style={{ margin: '0.35rem 0 0', fontWeight: 400 }}>{result.reason}</p>
              </div>

              {/* Key Figures Formatted in Indian Rupees */}
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid rgba(148, 163, 184, 0.2)' }}>
                <span>Estimated Monthly EMI</span>
                <strong>₹{result.estimatedEmi.toLocaleString('en-IN')}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid rgba(148, 163, 184, 0.2)' }}>
                <span>Interest Rate (p.a.)</span>
                <strong>{result.interestRate}%</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0' }}>
                <span>Max Safe EMI Capacity (50% Rule)</span>
                <strong>₹{result.maxAllowedEmi.toLocaleString('en-IN')}</strong>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}