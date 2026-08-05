import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import API from '../../services/api';

// Icons
import {
  FaRocket, FaUsers, FaTrophy, FaCode, FaBell, FaSignOutAlt,
  FaGithub, FaLinkedin, FaCertificate, FaFire, FaStar,
  FaChevronRight, FaSearch, FaShieldAlt, FaTerminal
} from 'react-icons/fa';
import { HiSparkles, HiLightningBolt } from 'react-icons/hi';

// ── Participant Dashboard ─────────────────────────────────────────────────────
// Font:   Space Grotesk  (geometric, techy)
// Colors: Deep black bg · Indigo primary · Amber accent
// Vibe:   Hacker base-camp / mission-brief
// ─────────────────────────────────────────────────────────────────────────────

const ParticipantDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [myTeams, setMyTeams]   = useState([]);
  const [loading, setLoading]   = useState(true);
  const [activeTab, setActiveTab] = useState('home');
  const [searchQ, setSearchQ]   = useState('');
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const r = await API.get('/teams/my');
        if (r.data.success) setMyTeams(r.data.data);
      } catch (_) {}
      finally { setLoading(false); }
    };
    if (user) load();
  }, [user]);

  const agentId = user?._id ? `P-${user._id.slice(-8).toUpperCase()}` : 'P---------';

  const navItems = [
    { id: 'home',     label: 'Mission Briefing', icon: <FaTerminal /> },
    { id: 'squads',   label: 'My Squads',        icon: <FaUsers />,  badge: myTeams.length },
    { id: 'certs',    label: 'Credentials',      icon: <FaCertificate /> },
    { id: 'alerts',   label: 'Alerts',           icon: <FaBell />,   badge: 1, badgeColor: 'amber' },
  ];

  return (
    <div
      className="min-h-screen flex text-white overflow-hidden"
      style={{ fontFamily: "'Space Grotesk', sans-serif", background: 'linear-gradient(135deg, #050810 0%, #080d1a 50%, #060a14 100%)' }}
    >
      {/* Ambient glows */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-0">
        <div className="absolute top-20 left-20 w-80 h-80 rounded-full opacity-10" style={{ background: 'radial-gradient(circle, #6366f1, transparent)' }} />
        <div className="absolute bottom-20 right-20 w-96 h-96 rounded-full opacity-8" style={{ background: 'radial-gradient(circle, #f59e0b, transparent)' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-5" style={{ background: 'radial-gradient(circle, #6366f1, transparent)' }} />
      </div>

      {/* ── SIDEBAR ── */}
      <aside className="w-64 h-screen sticky top-0 z-20 flex flex-col justify-between py-6 px-4 border-r" style={{ borderColor: 'rgba(99,102,241,0.15)', background: 'rgba(6,9,20,0.95)', backdropFilter: 'blur(20px)' }}>
        <div>
          {/* Brand */}
          <div className="mb-8 px-2">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #6366f1, #818cf8)' }}>
                <FaShieldAlt className="text-xs text-white" />
              </div>
              <span className="text-lg font-bold tracking-tight" style={{ background: 'linear-gradient(90deg, #818cf8, #f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                BATTLEFIELD
              </span>
            </div>
            <p className="text-[10px] px-9" style={{ color: '#6366f1', opacity: 0.7 }}>HACKER TERMINAL v2.0</p>
          </div>

          {/* Agent Card */}
          <div className="mx-2 mb-6 p-3 rounded-2xl border" style={{ borderColor: 'rgba(99,102,241,0.2)', background: 'rgba(99,102,241,0.08)' }}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg" style={{ background: 'linear-gradient(135deg, #6366f1, #4f46e5)' }}>
                🧑‍💻
              </div>
              <div>
                <p className="text-xs font-semibold text-white truncate max-w-[110px]">{user?.name}</p>
                <p className="text-[9px]" style={{ color: '#f59e0b' }}>{agentId}</p>
              </div>
            </div>
          </div>

          {/* Nav */}
          <nav className="space-y-1">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200"
                style={activeTab === item.id
                  ? { background: 'linear-gradient(135deg, rgba(99,102,241,0.3), rgba(79,70,229,0.2))', color: '#a5b4fc', borderLeft: '2px solid #6366f1' }
                  : { color: 'rgba(255,255,255,0.45)', borderLeft: '2px solid transparent' }
                }
              >
                <span className="flex items-center gap-3">
                  <span style={{ color: activeTab === item.id ? '#818cf8' : 'rgba(255,255,255,0.3)' }}>{item.icon}</span>
                  {item.label}
                </span>
                {item.badge > 0 && (
                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full" style={{
                    background: item.badgeColor === 'amber' ? 'rgba(245,158,11,0.2)' : 'rgba(99,102,241,0.2)',
                    color: item.badgeColor === 'amber' ? '#f59e0b' : '#a5b4fc'
                  }}>
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>

        <div className="space-y-2 px-2">
          <Link to="/hackathons" className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all" style={{ background: 'linear-gradient(135deg, #6366f1, #4f46e5)', color: '#fff' }}>
            <FaRocket /> Browse Tournaments
          </Link>
          <button onClick={logout} className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs transition-all" style={{ color: 'rgba(248,113,113,0.7)' }}>
            <FaSignOutAlt /> Exit Terminal
          </button>
        </div>
      </aside>

      {/* ── MAIN CONTENT ── */}
      <main className="flex-1 z-10 overflow-y-auto">
        {/* Top bar */}
        <div className="sticky top-0 z-20 px-8 py-4 flex items-center justify-between border-b" style={{ borderColor: 'rgba(99,102,241,0.1)', background: 'rgba(5,8,16,0.8)', backdropFilter: 'blur(20px)' }}>
          <div>
            <h1 className="text-xl font-bold tracking-tight">
              {activeTab === 'home'   && <span>Mission Briefing</span>}
              {activeTab === 'squads' && <span>My Squads</span>}
              {activeTab === 'certs'  && <span>Credentials</span>}
              {activeTab === 'alerts' && <span>Alerts</span>}
            </h1>
            <p className="text-[11px] mt-0.5" style={{ color: '#6366f1', opacity: 0.7 }}>
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </p>
          </div>
          <form onSubmit={e => { e.preventDefault(); if (searchQ.trim()) navigate(`/hackathons?search=${encodeURIComponent(searchQ)}`); }} className="relative">
            <input
              value={searchQ} onChange={e => setSearchQ(e.target.value)}
              placeholder="Find tournaments..."
              className="text-xs pl-9 pr-4 py-2 rounded-xl outline-none transition-all w-52"
              style={{ background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.2)', color: '#fff' }}
            />
            <FaSearch className="absolute left-3 top-2.5 text-xs" style={{ color: '#6366f1' }} />
          </form>
        </div>

        <div className="p-8">

          {/* ── HOME TAB ── */}
          {activeTab === 'home' && (
            <div className="space-y-8">
              {/* Greeting Banner */}
              <div className="rounded-3xl p-8 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.2) 0%, rgba(79,70,229,0.1) 50%, rgba(245,158,11,0.05) 100%)', border: '1px solid rgba(99,102,241,0.2)' }}>
                <div className="absolute top-4 right-8 text-6xl opacity-10">⚡</div>
                <p className="text-xs font-semibold mb-2" style={{ color: '#f59e0b', letterSpacing: '0.1em' }}>WELCOME BACK, HACKER</p>
                <h2 className="text-3xl font-bold mb-1" style={{ letterSpacing: '-0.03em' }}>
                  {user?.name}
                  <span className="ml-3 text-sm font-normal px-2 py-0.5 rounded-lg align-middle" style={{ background: 'rgba(99,102,241,0.2)', color: '#a5b4fc' }}>
                    {user?.role}
                  </span>
                </h2>
                <p className="text-sm" style={{ color: 'rgba(255,255,255,0.45)' }}>Agent ID: <span style={{ color: '#f59e0b' }}>{agentId}</span> · {user?.email}</p>
              </div>

              {/* Stat Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Tournaments', value: myTeams.length, icon: <FaTrophy />, color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
                  { label: 'Active Squads', value: myTeams.filter(t => t.status === 'Approved').length, icon: <FaUsers />, color: '#6366f1', bg: 'rgba(99,102,241,0.1)' },
                  { label: 'Submissions', value: myTeams.length, icon: <FaCode />, color: '#22d3ee', bg: 'rgba(34,211,238,0.1)' },
                  { label: 'Certificates', value: myTeams.filter(t => t.status === 'Approved').length, icon: <FaCertificate />, color: '#a78bfa', bg: 'rgba(167,139,250,0.1)' },
                ].map(s => (
                  <div key={s.label} className="rounded-2xl p-5 flex flex-col gap-3" style={{ background: s.bg, border: `1px solid ${s.color}22` }}>
                    <div className="flex items-center justify-between">
                      <span className="text-xl" style={{ color: s.color }}>{s.icon}</span>
                      <HiSparkles style={{ color: s.color, opacity: 0.4 }} />
                    </div>
                    <div>
                      <p className="text-2xl font-bold">{s.value}</p>
                      <p className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.4)' }}>{s.label}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Tournament Timeline */}
              <div className="rounded-3xl p-6" style={{ background: 'rgba(8,12,28,0.8)', border: '1px solid rgba(99,102,241,0.12)' }}>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-semibold text-base">Active Tournaments</h3>
                  <Link to="/hackathons" className="text-xs font-medium flex items-center gap-1" style={{ color: '#6366f1' }}>
                    View All <FaChevronRight className="text-[9px]" />
                  </Link>
                </div>
                {loading ? (
                  <div className="flex justify-center py-10">
                    <div className="w-8 h-8 rounded-full animate-spin border-t-2" style={{ borderColor: '#6366f1' }} />
                  </div>
                ) : myTeams.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="text-4xl mb-3">🎯</div>
                    <p className="text-sm font-medium" style={{ color: 'rgba(255,255,255,0.4)' }}>No tournaments yet</p>
                    <Link to="/hackathons" className="inline-block mt-4 px-4 py-2 rounded-xl text-xs font-semibold" style={{ background: 'linear-gradient(135deg, #6366f1, #4f46e5)', color: '#fff' }}>
                      Browse Arena
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {myTeams.map((t, i) => (
                      <div key={t._id} className="flex items-center justify-between p-4 rounded-2xl transition-all" style={{ background: 'rgba(99,102,241,0.05)', border: '1px solid rgba(99,102,241,0.1)' }}>
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg" style={{ background: i % 2 === 0 ? 'rgba(99,102,241,0.15)' : 'rgba(245,158,11,0.15)' }}>
                            {['🤖','🔒','🌿'][i % 3]}
                          </div>
                          <div>
                            <p className="text-sm font-semibold">{t.hackathon?.title}</p>
                            <p className="text-[11px] mt-0.5" style={{ color: 'rgba(255,255,255,0.4)' }}>Squad: <span style={{ color: '#f59e0b' }}>{t.name}</span> · {t.hackathon?.theme}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold" style={{ background: t.status === 'Approved' ? 'rgba(34,197,94,0.15)' : 'rgba(245,158,11,0.15)', color: t.status === 'Approved' ? '#4ade80' : '#f59e0b' }}>
                            {t.status}
                          </span>
                          <Link to={`/submissions/${t.hackathon?._id}`} className="px-3 py-1.5 rounded-xl text-[10px] font-semibold" style={{ background: 'rgba(99,102,241,0.2)', color: '#a5b4fc' }}>
                            Submit →
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Quick links */}
              <div className="grid grid-cols-2 gap-4">
                <Link to="/teams/join" className="rounded-2xl p-5 flex items-center gap-4 transition-all hover:scale-[1.02]" style={{ background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.2)' }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'rgba(99,102,241,0.2)' }}><FaUsers style={{ color: '#818cf8' }} /></div>
                  <div><p className="text-sm font-semibold">Join a Squad</p><p className="text-[11px]" style={{ color: 'rgba(255,255,255,0.4)' }}>Enter invite code</p></div>
                </Link>
                <Link to="/profile" className="rounded-2xl p-5 flex items-center gap-4 transition-all hover:scale-[1.02]" style={{ background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.15)' }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'rgba(245,158,11,0.15)' }}><FaStar style={{ color: '#f59e0b' }} /></div>
                  <div><p className="text-sm font-semibold">Edit Profile</p><p className="text-[11px]" style={{ color: 'rgba(255,255,255,0.4)' }}>Portfolio & socials</p></div>
                </Link>
              </div>
            </div>
          )}

          {/* ── SQUADS TAB ── */}
          {activeTab === 'squads' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-lg font-bold">My Active Squads</h2>
                <span className="text-xs px-3 py-1 rounded-full" style={{ background: 'rgba(99,102,241,0.15)', color: '#a5b4fc' }}>{myTeams.length} teams</span>
              </div>
              {myTeams.length === 0 ? (
                <div className="text-center py-20 rounded-3xl" style={{ background: 'rgba(8,12,28,0.6)', border: '1px dashed rgba(99,102,241,0.2)' }}>
                  <div className="text-4xl mb-3">🛡️</div>
                  <p className="text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>No squads yet. Register for a tournament first.</p>
                </div>
              ) : myTeams.map(t => (
                <div key={t._id} className="rounded-3xl p-6" style={{ background: 'rgba(8,12,28,0.8)', border: '1px solid rgba(99,102,241,0.12)' }}>
                  <div className="flex items-center justify-between mb-5 pb-4 border-b" style={{ borderColor: 'rgba(99,102,241,0.1)' }}>
                    <div>
                      <h3 className="text-base font-bold">{t.name}</h3>
                      <p className="text-[11px] mt-0.5" style={{ color: '#6366f1' }}>{t.hackathon?.title}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] font-bold px-2 py-1 rounded-lg" style={{ background: 'rgba(245,158,11,0.15)', color: '#f59e0b' }}>KEY: {t.inviteCode}</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {t.members?.map(m => (
                      <div key={m._id} className="flex items-center justify-between p-3 rounded-xl" style={{ background: 'rgba(99,102,241,0.05)', border: '1px solid rgba(99,102,241,0.08)' }}>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs" style={{ background: 'linear-gradient(135deg, #6366f1, #4f46e5)' }}>
                            {m.name?.[0]?.toUpperCase()}
                          </div>
                          <div>
                            <p className="text-xs font-semibold">{m.name}</p>
                            <p className="text-[10px]" style={{ color: 'rgba(255,255,255,0.35)' }}>{m.email}</p>
                          </div>
                        </div>
                        {t.leader?._id === m._id
                          ? <span className="text-[9px] px-2 py-0.5 rounded-full" style={{ background: 'rgba(245,158,11,0.15)', color: '#f59e0b' }}>LEADER</span>
                          : <span className="text-[9px] px-2 py-0.5 rounded-full" style={{ background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.3)' }}>MEMBER</span>
                        }
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ── CERTS TAB ── */}
          {activeTab === 'certs' && (
            <div className="space-y-6">
              <h2 className="text-lg font-bold mb-2">Your Credentials</h2>
              {myTeams.filter(t => t.status === 'Approved').length === 0 ? (
                <div className="text-center py-20 rounded-3xl" style={{ background: 'rgba(8,12,28,0.6)', border: '1px dashed rgba(99,102,241,0.2)' }}>
                  <div className="text-4xl mb-3">🎖️</div>
                  <p className="text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>Get approved on a team to unlock certificates.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {myTeams.filter(t => t.status === 'Approved').map(t => (
                    <div key={t._id} className="rounded-3xl p-6 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(79,70,229,0.05))', border: '1px solid rgba(99,102,241,0.2)' }}>
                      <div className="absolute -top-4 -right-4 text-7xl opacity-5">🎓</div>
                      <div className="flex items-start justify-between mb-4">
                        <span className="text-[10px] font-bold" style={{ color: '#6366f1', letterSpacing: '0.1em' }}>PARTICIPATION · VERIFIED</span>
                        <span className="text-2xl">🎓</span>
                      </div>
                      <h4 className="text-base font-bold mb-1">{t.hackathon?.title}</h4>
                      <p className="text-xs mb-4" style={{ color: 'rgba(255,255,255,0.4)' }}>Squad: {t.name} · Theme: {t.hackathon?.theme}</p>
                      <button
                        onClick={() => setSelectedCert({ type: 'Participation', hackathonTitle: t.hackathon?.title, teamName: t.name, theme: t.hackathon?.theme })}
                        className="w-full py-2.5 rounded-xl text-xs font-semibold transition-all"
                        style={{ background: 'rgba(99,102,241,0.2)', color: '#a5b4fc', border: '1px solid rgba(99,102,241,0.3)' }}
                      >
                        View Certificate
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ── ALERTS TAB ── */}
          {activeTab === 'alerts' && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold mb-2">Alerts & Notifications</h2>
              <div className="rounded-2xl p-5" style={{ background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.2)' }}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold" style={{ color: '#818cf8' }}>SYSTEM · BROADCAST</span>
                  <span className="text-[10px]" style={{ color: 'rgba(255,255,255,0.3)' }}>Just now</span>
                </div>
                <p className="text-sm" style={{ color: 'rgba(255,255,255,0.75)' }}>
                  Welcome to Battlefield HackVerse v2.0! Your hacker terminal is active. Browse tournaments and form your squad.
                </p>
              </div>
            </div>
          )}

        </div>
      </main>

      {/* Certificate Modal */}
      {selectedCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.9)', backdropFilter: 'blur(20px)' }}>
          <div className="w-full max-w-2xl rounded-3xl p-10 text-center relative" style={{ background: '#070b18', border: '1px solid rgba(99,102,241,0.3)' }}>
            <button onClick={() => setSelectedCert(null)} className="absolute top-4 right-4 text-xs px-3 py-1.5 rounded-xl" style={{ background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.5)' }}>✕ Close</button>
            <div className="text-5xl mb-4">🎖️</div>
            <h2 className="text-2xl font-bold mb-1">Certificate of Participation</h2>
            <p className="text-xs mb-6" style={{ color: 'rgba(255,255,255,0.4)', letterSpacing: '0.1em' }}>THIS CERTIFIES THAT</p>
            <h3 className="text-xl font-bold mb-1" style={{ color: '#a5b4fc' }}>{user?.name}</h3>
            <p className="text-sm mb-6" style={{ color: 'rgba(255,255,255,0.5)' }}>
              participated in <strong style={{ color: '#f59e0b' }}>{selectedCert.hackathonTitle}</strong> with squad <strong style={{ color: '#818cf8' }}>{selectedCert.teamName}</strong>
            </p>
            <button onClick={() => window.print()} className="px-6 py-2.5 rounded-xl text-sm font-semibold" style={{ background: 'linear-gradient(135deg, #6366f1, #4f46e5)', color: '#fff' }}>
              Download PDF
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ParticipantDashboard;
