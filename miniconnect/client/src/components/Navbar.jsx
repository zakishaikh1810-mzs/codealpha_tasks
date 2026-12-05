import { NavLink, useNavigate } from 'react-router-dom';
import { Home, LogOut, User, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const linkClass = ({ isActive }) =>
    `flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium ${
      isActive ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-100'
    }`;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-2xl items-center justify-between px-4 py-2">
        <div className="flex items-center gap-2 font-semibold text-slate-900">
          <Users className="h-5 w-5 text-blue-600" aria-hidden="true" />
          <span className="hidden sm:inline">MiniConnect</span>
        </div>
        <div className="flex items-center gap-1">
          <NavLink to="/" end className={linkClass}>
            <Home className="h-4 w-4" /> <span className="hidden sm:inline">Home</span>
          </NavLink>
          <NavLink to={`/profile/${user._id}`} className={linkClass}>
            <User className="h-4 w-4" /> <span className="hidden sm:inline">Profile</span>
          </NavLink>
          <button onClick={handleLogout}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100">
            <LogOut className="h-4 w-4" /> <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </nav>
    </header>
  );
}
