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
    <div className="min-h-screen bg-[#0b0f19] text-white">
      {/* Navbar */}
      <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md px-6 py-4 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
          HackVerse
        </Link>
        <div className="flex items-center gap-4">
          <Link
            to="/hackathons"
            className="rounded-lg bg-slate-800 hover:bg-slate-700 px-4 py-2 text-xs font-semibold text-slate-200 transition-all"
          >
            Explore Events
          </Link>
          <Link
            to="/"
            className="rounded-lg bg-slate-800 hover:bg-slate-700 px-4 py-2 text-xs font-semibold text-slate-200 transition-all"
          >
            Dashboard
          </Link>
        </div>
      </nav>

      {/* Main Workspace */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="flex justify-between items-center border-b border-slate-800 pb-6 mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-white">Your Teams & Projects</h1>
            <p className="text-sm text-slate-400 mt-1">Coordinate members and review registration codes</p>
          </div>
          <Link
            to="/teams/join"
            className="rounded-lg bg-indigo-600 hover:bg-indigo-500 px-4 py-2 text-xs font-bold text-white transition-all shadow-md"
          >
            + Join Team via Code
          </Link>
        </div>

        {error && (
          <div className="mb-6 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400 text-center">
            {error}
          </div>
        )}

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="h-12 w-12 animate-spin rounded-full border-t-4 border-indigo-500 border-opacity-70"></div>
          </div>
        ) : teams.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-slate-850 rounded-2xl bg-slate-900/10">
            <h3 className="text-lg font-semibold text-slate-350">You aren't in any teams yet</h3>
            <p className="text-xs text-slate-500 mt-1">Navigate to our active events catalogue to register or join a team!</p>
            <div className="mt-6 flex justify-center gap-3">
              <Link
                to="/hackathons"
                className="rounded-lg bg-indigo-650 hover:bg-indigo-500 px-4 py-2 text-xs font-semibold text-white"
              >
                Browse Hackathons
              </Link>
              <Link
                to="/teams/join"
                className="rounded-lg bg-slate-800 hover:bg-slate-700 px-4 py-2 text-xs font-semibold text-slate-300"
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
                className="rounded-2xl border border-slate-800 bg-slate-900/30 p-8 shadow-xl"
              >
                {/* Team Info Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-850 pb-6 mb-6">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400">
                      Hackathon Event:
                    </span>
                    <h2 className="text-2xl font-bold text-slate-200">
                      {t.hackathon?.title}
                    </h2>
                    <p className="text-xs text-indigo-400 font-semibold mt-1">
                      Team Name: <span className="text-slate-300 font-bold">{t.name}</span>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <span className={`text-xs font-semibold px-2.5 py-1 border rounded capitalize ${getStatusBadge(t.status)}`}>
                      Registration {t.status}
                    </span>
                    <button
                      onClick={() => handleLeaveTeam(t._id)}
                      className="rounded-lg bg-red-950/20 border border-red-500/15 hover:bg-red-950/45 px-3 py-1.5 text-xs text-red-400 font-semibold"
                    >
                      Leave Team
                    </button>
                  </div>
                </div>

                {/* Team Invite Code */}
                <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-4 flex items-center justify-between mb-6">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-500 block">Teammate Invitation Code</span>
                    <span className="text-lg font-mono font-bold tracking-widest text-indigo-400 uppercase">{t.inviteCode}</span>
                  </div>
                  <button
                    onClick={() => handleCopyCode(t.inviteCode)}
                    className="rounded-lg bg-indigo-500/10 border border-indigo-500/20 hover:bg-indigo-500/25 px-4 py-2 text-xs font-bold text-indigo-400 transition-all active:scale-[0.98]"
                  >
                    Copy Code
                  </button>
                </div>

                {/* Members list */}
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4">
                    Team Members ({t.members?.length} / {t.hackathon?.maxTeamSize || 4})
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {t.members?.map((member) => (
                      <div
                        key={member._id}
                        className="rounded-lg bg-slate-950/20 border border-slate-850/60 p-4 flex items-center justify-between"
                      >
                        <div>
                          <p className="text-sm font-semibold text-slate-200">{member.name}</p>
                          <p className="text-xs text-slate-500">{member.email}</p>
                        </div>
                        {t.leader?._id === member._id ? (
                          <span className="text-[10px] bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 font-bold px-2 py-0.5 rounded uppercase">
                            Leader
                          </span>
                        ) : (
                          <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded uppercase">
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
