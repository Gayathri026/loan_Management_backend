import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { emiCalculator } from '../utils/helpers';
import { loanApi } from '../api/endpoints';
import { toast } from 'react-toastify';

export default function ApplyLoanPage() {
  const { register, handleSubmit, watch, reset } = useForm();
  const [ok, setOk] = useState(false);
  const amount = watch('amount');
  const rate = watch('interestRate');
  const months = watch('tenureMonths');

  const submit = async (values) => {
    await loanApi.apply(values);
    setOk(true);
    reset();
    toast.success('Loan applied successfully!');
    setTimeout(() => setOk(false), 2000);
  };

  return (
    <div className="panel max-w-3xl">
      <h2 className="text-xl font-semibold">Apply Loan</h2>
      <form onSubmit={handleSubmit(submit)} className="grid md:grid-cols-2 gap-4 mt-4">
        <input className="input" placeholder="Loan Amount" type="number" {...register('amount')} />
        <input className="input" placeholder="Interest Rate" type="number" {...register('interestRate')} />
        <input className="input" placeholder="Tenure Months" type="number" {...register('tenureMonths')} />
        <input className="input" placeholder="Loan Type" defaultValue="Personal" {...register('loanType')} />
        <div className="md:col-span-2 p-3 rounded-xl bg-indigo-50 dark:bg-slate-800">Estimated EMI: <strong>₹ {emiCalculator(Number(amount), Number(rate), Number(months))}</strong></div>
        <button className="btn-primary">Submit</button>
      </form>
      {ok && <p className="mt-4 text-emerald-600">✅ Application Submitted!</p>}
    </div>
  );
}
