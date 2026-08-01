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
  const [selectedCert, setSelectedCert] = useState(null);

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
    <div className="min-h-screen bg-slate-950 text-white flex cyber-bg grid-bg relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 blur-[130px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 blur-[130px] rounded-full pointer-events-none"></div>

      {/* LEFT SIDEBAR (Inspired by structure image) */}
      <aside className="w-64 h-screen sticky top-0 border-r border-white/5 bg-slate-950/40 backdrop-blur-md flex flex-col justify-between p-6 z-15 overflow-y-auto">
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
              <span>Certificates</span>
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
            {activeTab === 'Achievements' && 'Certificates & Achievements'}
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
            <div className="space-y-6">
              <h3 className="text-sm font-bold text-slate-350 uppercase tracking-widest font-mono border-b border-white/5 pb-3">// YOUR DIGITAL CREDENTIALS</h3>
              {myTeams.filter(t => t.status === 'Approved').length === 0 ? (
                <div className="text-center py-20 border border-dashed border-white/10 rounded-2xl bg-slate-950/40 font-mono text-xs text-slate-500">
                  NO DIGITAL CERTIFICATES GENERATED YET. YOUR TEAMS MUST BE APPROVED AND PARTICIPATING TO UNLOCK.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono">
                  {myTeams.filter(t => t.status === 'Approved').map((t) => {
                    // Check if they won the hackathon (mock check if submission was Winner or if they are in winners list)
                    const isWinner = t.hackathon?.winners?.includes(t._id) || t.status === 'Winner';
                    return (
                      <React.Fragment key={t._id}>
                        {/* Participation certificate */}
                        <div className="border border-indigo-500/20 bg-indigo-500/5 rounded-2xl p-6 relative overflow-hidden backdrop-blur-md flex flex-col justify-between hover:border-indigo-500/40 transition-all">
                          <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-bl-full pointer-events-none"></div>
                          <div>
                            <div className="flex justify-between items-start">
                              <span className="text-[9px] text-indigo-400 font-bold tracking-widest uppercase">// CERT_STATUS: READY</span>
                              <span className="text-xl">🎓</span>
                            </div>
                            <h4 className="text-sm font-bold text-slate-200 mt-4 uppercase">Participation Certificate</h4>
                            <p className="text-[10px] text-slate-400 mt-1 uppercase">Tournament: {t.hackathon?.title}</p>
                            <p className="text-[9px] text-slate-500 mt-0.5 uppercase">Squad: {t.name}</p>
                          </div>
                          <button
                            onClick={() => setSelectedCert({
                              type: 'Participation',
                              hackathonTitle: t.hackathon?.title,
                              teamName: t.name,
                              theme: t.hackathon?.theme
                            })}
                            className="mt-6 w-full py-2.5 rounded-xl bg-indigo-600/30 hover:bg-indigo-605 border border-indigo-500/20 text-white font-bold uppercase tracking-widest text-[9px] transition-all"
                          >
                            View Certificate
                          </button>
                        </div>

                        {/* Winner certificate (if applicable) */}
                        {isWinner && (
                          <div className="border border-yellow-500/25 bg-yellow-500/5 rounded-2xl p-6 relative overflow-hidden backdrop-blur-md flex flex-col justify-between hover:border-yellow-500/45 transition-all">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-500/5 rounded-bl-full pointer-events-none"></div>
                            <div>
                              <div className="flex justify-between items-start">
                                <span className="text-[9px] text-yellow-400 font-bold tracking-widest uppercase">// WINNER_SEAL: SECURED</span>
                                <span className="text-xl">🥇</span>
                              </div>
                              <h4 className="text-sm font-bold text-yellow-400 mt-4 uppercase">Winner Certificate</h4>
                              <p className="text-[10px] text-slate-400 mt-1 uppercase">Tournament: {t.hackathon?.title}</p>
                              <p className="text-[9px] text-slate-500 mt-0.5 uppercase">Squad: {t.name}</p>
                            </div>
                            <button
                              onClick={() => setSelectedCert({
                                type: 'Winner',
                                hackathonTitle: t.hackathon?.title,
                                teamName: t.name,
                                theme: t.hackathon?.theme
                              })}
                              className="mt-6 w-full py-2.5 rounded-xl bg-yellow-600/30 hover:bg-yellow-600/50 border border-yellow-500/20 text-yellow-400 font-bold uppercase tracking-widest text-[9px] transition-all"
                            >
                              View Winner Seal
                            </button>
                          </div>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              )}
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

      {/* Certificate Modal Overlay */}
      {selectedCert && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="relative w-full max-w-3xl border border-indigo-500/30 bg-slate-950/95 rounded-3xl p-8 md:p-12 text-slate-350 shadow-2xl relative">
            
            <div className="absolute top-4 left-4 text-[8px] font-mono text-indigo-400 tracking-wider">// BATTLEFIELD_SECURE_DOCUMENT // AGENT_{user?._id?.slice(-6).toUpperCase()}</div>
            <button
              onClick={() => setSelectedCert(null)}
              className="absolute top-4 right-4 text-xs font-mono text-slate-500 hover:text-white uppercase tracking-widest transition-colors"
            >
              [ Close ]
            </button>

            <div className="border border-indigo-500/20 p-8 md:p-10 rounded-2xl text-center space-y-6 relative bg-slate-950/30">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-500/5 via-transparent to-transparent pointer-events-none"></div>

              {/* Award seal */}
              <div className="text-5xl my-4 text-center">
                {selectedCert.type === 'Winner' ? '🥇' : '🎖'}
              </div>

              <h1 className="text-2xl md:text-3xl font-black tracking-widest uppercase text-slate-100 font-mono">
                Certificate of {selectedCert.type === 'Winner' ? 'Excellence' : 'Participation'}
              </h1>
              
              <p className="text-[9px] uppercase tracking-widest text-slate-500 font-mono">
                This document officially recognizes that hacker
              </p>

              <h2 className="text-xl md:text-2xl font-bold text-indigo-400 capitalize border-b border-indigo-500/20 pb-2 max-w-md mx-auto font-mono">
                {user?.name}
              </h2>

              <p className="text-[11px] max-w-lg mx-auto leading-relaxed font-mono text-slate-400 uppercase">
                {selectedCert.type === 'Winner' 
                  ? `For outstanding technical innovation, architectural design, and securing a winning rank in the Battlefield hackathon: ${selectedCert.hackathonTitle} under theme "${selectedCert.theme}" with Squad "${selectedCert.teamName}".`
                  : `For active collaboration, deployment, and successful submission of solutions in the Battlefield hackathon: ${selectedCert.hackathonTitle} under theme "${selectedCert.theme}" with Squad "${selectedCert.teamName}".`
                }
              </p>

              {/* Signatures */}
              <div className="grid grid-cols-2 gap-8 pt-8 max-w-md mx-auto font-mono text-[8px] uppercase tracking-widest">
                <div className="border-t border-white/10 pt-3">
                  <span className="block font-bold text-slate-350">SYSTEM ADMINISTRATOR</span>
                  <span className="block text-slate-500 mt-1">BATTLEFIELD HACKVERSE</span>
                </div>
                <div className="border-t border-white/10 pt-3">
                  <span className="block font-bold text-slate-350">CHIEF ORGANIZER</span>
                  <span className="block text-slate-500 mt-1">COORDINATION TEAM</span>
                </div>
              </div>
            </div>

            {/* Print action button */}
            <div className="mt-8 flex justify-center">
              <button
                onClick={() => window.print()}
                className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-mono text-[9px] font-bold uppercase tracking-widest shadow-lg shadow-indigo-500/20 active:scale-[0.98] transition-all"
              >
                Print / Download PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
