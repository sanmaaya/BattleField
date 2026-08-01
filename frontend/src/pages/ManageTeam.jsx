import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';

const ManageTeam = () => {
  const { user } = useAuth();
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchMyTeams = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await API.get('/teams/my');
      if (response.data.success) {
        setTeams(response.data.data);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load team workspace');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyTeams();
  }, []);

  const handleCopyCode = (code) => {
    navigator.clipboard.writeText(code);
    alert(`Invite Code: ${code} copied to clipboard! Share it with your teammates.`);
  };

  const handleLeaveTeam = async (teamId) => {
    if (!window.confirm('Are you sure you want to leave this team?')) {
      return;
    }

    try {
      const response = await API.post(`/teams/${teamId}/leave`);
      if (response.data.success) {
        setTeams((prev) => prev.filter((t) => t._id !== teamId));
        alert(response.data.message || 'Successfully left the team');
      }
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to leave the team');
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Approved':
        return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'Rejected':
        return 'bg-red-500/10 text-red-400 border-red-500/20';
      case 'Pending':
      default:
        return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white cyber-bg grid-bg relative">
      {/* Navbar */}
      <nav className="border-b border-white/5 bg-slate-950/40 backdrop-blur-md px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link to="/" className="text-2xl font-black bg-gradient-to-r from-indigo-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent tracking-widest font-mono">
            HACKVERSE
          </Link>
          <span className="px-2 py-0.5 rounded text-[10px] bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 font-bold uppercase tracking-wider font-mono">
            WORKSPACE
          </span>
        </div>
        <div className="flex items-center gap-4">
          <Link
            to="/hackathons"
            className="rounded-lg bg-slate-900 border border-white/10 px-4 py-2 text-xs font-bold text-slate-200 transition-all hover:bg-slate-800"
          >
            Explore Arena
          </Link>
          <Link
            to="/dashboard"
            className="rounded-lg bg-slate-900 border border-white/10 px-4 py-2 text-xs font-bold text-slate-200 transition-all hover:bg-slate-800"
          >
            Dashboard
          </Link>
        </div>
      </nav>

      {/* Main Workspace */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="flex justify-between items-center border-b border-white/5 pb-6 mb-8 font-mono">
          <div>
            <h1 className="text-3xl font-black uppercase text-white">SQUAD_COORDINATION</h1>
            <p className="text-xs text-slate-400 uppercase tracking-widest mt-1">// TEAMS_AND_PROJECTS_HUD</p>
          </div>
          <Link
            to="/teams/join"
            className="rounded-xl bg-gradient-to-r from-indigo-500 to-purple-650 px-4 py-2.5 text-xs font-bold text-white transition-all shadow-md uppercase tracking-wider"
          >
            + Join squad
          </Link>
        </div>

        {error && (
          <div className="mb-6 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-xs text-red-400 text-center font-mono">
            [ERROR] // {error}
          </div>
        )}

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="h-12 w-12 animate-spin rounded-full border-t-2 border-indigo-500"></div>
          </div>
        ) : teams.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-white/10 rounded-2xl bg-white/5 font-mono">
            <h3 className="text-sm font-bold text-slate-400">NO SQUAD CLASSIFICATIONS FOUND</h3>
            <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-wider">Navigate to the arena to create or join a squad</p>
            <div className="mt-6 flex justify-center gap-3">
              <Link
                to="/hackathons"
                className="rounded-xl bg-indigo-650 hover:bg-indigo-500 px-4 py-2.5 text-xs font-bold text-white"
              >
                Browse Hackathons
              </Link>
              <Link
                to="/teams/join"
                className="rounded-xl bg-slate-900 border border-white/10 px-4 py-2.5 text-xs font-bold text-slate-300"
              >
                Enter Invite Code
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {teams.map((t) => (
              <div
                key={t._id}
                className="rounded-2xl border border-white/10 bg-slate-950/40 p-8 shadow-xl relative overflow-hidden"
              >
                <div className="scanline"></div>

                {/* Team Info Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-6 mb-6">
                  <div>
                    <span className="text-[9px] uppercase font-bold text-slate-500 font-mono">
                      EVENT TOURNAMENT
                    </span>
                    <h2 className="text-2xl font-black uppercase text-slate-200">
                      {t.hackathon?.title}
                    </h2>
                    <p className="text-xs text-indigo-400 font-semibold mt-1 font-mono uppercase">
                      SQUAD: <span className="text-slate-350 font-bold">{t.name}</span>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 font-mono">
                    <span className={`text-[10px] font-bold px-2.5 py-1 border rounded capitalize ${getStatusBadge(t.status)}`}>
                      {t.status}
                    </span>
                    <button
                      onClick={() => handleLeaveTeam(t._id)}
                      className="rounded-xl bg-red-950/20 border border-red-500/15 hover:bg-red-950/45 px-3 py-1.5 text-xs text-red-400 font-bold uppercase tracking-wider"
                    >
                      Leave Squad
                    </button>
                  </div>
                </div>

                {/* Team Invite Code */}
                <div className="rounded-xl border border-white/5 bg-slate-900/20 p-4 flex items-center justify-between mb-6 font-mono">
                  <div>
                    <span className="text-[9px] uppercase font-bold text-slate-500 block">SQUAD DECRYPT KEY (INVITE CODE)</span>
                    <span className="text-lg font-mono font-bold tracking-widest text-indigo-400 uppercase">{t.inviteCode}</span>
                  </div>
                  <button
                    onClick={() => handleCopyCode(t.inviteCode)}
                    className="rounded-xl bg-indigo-500/10 border border-indigo-500/20 hover:bg-indigo-500/25 px-4 py-2 text-xs font-bold text-indigo-400 transition-all active:scale-[0.98]"
                  >
                    Copy Key
                  </button>
                </div>

                {/* Members list */}
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4 font-mono">
                    SQUAD MEMBERS ({t.members?.length} / {t.hackathon?.maxTeamSize || 4})
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {t.members?.map((member) => (
                      <div
                        key={member._id}
                        className="rounded-xl bg-slate-900/10 border border-white/5 p-4 flex items-center justify-between font-mono"
                      >
                        <div>
                          <p className="text-xs font-bold text-slate-200 uppercase">{member.name}</p>
                          <p className="text-[10px] text-slate-500">{member.email}</p>
                        </div>
                        {t.leader?._id === member._id ? (
                          <span className="text-[9px] bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 font-bold px-2 py-0.5 rounded uppercase">
                            Leader
                          </span>
                        ) : (
                          <span className="text-[9px] bg-slate-900 text-slate-500 px-2 py-0.5 rounded uppercase border border-white/5">
                            Member
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default ManageTeam;
