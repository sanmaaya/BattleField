import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import API from '../../services/api';
import {
  FaRocket, FaSignOutAlt, FaList, FaUserCheck, FaToggleOn,
  FaToggleOff, FaChartPie, FaPlus, FaBolt, FaUsers,
  FaCheckCircle, FaTimesCircle, FaLayerGroup, FaCog
} from 'react-icons/fa';

// ── Organizer Dashboard ───────────────────────────────────────────────────────
// Font:   Syne  (bold, authoritative)
// Colors: Deep charcoal bg · Violet (#8b5cf6) primary · Emerald (#10b981) accent
// Vibe:   Command Center / Enterprise Control Room
// ─────────────────────────────────────────────────────────────────────────────

const OrganizerDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [hackathons, setHackathons]   = useState([]);
  const [teams, setTeams]             = useState([]);
  const [loading, setLoading]         = useState(true);
  const [activeTab, setActiveTab]     = useState('overview');
  const [togglingId, setTogglingId]   = useState(null);
  const [updatingTeamId, setUpdatingTeamId] = useState(null);

  const orgId = user?._id ? `ORG-${user._id.slice(-6).toUpperCase()}` : 'ORG---------';

  useEffect(() => {
    const load = async () => {
      try {
        const [hRes, tRes] = await Promise.all([
          API.get('/hackathons/manage'),
          API.get('/teams/manage'),
        ]);
        if (hRes.data.success) setHackathons(hRes.data.data);
        if (tRes.data.success) setTeams(tRes.data.data);
      } catch (_) {}
      finally { setLoading(false); }
    };
    if (user) load();
  }, [user]);

  const toggleRegistration = async (hackathon) => {
    setTogglingId(hackathon._id);
    try {
      await API.put(`/hackathons/${hackathon._id}/toggle-registration`);
      setHackathons(prev => prev.map(h => h._id === hackathon._id ? { ...h, isRegistrationOpen: !h.isRegistrationOpen } : h));
    } catch (_) {}
    finally { setTogglingId(null); }
  };

  const updateTeamStatus = async (teamId, status) => {
    setUpdatingTeamId(teamId);
    try {
      await API.put(`/teams/${teamId}/status`, { status });
      setTeams(prev => prev.map(t => t._id === teamId ? { ...t, status } : t));
    } catch (_) {}
    finally { setUpdatingTeamId(null); }
  };

  const pendingTeams  = teams.filter(t => t.status === 'Pending');
  const approvedTeams = teams.filter(t => t.status === 'Approved');
  const activeEvents  = hackathons.filter(h => h.isRegistrationOpen);

  const navItems = [
    { id: 'overview',   label: 'Command Overview', icon: <FaChartPie /> },
    { id: 'events',     label: 'My Events',        icon: <FaLayerGroup />, badge: hackathons.length },
    { id: 'teams',      label: 'Team Approvals',   icon: <FaUserCheck />, badge: pendingTeams.length, badgeColor: pendingTeams.length > 0 ? '#10b981' : null },
  ];

  return (
    <div
      className="min-h-screen text-white flex overflow-hidden"
      style={{ fontFamily: "'Syne', 'Plus Jakarta Sans', sans-serif", background: 'linear-gradient(150deg, #060408 0%, #0a0712 50%, #070510 100%)' }}
    >
      {/* Ambient glows */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-6" style={{ background: 'radial-gradient(circle, #8b5cf6, transparent)' }} />
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full opacity-5" style={{ background: 'radial-gradient(circle, #10b981, transparent)' }} />
      </div>

      {/* ── SIDEBAR ── */}
      <aside className="w-64 h-screen sticky top-0 z-20 flex flex-col justify-between py-6 px-4 border-r" style={{ borderColor: 'rgba(139,92,246,0.12)', background: 'rgba(6,4,8,0.97)', backdropFilter: 'blur(24px)' }}>
        <div>
          {/* Brand */}
          <div className="mb-8 px-2">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)' }}>
                <FaBolt className="text-xs text-white" />
              </div>
              <span className="text-base font-bold tracking-tight" style={{ background: 'linear-gradient(90deg, #a78bfa, #10b981)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                COMMAND CENTER
              </span>
            </div>
            <p className="text-[9px] px-9" style={{ color: '#8b5cf6', opacity: 0.6 }}>ORGANIZER CONSOLE</p>
          </div>

          {/* Organizer Card */}
          <div className="mx-2 mb-6 p-3 rounded-2xl border" style={{ borderColor: 'rgba(139,92,246,0.2)', background: 'rgba(139,92,246,0.07)' }}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg" style={{ background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)' }}>
                🏢
              </div>
              <div>
                <p className="text-xs font-bold text-white truncate max-w-[110px]">{user?.name}</p>
                <p className="text-[9px]" style={{ color: '#10b981' }}>{orgId}</p>
              </div>
            </div>
          </div>

          {/* Nav */}
          <nav className="space-y-1">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold transition-all"
                style={activeTab === item.id
                  ? { background: 'linear-gradient(135deg, rgba(139,92,246,0.25), rgba(124,58,237,0.15))', color: '#c4b5fd', borderLeft: '2px solid #8b5cf6' }
                  : { color: 'rgba(255,255,255,0.4)', borderLeft: '2px solid transparent' }
                }
              >
                <span className="flex items-center gap-3">
                  <span style={{ color: activeTab === item.id ? '#a78bfa' : 'rgba(255,255,255,0.25)' }}>{item.icon}</span>
                  {item.label}
                </span>
                {item.badge > 0 && (
                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full" style={{ background: item.badgeColor ? 'rgba(16,185,129,0.2)' : 'rgba(139,92,246,0.2)', color: item.badgeColor || '#a78bfa' }}>
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>

        <div className="space-y-2 px-2">
          <Link to="/hackathons/new" className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all" style={{ background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)', color: '#fff' }}>
            <FaPlus /> Create Event
          </Link>
          <Link to="/manage-hackathons" className="w-full flex items-center justify-center gap-2 py-2 rounded-xl text-xs transition-all" style={{ background: 'rgba(139,92,246,0.08)', color: '#a78bfa', border: '1px solid rgba(139,92,246,0.15)' }}>
            <FaCog /> Manage Events
          </Link>
          <button onClick={logout} className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs transition-all" style={{ color: 'rgba(248,113,113,0.7)' }}>
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </aside>

      {/* ── MAIN ── */}
      <main className="flex-1 z-10 overflow-y-auto">
        {/* Top bar */}
        <div className="sticky top-0 z-20 px-8 py-4 flex items-center justify-between border-b" style={{ borderColor: 'rgba(139,92,246,0.1)', background: 'rgba(6,4,8,0.9)', backdropFilter: 'blur(20px)' }}>
          <div>
            <h1 className="text-xl font-bold tracking-tight">
              {activeTab === 'overview' && 'Command Overview'}
              {activeTab === 'events'   && 'My Events'}
              {activeTab === 'teams'    && 'Team Approvals'}
            </h1>
            <p className="text-[11px] mt-0.5" style={{ color: '#8b5cf6', opacity: 0.7 }}>
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {pendingTeams.length > 0 && (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl" style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)' }}>
                <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#10b981' }} />
                <span className="text-xs font-semibold" style={{ color: '#10b981' }}>{pendingTeams.length} Teams Pending</span>
              </div>
            )}
          </div>
        </div>

        <div className="p-8">

          {/* ── OVERVIEW TAB ── */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Stats Strip */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Total Events',    value: hackathons.length,  color: '#8b5cf6', icon: <FaLayerGroup /> },
                  { label: 'Active Events',   value: activeEvents.length, color: '#10b981', icon: <FaBolt /> },
                  { label: 'Teams Registered',value: teams.length,       color: '#f59e0b', icon: <FaUsers /> },
                  { label: 'Pending Approvals',value: pendingTeams.length,color: '#f43f5e', icon: <FaUserCheck /> },
                ].map(s => (
                  <div key={s.label} className="rounded-2xl p-5" style={{ background: `${s.color}0d`, border: `1px solid ${s.color}22` }}>
                    <div className="flex items-center justify-between mb-3">
                      <span style={{ color: s.color, fontSize: '1.1rem' }}>{s.icon}</span>
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: s.color }} />
                    </div>
                    <p className="text-2xl font-bold">{s.value}</p>
                    <p className="text-[10px] mt-1" style={{ color: 'rgba(255,255,255,0.35)', letterSpacing: '0.05em' }}>{s.label.toUpperCase()}</p>
                  </div>
                ))}
              </div>

              {/* Two Column Layout */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Events */}
                <div className="rounded-3xl p-6" style={{ background: 'rgba(10,7,18,0.9)', border: '1px solid rgba(139,92,246,0.12)' }}>
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="font-bold text-base">Recent Events</h3>
                    <button onClick={() => setActiveTab('events')} className="text-xs" style={{ color: '#8b5cf6' }}>View All →</button>
                  </div>
                  {loading ? (
                    <div className="flex justify-center py-8"><div className="w-7 h-7 rounded-full animate-spin border-t-2" style={{ borderColor: '#8b5cf6' }} /></div>
                  ) : hackathons.slice(0, 4).map(h => (
                    <div key={h._id} className="flex items-center justify-between py-3 border-b" style={{ borderColor: 'rgba(139,92,246,0.06)' }}>
                      <div>
                        <p className="text-sm font-semibold">{h.title}</p>
                        <p className="text-[10px] mt-0.5" style={{ color: 'rgba(255,255,255,0.35)' }}>{h.theme} · {teams.filter(t => t.hackathon?._id === h._id || t.hackathon === h._id).length} teams</p>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold" style={{ background: h.isRegistrationOpen ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)', color: h.isRegistrationOpen ? '#10b981' : '#f87171' }}>
                        {h.isRegistrationOpen ? 'OPEN' : 'CLOSED'}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Pending Teams Quick View */}
                <div className="rounded-3xl p-6" style={{ background: 'rgba(10,7,18,0.9)', border: '1px solid rgba(139,92,246,0.12)' }}>
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="font-bold text-base">Pending Approvals</h3>
                    <button onClick={() => setActiveTab('teams')} className="text-xs" style={{ color: '#10b981' }}>View All →</button>
                  </div>
                  {pendingTeams.length === 0 ? (
                    <div className="text-center py-10">
                      <div className="text-3xl mb-2">✅</div>
                      <p className="text-sm" style={{ color: 'rgba(255,255,255,0.3)' }}>All caught up!</p>
                    </div>
                  ) : pendingTeams.slice(0, 4).map(t => (
                    <div key={t._id} className="flex items-center justify-between py-3 border-b" style={{ borderColor: 'rgba(139,92,246,0.06)' }}>
                      <div>
                        <p className="text-sm font-semibold">{t.name}</p>
                        <p className="text-[10px] mt-0.5" style={{ color: 'rgba(255,255,255,0.35)' }}>{t.hackathon?.title} · {t.members?.length} members</p>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => updateTeamStatus(t._id, 'Approved')} disabled={updatingTeamId === t._id} className="p-1.5 rounded-lg transition-all" style={{ background: 'rgba(16,185,129,0.15)', color: '#10b981' }}>
                          <FaCheckCircle />
                        </button>
                        <button onClick={() => updateTeamStatus(t._id, 'Rejected')} disabled={updatingTeamId === t._id} className="p-1.5 rounded-lg transition-all" style={{ background: 'rgba(244,63,94,0.15)', color: '#f43f5e' }}>
                          <FaTimesCircle />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── EVENTS TAB ── */}
          {activeTab === 'events' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">My Events</h2>
                <Link to="/hackathons/new" className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold" style={{ background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)', color: '#fff' }}>
                  <FaPlus /> New Event
                </Link>
              </div>
              {loading ? (
                <div className="flex justify-center py-20"><div className="w-8 h-8 rounded-full animate-spin border-t-2" style={{ borderColor: '#8b5cf6' }} /></div>
              ) : hackathons.length === 0 ? (
                <div className="text-center py-20 rounded-3xl" style={{ background: 'rgba(10,7,18,0.9)', border: '1px dashed rgba(139,92,246,0.15)' }}>
                  <div className="text-4xl mb-3">🚀</div>
                  <p className="text-sm" style={{ color: 'rgba(255,255,255,0.35)' }}>No events yet. Create your first hackathon!</p>
                  <Link to="/hackathons/new" className="inline-block mt-4 px-5 py-2 rounded-xl text-xs font-bold" style={{ background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)', color: '#fff' }}>
                    Create Event
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {hackathons.map(h => (
                    <div key={h._id} className="rounded-3xl p-6" style={{ background: 'rgba(10,7,18,0.95)', border: '1px solid rgba(139,92,246,0.1)' }}>
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <span className="text-[9px] tracking-widest font-bold px-2 py-0.5 rounded" style={{ background: 'rgba(139,92,246,0.1)', color: '#a78bfa' }}>{h.theme}</span>
                          <h3 className="text-base font-bold mt-2">{h.title}</h3>
                        </div>
                        <span className="text-[9px] px-2 py-0.5 rounded-full" style={{ background: h.isRegistrationOpen ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)', color: h.isRegistrationOpen ? '#10b981' : '#f87171' }}>
                          {h.isRegistrationOpen ? 'OPEN' : 'CLOSED'}
                        </span>
                      </div>
                      <p className="text-[11px] leading-relaxed mb-4" style={{ color: 'rgba(255,255,255,0.4)' }}>{h.description?.slice(0, 100)}...</p>
                      <div className="flex items-center justify-between pt-4 border-t" style={{ borderColor: 'rgba(139,92,246,0.08)' }}>
                        <div className="flex gap-2">
                          <Link to={`/hackathons/${h._id}/edit`} className="text-xs px-3 py-1.5 rounded-xl" style={{ background: 'rgba(139,92,246,0.1)', color: '#a78bfa' }}>Edit</Link>
                          <Link to={`/hackathons/${h._id}`} className="text-xs px-3 py-1.5 rounded-xl" style={{ background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.5)' }}>View</Link>
                        </div>
                        <button
                          onClick={() => toggleRegistration(h)}
                          disabled={togglingId === h._id}
                          className="flex items-center gap-2 text-xs px-3 py-1.5 rounded-xl font-semibold transition-all disabled:opacity-50"
                          style={{ background: h.isRegistrationOpen ? 'rgba(244,63,94,0.1)' : 'rgba(16,185,129,0.1)', color: h.isRegistrationOpen ? '#f43f5e' : '#10b981' }}
                        >
                          {h.isRegistrationOpen ? <><FaToggleOff /> Close Reg</> : <><FaToggleOn /> Open Reg</>}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ── TEAMS TAB ── */}
          {activeTab === 'teams' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">Team Approvals</h2>
                <div className="flex gap-3">
                  <span className="text-xs px-3 py-1 rounded-full" style={{ background: 'rgba(245,158,11,0.1)', color: '#f59e0b' }}>{pendingTeams.length} Pending</span>
                  <span className="text-xs px-3 py-1 rounded-full" style={{ background: 'rgba(16,185,129,0.1)', color: '#10b981' }}>{approvedTeams.length} Approved</span>
                </div>
              </div>
              {teams.length === 0 ? (
                <div className="text-center py-20 rounded-3xl" style={{ background: 'rgba(10,7,18,0.9)', border: '1px dashed rgba(139,92,246,0.15)' }}>
                  <p className="text-sm" style={{ color: 'rgba(255,255,255,0.35)' }}>No teams have registered yet.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {teams.map(t => (
                    <div key={t._id} className="flex items-center justify-between p-5 rounded-2xl" style={{ background: 'rgba(10,7,18,0.95)', border: '1px solid rgba(139,92,246,0.08)' }}>
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm" style={{ background: 'rgba(139,92,246,0.15)', color: '#a78bfa' }}>
                          {t.name?.[0]?.toUpperCase()}
                        </div>
                        <div>
                          <h4 className="text-sm font-bold">{t.name}</h4>
                          <p className="text-[10px] mt-0.5" style={{ color: 'rgba(255,255,255,0.35)' }}>
                            {t.hackathon?.title} · {t.members?.length} members
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] px-2 py-0.5 rounded-full" style={{
                          background: t.status === 'Approved' ? 'rgba(16,185,129,0.15)' : t.status === 'Rejected' ? 'rgba(244,63,94,0.15)' : 'rgba(245,158,11,0.15)',
                          color: t.status === 'Approved' ? '#10b981' : t.status === 'Rejected' ? '#f43f5e' : '#f59e0b'
                        }}>
                          {t.status}
                        </span>
                        {t.status === 'Pending' && (
                          <div className="flex gap-2">
                            <button onClick={() => updateTeamStatus(t._id, 'Approved')} disabled={updatingTeamId === t._id} className="p-2 rounded-xl transition-all" style={{ background: 'rgba(16,185,129,0.15)', color: '#10b981' }}>
                              <FaCheckCircle />
                            </button>
                            <button onClick={() => updateTeamStatus(t._id, 'Rejected')} disabled={updatingTeamId === t._id} className="p-2 rounded-xl transition-all" style={{ background: 'rgba(244,63,94,0.15)', color: '#f43f5e' }}>
                              <FaTimesCircle />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>
      </main>
    </div>
  );
};

export default OrganizerDashboard;
