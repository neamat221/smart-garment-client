import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ScanLine, LogOut } from 'lucide-react';

const navLink = ({ isActive }) =>
  `text-sm font-medium transition-colors ${
    isActive ? 'text-[var(--thread)]' : 'text-[var(--muted)] hover:text-[var(--ink)]'
  }`;

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--canvas)]/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2 font-display text-lg font-semibold tracking-tight">
          <ScanLine className="h-5 w-5 text-[var(--thread)]" strokeWidth={2.5} />
          SMART GARMENT
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          <NavLink to="/" className={navLink} end>Home</NavLink>
          {user && <NavLink to="/inspection" className={navLink}>Inspection</NavLink>}
          {user && <NavLink to="/dashboard" className={navLink}>Dashboard</NavLink>}
          {user && <NavLink to="/history" className={navLink}>History</NavLink>}
          {user && <NavLink to="/reports" className={navLink}>Reports</NavLink>}
        </nav>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <Link to="/profile" className="text-sm font-medium text-[var(--muted)] hover:text-[var(--ink)]">
                {user.name}
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 rounded-full border border-[var(--line)] px-3 py-1.5 text-sm font-medium hover:bg-white"
              >
                <LogOut className="h-3.5 w-3.5" /> Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm font-medium text-[var(--muted)] hover:text-[var(--ink)]">
                Log in
              </Link>
              <Link
                to="/register"
                className="rounded-full bg-[var(--thread)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--thread-dark)]"
              >
                Get started
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
