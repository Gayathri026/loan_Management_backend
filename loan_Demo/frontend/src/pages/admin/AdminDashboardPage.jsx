import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from 'recharts';

const rev = [{ m: 'Jan', v: 41000 }, { m: 'Feb', v: 53000 }, { m: 'Mar', v: 49000 }, { m: 'Apr', v: 68000 }];
const ratio = [{ name: 'Approved', value: 72 }, { name: 'Rejected', value: 18 }, { name: 'Pending', value: 10 }];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-4">
      <div className="grid md:grid-cols-4 gap-4">{[['Total Users', 1280], ['Total Loans', 980], ['Total Revenue', '₹ 7.3Cr'], ['Pending Approvals', 34]].map(([t, v]) => <div key={t} className="panel"><p className="text-sm text-slate-500">{t}</p><h3 className="text-2xl font-bold">{v}</h3></div>)}</div>
      <div className="grid lg:grid-cols-2 gap-4">
        <div className="panel h-80"><h3 className="font-semibold mb-2">Monthly Revenue</h3><ResponsiveContainer><LineChart data={rev}><XAxis dataKey="m" /><YAxis /><Tooltip /><Line type="monotone" dataKey="v" stroke="#2563eb" strokeWidth={3} /></LineChart></ResponsiveContainer></div>
        <div className="panel h-80"><h3 className="font-semibold mb-2">Approval Ratio</h3><ResponsiveContainer><PieChart><Pie data={ratio} dataKey="value" outerRadius={95}>{['#22c55e','#ef4444','#f59e0b'].map((c)=><Cell key={c} fill={c} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer></div>
      </div>
    </div>
  );
}
