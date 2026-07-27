import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user, logout } = useAuth();

  // Helper to generate a dummy hex ID based on user ID or email
  const generateAgentId = () => {
    if (!user?._id) return 'CP-8742-X';
    return `AGENT-${user._id.slice(-6).toUpperCase()}`;
  };

  return (
    <div className="min-h-screen bg-[#03060f] text-white cyber-bg grid-bg relative">
      {/* Navbar */}
      <nav className="border-b border-white/5 bg-slate-950/40 backdrop-blur-md px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link to="/" className="text-2xl font-black bg-gradient-to-r from-indigo-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent tracking-widest font-mono">
            HACKVERSE
          </Link>
          <span className="px-2 py-0.5 rounded text-[10px] bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 font-bold uppercase tracking-wider font-mono">
            HUD_ACTIVE
          </span>
        </div>
        <div className="flex items-center gap-6">
          <Link to="/hackathons" className="text-sm font-semibold text-slate-300 hover:text-white transition-colors">
            Browse Arena
          </Link>
          <button
            onClick={logout}
            className="rounded-lg bg-slate-900 border border-white/10 px-4 py-2 text-xs font-bold text-slate-200 transition-all hover:bg-slate-800"
          >
            Terminal Out
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        
        {/* Welcome Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Left / Center - Actions & Status (takes 2 columns) */}
          <div className="lg:col-span-2 space-y-8">
            <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-8 backdrop-blur-md relative overflow-hidden">
              <div className="scanline"></div>
              
              <h1 className="text-4xl font-black uppercase text-white leading-tight">
                Welcome back, <br />
                <span className="bg-gradient-to-r from-indigo-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent neon-text-purple">
                  {user?.name}
                </span>
              </h1>
              
              <p className="mt-4 text-slate-400 text-sm max-w-xl leading-relaxed">
                You are authenticated as a classified <strong className="text-cyan-400 uppercase font-mono">{user?.role}</strong>. Access your console modules and active registrations below.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/hackathons"
                  className="rounded-xl bg-gradient-to-r from-indigo-500 to-purple-650 hover:brightness-110 px-6 py-3.5 text-xs font-bold text-white shadow-lg transition-all"
                >
                  Browse Hackathons
                </Link>
                <Link
                  to="/teams/my"
                  className="rounded-xl bg-slate-900 border border-white/10 hover:bg-slate-800 px-6 py-3.5 text-xs font-bold text-slate-200 transition-all"
                >
                  My Teams & Workspace
                </Link>
                {(user?.role === 'Organizer' || user?.role === 'Admin') && (
                  <Link
                    to="/manage-hackathons"
                    className="rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 hover:brightness-110 px-6 py-3.5 text-xs font-bold text-white shadow-lg transition-all"
                  >
                    Organizer Console
                  </Link>
                )}
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-xl border border-white/5 bg-slate-900/10 p-6">
                <h3 className="font-bold text-slate-350 uppercase text-xs tracking-wider mb-2 font-mono">// ARENA ACCESS</h3>
                <p className="text-xs text-slate-450 leading-relaxed">
                  Explore active registration streams, check team code validation, and coordinate team submissions for active hackathons.
                </p>
              </div>
              <div className="rounded-xl border border-white/5 bg-slate-900/10 p-6">
                <h3 className="font-bold text-slate-350 uppercase text-xs tracking-wider mb-2 font-mono">// PROTOCOL UPDATE</h3>
                <p className="text-xs text-slate-455 leading-relaxed">
                  Version 1.2.0 deployed. All active invite codes are securely encrypted. Max capacity check validation is online.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Dedicated digital pass (inspired by OSHIMA commander card) */}
          <div className="space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 font-mono pl-1">
              // AGENT PASS IDENTIFICATION
            </h2>
            
            {/* OSHIMA Style Pass */}
            <div className="oshima-card rounded-xl p-5 relative">
              <div className="scanline"></div>
              
              {/* Card Header */}
              <div className="flex justify-between items-center border-b border-[#333] pb-3 mb-4 text-xs font-bold tracking-widest">
                <span>▲ HACKVERSE PASS</span>
                <div className="flex gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-white/40"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-white/40"></span>
                </div>
              </div>

              {/* Pass Main Grid */}
              <div className="grid grid-cols-3 gap-4">
                
                {/* Profile Photo (Retro scan frame) */}
                <div className="col-span-1 border border-[#333] bg-[#111] aspect-[3/4] flex flex-col items-center justify-center relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,transparent_40%,#000_100%)]"></div>
                  
                  {/* ASCII placeholder avatar */}
                  <span className="text-2xl font-bold opacity-30 select-none">👤</span>
                  <span className="text-[7px] text-[#555] mt-2 font-bold tracking-widest">AGENT_IMG</span>
                  
                  {/* Retro border corners */}
                  <div className="absolute top-1 left-1 w-1.5 h-1.5 border-t border-l border-[#555]"></div>
                  <div className="absolute top-1 right-1 w-1.5 h-1.5 border-t border-r border-[#555]"></div>
                  <div className="absolute bottom-1 left-1 w-1.5 h-1.5 border-b border-l border-[#555]"></div>
                  <div className="absolute bottom-1 right-1 w-1.5 h-1.5 border-b border-r border-[#555]"></div>
                </div>

                {/* Agent Credentials */}
                <div className="col-span-2 space-y-2 text-[10px] leading-tight">
                  <div>
                    <span className="text-[#555] block font-bold">NAME</span>
                    <span className="text-white font-bold text-sm tracking-wide uppercase">{user?.name}</span>
                  </div>
                  <div>
                    <span className="text-[#555] block font-bold">CLASSIFICATION</span>
                    <span className="text-white font-bold bg-white text-black px-1 uppercase tracking-widest text-[9px] inline-block mt-0.5">
                      {user?.role === 'Participant' ? 'HACKER' : user?.role || 'AGENT'}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#555] block font-bold">AGENT_ID</span>
                    <span className="text-white font-bold">{generateAgentId()}</span>
                  </div>
                </div>

              </div>

              {/* Hexagon Honeycomb grid & Numbers section */}
              <div className="mt-6 border-t border-[#333] pt-4 grid grid-cols-2 gap-4 items-center">
                
                {/* Hexagons */}
                <div className="flex gap-1 justify-start">
                  <span className="text-[#888] text-base">⬢</span>
                  <span className="text-[#555] text-base">⬢</span>
                  <span className="text-[#333] text-base">⬢</span>
                  <span className="text-[#888] text-base">⬢</span>
                  <span className="text-[#555] text-base">⬢</span>
                </div>

                {/* Retro coordinates / keys */}
                <div className="text-right text-[11px] font-bold text-slate-200 tracking-wider">
                  33 74 17 90
                </div>

              </div>

              {/* Footer */}
              <div className="mt-5 pt-3 border-t border-[#333] flex justify-between items-center text-[7px] text-[#555] tracking-widest font-bold">
                <span>SECURE_ID // TERMINAL_ACTIVE</span>
                <span>0 1 2 3 4 5 6 7</span>
              </div>

            </div>
          </div>

        </div>

      </main>
    </div>
  );
};

export default Dashboard;
