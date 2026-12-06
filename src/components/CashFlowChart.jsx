import { BarChart, Bar, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export default function CashFlowChart({ transactions }) {
  const totalCredit = transactions
    .filter((t) => t.type === 'Credit')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalDebit = transactions
    .filter((t) => t.type === 'Debit')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const data = [
    { name: 'Total Credits', amount: totalCredit },
    { name: 'Total Debits', amount: totalDebit },
  ];

  return (
    <div className="card cashflow-card">
      <div className="section-heading">
        <h2>Cash flow</h2>
        <span className="section-note">Credits and debits · ₹</span>
      </div>
      <div className="cashflow-chart">
        <ResponsiveContainer>
          <BarChart data={data} margin={{ top: 10, right: 20, left: 10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#dce4f0" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip formatter={(value) => `₹${Number(value).toLocaleString('en-IN')}`} />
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