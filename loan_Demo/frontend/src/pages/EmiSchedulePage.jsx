import { useState } from 'react';
import { loanApi } from '../api/endpoints';

export default function EmiSchedulePage() {
  const [loanId, setLoanId] = useState('');
  const [items, setItems] = useState([]);

  const load = async () => {
    const { data } = await loanApi.emiSchedule(loanId);
    setItems(data);
  };

  return (
    <div className="panel">
      <h2 className="text-xl font-semibold">EMI Schedule</h2>
      <div className="flex gap-2 my-4"><input className="input" placeholder="Loan ID" value={loanId} onChange={(e) => setLoanId(e.target.value)} /><button className="btn-primary" onClick={load}>Load</button></div>
      <table className="w-full"><thead><tr><th>EMI No</th><th>Due Date</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead><tbody>{items.map((emi, i) => <tr key={emi.id || i} className="border-t"><td>{i + 1}</td><td>{emi.dueDate}</td><td>{emi.emiAmount}</td><td>{emi.status}</td><td><button className="text-blue-600">Pay Now</button></td></tr>)}</tbody></table>
    </div>
  );
}
