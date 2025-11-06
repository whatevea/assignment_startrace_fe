import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import Button from './ui/Button.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { cn } from '../utils/cn.js';

const AppLayout = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-slate-100 text-slate-900">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-6">
            <div>
              <span className="flex items-center gap-2 text-lg font-semibold text-indigo-600">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-600">
                  SG
                </span>
                Stargate
              </span>
              <p className="hidden text-xs text-slate-400 md:block">
                Share CSVs, review insights, stay in sync.
              </p>
            </div>
            <nav className="hidden items-center gap-1 text-sm font-medium text-slate-600 md:flex">
              {[
                { to: '/uploads', label: 'Uploads' },
                ...(user?.role === 'admin' ? [{ to: '/admin', label: 'Admin' }] : []),
              ].map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) =>
                    cn(
                      'rounded-lg px-4 py-2 transition',
                      isActive
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'text-slate-500 hover:bg-indigo-50 hover:text-indigo-600',
                    )
                  }
                >
                  {label}
                </NavLink>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-4 text-sm">
            {user ? (
              <>
                <div className="hidden text-right sm:block">
                  <p className="font-semibold text-slate-700">{user.full_name || user.email}</p>
                  <p className="text-xs uppercase tracking-wide text-slate-400">{user.role}</p>
                </div>
                <Button variant="secondary" size="sm" onClick={handleLogout}>
                  Log out
                </Button>
              </>
            ) : (
              <Button as={NavLink} to="/login" variant="primary" size="sm">
                Log in
              </Button>
            )}
          </div>
        </div>
        <nav className="mx-auto mt-4 grid max-w-6xl gap-3 px-6 pb-4 text-sm font-medium text-slate-600 md:hidden">
          {[
            { to: '/uploads', label: 'Uploads' },
            ...(user?.role === 'admin' ? [{ to: '/admin', label: 'Admin' }] : []),
          ].map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                cn(
                  'rounded-xl px-4 py-3 transition',
                  isActive
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-indigo-50/40 text-slate-600 hover:bg-indigo-100 hover:text-indigo-600',
                )
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;
