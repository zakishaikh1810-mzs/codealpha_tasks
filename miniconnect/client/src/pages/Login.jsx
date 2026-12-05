import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { LogIn, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to="/" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) return setError('Enter your email and password');
    setBusy(true);
    try {
      await login(form.email, form.password);
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <form onSubmit={handleSubmit} className="card w-full max-w-sm space-y-4 p-6">
        <div className="flex items-center gap-2 text-lg font-semibold">
          <Users className="h-5 w-5 text-blue-600" /> MiniConnect
        </div>
        <h1 className="text-xl font-semibold">Log in</h1>
        {error && <p className="error-box">{error}</p>}
        <label className="block text-sm font-medium">Email
          <input type="email" className="input mt-1" value={form.email} autoComplete="email"
            onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </label>
        <label className="block text-sm font-medium">Password
          <input type="password" className="input mt-1" value={form.password} autoComplete="current-password"
            onChange={(e) => setForm({ ...form, password: e.target.value })} />
        </label>
        <button className="btn w-full" disabled={busy}><LogIn className="h-4 w-4" /> {busy ? 'Logging in...' : 'Log in'}</button>
        <p className="text-center text-sm text-slate-600">
          New here? <Link to="/register" className="font-medium text-blue-600 hover:underline">Create an account</Link>
        </p>
      </form>
    </div>
  );
}
