import { motion } from 'framer-motion';
import { Outlet, Link } from 'react-router-dom';

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 via-indigo-100 to-violet-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 grid place-items-center p-6">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-5xl grid md:grid-cols-2 gap-6">
        <div className="hidden md:flex rounded-3xl bg-fintech-gradient p-8 text-white shadow-soft flex-col justify-between">
          <div>
            <h1 className="text-3xl font-bold">Loan Management Cloud</h1>
            <p className="mt-3 text-white/80">A modern fintech portal for lending operations.</p>
          </div>
          <p className="text-sm text-white/70">Built for enterprise-grade customer and admin workflows.</p>
        </div>
        <div className="rounded-3xl bg-white/85 dark:bg-slate-900/80 backdrop-blur-xl p-8 shadow-soft">
          <Outlet />
          <p className="text-sm text-slate-500 mt-6">Need help? <Link className="text-blue-600" to="/forgot-password">Forgot Password</Link></p>
        </div>
      </motion.div>
    </div>
  );
}
