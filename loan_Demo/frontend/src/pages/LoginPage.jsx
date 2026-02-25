import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/Loader';

export default function LoginPage() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { login, loading } = useAuth();

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h2 className="text-2xl font-semibold">Sign in</h2>
      <p className="text-slate-500 mb-5">Access your loan dashboard securely.</p>
      <form className="space-y-4" onSubmit={handleSubmit((v) => login({ email: v.email, password: v.password }, v.remember))}>
        <div>
          <input className="input" placeholder="Email" {...register('email', { required: 'Email is required' })} />
          {errors.email && <p className="text-rose-500 text-sm">{errors.email.message}</p>}
        </div>
        <div>
          <input className="input" type="password" placeholder="Password" {...register('password', { required: 'Password is required' })} />
          {errors.password && <p className="text-rose-500 text-sm">{errors.password.message}</p>}
        </div>
        <div className="flex justify-between text-sm">
          <label className="flex items-center gap-2"><input type="checkbox" {...register('remember')} /> Remember me</label>
          <Link to="/forgot-password" className="text-blue-600">Forgot password?</Link>
        </div>
        <button className="btn-primary w-full">{loading ? <Loader /> : 'Login'}</button>
      </form>
      <p className="text-sm mt-6">No account? <Link className="text-blue-600" to="/register">Create one</Link></p>
    </motion.div>
  );
}
