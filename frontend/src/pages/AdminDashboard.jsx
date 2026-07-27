import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchAdminData = async () => {
    setLoading(true);
    setError('');
    try {
      const statsRes = await API.get('/auth/stats');
      if (statsRes.data.success) {
        setStats(statsRes.data.data);
      }

      const usersRes = await API.get('/auth/users');
      if (usersRes.data.success) {
        setUsers(usersRes.data.data);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch admin parameters.');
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
        setUsers((prev) =>
          prev.map((u) => (u._id === userId ? { ...u, isBlocked: res.data.data.isBlocked } : u))
        );
      }
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to update user block status');
    }
  };

  const handleRoleChange = async (userId, newRole) => {
    try {
      const res = await API.patch(`/auth/users/${userId}/role`, { role: newRole });
      if (res.data.success) {
        setUsers((prev) =>
          prev.map((u) => (u._id === userId ? { ...u, role: res.data.data.role } : u))
        );
        alert(`User role updated to ${newRole}`);
      }
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to update user role');
    }
  };

  return (
    <div className="min-h-screen bg-[#03060f] text-white cyber-bg grid-bg relative">
      <nav className="border-b border-white/5 bg-slate-950/40 backdrop-blur-md px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link to="/" className="text-2xl font-black bg-gradient-to-r from-indigo-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent tracking-widest font-mono">
            HACKVERSE
          </Link>
          <span className="px-2 py-0.5 rounded text-[10px] bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 font-bold uppercase tracking-wider font-mono">
            ADMIN_TERMINAL
          </span>
        </div>
        <Link
          to="/dashboard"
          className="rounded-lg bg-slate-900 border border-white/10 px-4 py-2 text-xs font-bold text-slate-200 transition-all hover:bg-slate-800 font-mono"
        >
          Dashboard
        </Link>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="border-b border-white/5 pb-6 mb-8 font-mono">
          <h1 className="text-3xl font-black uppercase">Admin Control Console</h1>
          <p className="text-xs text-slate-400 uppercase tracking-widest mt-1">// PLATFORM_ANALYTICS_AND_MODERATION</p>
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
          <div className="space-y-12">
            
            {/* Analytics Counters */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 font-mono">
              <div className="rounded-xl border border-white/10 bg-slate-950/40 p-5">
                <span className="text-[10px] text-slate-500 block">TOTAL USERS</span>
                <span className="text-3xl font-black text-white">{stats?.totalUsers}</span>
              </div>
              <div className="rounded-xl border border-white/10 bg-slate-950/40 p-5">
                <span className="text-[10px] text-slate-500 block">HACKATHONS</span>
                <span className="text-3xl font-black text-indigo-400">{stats?.totalHackathons}</span>
              </div>
              <div className="rounded-xl border border-white/10 bg-slate-950/40 p-5">
                <span className="text-[10px] text-slate-500 block">REGISTERED SQUADS</span>
                <span className="text-3xl font-black text-cyan-400">{stats?.totalTeams}</span>
              </div>
              <div className="rounded-xl border border-white/10 bg-slate-950/40 p-5">
                <span className="text-[10px] text-slate-500 block">SUBMISSIONS</span>
                <span className="text-3xl font-black text-green-400">{stats?.totalSubmissions}</span>
              </div>
              <div className="rounded-xl border border-white/10 bg-slate-950/40 p-5">
                <span className="text-[10px] text-slate-500 block">REVIEWS SUBMITTED</span>
                <span className="text-3xl font-black text-yellow-400">{stats?.totalReviews}</span>
              </div>
            </div>

            {/* Moderation Panel */}
            <div className="space-y-4">
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 font-mono">// USER MODERATION LIST</h2>
              
              <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-6 overflow-hidden relative">
                <div className="scanline"></div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs font-mono">
                    <thead>
                      <tr className="border-b border-white/10 text-slate-500 font-bold uppercase text-[9px] tracking-widest">
                        <th className="py-4 px-4">Name</th>
                        <th className="py-4 px-4">Email</th>
                        <th className="py-4 px-4">Role Classification</th>
                        <th className="py-4 px-4 text-center">Status</th>
                        <th className="py-4 px-4 text-right">Moderation Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {users.map((u) => (
                        <tr key={u._id} className="hover:bg-white/5 transition-colors">
                          <td className="py-4 px-4 text-slate-200 font-bold uppercase">{u.name}</td>
                          <td className="py-4 px-4 text-slate-400">{u.email}</td>
                          <td className="py-4 px-4">
                            <select
                              value={u.role}
                              onChange={(e) => handleRoleChange(u._id, e.target.value)}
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
                          <td className="py-4 px-4 text-right">
                            <button
                              onClick={() => handleToggleBlock(u._id)}
                              className={`rounded-xl px-3 py-1.5 font-bold uppercase text-[10px] tracking-wide border transition-all ${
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
            </div>

          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
