import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';

const Landing = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [hackathons, setHackathons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      navigate('/dashboard', { replace: true });
      return;
    }

    const fetchHackathons = async () => {
      try {
        const res = await API.get('/hackathons');
        if (res.data.success) {
          // Take the top 3 featured hackathons
          setHackathons(res.data.data.slice(0, 3));
        }
      } catch (err) {
        console.error('Error fetching landing page hackathons:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchHackathons();
  }, [user, navigate]);


  return (
    <div className="min-h-screen bg-[#03060f] text-white cyber-bg grid-bg relative">
      {/* Background radial overlays */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-gradient-to-b from-indigo-500/10 via-purple-500/5 to-transparent blur-3xl pointer-events-none"></div>

      {/* Header / Nav */}
      <header className="border-b border-white/5 bg-slate-950/40 backdrop-blur-md sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl font-black bg-gradient-to-r from-indigo-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent tracking-widest font-mono">
            HACKVERSE
          </span>
          <span className="px-2 py-0.5 rounded text-[10px] bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 font-bold uppercase tracking-wider">
            Live HUD
          </span>
        </div>
        <nav className="flex items-center gap-6">
          <Link to="/hackathons" className="text-sm font-semibold text-slate-300 hover:text-white transition-colors">
            Explore Arena
          </Link>
          <Link
            to="/login"
            className="rounded-lg bg-slate-900 border border-white/10 px-4 py-2 text-xs font-bold text-slate-200 transition-all hover:bg-slate-800"
          >
            Access Terminal
          </Link>
          <Link
            to="/signup"
            className="rounded-lg bg-gradient-to-r from-indigo-500 to-purple-650 px-4 py-2 text-xs font-bold text-white transition-all hover:brightness-110 shadow-lg shadow-indigo-500/20"
          >
            Create Agent
          </Link>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-6 py-20 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Hero text */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-bold uppercase tracking-wider">
              <span>●</span> The Ultimate Developer Battlefield
            </div>
            <h1 className="text-5xl lg:text-7xl font-black leading-tight tracking-tight uppercase">
              WE ARE <br />
              <span className="bg-gradient-to-r from-indigo-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent neon-text-purple">
                BATTLEFIELD
              </span>
            </h1>
            <p className="text-slate-400 text-lg max-w-lg leading-relaxed">
              Assemble your squad, build production-grade AI agents or web pipelines, and compete in active tournaments. Track your team pass in real-time.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/hackathons"
                className="rounded-xl bg-gradient-to-r from-indigo-500 to-purple-650 hover:brightness-110 px-8 py-4 text-sm font-bold text-white shadow-xl shadow-indigo-500/30 transition-all hover:-translate-y-0.5 active:scale-[0.98]"
              >
                Explore Arena
              </Link>
              <Link
                to="/signup"
                className="rounded-xl bg-slate-900 border border-white/10 hover:bg-slate-800 px-8 py-4 text-sm font-bold text-slate-200 transition-all hover:-translate-y-0.5"
              >
                Create Account →
              </Link>
            </div>
          </div>

          {/* Hero Image Side (Premium 3D abstract floating gradient) */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="w-full max-w-[420px] aspect-[4/5] rounded-3xl border border-white/15 bg-gradient-to-br from-slate-900/60 to-slate-950/80 p-8 shadow-2xl backdrop-blur-md relative overflow-hidden float-glow">
              {/* Abstract cyber glow bubble */}
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-gradient-to-br from-indigo-500 to-purple-500/30 rounded-full blur-[60px] pointer-events-none"></div>
              <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-gradient-to-br from-pink-500/40 to-cyan-500/20 rounded-full blur-[60px] pointer-events-none"></div>

              {/* Futuristic metadata header */}
              <div className="flex justify-between items-center border-b border-white/10 pb-4 mb-6">
                <div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-widest block font-mono">BATTLEFIELD STATUS</span>
                  <span className="text-xs font-bold text-cyan-400 font-mono">SYSTEM_ONLINE</span>
                </div>
                <span className="text-xl font-bold font-mono">v1.2.0</span>
              </div>

              {/* 3D-like glowing abstract CSS element */}
              <div className="w-full aspect-square rounded-2xl bg-gradient-to-tr from-indigo-650 via-purple-650 to-pink-500 shadow-inner relative flex items-center justify-center overflow-hidden">
                <div className="absolute w-4/5 h-4/5 rounded-full border border-white/20 animate-spin" style={{ animationDuration: '20s' }}></div>
                <div className="absolute w-2/3 h-2/3 rounded-full border border-white/10 border-dashed animate-spin" style={{ animationDuration: '10s', animationDirection: 'reverse' }}></div>
                <div className="text-center z-10 p-4">
                  <p className="text-xs uppercase tracking-widest text-indigo-200 font-mono">TOURNAMENT PRIZE POOL</p>
                  <p className="text-4xl font-extrabold text-white mt-1 font-mono tracking-tight">$80,000</p>
                  <span className="text-[10px] text-cyan-400 block mt-2 font-mono">SECURE_CONTRACT // VERIFIED</span>
                </div>
              </div>

              {/* Bid / Participant count metadata */}
              <div className="mt-6 pt-4 border-t border-white/10 flex justify-between items-center text-sm font-mono">
                <div>
                  <span className="text-[10px] text-slate-500 block">ACTIVE CREATORS</span>
                  <span className="font-bold text-slate-200">12,450+ Agents</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-500 block">NEXT START</span>
                  <span className="font-bold text-indigo-400">12d : 03h : 11m</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Featured Arena Hackathons Section (inspired by picture 1) */}
        <section className="mt-32">
          <div className="flex justify-between items-end mb-12 border-b border-white/5 pb-4">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-indigo-400 font-mono">ACTIVE TOURNAMENTS</span>
              <h2 className="text-3xl font-black uppercase text-white mt-1">HIGHEST LIVE BIDS</h2>
            </div>
            <Link to="/hackathons" className="text-sm font-bold text-cyan-400 hover:text-cyan-300 transition-colors uppercase tracking-widest">
              See All →
            </Link>
          </div>

          {loading ? (
            <div className="flex justify-center py-20">
              <div className="h-12 w-12 animate-spin rounded-full border-t-2 border-indigo-500"></div>
            </div>
          ) : hackathons.length === 0 ? (
            <div className="text-center py-20 border border-dashed border-white/5 rounded-2xl bg-white/5">
              <p className="text-slate-500">No active tournaments listed. Check back soon!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {hackathons.map((hackathon) => (
                <div
                  key={hackathon._id}
                  className="rounded-2xl border border-white/10 bg-slate-900/20 hover:bg-slate-900/40 p-6 backdrop-blur-md transition-all hover:scale-[1.02] hover:border-indigo-500/30 flex flex-col justify-between"
                >
                  <div>
                    {/* Header */}
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-[10px] uppercase font-bold tracking-widest text-indigo-400 font-mono px-2 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/20">
                        {hackathon.theme}
                      </span>
                      <span className="text-xs text-slate-500 font-mono capitalize">{hackathon.mode}</span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-black uppercase text-white line-clamp-1 mb-2">
                      {hackathon.title}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-3 mb-6 leading-relaxed">
                      {hackathon.description}
                    </p>
                  </div>

                  {/* Detail Footer */}
                  <div className="pt-4 border-t border-white/10">
                    <div className="flex justify-between items-center text-xs font-mono mb-4">
                      <div>
                        <span className="text-slate-500 block text-[9px] uppercase">LIMIT</span>
                        <span className="text-slate-200 font-semibold">{hackathon.minTeamSize}-{hackathon.maxTeamSize} Members</span>
                      </div>
                      <div className="text-right">
                        <span className="text-slate-500 block text-[9px] uppercase">STATUS</span>
                        <span className="text-cyan-400 font-semibold">{hackathon.status}</span>
                      </div>
                    </div>
                    <Link
                      to={`/hackathons/${hackathon._id}`}
                      className="w-full block text-center rounded-xl bg-indigo-600/10 hover:bg-indigo-650 border border-indigo-500/30 text-indigo-300 hover:text-white py-2.5 text-xs font-bold transition-all"
                    >
                      Enter Tournament
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 mt-32 text-center text-xs text-slate-600 font-mono">
        <p>© 2026 BATTLEFIELD HACKVERSE. ALL RIGHTS SECURED // USER_TERMINAL_VERIFIED</p>
      </footer>
    </div>
  );
};

export default Landing;
