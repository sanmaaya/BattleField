import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaGoogle, FaApple, FaFacebookF, FaEnvelope, FaLock } from 'react-icons/fa';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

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
    <div className="min-h-screen bg-slate-950 text-white cyber-bg grid-bg relative flex flex-col justify-between">
      <div>
        <Header />
        <div className="flex items-center justify-center p-4 md:p-8 py-20 relative">
      {/* Background glow filters */}
      <div className="absolute top-1/3 left-1/4 h-96 w-96 bg-indigo-500/10 blur-[130px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-1/3 right-1/4 h-96 w-96 bg-purple-500/10 blur-[130px] rounded-full pointer-events-none"></div>

      {/* Main card container */}
      <div className="w-full max-w-5xl rounded-3xl border border-white/10 bg-slate-950/60 overflow-hidden shadow-2xl backdrop-blur-md flex flex-col md:flex-row relative">
        <div className="scanline"></div>

        {/* Left Side: Artwork (Hidden on mobile) */}
        <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-indigo-950/40 via-purple-950/20 to-black relative flex-col justify-between p-10 border-r border-white/5 overflow-hidden">
          {/* Futuristic corner borders */}
          <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-indigo-500/40"></div>
          <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-indigo-500/40"></div>

          <div>
            <Link to="/" className="text-2xl font-black bg-gradient-to-r from-indigo-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent tracking-widest font-mono uppercase">
              HACKVERSE
            </Link>
            <p className="text-[10px] text-slate-500 font-mono tracking-widest uppercase mt-1">THE_ARENA_STREAM // ACTIVE</p>
          </div>

          {/* Premium cyber helmet image */}
          <div className="my-auto py-8 relative flex justify-center items-center">
            <div className="absolute w-72 h-72 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 opacity-20 blur-[40px]"></div>
            <img
              src="/cyber_agent_avatar.png"
              alt="Cyber Agent Avatar"
              className="w-64 h-64 md:w-72 md:h-72 object-contain rounded-2xl relative z-10 border border-white/10 shadow-2xl shadow-indigo-500/10 hover:scale-105 transition-transform duration-500"
            />
          </div>

          <div className="text-[10px] text-slate-500 font-mono tracking-widest uppercase flex justify-between items-center">
            <span>SECURE_SESSION // v1.2.0</span>
            <span>© 2026 BATTLEFIELD</span>
          </div>
        </div>

        {/* Right Side: Form Layout */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          
          {/* Header on mobile */}
          <div className="md:hidden text-center mb-6">
            <Link to="/" className="text-3xl font-black bg-gradient-to-r from-indigo-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent tracking-widest font-mono uppercase">
              HACKVERSE
            </Link>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-black uppercase tracking-tight text-white">Hello !</h2>
            <h3 className="text-xl font-bold text-slate-400 uppercase mt-1">Welcome Back</h3>
          </div>

          {error && (
            <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 p-3.5 text-xs text-red-400 font-mono">
              [SYS_ERROR] // {error}
            </div>
          )}

          <form className="space-y-5" onSubmit={handleSubmit}>
            {/* Email Input */}
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-slate-900/30 pl-10 pr-4 py-3.5 text-sm text-white placeholder-slate-600 transition-all focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono"
                placeholder="Enter Email"
                disabled={isSubmitting}
                required
              />
              <FaEnvelope className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-600 text-sm" />
            </div>

            {/* Password Input */}
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-slate-900/30 pl-10 pr-4 py-3.5 text-sm text-white placeholder-slate-600 transition-all focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono"
                placeholder="Enter Password"
                disabled={isSubmitting}
                required
              />
              <FaLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-600 text-sm" />
            </div>

            {/* Forgot password spacer */}
            <div className="text-right">
              <span className="text-[10px] text-slate-500 font-mono uppercase cursor-pointer hover:text-indigo-400 transition-colors">
                Recover Password ?
              </span>
            </div>

            {/* Sign In Button */}
            <button
              type="submit"
              className="w-full justify-center rounded-xl bg-gradient-to-r from-indigo-500 to-purple-650 py-3.5 text-xs font-bold text-white shadow-lg shadow-indigo-500/20 transition-all hover:brightness-110 active:scale-[0.98] disabled:opacity-50 font-mono uppercase tracking-widest"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'DECRYPTING...' : 'Sign In'}
            </button>
          </form>

          {/* Social Sign Ins */}
          <div className="mt-8">
            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-white/5"></div>
              <span className="flex-shrink mx-4 text-[9px] text-slate-600 font-mono uppercase tracking-widest">Or continue with</span>
              <div className="flex-grow border-t border-white/5"></div>
            </div>

            <div className="mt-5 flex gap-4 justify-center">
              <button className="flex-1 max-w-[80px] py-3 rounded-xl border border-white/5 bg-slate-900/40 hover:bg-slate-900/80 transition-all flex items-center justify-center text-slate-400 hover:text-white">
                <FaGoogle className="text-sm" />
              </button>
              <button className="flex-1 max-w-[80px] py-3 rounded-xl border border-white/5 bg-slate-900/40 hover:bg-slate-900/80 transition-all flex items-center justify-center text-slate-400 hover:text-white">
                <FaApple className="text-sm" />
              </button>
              <button className="flex-1 max-w-[80px] py-3 rounded-xl border border-white/5 bg-slate-900/40 hover:bg-slate-900/80 transition-all flex items-center justify-center text-slate-400 hover:text-white">
                <FaFacebookF className="text-sm" />
              </button>
            </div>
          </div>

          <p className="mt-8 text-center text-xs text-slate-500 font-mono uppercase tracking-wider">
            Don't have an account ?{' '}
            <Link to="/signup" className="font-bold text-indigo-400 hover:text-indigo-300 transition-colors">
              Create Account!
            </Link>
          </p>
        </div>

      </div>
      </div>
      </div>
      <Footer />
    </div>
  );
};

export default Login;
