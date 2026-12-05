import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { UserPlus, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export default function Register() {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to="/" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.username.trim().length < 3) return setError('Username must be at least 3 characters');
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setError('Enter a valid email');
    if (form.password.length < 6) return setError('Password must be at least 6 characters');
    setBusy(true);
    try {
      await register(form);
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const field = (name) => ({ value: form[name], onChange: (e) => setForm({ ...form, [name]: e.target.value }) });

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <form onSubmit={handleSubmit} className="card w-full max-w-sm space-y-4 p-6">
        <div className="flex items-center gap-2 text-lg font-semibold">
          <Users className="h-5 w-5 text-blue-600" /> MiniConnect
        </div>
        <h1 className="text-xl font-semibold">Create your account</h1>
        {error && <p className="error-box">{error}</p>}
        <label className="block text-sm font-medium">Username
          <input className="input mt-1" maxLength={20} autoComplete="username" {...field('username')} />
        </label>
        <label className="block text-sm font-medium">Email
          <input type="email" className="input mt-1" autoComplete="email" {...field('email')} />
        </label>
        <label className="block text-sm font-medium">Password
          <input type="password" className="input mt-1" autoComplete="new-password" {...field('password')} />
        </label>
        <button className="btn w-full" disabled={busy}><UserPlus className="h-4 w-4" /> {busy ? 'Creating...' : 'Sign up'}</button>
        <p className="text-center text-sm text-slate-600">
          Already have an account? <Link to="/login" className="font-medium text-blue-600 hover:underline">Log in</Link>
        </p>
      </form>
    </div>
  );
}
