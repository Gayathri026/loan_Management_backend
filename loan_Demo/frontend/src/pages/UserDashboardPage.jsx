import { motion } from 'framer-motion';
import { BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const cards = [
  ['Total Active Loans', '4'],
  ['Total EMI Paid', '₹ 1,25,400'],
  ['Pending Amount', '₹ 3,85,000'],
  ['Credit Score', '742']
];

const monthly = [
  { m: 'Jan', emi: 18000 },
  { m: 'Feb', emi: 19000 },
  { m: 'Mar', emi: 17400 },
  { m: 'Apr', emi: 20100 }
];

const pie = [
  { name: 'Approved', value: 7 },
  { name: 'Pending', value: 2 },
  { name: 'Rejected', value: 1 }
];

export default function UserDashboardPage() {
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
      <section className="grid md:grid-cols-4 gap-4">
        {cards.map(([title, value]) => (
          <article key={title} className="panel"><p className="text-sm text-slate-500">{title}</p><h3 className="text-2xl font-semibold mt-2">{value}</h3></article>
        ))}
      </section>
      <section className="grid lg:grid-cols-2 gap-4">
        <div className="panel h-80"><h3 className="font-semibold mb-3">Monthly EMI</h3><ResponsiveContainer><BarChart data={monthly}><XAxis dataKey="m" /><YAxis /><Tooltip /><Bar dataKey="emi" fill="#2563eb" radius={[8,8,0,0]} /></BarChart></ResponsiveContainer></div>
        <div className="panel h-80"><h3 className="font-semibold mb-3">Loan Status</h3><ResponsiveContainer><PieChart><Pie data={pie} dataKey="value" innerRadius={60} outerRadius={90}>{['#10b981','#f59e0b','#ef4444'].map((c)=> <Cell key={c} fill={c} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer></div>
      </section>
    </motion.div>
  );
}
