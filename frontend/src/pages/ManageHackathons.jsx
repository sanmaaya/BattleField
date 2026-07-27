import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';

const ManageHackathons = () => {
  const { user } = useAuth();
  const [hackathons, setHackathons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedHackathon, setSelectedHackathon] = useState(null);
  const [teams, setTeams] = useState([]);
  const [loadingTeams, setLoadingTeams] = useState(false);

  const fetchTeams = async (hackathonId) => {
    setLoadingTeams(true);
    try {
      const response = await API.get(`/teams/hackathon/${hackathonId}`);
      if (response.data.success) {
        setTeams(response.data.data);
      }
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to fetch teams');
    } finally {
      setLoadingTeams(false);
    }
  };

  useEffect(() => {
    if (selectedHackathon) {
      fetchTeams(selectedHackathon._id);
    }
  }, [selectedHackathon]);

  const handleUpdateTeamStatus = async (teamId, status) => {
    try {
      const response = await API.patch(`/teams/${teamId}/status`, { status });
      if (response.data.success) {
        setTeams((prev) =>
          prev.map((t) => (t._id === teamId ? { ...t, status: response.data.data.status } : t))
        );
      }
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to update registration status');
    }
  };

  const fetchMyHackathons = async () => {
    setLoading(true);
    try {
      const response = await API.get('/hackathons?includeDrafts=true');
      if (response.data.success) {
        // Filter hackathons to only include ones organized by the current user (or all if admin)
        const myHackathons = response.data.data.filter(
          (h) => h.organizer?._id === user?._id || user?.role === 'Admin'
        );
        setHackathons(myHackathons);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to retrieve your hackathons');
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    if (user) {
      fetchMyHackathons();
    }
  }, [user]);

  const handleToggleRegistration = async (id) => {
    try {
      const response = await API.patch(`/hackathons/${id}/registration`);
      if (response.data.success) {
        setHackathons((prev) =>
          prev.map((h) =>
            h._id === id ? { ...h, isRegistrationOpen: response.data.data.isRegistrationOpen } : h
          )
        );
      }
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to update registration status');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this hackathon event permanently?')) {
      return;
    }

    try {
      const response = await API.delete(`/hackathons/${id}`);
      if (response.data.success) {
        setHackathons((prev) => prev.filter((h) => h._id !== id));
      }
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to delete hackathon');
    }
  };

  const handlePayPublishingFee = async (id) => {
    if (!window.confirm('Simulate paying the platform publishing fee to make this hackathon LIVE?')) return;
    try {
      const response = await API.post(`/hackathons/${id}/pay-publishing-fee`);
      if (response.data.success) {
        setHackathons(prev =>
          prev.map(h => h._id === id ? { ...h, isDraft: false, publishingFeePaid: true } : h)
        );
        alert('Publishing fee paid! Your hackathon is now LIVE.');
      }
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to process publishing fee payment');
    }
  };


  return (
    <div className="min-h-screen bg-[#0b0f19] text-white">
      {/* Top Navbar */}
      <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md px-6 py-4 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
          HackVerse
        </Link>
        <div className="flex items-center gap-4">
          <Link
            to="/hackathons"
            className="rounded-lg bg-slate-800 hover:bg-slate-700 px-4 py-2 text-xs font-semibold text-slate-200 transition-all"
          >
            Public Catalog
          </Link>
          <Link
            to="/"
            className="rounded-lg bg-slate-800 hover:bg-slate-700 px-4 py-2 text-xs font-semibold text-slate-200 transition-all"
          >
            Dashboard
          </Link>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-12">
        {/* Title Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-800 pb-6 mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-white">Organizer Console</h1>
            <p className="text-sm text-slate-400 mt-1">Configure, launch, and coordinate hackathon schedules</p>
          </div>
          <Link
            to="/hackathons/new"
            className="rounded-lg bg-gradient-to-r from-indigo-500 to-purple-650 px-4 py-2.5 text-xs font-bold text-white transition-all shadow-lg shadow-indigo-550/20 active:scale-[0.98] hover:brightness-110"
          >
            + Create Hackathon
          </Link>
        </div>

        {error && (
          <div className="mb-6 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400 text-center">
            {error}
          </div>
        )}

        {/* Dynamic Display table */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="h-12 w-12 animate-spin rounded-full border-t-4 border-indigo-500 border-opacity-70"></div>
          </div>
        ) : hackathons.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-slate-850 rounded-2xl bg-slate-900/10">
            <h3 className="text-lg font-semibold text-slate-350">You haven't created any hackathons yet</h3>
            <p className="text-xs text-slate-500 mt-1">Get started by launching your first competition!</p>
            <Link
              to="/hackathons/new"
              className="mt-6 inline-flex rounded-lg bg-indigo-600 hover:bg-indigo-500 px-4 py-2 text-xs font-bold text-white transition-all"
            >
              + Create Hackathon
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/10 shadow-2xl">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-850 bg-slate-950/40 text-slate-400 font-semibold text-xs uppercase tracking-wider">
                  <th className="py-4 px-6">Event Details</th>
                  <th className="py-4 px-6">Status</th>
                  <th className="py-4 px-6">Registration</th>
                  <th className="py-4 px-6">Event Dates</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-850/60">
                {hackathons.map((h) => (
                  <tr key={h._id} className="hover:bg-slate-900/20 transition-all">
                    {/* Title & Theme */}
                    <td className="py-4 px-6">
                      <p className="font-bold text-slate-200">{h.title}</p>
                      <span className="text-[10px] uppercase font-semibold text-indigo-400 px-2 py-0.5 rounded bg-indigo-500/10 mt-1 inline-block">
                        {h.theme}
                      </span>
                    </td>

                    {/* Status badge */}
                    <td className="py-4 px-6">
                      {h.isDraft ? (
                        <div className="flex flex-col gap-1.5">
                          <span className="text-[11px] font-bold px-2 py-0.5 border rounded capitalize border-yellow-500/20 bg-yellow-500/10 text-yellow-400">
                            DRAFT
                          </span>
                          <button
                            onClick={() => handlePayPublishingFee(h._id)}
                            className="text-[10px] font-bold px-2 py-1 rounded transition-all border border-cyan-500/20 bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20"
                          >
                            Pay & Publish →
                          </button>
                        </div>
                      ) : (
                        <span className={`text-[11px] font-bold px-2 py-0.5 border rounded capitalize ${
                          h.status === 'Ongoing'
                            ? 'border-green-500/20 bg-green-500/10 text-green-400'
                            : h.status === 'Upcoming'
                            ? 'border-blue-500/20 bg-blue-500/10 text-blue-400'
                            : 'border-slate-500/20 bg-slate-500/10 text-slate-400'
                        }`}>
                          LIVE // {h.status}
                        </span>
                      )}
                    </td>

                    {/* Registration Toggle slider / switch */}
                    <td className="py-4 px-6">
                      <button
                        onClick={() => handleToggleRegistration(h._id)}
                        className={`text-xs font-semibold px-2.5 py-1 rounded transition-all border ${
                          h.isRegistrationOpen
                            ? 'border-green-500/20 bg-green-500/10 text-green-400 hover:bg-green-500/20'
                            : 'border-red-500/20 bg-red-500/10 text-red-400 hover:bg-red-500/20'
                        }`}
                      >
                        {h.isRegistrationOpen ? 'Open' : 'Closed'}
                      </button>
                    </td>

                    {/* Date limits */}
                    <td className="py-4 px-6 text-xs text-slate-400">
                      <p>Start: {new Date(h.startDate).toLocaleDateString()}</p>
                      <p>End: {new Date(h.endDate).toLocaleDateString()}</p>
                    </td>

                    {/* Action buttons */}
                    <td className="py-4 px-6 text-right">
                      <div className="flex justify-end flex-wrap gap-2">
                        <button
                          onClick={() => setSelectedHackathon(h)}
                          className={`rounded px-2.5 py-1.5 text-xs font-semibold transition-all ${
                            selectedHackathon?._id === h._id
                              ? 'bg-indigo-600 text-white'
                              : 'bg-indigo-950/40 hover:bg-indigo-900/60 text-indigo-300'
                          }`}
                        >
                          Registrants
                        </button>
                        <Link
                          to={`/hackathons/${h._id}`}
                          className="rounded bg-slate-800 hover:bg-slate-700 px-2.5 py-1.5 text-xs text-slate-200 font-semibold"
                        >
                          View
                        </Link>
                        <Link
                          to={`/hackathons/${h._id}/edit`}
                          className="rounded bg-slate-800 hover:bg-slate-700 px-2.5 py-1.5 text-xs text-indigo-400 font-semibold border border-indigo-950/20"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(h._id)}
                          className="rounded bg-red-950/20 border border-red-500/15 hover:bg-red-950/40 px-2.5 py-1.5 text-xs text-red-400 font-semibold"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Selected Hackathon Registrants Section */}
        {selectedHackathon && (
          <div className="mt-12 rounded-2xl border border-slate-800 bg-slate-900/30 p-8 shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-800 pb-4 mb-6">
              <div>
                <span className="text-[10px] uppercase font-bold text-indigo-400">Viewing Registrants for:</span>
                <h2 className="text-xl font-bold text-slate-200">{selectedHackathon.title}</h2>
              </div>
              <button
                onClick={() => setSelectedHackathon(null)}
                className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-350 px-2.5 py-1 rounded-md"
              >
                Close
              </button>
            </div>

            {loadingTeams ? (
              <div className="flex justify-center py-10">
                <div className="h-8 w-8 animate-spin rounded-full border-t-2 border-indigo-500 border-opacity-70"></div>
              </div>
            ) : teams.length === 0 ? (
              <div className="text-center py-10 text-xs text-slate-500">
                No teams registered for this hackathon yet.
              </div>
            ) : (
              <div className="space-y-4">
                {teams.map((team) => (
                  <div
                    key={team._id}
                    className="rounded-xl border border-slate-850 bg-slate-950/20 p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-base font-bold text-slate-200">{team.name}</h4>
                        <span className={`text-[10px] font-semibold px-2 py-0.5 border rounded capitalize ${
                          team.status === 'Approved'
                            ? 'border-green-500/20 bg-green-500/10 text-green-400'
                            : team.status === 'Rejected'
                            ? 'border-red-500/20 bg-red-500/10 text-red-400'
                            : 'border-yellow-500/20 bg-yellow-500/10 text-yellow-400'
                        }`}>
                          {team.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">
                        Leader: <strong className="text-slate-300">{team.leader?.name}</strong> ({team.leader?.email})
                      </p>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {team.members?.map((m) => (
                          <span key={m._id} className="text-[9px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded">
                            {m.name}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2 self-stretch md:self-auto justify-end">
                      {team.status !== 'Approved' && (
                        <button
                          onClick={() => handleUpdateTeamStatus(team._id, 'Approved')}
                          className="flex-1 md:flex-initial rounded bg-green-500/10 border border-green-500/20 hover:bg-green-500/20 px-3 py-1.5 text-xs text-green-400 font-semibold"
                        >
                          Approve
                        </button>
                      )}
                      {team.status !== 'Rejected' && (
                        <button
                          onClick={() => handleUpdateTeamStatus(team._id, 'Rejected')}
                          className="flex-1 md:flex-initial rounded bg-red-950/20 border border-red-500/15 hover:bg-red-950/40 px-3 py-1.5 text-xs text-red-400 font-semibold"
                        >
                          Reject
                        </button>
                      )}
                      {team.status !== 'Pending' && (
                        <button
                          onClick={() => handleUpdateTeamStatus(team._id, 'Pending')}
                          className="flex-1 md:flex-initial rounded bg-slate-800 hover:bg-slate-700 px-3 py-1.5 text-xs text-slate-350 font-semibold"
                        >
                          Reset to Pending
                        </button>
                      )}
                    </div>

                  </div>
                ))}
              </div>
            )}

          </div>
        )}
      </main>
    </div>
  );
};

export default ManageHackathons;
