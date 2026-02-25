import { useState } from 'react';
import { paymentApi } from '../api/endpoints';
import { toast } from 'react-toastify';

export default function PaymentPage() {
  const [emiId, setEmiId] = useState('');
  const [paymentMode, setPaymentMode] = useState('UPI');
  const [txn, setTxn] = useState('');

  const pay = async () => {
    await paymentApi.payEmi(emiId, paymentMode);
    const tid = `TXN-${Date.now()}`;
    setTxn(tid);
    toast.success(`Payment successful: ${tid}`);
  };

  return (
    <div className="panel max-w-2xl">
      <h2 className="text-xl font-semibold">Make EMI Payment</h2>
      <div className="grid gap-3 mt-4">
        <input className="input" placeholder="EMI ID" value={emiId} onChange={(e) => setEmiId(e.target.value)} />
        <select className="input" value={paymentMode} onChange={(e) => setPaymentMode(e.target.value)}><option>UPI</option><option>Card</option><option>NetBanking</option></select>
        <button className="btn-primary" onClick={pay}>Confirm Payment</button>
      </div>
      {txn && <p className="mt-3 text-emerald-600">✅ Transaction Completed: {txn}</p>}
    </div>
  );
}
