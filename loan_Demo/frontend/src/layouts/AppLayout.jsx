import { Bell, LayoutDashboard, FilePlus2, Files, CalendarClock, HandCoins, ReceiptText, UserRound, LogOut, Moon, Sun, ShieldCheck, Users } from 'lucide-react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

const userNav = [
  ['Dashboard', '/app/dashboard', LayoutDashboard],
  ['Apply Loan', '/app/apply-loan', FilePlus2],
  ['My Loans', '/app/my-loans', Files],
  ['EMI Schedule', '/app/emi-schedule', CalendarClock],
  ['Make Payment', '/app/make-payment', HandCoins],
  ['Transactions', '/app/transactions', ReceiptText],
  ['Profile', '/app/profile', UserRound]
];

const adminNav = [
  ['Dashboard', '/admin', ShieldCheck],
  ['All Users', '/admin/users', Users],
  ['All Loans', '/admin/loans', Files],
  ['Loan Approvals', '/admin/approvals', FilePlus2],
  ['Revenue Analytics', '/admin/revenue', LayoutDashboard],
  ['EMI Monitoring', '/admin/emi-monitoring', CalendarClock]
];

export default function AppLayout() {
  const [dark, setDark] = useState(false);
  const { role, logout } = useAuth();
  const navigate = useNavigate();
  const navItems = role === 'ADMIN' ? adminNav : userNav;

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
  };

  const doLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex">
      <aside className="w-72 hidden lg:flex flex-col p-4 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <h2 className="text-xl font-bold mb-4">Fintech LMS</h2>
        <nav className="space-y-1">
          {navItems.map(([name, path, Icon]) => (
            <NavLink key={path} to={path} className={({ isActive }) => `flex items-center gap-2 px-3 py-2 rounded-xl transition ${isActive ? 'bg-blue-600 text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
              <Icon size={17} /> {name}
            </NavLink>
          ))}
        </nav>
        <button onClick={doLogout} className="mt-auto flex items-center gap-2 px-3 py-2 rounded-xl bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300"><LogOut size={16} /> Logout</button>
      </aside>

      <div className="flex-1 p-4 lg:p-6">
        <header className="mb-6 rounded-2xl bg-white dark:bg-slate-900 p-4 shadow-soft flex justify-between items-center">
          <h1 className="font-semibold">{role === 'ADMIN' ? 'Admin Console' : 'Customer Workspace'}</h1>
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"><Bell size={18} /></button>
            <button onClick={toggleTheme} className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800">{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
            <div className="h-9 w-9 grid place-items-center rounded-full bg-fintech-gradient text-white">{role[0]}</div>
          </div>
        </header>
        <Outlet />
      </div>
    </div>
  );
}
