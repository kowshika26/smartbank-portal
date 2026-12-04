import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import Layout from '../components/Layout';
import StatusBadge from '../components/StatusBadge';
import ErrorBanner from '../components/ErrorBanner';

export function calculateEMI(principal, annualRate, tenureMonths) {
  const P = Number(principal);
  const r = Number(annualRate) / 12 / 100;
  const n = Number(tenureMonths);
  if (P <= 0 || n <= 0) return 0;
  if (r === 0) return Math.round(P / n);
  const factor = Math.pow(1 + r, n);
  return Math.round((P * r * factor) / (factor - 1));
}

export default function LoanEligibilityPage() {
  const { user } = useAuth();
  const [form, setForm] = useState({
    age: '',
    monthlyIncome: '',
    existingEmi: '0',
    creditScore: '750',
    loanAmount: '',
    tenureMonths: '24',
  });
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const [apiError, setApiError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const errs = {};
    const age = Number(form.age);
    const income = Number(form.monthlyIncome);
    const existing = Number(form.existingEmi);
    const credit = Number(form.creditScore);
    const amount = Number(form.loanAmount);
    const tenure = Number(form.tenureMonths);

    if (!form.age || age < 18 || age > 80) errs.age = 'Enter a valid age between 18 and 80.';
    if (!form.monthlyIncome || income <= 0) errs.monthlyIncome = 'Monthly income must be greater than ₹0.';
    if (existing < 0) errs.existingEmi = 'Existing EMI cannot be negative.';
    if (!form.creditScore || credit < 300 || credit > 900) errs.creditScore = 'Credit score must be between 300 and 900.';
    if (!form.loanAmount || amount < 10000) errs.loanAmount = 'Minimum loan amount is ₹10,000.';
    if (!form.tenureMonths || tenure < 6 || tenure > 360) errs.tenureMonths = 'Tenure must be between 6 and 360 months.';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    if (!validate()) return;

    const age = Number(form.age);
    const income = Number(form.monthlyIncome);
    const existing = Number(form.existingEmi);
    const credit = Number(form.creditScore);
    const amount = Number(form.loanAmount);
    const tenure = Number(form.tenureMonths);

    const interestRate = credit >= 750 ? 10.5 : credit >= 680 ? 12.5 : 14.5;
    const emi = calculateEMI(amount, interestRate, tenure);
    const maxAllowedAmount = income * 20;
    const totalEmiRatio = ((existing + emi) / income) * 100;

    const reasons = [];
    if (age < 21 || age > 60) reasons.push('Applicant age must be between 21 and 60 years.');
    if (income < 25000) reasons.push('Minimum monthly income threshold is ₹25,000.');
    if (credit < 650) reasons.push('Credit score must be 650 or above.');
    if (amount > maxAllowedAmount) reasons.push(`Requested amount exceeds maximum limit of ₹${maxAllowedAmount.toLocaleString('en-IN')} (20x monthly income).`);
    if (totalEmiRatio > 50) reasons.push(`Total EMI-to-income ratio (${totalEmiRatio.toFixed(1)}%) exceeds the 50% cap.`);

    const isEligible = reasons.length === 0;
    const outcome = {
      status: isEligible ? 'Eligible' : 'Not Eligible',
      emi,
      interestRate,
      tenureMonths: tenure,
      amount,
      reasons,
    };

    try {
      setSubmitting(true);
      await api.saveLoanApplication({
        customerId: user.customerId,
        amount,
        tenureMonths: tenure,
        interestRate,
        emi,
        status: outcome.status,
      });
      setResult(outcome);
    } catch (err) {
      setApiError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout>
      <div className="page-header">
        <h1>Loan Eligibility & EMI Estimator</h1>
        <p>Evaluate indicative personal loan eligibility using SmartBank credit and income rules.</p>
      </div>

      <ErrorBanner message={apiError} />

      <div className="grid-2">
        <div className="card">
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="age">Applicant Age (Years)</label>
              <input id="age" type="number" className="form-control" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} />
              {errors.age && <div className="error-text">{errors.age}</div>}
            </div>

            <div className="form-group">
              <label htmlFor="income">Monthly Net Income (₹)</label>
              <input id="income" type="number" className="form-control" value={form.monthlyIncome} onChange={(e) => setForm({ ...form, monthlyIncome: e.target.value })} />
              {errors.monthlyIncome && <div className="error-text">{errors.monthlyIncome}</div>}
            </div>

            <div className="form-group">
              <label htmlFor="existingEmi">Existing Monthly EMIs (₹)</label>
              <input id="existingEmi" type="number" className="form-control" value={form.existingEmi} onChange={(e) => setForm({ ...form, existingEmi: e.target.value })} />
              {errors.existingEmi && <div className="error-text">{errors.existingEmi}</div>}
            </div>

            <div className="form-group">
              <label htmlFor="creditScore">Indicative Credit Score (300–900)</label>
              <input id="creditScore" type="number" className="form-control" value={form.creditScore} onChange={(e) => setForm({ ...form, creditScore: e.target.value })} />
              {errors.creditScore && <div className="error-text">{errors.creditScore}</div>}
            </div>

            <div className="form-group">
              <label htmlFor="loanAmount">Requested Loan Amount (₹)</label>
              <input id="loanAmount" type="number" className="form-control" value={form.loanAmount} onChange={(e) => setForm({ ...form, loanAmount: e.target.value })} />
              {errors.loanAmount && <div className="error-text">{errors.loanAmount}</div>}
            </div>

            <div className="form-group">
              <label htmlFor="tenure">Tenure (Months)</label>
              <select id="tenure" className="form-control" value={form.tenureMonths} onChange={(e) => setForm({ ...form, tenureMonths: e.target.value })}>
                <option value="12">12 Months (1 Year)</option>
                <option value="24">24 Months (2 Years)</option>
                <option value="36">36 Months (3 Years)</option>
                <option value="60">60 Months (5 Years)</option>
              </select>
              {errors.tenureMonths && <div className="error-text">{errors.tenureMonths}</div>}
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={submitting}>
              {submitting ? 'Evaluating...' : 'Check Eligibility & Calculate EMI'}
            </button>
          </form>
        </div>

        <div className="card">
          <h2 style={{ fontSize: '1.15rem', marginBottom: '1rem' }}>Assessment Result</h2>
          {!result ? (
            <p style={{ color: '#64748b' }}>Fill in your financial details on the left and submit to view estimated EMI and eligibility status.</p>
          ) : (
            <div>
              <div style={{ marginBottom: '1rem' }}>
                <StatusBadge status={result.status} />
              </div>
              <div className="stat-title">Estimated Monthly EMI</div>
              <div className="stat-value" style={{ marginBottom: '1rem' }}>₹{result.emi.toLocaleString('en-IN')} / mo</div>
              <p style={{ fontSize: '0.9rem', marginBottom: '0.4rem' }}>
                <strong>Indicative Interest Rate:</strong> {result.interestRate}% p.a.
              </p>
              <p style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>
                <strong>Selected Tenure:</strong> {result.tenureMonths} months
              </p>

              {result.reasons.length > 0 && (
                <div className="alert-error">
                  <strong>Eligibility Remarks:</strong>
                  <ul style={{ marginLeft: '1.2rem', marginTop: '0.4rem' }}>
                    {result.reasons.map((r, idx) => <li key={idx}>{r}</li>)}
                  </ul>
                </div>
              )}

              <p style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '1rem' }}>
                *Indicative figures only for educational simulation. Final sanction is subject to formal verification.
              </p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}