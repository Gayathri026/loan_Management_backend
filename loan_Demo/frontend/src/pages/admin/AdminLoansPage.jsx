import { useEffect, useState } from 'react';
import { loanApi } from '../../api/endpoints';

export default function AdminLoansPage() {
  const [rows, setRows] = useState([]);
  useEffect(() => { loanApi.allLoans().then(({ data }) => setRows(data)); }, []);
  return <div className="panel"><h2 className="text-xl font-semibold mb-3">All Loans</h2><table className="w-full"><thead><tr><th>ID</th><th>User</th><th>Amount</th><th>Status</th></tr></thead><tbody>{rows.map((r) => <tr key={r.id} className="border-t"><td>{r.id}</td><td>{r.user?.email}</td><td>{r.amount}</td><td>{r.status}</td></tr>)}</tbody></table></div>;
}
