import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Redirect to /dashboard by default instead of landing /
  const from = location.state?.from?.pathname || '/dashboard';

  const validateForm = () => {
    if (!email || !password) {
      setError('Please fill in all fields');
      return false;
    }
    const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address');
      return false;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    const result = await login(email, password);
    setIsSubmitting(false);

    if (result.success) {
      navigate(from, { replace: true });
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#03060f] cyber-bg grid-bg px-4 relative">
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/4 h-80 w-80 -translate-x-1/2 rounded-full bg-indigo-650/15 blur-[130px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 h-80 w-80 translate-x-1/2 rounded-full bg-purple-650/15 blur-[130px] pointer-events-none"></div>

      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-slate-950/60 p-8 backdrop-blur-xl shadow-2xl relative overflow-hidden">
        {/* Subtle scanline */}
        <div className="scanline"></div>

        <div className="text-center relative z-10">
          <Link to="/" className="text-3xl font-black tracking-widest bg-gradient-to-r from-indigo-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent uppercase font-mono">
            HACKVERSE
          </Link>
          <p className="mt-2 text-xs text-slate-400 uppercase tracking-widest font-mono">
            ACCESS_TERMINAL // SECURE_AUTH
          </p>
        </div>

        {error && (
          <div className="mt-6 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-xs text-red-400 font-mono">
            [ERROR] // {error}
          </div>
        )}

        <form className="mt-8 space-y-5 relative z-10" onSubmit={handleSubmit}>
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 font-mono">
              AGENT EMAIL
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-xl border border-white/10 bg-slate-900/30 px-4 py-3 text-sm text-white placeholder-slate-600 transition-all focus:border-indigo-500 focus:outline-none font-mono"
              placeholder="agent@hackverse.com"
              disabled={isSubmitting}
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 font-mono">
              SECURITY KEY (PASSWORD)
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-xl border border-white/10 bg-slate-900/30 px-4 py-3 text-sm text-white placeholder-slate-600 transition-all focus:border-indigo-500 focus:outline-none font-mono"
              placeholder="••••••••"
              disabled={isSubmitting}
            />
          </div>

          <button
            type="submit"
            className="w-full justify-center rounded-xl bg-gradient-to-r from-indigo-500 to-purple-650 py-3 text-xs font-bold text-white shadow-lg shadow-indigo-500/20 transition-all hover:brightness-110 active:scale-[0.98] disabled:opacity-50 font-mono uppercase tracking-widest"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="h-4 w-4 animate-spin text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                DECRYPTING...
              </span>
            ) : (
              'INITIATE_SESSION'
            )}
          </button>
        </form>

        <p className="mt-8 text-center text-xs text-slate-500 font-mono uppercase tracking-wider relative z-10">
          NEW AGENT?{' '}
          <Link to="/signup" className="font-bold text-indigo-400 hover:text-indigo-300 transition-colors">
            REGISTER_PASSPORT
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
