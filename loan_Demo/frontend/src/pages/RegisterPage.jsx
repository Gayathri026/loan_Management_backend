import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { passwordStrength } from '../utils/helpers';

export default function RegisterPage() {
  const { register: formRegister, handleSubmit, watch, formState: { errors } } = useForm();
  const { register } = useAuth();
  const pwd = watch('password', '');

  return (
    <div>
      <h2 className="text-2xl font-semibold">Create account</h2>
      <form className="space-y-3 mt-4" onSubmit={handleSubmit(register)}>
        <input className="input" placeholder="Full name" {...formRegister('name', { required: 'Name required' })} />
        <input className="input" placeholder="Email" {...formRegister('email', { required: 'Email required' })} />
        <input className="input" placeholder="Phone" {...formRegister('phone', { required: 'Phone required' })} />
        <input className="input" type="password" placeholder="Password" {...formRegister('password', { required: 'Password required' })} />
        <p className="text-xs text-slate-500">Strength: <span className="font-semibold">{passwordStrength(pwd)}</span></p>
        <input className="input" type="password" placeholder="Confirm Password" {...formRegister('confirmPassword', { validate: (v) => v === pwd || 'Passwords mismatch' })} />
        <select className="input" {...formRegister('role')}>
          <option value="USER">USER</option>
          <option value="ADMIN">ADMIN</option>
        </select>
        {Object.values(errors)[0] && <p className="text-rose-500 text-sm">{Object.values(errors)[0].message}</p>}
        <button className="btn-primary w-full">Register</button>
      </form>
      <p className="text-sm mt-4">Already have account? <Link className="text-blue-600" to="/login">Login</Link></p>
    </div>
  );
}
