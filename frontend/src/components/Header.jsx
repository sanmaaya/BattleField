import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="border-b border-white/5 bg-slate-950/40 backdrop-blur-md sticky top-0 z-50 py-4 px-6">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl font-black bg-gradient-to-r from-emerald-400 via-green-400 to-emerald-500 bg-clip-text text-transparent tracking-widest font-mono select-none">
          BATTLEFIELD <span className="text-emerald-400 font-sans font-medium">//</span> HACKVERSE
        </Link>
        
        <nav className="flex items-center gap-6">
          <Link
            to="/winners"
            className={`text-xs font-bold transition-colors uppercase tracking-wider font-mono ${
              location.pathname === '/winners' ? 'text-emerald-400' : 'text-slate-400 hover:text-white'
            }`}
          >
            🏆 HALL OF FAME
          </Link>
          <Link
            to="/hackathons"
            className={`text-xs font-bold transition-colors uppercase tracking-wider font-mono ${
              location.pathname === '/hackathons' ? 'text-emerald-400' : 'text-slate-400 hover:text-white'
            }`}
          >
            TOURNAMENTS
          </Link>
          
          {user ? (
            <>
              <Link
                to={user.role === 'Admin' ? '/admin' : user.role === 'Judge' ? '/judge' : '/dashboard'}
                className="text-xs font-bold text-slate-400 hover:text-white transition-colors uppercase tracking-wider font-mono"
              >
                CONSOLE
              </Link>
              <button
                onClick={handleLogout}
                className="px-3.5 py-1.5 bg-red-950/30 hover:bg-red-900/20 text-red-400 border border-red-900/30 rounded-lg text-xs font-bold transition-all font-mono"
              >
                LOGOUT
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-955 rounded-lg text-xs font-bold transition-all font-mono shadow-md shadow-emerald-500/10 active:scale-[0.98]"
            >
              ACCESS_PASS
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
