import { useEffect, useState } from 'react';
import { loanApi } from '../../api/endpoints';
import { toast } from 'react-toastify';

export default function AdminApprovalsPage() {
  const [rows, setRows] = useState([]);
  const load = () => loanApi.allLoans().then(({ data }) => setRows(data.filter((x) => x.status === 'PENDING')));
  useEffect(load, []);

  const action = async (id, type) => {
    if (!confirm(`Confirm ${type} for loan ${id}?`)) return;
    await (type === 'approve' ? loanApi.approve(id) : loanApi.reject(id));
    toast.success(`Loan ${type}d`);
    load();
  };

  return <div className="panel"><h2 className="text-xl font-semibold mb-3">Loan Approvals</h2><table className="w-full"><thead><tr><th>ID</th><th>User</th><th>Amount</th><th>Actions</th></tr></thead><tbody>{rows.map((r) => <tr key={r.id} className="border-t"><td>{r.id}</td><td>{r.user?.email}</td><td>{r.amount}</td><td className="space-x-2"><button onClick={() => action(r.id, 'approve')} className="btn-secondary">Approve</button><button onClick={() => action(r.id, 'reject')} className="px-3 py-1 rounded-lg bg-rose-100 text-rose-700">Reject</button></td></tr>)}</tbody></table></div>;
}
