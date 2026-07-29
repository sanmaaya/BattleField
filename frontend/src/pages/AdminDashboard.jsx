import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [hackathons, setHackathons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeSection, setActiveSection] = useState('Analytics');

  const fetchAdminData = async () => {
    setLoading(true);
    setError('');
    try {
      const [statsRes, usersRes, hackathonsRes] = await Promise.all([
        API.get('/auth/stats'),
        API.get('/auth/users'),
        API.get('/hackathons?includeDrafts=true')
      ]);

      if (statsRes.data.success) setStats(statsRes.data.data);
      if (usersRes.data.success) setUsers(usersRes.data.data);
      if (hackathonsRes.data.success) setHackathons(hackathonsRes.data.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch admin data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const handleToggleBlock = async (userId) => {
    try {
      const res = await API.patch(`/auth/users/${userId}/block`);
      if (res.data.success) {
        setUsers(prev => prev.map(u => u._id === userId ? { ...u, isBlocked: res.data.data.isBlocked } : u));
      }
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to update user status');
    }
  };

  const handleRoleChange = async (userId, newRole) => {
    try {
      const res = await API.patch(`/auth/users/${userId}/role`, { role: newRole });
      if (res.data.success) {
        setUsers(prev => prev.map(u => u._id === userId ? { ...u, role: res.data.data.role } : u));
      }
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to update role');
    }
  };

  const handleApproveOrganizer = async (userId) => {
    try {
      const res = await API.patch(`/auth/users/${userId}/approve`);
      if (res.data.success) {
        setUsers(prev => prev.map(u => u._id === userId ? { ...u, isApproved: res.data.data.isApproved } : u));
        alert(`Organizer ${res.data.data.isApproved ? 'approved' : 'revoked'} successfully!`);
      }
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to update organizer approval');
    }
  };

  const handleDeleteHackathon = async (hackathonId) => {
    if (!window.confirm('Are you sure you want to permanently delete this hackathon?')) return;
    try {
      const res = await API.delete(`/hackathons/${hackathonId}`);
      if (res.data.success) {
        setHackathons(prev => prev.filter(h => h._id !== hackathonId));
      }
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to delete hackathon');
    }
  };

  const pendingOrganizers = users.filter(u => u.role === 'Organizer' && !u.isApproved);
  const totalParticipants = users.filter(u => u.role === 'Participant').length;
  const totalOrganizers = users.filter(u => u.role === 'Organizer').length;
  const totalJudges = users.filter(u => u.role === 'Judge').length;
  const activeHackathons = hackathons.filter(h => !h.isDraft && h.isRegistrationOpen).length;
  const draftHackathons = hackathons.filter(h => h.isDraft).length;

  const sections = ['Analytics', 'Organizer Approvals', 'User Management', 'Hackathons'];

  return (
    <div className="min-h-screen bg-[#03060f] text-white cyber-bg grid-bg relative flex flex-col">
      <nav className="border-b border-white/5 bg-slate-950/40 backdrop-blur-md px-6 py-4 flex items-center justify-between z-10">
        <div className="flex items-center gap-3">
          <Link to="/" className="text-2xl font-black bg-gradient-to-r from-indigo-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent tracking-widest font-mono">
            HACKVERSE
          </Link>
          <span className="px-2 py-0.5 rounded text-[10px] bg-red-500/10 text-red-300 border border-red-500/20 font-bold uppercase tracking-wider font-mono">
            ADMIN_TERMINAL
          </span>
        </div>
        <div className="flex items-center gap-4">
          {pendingOrganizers.length > 0 && (
            <span className="animate-pulse px-2 py-1 rounded text-[10px] bg-yellow-500/10 text-yellow-300 border border-yellow-500/20 font-bold font-mono">
              ⚠ {pendingOrganizers.length} PENDING APPROVALS
            </span>
          )}
          <Link to="/dashboard" className="rounded-lg bg-slate-900 border border-white/10 px-4 py-2 text-xs font-bold text-slate-200 font-mono hover:bg-slate-800 transition-all">
            Dashboard
          </Link>
        </div>
      </nav>

      <div className="flex flex-1">
        {/* Admin Sidebar */}
        <aside className="w-56 border-r border-white/5 bg-slate-950/30 p-5 hidden md:flex flex-col gap-1 font-mono text-xs">
          {sections.map(s => (
            <button
              key={s}
              onClick={() => setActiveSection(s)}
              className={`w-full text-left px-4 py-3 rounded-xl font-bold transition-all ${
                activeSection === s
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-650 text-white shadow-lg shadow-indigo-500/20'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {s === 'Organizer Approvals' && pendingOrganizers.length > 0 && (
                <span className="inline-block w-2 h-2 rounded-full bg-yellow-400 mr-2 animate-pulse"></span>
              )}
              {s}
            </button>
          ))}
        </aside>

        <main className="flex-1 p-8 overflow-y-auto">
          <div className="border-b border-white/5 pb-6 mb-8 font-mono">
            <h1 className="text-3xl font-black uppercase">{activeSection}</h1>
            <p className="text-xs text-slate-400 uppercase tracking-widest mt-1">// PLATFORM_MODERATION_CONSOLE</p>
          </div>

          {error && (
            <div className="mb-6 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-xs text-red-400 text-center font-mono">
              [SYS_ERROR] // {error}
            </div>
          )}

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="h-12 w-12 animate-spin rounded-full border-t-2 border-indigo-500"></div>
            </div>
          ) : (
            <>
              {/* ─── Analytics ─── */}
              {activeSection === 'Analytics' && (
                <div className="space-y-8">
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 font-mono">
                    {[
                      { label: 'Total Users', value: stats?.totalUsers, color: 'text-white' },
                      { label: 'Participants', value: stats?.participants, color: 'text-cyan-400' },
                      { label: 'Organizers', value: stats?.organizers, color: 'text-indigo-400' },
                      { label: 'Judges', value: stats?.judges, color: 'text-purple-400' },
                      { label: 'Active Hackathons', value: stats?.activeHackathons, color: 'text-green-400' },
                      { label: 'Completed Hackathons', value: stats?.completedHackathons, color: 'text-slate-400' },
                      { label: 'Drafts', value: stats?.draftHackathons, color: 'text-yellow-400' },
                      { label: 'Platform Revenue', value: stats?.revenue ? `₹${stats.revenue}` : '₹0', color: 'text-emerald-400' },
                      { label: 'Pending Organizers', value: stats?.pendingOrganizerRequests, color: 'text-orange-400' },
                      { label: 'Total Submissions', value: stats?.totalSubmissions, color: 'text-pink-400' }
                    ].map(card => (
                      <div key={card.label} className="rounded-2xl border border-white/10 bg-slate-950/50 p-5">
                        <span className="text-[10px] text-slate-500 block uppercase tracking-wider">{card.label}</span>
                        <span className={`text-2xl font-black ${card.color}`}>{card.value ?? 0}</span>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-6 font-mono">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">// SQUAD ACTIVITY STATS</h3>
                    <div className="grid grid-cols-3 gap-6 text-center text-xs">
                      <div>
                        <span className="text-green-400 text-xl font-black block">{stats?.teamsStats?.approved ?? 0}</span>
                        <span className="text-slate-500 uppercase">Approved Teams</span>
                      </div>
                      <div>
                        <span className="text-yellow-400 text-xl font-black block">{stats?.teamsStats?.pending ?? 0}</span>
                        <span className="text-slate-500 uppercase">Pending Teams</span>
                      </div>
                      <div>
                        <span className="text-red-400 text-xl font-black block">{stats?.teamsStats?.rejected ?? 0}</span>
                        <span className="text-slate-500 uppercase">Rejected Teams</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ─── Organizer Approvals ─── */}
              {activeSection === 'Organizer Approvals' && (
                <div className="space-y-6">
                  {pendingOrganizers.length === 0 ? (
                    <div className="text-center py-20 border border-dashed border-white/10 rounded-2xl font-mono text-xs text-slate-500">
                      ✅ NO PENDING ORGANIZER APPLICATIONS
                    </div>
                  ) : (
                    pendingOrganizers.map(u => (
                      <div key={u._id} className="rounded-2xl border border-yellow-500/20 bg-yellow-500/5 p-6 font-mono text-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div>
                          <h3 className="text-base font-bold text-white uppercase">{u.organization?.name || u.name}</h3>
                          <p className="text-slate-400 mt-1">{u.email}</p>
                          {u.organization?.website && (
                            <a href={u.organization.website} target="_blank" rel="noreferrer" className="text-cyan-400 hover:text-cyan-300 block mt-1">
                              {u.organization.website}
                            </a>
                          )}
                          {u.organization?.description && (
                            <p className="text-slate-500 mt-2 max-w-xl">{u.organization.description}</p>
                          )}
                        </div>
                        <div className="flex gap-3">
                          <button
                            onClick={() => handleApproveOrganizer(u._id)}
                            className="rounded-xl bg-green-500/10 border border-green-500/30 text-green-400 hover:bg-green-500/20 px-4 py-2 font-bold uppercase tracking-wider transition-all"
                          >
                            Approve Access
                          </button>
                        </div>
                      </div>
                    ))
                  )}

                  {/* Approved Organizers list */}
                  <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pt-4">// APPROVED ORGANIZERS</h3>
                  {users.filter(u => u.role === 'Organizer' && u.isApproved).map(u => (
                    <div key={u._id} className="rounded-xl border border-white/10 bg-slate-950/40 p-4 font-mono text-xs flex justify-between items-center">
                      <div>
                        <span className="font-bold text-slate-200 uppercase block">{u.organization?.name || u.name}</span>
                        <span className="text-slate-500">{u.email}</span>
                      </div>
                      <div className="flex gap-3 items-center">
                        <span className="text-[9px] bg-green-500/10 border border-green-500/20 text-green-400 px-2 py-0.5 rounded font-bold">APPROVED</span>
                        <button
                          onClick={() => handleApproveOrganizer(u._id)}
                          className="text-[9px] text-red-400 hover:text-red-300 border border-red-500/20 bg-red-500/10 px-2 py-1 rounded font-bold uppercase"
                        >
                          Revoke
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* ─── User Management ─── */}
              {activeSection === 'User Management' && (
                <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-6 overflow-hidden relative">
                  <div className="scanline"></div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs font-mono">
                      <thead>
                        <tr className="border-b border-white/10 text-slate-500 font-bold uppercase text-[9px] tracking-widest">
                          <th className="py-4 px-4">Name</th>
                          <th className="py-4 px-4">Email</th>
                          <th className="py-4 px-4">Role</th>
                          <th className="py-4 px-4 text-center">Status</th>
                          <th className="py-4 px-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {users.map(u => (
                          <tr key={u._id} className="hover:bg-white/5 transition-colors">
                            <td className="py-4 px-4 text-slate-200 font-bold uppercase">{u.name}</td>
                            <td className="py-4 px-4 text-slate-400">{u.email}</td>
                            <td className="py-4 px-4">
                              <select
                                value={u.role}
                                onChange={e => handleRoleChange(u._id, e.target.value)}
                                className="rounded bg-slate-900 border border-white/10 px-2 py-1 text-slate-300 focus:outline-none focus:border-indigo-500"
                              >
                                <option value="Admin">Admin</option>
                                <option value="Organizer">Organizer</option>
                                <option value="Participant">Participant</option>
                                <option value="Judge">Judge</option>
                              </select>
                            </td>
                            <td className="py-4 px-4 text-center">
                              <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                                u.isBlocked
                                  ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                                  : 'bg-green-500/10 text-green-400 border border-green-500/20'
                              }`}>
                                {u.isBlocked ? 'BLOCKED' : 'ACTIVE'}
                              </span>
                            </td>
                            <td className="py-4 px-4 text-right flex gap-2 justify-end">
                              <button
                                onClick={() => handleToggleBlock(u._id)}
                                className={`rounded-lg px-3 py-1.5 font-bold uppercase text-[9px] tracking-wide border transition-all ${
                                  u.isBlocked
                                    ? 'border-green-500/20 bg-green-500/10 text-green-400 hover:bg-green-500/20'
                                    : 'border-red-500/20 bg-red-500/10 text-red-400 hover:bg-red-500/20'
                                }`}
                              >
                                {u.isBlocked ? 'Unblock' : 'Block'}
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ─── Hackathons ─── */}
              {activeSection === 'Hackathons' && (
                <div className="space-y-4">
                  {hackathons.length === 0 ? (
                    <div className="text-center py-20 border border-dashed border-white/10 rounded-2xl font-mono text-xs text-slate-500">
                      NO HACKATHONS FOUND
                    </div>
                  ) : (
                    hackathons.map(h => (
                      <div key={h._id} className="rounded-xl border border-white/10 bg-slate-950/40 p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 font-mono text-xs">
                        <div>
                          <div className="flex items-center gap-3 mb-1">
                            <h3 className="text-sm font-bold text-slate-200 uppercase">{h.title}</h3>
                            {h.isDraft && (
                              <span className="px-2 py-0.5 rounded text-[9px] bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 font-bold">DRAFT</span>
                            )}
                            {!h.isDraft && (
                              <span className="px-2 py-0.5 rounded text-[9px] bg-green-500/10 text-green-400 border border-green-500/20 font-bold">LIVE</span>
                            )}
                          </div>
                          <p className="text-slate-500">{h.theme} // {h.mode}</p>
                        </div>
                        <div className="flex gap-3 items-center">
                          <Link to={`/hackathons/${h._id}`} className="text-[10px] text-cyan-400 hover:text-cyan-300 font-bold border border-cyan-500/20 bg-cyan-500/5 px-3 py-1.5 rounded-lg">
                            View
                          </Link>
                          <button
                            onClick={() => handleDeleteHackathon(h._id)}
                            className="text-[10px] text-red-400 hover:text-red-300 font-bold border border-red-500/20 bg-red-500/5 px-3 py-1.5 rounded-lg transition-all"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
