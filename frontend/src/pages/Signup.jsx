import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaGoogle, FaApple, FaFacebookF, FaEnvelope, FaLock, FaUser, FaBriefcase, FaIdCard } from 'react-icons/fa';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Participant');
  const [bio, setBio] = useState('');
  const [orgName, setOrgName] = useState('');
  const [orgWebsite, setOrgWebsite] = useState('');
  const [orgDescription, setOrgDescription] = useState('');
  const [orgLogo, setOrgLogo] = useState('');
  const [orgContactEmail, setOrgContactEmail] = useState('');
  const [orgPhone, setOrgPhone] = useState('');
  const [orgLinkedin, setOrgLinkedin] = useState('');
  const [orgGst, setOrgGst] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const validateForm = () => {
    if (!name || !email || !password) {
      setError('Please fill in all required fields');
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
    const orgData = role === 'Organizer' ? {
      name: orgName,
      logo: orgLogo,
      website: orgWebsite,
      description: orgDescription,
      contactEmail: orgContactEmail,
      phone: orgPhone,
      linkedin: orgLinkedin,
      gst: orgGst
    } : null;
    const result = await register(name, email, password, role, bio, orgData);
    setIsSubmitting(false);

    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white cyber-bg grid-bg relative flex flex-col justify-between">
      <div>
        <Header />
        <div className="flex items-center justify-center p-4 md:p-8 py-20 relative">
      {/* Background Glows */}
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
            <h2 className="text-3xl font-black uppercase tracking-tight text-white">Create!</h2>
            <h3 className="text-xl font-bold text-slate-400 uppercase mt-1">Register Passport</h3>
          </div>

          {error && (
            <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 p-3.5 text-xs text-red-400 font-mono">
              [SYS_ERROR] // {error}
            </div>
          )}

          <form className="space-y-4" onSubmit={handleSubmit}>
            {/* Name Input */}
            <div className="relative">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-slate-900/30 pl-10 pr-4 py-3 text-sm text-white placeholder-slate-600 transition-all focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono"
                placeholder="Full Name *"
                disabled={isSubmitting}
                required
              />
              <FaUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-600 text-sm" />
            </div>

            {/* Email Input */}
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-slate-900/30 pl-10 pr-4 py-3 text-sm text-white placeholder-slate-600 transition-all focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono"
                placeholder="Email Address *"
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
                className="w-full rounded-xl border border-white/10 bg-slate-900/30 pl-10 pr-4 py-3 text-sm text-white placeholder-slate-600 transition-all focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono"
                placeholder="Password (Min. 6 chars) *"
                disabled={isSubmitting}
                required
              />
              <FaLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-600 text-sm" />
            </div>

            {/* Role select */}
            <div className="relative">
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-slate-900/40 pl-10 pr-4 py-3 text-sm text-white transition-all focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono appearance-none"
                disabled={isSubmitting}
              >
                <option value="Participant" className="bg-slate-950 text-white">Participant (Hacker)</option>
                <option value="Organizer" className="bg-slate-950 text-white">Organizer (Host)</option>
                <option value="Judge" className="bg-slate-950 text-white">Judge (Reviewer)</option>
                <option value="Admin" className="bg-slate-950 text-white">Admin</option>
              </select>
              <FaBriefcase className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-600 text-sm pointer-events-none" />
            </div>

            {/* Bio textarea */}
            <div className="relative">
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-slate-900/30 pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-600 transition-all focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono"
                placeholder="Short biography..."
                rows="2"
                disabled={isSubmitting}
              ></textarea>
              <FaIdCard className="absolute left-3.5 top-4 text-slate-600 text-sm" />
            </div>

            {/* ─── Organizer-only fields ─── */}
            {role === 'Organizer' && (
              <div className="space-y-4 border border-indigo-500/20 bg-indigo-500/5 rounded-xl p-4">
                <p className="text-[10px] text-indigo-400 font-mono uppercase tracking-widest">// ORGANIZATION_PROFILE</p>
                <div className="relative">
                  <input
                    type="text"
                    value={orgName}
                    onChange={e => setOrgName(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-slate-900/30 px-4 py-3 text-sm text-white placeholder-slate-600 transition-all focus:border-indigo-500 focus:outline-none font-mono"
                    placeholder="Organization Name *"
                    required={role === 'Organizer'}
                    disabled={isSubmitting}
                  />
                </div>
                <div className="relative">
                  <input
                    type="url"
                    value={orgLogo}
                    onChange={e => setOrgLogo(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-slate-900/30 px-4 py-3 text-sm text-white placeholder-slate-600 transition-all focus:border-indigo-500 focus:outline-none font-mono"
                    placeholder="Organization Logo Image URL"
                    disabled={isSubmitting}
                  />
                </div>
                <div className="relative">
                  <input
                    type="url"
                    value={orgWebsite}
                    onChange={e => setOrgWebsite(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-slate-900/30 px-4 py-3 text-sm text-white placeholder-slate-600 transition-all focus:border-indigo-500 focus:outline-none font-mono"
                    placeholder="Website URL (https://...)"
                    disabled={isSubmitting}
                  />
                </div>
                <div className="relative">
                  <input
                    type="email"
                    value={orgContactEmail}
                    onChange={e => setOrgContactEmail(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-slate-900/30 px-4 py-3 text-sm text-white placeholder-slate-600 transition-all focus:border-indigo-500 focus:outline-none font-mono"
                    placeholder="Contact Email *"
                    required={role === 'Organizer'}
                    disabled={isSubmitting}
                  />
                </div>
                <div className="relative">
                  <input
                    type="text"
                    value={orgPhone}
                    onChange={e => setOrgPhone(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-slate-900/30 px-4 py-3 text-sm text-white placeholder-slate-600 transition-all focus:border-indigo-500 focus:outline-none font-mono"
                    placeholder="Phone Number *"
                    required={role === 'Organizer'}
                    disabled={isSubmitting}
                  />
                </div>
                <div className="relative">
                  <input
                    type="url"
                    value={orgLinkedin}
                    onChange={e => setOrgLinkedin(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-slate-900/30 px-4 py-3 text-sm text-white placeholder-slate-600 transition-all focus:border-indigo-500 focus:outline-none font-mono"
                    placeholder="LinkedIn URL (https://...)"
                    disabled={isSubmitting}
                  />
                </div>
                <div className="relative">
                  <input
                    type="text"
                    value={orgGst}
                    onChange={e => setOrgGst(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-slate-900/30 px-4 py-3 text-sm text-white placeholder-slate-600 transition-all focus:border-indigo-500 focus:outline-none font-mono"
                    placeholder="GST Number (Optional)"
                    disabled={isSubmitting}
                  />
                </div>
                <textarea
                  value={orgDescription}
                  onChange={e => setOrgDescription(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-slate-900/30 px-4 py-3 text-sm text-white placeholder-slate-600 transition-all focus:border-indigo-500 focus:outline-none font-mono"
                  placeholder="Tell us about your organization..."
                  rows="2"
                  disabled={isSubmitting}
                />
                <p className="text-[9px] text-yellow-400 font-mono">⚠ Your account will be reviewed by admin before you can create hackathons.</p>
              </div>
            )}
            {/* Sign Up Button */}
            <button
              type="submit"
              className="w-full justify-center rounded-xl bg-gradient-to-r from-indigo-500 to-purple-650 py-3.5 text-xs font-bold text-white shadow-lg shadow-indigo-500/20 transition-all hover:brightness-110 active:scale-[0.98] disabled:opacity-50 font-mono uppercase tracking-widest"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'DECRYPTING...' : 'Create Account'}
            </button>
          </form>

          {/* Social Sign Ins */}
          <div className="mt-6">
            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-white/5"></div>
              <span className="flex-shrink mx-4 text-[9px] text-slate-600 font-mono uppercase tracking-widest">Or continue with</span>
              <div className="flex-grow border-t border-white/5"></div>
            </div>

            <div className="mt-4 flex gap-4 justify-center">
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

          <p className="mt-6 text-center text-xs text-slate-500 font-mono uppercase tracking-wider">
            Already have an account ?{' '}
            <Link to="/login" className="font-bold text-indigo-400 hover:text-indigo-300 transition-colors">
              Sign In!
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

export default Signup;
