import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register, loading, error } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'inspector' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(form);
      navigate('/dashboard');
    } catch {
      // error already surfaced via context
    }
  };

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-6 py-16">
      <p className="font-mono text-xs uppercase tracking-widest text-[var(--thread)]">Join the floor</p>
      <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight">Create an account</h1>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <div>
          <label className="text-sm font-medium">Full name</label>
          <input
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="mt-1.5 w-full rounded-lg border border-[var(--line)] bg-white px-4 py-2.5 text-sm outline-none focus:border-[var(--thread)]"
            placeholder="Neamat Islam"
          />
        </div>
        <div>
          <label className="text-sm font-medium">Email</label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="mt-1.5 w-full rounded-lg border border-[var(--line)] bg-white px-4 py-2.5 text-sm outline-none focus:border-[var(--thread)]"
            placeholder="you@factory.com"
          />
        </div>
        <div>
          <label className="text-sm font-medium">Password</label>
          <input
            type="password"
            required
            minLength={6}
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="mt-1.5 w-full rounded-lg border border-[var(--line)] bg-white px-4 py-2.5 text-sm outline-none focus:border-[var(--thread)]"
            placeholder="At least 6 characters"
          />
        </div>
        <div>
          <label className="text-sm font-medium">Role</label>
          <select
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            className="mt-1.5 w-full rounded-lg border border-[var(--line)] bg-white px-4 py-2.5 text-sm outline-none focus:border-[var(--thread)]"
          >
            <option value="inspector">Inspector</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        {error && <p className="text-sm text-[var(--rust)]">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-[var(--thread)] py-2.5 text-sm font-semibold text-white hover:bg-[var(--thread-dark)] disabled:opacity-60"
        >
          {loading ? 'Creating account…' : 'Create account'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-[var(--muted)]">
        Already registered? <Link to="/login" className="font-medium text-[var(--thread)]">Log in</Link>
      </p>
    </div>
  );
}
