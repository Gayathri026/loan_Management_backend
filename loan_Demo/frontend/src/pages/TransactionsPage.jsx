import { useEffect, useState } from 'react';
import { paymentApi } from '../api/endpoints';
import { downloadBlob } from '../utils/helpers';

export default function TransactionsPage() {
  const [rows, setRows] = useState([]);
  const [page, setPage] = useState(0);

  useEffect(() => {
    paymentApi.transactions(page, 10).then(({ data }) => setRows(data.content || []));
  }, [page]);

  const receipt = async (id) => {
    const { data } = await paymentApi.downloadReceipt(id);
    downloadBlob(data, `receipt-${id}.pdf`);
  };

  return (
    <div className="panel">
      <h2 className="text-xl font-semibold mb-3">Transaction History</h2>
      <table className="w-full"><thead><tr><th>Transaction ID</th><th>Loan ID</th><th>Amount</th><th>Date</th><th>Status</th><th>Receipt</th></tr></thead><tbody>{rows.map((r) => <tr className="border-t" key={r.id}><td>{r.id}</td><td>{r.loan?.id}</td><td>{r.amount}</td><td>{r.paidDate}</td><td>{r.status}</td><td><button onClick={() => receipt(r.id)} className="text-blue-600">Download</button></td></tr>)}</tbody></table>
      <div className="mt-3 flex gap-2"><button className="btn-secondary" onClick={() => setPage((p) => Math.max(0, p - 1))}>Prev</button><button className="btn-secondary" onClick={() => setPage((p) => p + 1)}>Next</button></div>
    </div>
  );
}
