import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';

const JoinTeam = () => {
  const [inviteCode, setInviteCode] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleJoin = async (e) => {
    e.preventDefault();
    setError('');

    if (!inviteCode.trim()) {
      setError('Please provide a team invite code');
      return;
    }

    if (inviteCode.trim().length !== 6) {
      setError('Invite code must be exactly 6 characters long');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await API.post('/teams/join', { inviteCode });
      if (response.data.success) {
        navigate('/teams/my');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to join team. Make sure the code is correct.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#03060f] cyber-bg grid-bg px-4 relative">
      {/* Background decoration */}
      <div className="absolute top-1/4 left-1/4 h-80 w-80 -translate-x-1/2 bg-indigo-650/15 blur-[130px] pointer-events-none rounded-full"></div>
      <div className="absolute bottom-1/4 right-1/4 h-80 w-80 translate-x-1/2 bg-purple-650/15 blur-[130px] pointer-events-none rounded-full"></div>

      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-slate-950/60 p-8 backdrop-blur-xl shadow-2xl text-white relative overflow-hidden">
        <div className="scanline"></div>

        <div className="text-center mb-8 relative z-10 font-mono">
          <h1 className="text-3xl font-black bg-gradient-to-r from-indigo-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent uppercase tracking-wider">
            JOIN SQUAD
          </h1>
          <p className="mt-2 text-xs text-slate-400 uppercase tracking-widest">
            Enter 6-char decrypt key to join squad
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-xs text-red-400 font-mono">
            [ERROR] // {error}
          </div>
        )}

        <form onSubmit={handleJoin} className="space-y-6 relative z-10 font-mono">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400">
              DECRYPT KEY (INVITE CODE) *
            </label>
            <input
              type="text"
              value={inviteCode}
              onChange={(e) => setInviteCode(e.target.value)}
              className="mt-2 w-full rounded-xl border border-white/10 bg-slate-900/30 px-4 py-3.5 text-center text-xl font-bold tracking-widest text-indigo-400 uppercase placeholder-slate-700 focus:border-indigo-500 focus:outline-none"
              placeholder="A1B2C3"
              maxLength="6"
              disabled={isSubmitting}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full flex justify-center rounded-xl bg-gradient-to-r from-indigo-500 to-purple-650 px-4 py-3.5 text-xs font-bold text-white shadow-lg transition-all hover:brightness-110 active:scale-[0.98] uppercase tracking-widest"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <svg className="h-4 w-4 animate-spin text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                JOINING_SQUAD...
              </span>
            ) : (
              'INITIATE_JOIN_SEQUENCE'
            )}
          </button>
        </form>

        <div className="mt-8 text-center relative z-10 font-mono">
          <button
            onClick={() => navigate(-1)}
            className="text-[10px] text-slate-500 hover:text-white uppercase tracking-wider transition-colors"
          >
            ← Cancel and go back
          </button>
        </div>
      </div>
    </div>
  );
};

export default JoinTeam;
