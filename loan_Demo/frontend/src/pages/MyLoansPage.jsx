import { useEffect, useState } from 'react';
import { loanApi } from '../api/endpoints';
import SkeletonTable from '../components/SkeletonTable';

export default function MyLoansPage() {
  const [loans, setLoans] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { loanApi.myLoans().then(({ data }) => setLoans(data)).finally(() => setLoading(false)); }, []);

  return (
    <div className="panel">
      <h2 className="text-xl font-semibold mb-4">My Loans</h2>
      {loading ? <SkeletonTable /> : (
        <div className="overflow-x-auto"><table className="w-full"><thead><tr className="text-left"><th>ID</th><th>Amount</th><th>Interest</th><th>Tenure</th><th>EMI</th><th>Status</th><th>Action</th></tr></thead><tbody>
          {loans.map((x) => <tr key={x.id} className="border-t"><td>{x.id}</td><td>{x.amount}</td><td>{x.interestRate}%</td><td>{x.tenureMonths}</td><td>{x.emi}</td><td>{x.status}</td><td><button onClick={() => setSelected(x)} className="text-blue-600">View</button></td></tr>)}
        </tbody></table></div>
      )}
      {selected && <div className="fixed inset-0 bg-black/40 grid place-items-center p-4"><div className="panel max-w-lg w-full"><h3 className="font-semibold">Loan #{selected.id}</h3><pre className="text-xs mt-3 whitespace-pre-wrap">{JSON.stringify(selected, null, 2)}</pre><button className="btn-primary mt-3" onClick={() => setSelected(null)}>Close</button></div></div>}
    </div>
  );
}
