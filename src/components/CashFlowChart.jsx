/**
 * FILE PURPOSE:
 * Renders a visual bar chart ("Cash flow") on the Customer Dashboard that
 * compares total money deposited ("Total Credits") against total money spent
 * ("Total Debits") across all customer transactions.
 */

import { BarChart, Bar, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export default function CashFlowChart({ transactions }) {
  // Add up the amounts of all incoming transactions ("Credit")
  const totalCredit = transactions
    .filter((t) => t.type === 'Credit')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  // Add up the amounts of all outgoing transactions ("Debit")
  const totalDebit = transactions
    .filter((t) => t.type === 'Debit')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  // Format the two totals into a 2-bar dataset that the Recharts BarChart library can plot
  const data = [
    { name: 'Total Credits', amount: totalCredit },
    { name: 'Total Debits', amount: totalDebit },
  ];

  return (
    <div className="card cashflow-card">
      {/* Card Header */}
      <div className="section-heading">
        <h2>Cash flow</h2>
        <span className="section-note">Credits and debits · ₹</span>
      </div>

      {/* ResponsiveContainer automatically resizes the chart to fit desktop and mobile screens */}
      <div className="cashflow-chart">
        <ResponsiveContainer>
          <BarChart data={data} margin={{ top: 10, right: 20, left: 10, bottom: 5 }}>
            {/* Light dashed background grid lines for easier reading */}
            <CartesianGrid strokeDasharray="3 3" stroke="#dce4f0" />
            {/* Horizontal axis showing "Total Credits" and "Total Debits" */}
            <XAxis dataKey="name" />
            {/* Vertical axis showing Rupee amounts */}
            <YAxis />
            {/* Hover tooltip formatting numbers in Indian Rupee style (e.g., ₹1,00,000) */}
            <Tooltip formatter={(value) => `₹${Number(value).toLocaleString('en-IN')}`} />
            {/* Draw the two bars with rounded top corners and distinct green/blue colors */}
            <Bar dataKey="amount" radius={[6, 6, 0, 0]}>
              <Cell fill="#34d399" />
              <Cell fill="#38bdf8" />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}