import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user } = useAuth();

  return (
    <div className="mx-auto max-w-xl px-6 py-16">
      <p className="font-mono text-xs uppercase tracking-widest text-[var(--thread)]">TH-06 · Account</p>
      <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight">Profile</h1>

      <div className="mt-8 space-y-4 rounded-2xl border border-[var(--line)] bg-white p-6">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--thread)] font-display text-lg font-semibold text-white">
            {user?.name?.[0]?.toUpperCase() || '?'}
          </div>
          <div>
            <p className="font-display text-lg font-semibold">{user?.name}</p>
            <p className="text-sm text-[var(--muted)]">{user?.email}</p>
          </div>
        </div>

        <div className="border-t border-[var(--line)] pt-4">
          <p className="text-xs text-[var(--muted)]">Role</p>
          <p className="mt-1 inline-block rounded-full bg-[var(--canvas)] px-3 py-1 text-sm font-medium capitalize">
            {user?.role || 'inspector'}
          </p>
        </div>
      </div>
    </div>
  );
}
