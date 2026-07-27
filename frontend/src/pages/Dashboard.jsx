import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import { 
  FaUser, FaLaptopCode, FaCheckCircle, FaAward, FaCalendarAlt, FaEnvelope, 
  FaSignOutAlt, FaSearch, FaGithub, FaLinkedin, FaUniversity, FaWallet, FaClock 
} from 'react-icons/fa';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  
  const [myTeams, setMyTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Tab state for sidebar
  const [activeTab, setActiveTab] = useState('Profile');

  useEffect(() => {
    const fetchDashboardDetails = async () => {
      try {
        const teamsRes = await API.get('/teams/my');
        if (teamsRes.data.success) {
          setMyTeams(teamsRes.data.data);
        }
      } catch (err) {
        console.error('Error fetching dashboard statistics:', err);
      } finally {
        setLoading(false);
      }
    };
    if (user) {
      fetchDashboardDetails();
    }
  }, [user]);

  const generateAgentId = () => {
    if (!user?._id) return 'CP-8742-X';
    return `AGENT-${user._id.slice(-6).toUpperCase()}`;
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/hackathons?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#03060f] text-white flex cyber-bg grid-bg relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 blur-[130px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 blur-[130px] rounded-full pointer-events-none"></div>

      {/* LEFT SIDEBAR (Inspired by structure image) */}
      <aside className="w-64 border-r border-white/5 bg-slate-950/40 backdrop-blur-md flex flex-col justify-between p-6 z-15">
        <div>
          {/* Logo */}
          <div className="mb-10 pl-2">
            <span className="text-2xl font-black bg-gradient-to-r from-indigo-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent tracking-widest font-mono">
              SUCCESS
            </span>
            <span className="block text-[8px] text-slate-500 font-mono tracking-widest uppercase mt-1">OPERATOR_TERMINAL // v1.2.0</span>
          </div>

          {/* Navigation Menu */}
          <nav className="space-y-1.5 font-mono">
            <button
              onClick={() => setActiveTab('Profile')}
              className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'Profile'
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-650 text-white shadow-lg shadow-indigo-500/20'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <FaUser className="text-sm" />
              <span>Profile HUD</span>
            </button>

            <button
              onClick={() => setActiveTab('Hackathons')}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'Hackathons'
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-650 text-white shadow-lg shadow-indigo-500/20'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <span className="flex items-center gap-3.5">
                <FaLaptopCode className="text-sm" />
                <span>My Tournaments</span>
              </span>
              <span className="px-2 py-0.5 rounded text-[9px] bg-indigo-500/20 text-indigo-300 font-bold">
                {myTeams.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('Completed')}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'Completed'
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-650 text-white shadow-lg shadow-indigo-500/20'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <span className="flex items-center gap-3.5">
                <FaCheckCircle className="text-sm" />
                <span>Completed</span>
              </span>
              <span className="px-2 py-0.5 rounded text-[9px] bg-slate-900 text-slate-500 font-bold">
                0
              </span>
            </button>

            <button
              onClick={() => setActiveTab('Achievements')}
              className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'Achievements'
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-650 text-white shadow-lg shadow-indigo-500/20'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <FaAward className="text-sm" />
              <span>Achievements</span>
            </button>

            <button
              onClick={() => setActiveTab('Schedule')}
              className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'Schedule'
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-650 text-white shadow-lg shadow-indigo-500/20'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <FaCalendarAlt className="text-sm" />
              <span>Schedule timeline</span>
            </button>

            <button
              onClick={() => setActiveTab('Messages')}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'Messages'
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-650 text-white shadow-lg shadow-indigo-500/20'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <span className="flex items-center gap-3.5">
                <FaEnvelope className="text-sm" />
                <span>Notifications</span>
              </span>
              <span className="px-2 py-0.5 rounded text-[9px] bg-cyan-500/20 text-cyan-300 font-bold">
                1
              </span>
            </button>
          </nav>
        </div>

        {/* Bottom Sidebar Action */}
        <button
          onClick={logout}
          className="w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-xs font-bold text-red-400 hover:bg-red-500/10 transition-all font-mono"
        >
          <FaSignOutAlt className="text-sm" />
          <span>Exit HUD</span>
        </button>
      </aside>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col min-w-0 z-10 overflow-y-auto">
        
        {/* Top Header */}
        <header className="border-b border-white/5 bg-slate-950/20 px-8 py-5 flex items-center justify-between">
          <h2 className="text-lg font-black uppercase font-mono tracking-wider">
            {activeTab === 'Profile' && 'Profile HUD'}
            {activeTab === 'Hackathons' && 'Registered Events'}
            {activeTab === 'Completed' && 'Completed Tournaments'}
            {activeTab === 'Achievements' && 'SQUAD Achievements'}
            {activeTab === 'Schedule' && 'Scheduler Dashboard'}
            {activeTab === 'Messages' && 'System Notifications'}
          </h2>

          <div className="flex items-center gap-6">
            {/* Search Arena Form */}
            <form onSubmit={handleSearchSubmit} className="relative hidden md:block">
              <input
                type="text"
                placeholder="Search Arena..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="rounded-xl border border-white/10 bg-slate-900/30 pl-4 pr-10 py-2.5 text-xs text-white placeholder-slate-655 focus:outline-none focus:border-indigo-500 transition-all font-mono"
              />
              <button type="submit" className="absolute right-3 top-3 text-slate-500 hover:text-white">
                <FaSearch className="text-xs" />
              </button>
            </form>
          </div>
        </header>

        {/* Dashboard Panels Grid */}
        <div className="p-8 space-y-8">
          
          {activeTab === 'Profile' && (
            <div className="space-y-8">
              
              {/* Row 1: Profile card and Payment/Terminal parameters card */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                
                {/* Profile Card (Center Large) */}
                <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-slate-950/50 p-6 flex flex-col md:flex-row items-center gap-6 relative overflow-hidden backdrop-blur-md">
                  <div className="scanline"></div>

                  {/* Profile Image (inspired by circular layout) */}
                  <div className="w-32 h-32 rounded-full border-2 border-indigo-500/30 overflow-hidden relative flex-shrink-0 flex items-center justify-center bg-slate-900 shadow-xl shadow-indigo-500/10">
                    <span className="text-5xl">👤</span>
                  </div>

                  {/* Profile Details */}
                  <div className="flex-1 space-y-4 font-mono text-xs text-center md:text-left">
                    <div>
                      <span className="text-[10px] text-slate-500 block">NAME</span>
                      <h3 className="text-xl font-bold text-white uppercase tracking-wider">{user?.name}</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <span className="text-[10px] text-slate-500 block">ROLE</span>
                        <span className="text-cyan-400 font-bold uppercase">{user?.role}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-500 block">COLLEGE</span>
                        <span className="text-slate-350">{user?.profile?.college || 'Not Configured'}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-500 block">EMAIL CLASSIFICATION</span>
                        <span className="text-slate-350">{user?.email}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-500 block">AGENT ID</span>
                        <span className="text-slate-350 font-bold">{generateAgentId()}</span>
                      </div>
                    </div>

                    {/* Socials / External links */}
                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/5">
                      <div className="flex gap-3">
                        <a href={user?.profile?.github || '#'} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-slate-900 border border-white/5 hover:border-indigo-500/40 text-slate-400 hover:text-white transition-all">
                          <FaGithub className="text-sm" />
                        </a>
                        <a href={user?.profile?.linkedin || '#'} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-slate-900 border border-white/5 hover:border-indigo-500/40 text-slate-400 hover:text-white transition-all">
                          <FaLinkedin className="text-sm" />
                        </a>
                        <div className="p-2 rounded-lg bg-slate-900 border border-white/5 text-slate-400 flex items-center justify-center">
                          <FaUniversity className="text-sm" />
                        </div>
                      </div>
                      <Link
                        to="/profile"
                        className="rounded-lg bg-indigo-650 hover:bg-indigo-600 px-3 py-1.5 text-[10px] font-bold text-white uppercase tracking-wider transition-all"
                      >
                        Edit Profile Portfolio
                      </Link>
                    </div>
                  </div>
                </div>


                {/* Right Card: Secure Decrypt Terminal (inspired by payment card) */}
                <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-6 font-mono relative backdrop-blur-md overflow-hidden">
                  <div className="scanline"></div>

                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-white/5 pb-3 mb-4 flex items-center gap-2">
                    <FaWallet className="text-indigo-400" />
                    <span>Secure Credentials</span>
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <span className="text-[9px] text-slate-500 block">SYSTEM_ACCESS_KEY</span>
                      <span className="text-sm font-bold text-slate-200 tracking-wider">SECURE-SSH-AUTH-OK</span>
                    </div>

                    <div>
                      <span className="text-[9px] text-slate-500 block">PLATFORM_REVENUE</span>
                      <span className="text-sm font-bold text-cyan-400">FREE ENTRY (verified)</span>
                    </div>

                    <div className="pt-2">
                      <span className="text-[9px] text-slate-500 block mb-2">AUTH_STATUS</span>
                      <span className="px-2.5 py-1 rounded bg-green-500/10 text-green-400 border border-green-500/20 text-[10px] font-bold block text-center uppercase tracking-widest">
                        CONNECTED_SECURE
                      </span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Row 2: Tournaments Timeline stepper & System specs card */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                
                {/* Stepper timeline: Registered hackathons */}
                <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-slate-950/50 p-6 backdrop-blur-md relative overflow-hidden">
                  <div className="scanline"></div>

                  <h3 className="text-sm font-bold text-slate-350 uppercase tracking-widest border-b border-white/5 pb-3 mb-6 font-mono">
                    My Registered Hackathons
                  </h3>

                  {loading ? (
                    <div className="flex justify-center py-10">
                      <div className="h-8 w-8 animate-spin rounded-full border-t-2 border-indigo-500"></div>
                    </div>
                  ) : myTeams.length === 0 ? (
                    <div className="text-center py-12 text-slate-500 font-mono text-xs">
                      YOU ARE NOT REGISTERED FOR ANY COMPETITIONS
                    </div>
                  ) : (
                    <div className="relative border-l-2 border-white/5 ml-4 space-y-8 py-2">
                      {myTeams.map((t, idx) => (
                        <div key={t._id} className="relative pl-8 font-mono text-xs">
                          {/* Dot step indicator */}
                          <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-indigo-500 flex items-center justify-center">
                            <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></div>
                          </div>

                          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-900/10 border border-white/5 rounded-xl p-4">
                            <div>
                              <span className="text-[9px] text-indigo-400 font-bold tracking-widest block uppercase">{t.hackathon?.theme}</span>
                              <h4 className="text-sm font-bold text-slate-200 uppercase mt-0.5">{t.hackathon?.title}</h4>
                              <p className="text-[10px] text-slate-500 uppercase mt-1">Squad: <span className="text-slate-300 font-bold">{t.name}</span> // Limit: {t.hackathon?.maxTeamSize} members</p>
                            </div>

                            <div className="flex gap-2 items-center">
                              <span className="px-2 py-0.5 rounded text-[9px] bg-green-500/10 border border-green-500/20 text-green-400 uppercase font-bold">
                                {t.status === 'Approved' ? 'Registered' : t.status}
                              </span>
                              <Link
                                to={`/submissions/${t.hackathon?._id}`}
                                className="rounded-lg bg-indigo-650 hover:bg-indigo-600 px-3 py-1.5 text-[10px] font-bold text-white uppercase tracking-wider transition-all"
                              >
                                Submit Code
                              </Link>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right Side Info Box: Success Premium HUD (inspired by premium card) */}
                <div className="rounded-2xl border border-white/10 bg-slate-900/20 p-6 font-mono text-xs relative overflow-hidden">
                  <div className="scanline"></div>

                  <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-4">// System Information</h3>
                  
                  <ul className="space-y-3 text-slate-400 pl-1 leading-relaxed">
                    <li className="flex items-start gap-2">
                      <span className="text-cyan-400">⚡</span>
                      <span>Compile dashboard stats automatically from MongoDB instances</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-cyan-400">⚡</span>
                      <span>Assign and submit evaluations using Judge sliders</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-cyan-400">⚡</span>
                      <span>Automated E2E Gold, Silver, and Bronze classifications</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-cyan-400">⚡</span>
                      <span>Symmetric invite key validation for capacity check parameters</span>
                    </li>
                  </ul>

                  <button className="w-full mt-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-650 text-white font-bold uppercase tracking-widest text-[10px] shadow-lg shadow-indigo-500/20 hover:brightness-110 active:scale-[0.98] transition-all">
                    System Active
                  </button>
                </div>

              </div>

            </div>
          )}

          {activeTab === 'Hackathons' && (
            <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-6 font-mono text-xs">
              <h3 className="text-sm font-bold text-slate-350 uppercase mb-4 tracking-wider">// Active Squad Members Lists</h3>
              <div className="space-y-6">
                {myTeams.map((t) => (
                  <div key={t._id} className="border border-white/5 rounded-xl p-6 bg-slate-900/10">
                    <div className="flex justify-between items-center border-b border-white/5 pb-3 mb-4">
                      <div>
                        <h4 className="text-base font-bold text-slate-200 uppercase">{t.name}</h4>
                        <span className="text-[10px] text-indigo-400 block mt-0.5">Tournament: {t.hackathon?.title}</span>
                      </div>
                      <span className="text-xs text-indigo-300 font-mono font-bold tracking-widest">KEY: {t.inviteCode}</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {t.members?.map((member) => (
                        <div key={member._id} className="rounded-xl border border-white/5 bg-slate-950/60 p-4 flex justify-between items-center">
                          <div>
                            <span className="font-bold text-slate-300 uppercase block">{member.name}</span>
                            <span className="text-[10px] text-slate-500">{member.email}</span>
                          </div>
                          {t.leader?._id === member._id ? (
                            <span className="text-[9px] bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 font-bold px-2 py-0.5 rounded">LEADER</span>
                          ) : (
                            <span className="text-[9px] bg-slate-900 text-slate-500 px-2 py-0.5 rounded border border-white/5">MEMBER</span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'Completed' && (
            <div className="text-center py-20 border border-dashed border-white/10 rounded-2xl bg-slate-950/40 font-mono text-xs text-slate-500">
              NO COMPLETED TOURNAMENTS RECORDED
            </div>
          )}

          {activeTab === 'Achievements' && (
            <div className="text-center py-20 border border-dashed border-white/10 rounded-2xl bg-slate-950/40 font-mono text-xs text-slate-500">
              NO SPECIAL SQUAD BADGES ASSIGNED YET
            </div>
          )}

          {activeTab === 'Schedule' && (
            <div className="text-center py-20 border border-dashed border-white/10 rounded-2xl bg-slate-950/40 font-mono text-xs text-slate-500">
              SCHEDULE TIMELINE IS EMPTY FOR THE CURRENT SEMESTER
            </div>
          )}

          {activeTab === 'Messages' && (
            <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-6 font-mono text-xs relative overflow-hidden">
              <div className="scanline"></div>
              <h3 className="text-sm font-bold text-slate-350 uppercase mb-4 tracking-wider">// SYSTEM NOTIFICATIONS (1)</h3>
              <div className="border border-white/5 rounded-xl p-4 bg-indigo-500/5">
                <div className="flex justify-between items-center text-[10px] text-indigo-400 font-bold">
                  <span>SYSTEM MESSAGE // BROADCAST</span>
                  <span>14:48:46</span>
                </div>
                <p className="text-slate-300 mt-2 leading-relaxed">
                  Welcome to Battlefield HackVerse v1.2.0! Your access passport has been generated successfully. Verify your invite codes in the coordination board.
                </p>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};

export default Dashboard;
