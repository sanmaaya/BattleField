import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';

const HackathonDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [hackathon, setHackathon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [myTeams, setMyTeams] = useState([]);
  const [newTeamName, setNewTeamName] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [regError, setRegError] = useState('');

  const fetchHackathonDetails = async () => {
    try {
      const response = await API.get(`/hackathons/${id}`);
      if (response.data.success) {
        setHackathon(response.data.data);
      }

      // Fetch user's registered teams to check status if logged in
      if (user) {
        const teamsRes = await API.get('/teams/my');
        if (teamsRes.data.success) {
          setMyTeams(teamsRes.data.data);
        }
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to retrieve hackathon details');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHackathonDetails();
  }, [id, user]);

  const handleToggleRegistration = async () => {
    try {
      const response = await API.patch(`/hackathons/${id}/registration`);
      if (response.data.success) {
        setHackathon((prev) => ({
          ...prev,
          isRegistrationOpen: response.data.data.isRegistrationOpen
        }));
      }
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to toggle registration');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this hackathon event permanently?')) {
      return;
    }

    setIsDeleting(true);
    try {
      const response = await API.delete(`/hackathons/${id}`);
      if (response.data.success) {
        navigate('/manage-hackathons');
      }
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to delete hackathon');
      setIsDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen w-screen flex-col items-center justify-center bg-[#0b0f19] text-white">
        <div className="h-16 w-16 animate-spin rounded-full border-t-4 border-indigo-500 border-opacity-70"></div>
        <p className="mt-4 text-slate-400 font-medium">Fetching hackathon specifications...</p>
      </div>
    );
  }

  if (error || !hackathon) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0b0f19] px-4 text-center text-white">
        <div className="rounded-xl border border-red-950 bg-red-950/20 p-8 max-w-md">
          <h2 className="text-2xl font-bold text-red-400 mb-2">Error Loading Event</h2>
          <p className="text-slate-400 mb-6">{error || 'Hackathon not found'}</p>
          <Link to="/hackathons" className="rounded-lg bg-slate-800 hover:bg-slate-700 px-4 py-2 text-sm text-slate-200">
            Back to Catalog
          </Link>
        </div>
      </div>
    );
  }

  // Check if logged-in user is organizer
  const isOwner = user && (user._id === hackathon.organizer?._id || user.role === 'Admin');

  const formatDate = (dateStr) => {
    const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateStr).toLocaleDateString('en-US', options);
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] text-white">
      {/* Top navigation */}
      <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md px-6 py-4 flex items-center justify-between">
        <Link to="/hackathons" className="text-sm text-indigo-400 hover:text-indigo-300 font-semibold flex items-center gap-1">
          ← Back to Catalog
        </Link>
        {isOwner && (
          <div className="flex gap-2">
            <button
              onClick={handleToggleRegistration}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold border transition-all ${
                hackathon.isRegistrationOpen
                  ? 'border-orange-500/20 bg-orange-500/10 text-orange-400 hover:bg-orange-500/20'
                  : 'border-green-500/20 bg-green-500/10 text-green-400 hover:bg-green-500/20'
              }`}
            >
              {hackathon.isRegistrationOpen ? 'Close Registration' : 'Open Registration'}
            </button>
            <Link
              to={`/hackathons/${id}/edit`}
              className="rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3.5 py-1.5 text-xs font-semibold text-slate-200 transition-all"
            >
              Edit Config
            </Link>
            <button
              onClick={handleDelete}
              disabled={isDeleting}
              className="rounded-lg bg-red-650/15 border border-red-500/30 hover:bg-red-550/20 px-3.5 py-1.5 text-xs font-semibold text-red-400 transition-all disabled:opacity-50"
            >
              {isDeleting ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        )}
      </nav>

      {/* Main card */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-8 backdrop-blur-xl shadow-2xl">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start gap-4 border-b border-slate-850 pb-6 mb-6">
            <div>
              <span className="text-xs font-bold text-indigo-400 capitalize px-2.5 py-0.5 rounded-full bg-indigo-500/10">
                {hackathon.theme}
              </span>
              <h1 className="text-3xl font-extrabold text-white mt-2 leading-tight">
                {hackathon.title}
              </h1>
              <p className="text-xs text-slate-500 mt-1">
                Organized by <strong className="text-slate-400">{hackathon.organizer?.name}</strong> ({hackathon.organizer?.email})
              </p>
            </div>
            
            <div className="flex flex-col items-end gap-2 self-stretch md:self-auto">
              <span className={`text-xs font-bold px-3 py-1 rounded border capitalize ${
                hackathon.status === 'Ongoing'
                  ? 'border-green-500/30 bg-green-500/10 text-green-400'
                  : hackathon.status === 'Upcoming'
                  ? 'border-blue-500/30 bg-blue-500/10 text-blue-400'
                  : 'border-slate-500/30 bg-slate-500/10 text-slate-400'
              }`}>
                {hackathon.status}
              </span>
              <span className={`text-xs font-semibold ${hackathon.isRegistrationOpen ? 'text-green-400' : 'text-red-400'}`}>
                {hackathon.isRegistrationOpen ? '● Registration Open' : '○ Registration Closed'}
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-4 mb-8">
            <h2 className="text-lg font-bold text-slate-200 uppercase tracking-wider">About the Hackathon</h2>
            <p className="text-sm text-slate-350 leading-relaxed whitespace-pre-wrap">
              {hackathon.description}
            </p>
          </div>

          {/* Logistics grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-y border-slate-850 py-6 my-8">
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500">Key Dates</h3>
              <div className="space-y-2.5 text-sm">
                <div>
                  <span className="text-slate-450 block text-xs">Registration Deadline:</span>
                  <span className="text-slate-300 font-semibold">{formatDate(hackathon.registrationDeadline)}</span>
                </div>
                <div>
                  <span className="text-slate-455 block text-xs">Starts:</span>
                  <span className="text-slate-300 font-semibold">{formatDate(hackathon.startDate)}</span>
                </div>
                <div>
                  <span className="text-slate-455 block text-xs">Ends:</span>
                  <span className="text-slate-300 font-semibold">{formatDate(hackathon.endDate)}</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500">Event Info</h3>
              <div className="space-y-2.5 text-sm">
                <div>
                  <span className="text-slate-455 block text-xs">Mode:</span>
                  <span className="text-slate-300 font-semibold">{hackathon.mode}</span>
                </div>
                {hackathon.mode === 'Offline' && (
                  <div>
                    <span className="text-slate-455 block text-xs">Venue:</span>
                    <span className="text-slate-300 font-semibold">{hackathon.location}</span>
                  </div>
                )}
                <div>
                  <span className="text-slate-455 block text-xs">Team Size Limits:</span>
                  <span className="text-slate-300 font-semibold">{hackathon.minTeamSize} to {hackathon.maxTeamSize} Members</span>
                </div>
              </div>
            </div>
          </div>

          {/* Judging Criteria */}
          <div className="mb-8">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">Judging Criteria</h3>
            <div className="flex flex-wrap gap-2">
              {hackathon.judgingCriteria?.map((criterion, index) => (
                <span key={index} className="text-xs bg-slate-950 text-indigo-300 border border-indigo-950/40 rounded-lg px-3 py-1.5 font-medium">
                  {criterion}
                </span>
              ))}
            </div>
          </div>

          {/* Team Registration section */}
          <div className="mt-8 pt-6 border-t border-slate-850">
            {user ? (
              (() => {
                const registeredTeam = myTeams.find((t) => t.hackathon?._id === id);

                if (registeredTeam) {
                  return (
                    <div className="rounded-xl border border-indigo-950 bg-indigo-950/20 p-6 text-center">
                      <p className="text-sm text-slate-350">
                        You are registered for this hackathon as a member of team:
                      </p>
                      <p className="text-xl font-extrabold text-indigo-400 mt-1 mb-4">
                        {registeredTeam.name}
                      </p>
                      <div className="flex justify-center gap-2">
                        <Link
                          to="/teams/my"
                          className="rounded-lg bg-indigo-600 hover:bg-indigo-500 px-5 py-2.5 text-xs font-bold text-white shadow-lg transition-all"
                        >
                          Go to Team Workspace
                        </Link>
                      </div>
                    </div>
                  );
                }

                if (!hackathon.isRegistrationOpen) {
                  return (
                    <button
                      className="w-full flex items-center justify-center rounded-lg bg-slate-800 py-3 text-sm font-bold text-slate-500 border border-slate-850 cursor-not-allowed"
                      disabled
                    >
                      Registration Closed
                    </button>
                  );
                }

                // If not registered and registration is open: show options to create or join
                return (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                        Register for Hackathon
                      </h3>
                      <p className="text-xs text-slate-500 mt-1">
                        Form a new team or input a teammate's code to enter this competition
                      </p>
                    </div>

                    {regError && (
                      <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-xs text-red-400">
                        {regError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Create Team Form */}
                      <form
                        onSubmit={async (e) => {
                          e.preventDefault();
                          setRegError('');
                          if (!newTeamName.trim()) {
                            setRegError('Please enter a team name');
                            return;
                          }
                          setIsRegistering(true);
                          try {
                            const res = await API.post('/teams', {
                              name: newTeamName,
                              hackathonId: id
                            });
                            if (res.data.success) {
                              setNewTeamName('');
                              // Refresh details to rebuild dashboard
                              fetchHackathonDetails();
                            }
                          } catch (err) {
                            setRegError(err.response?.data?.error || 'Registration failed');
                          } finally {
                            setIsRegistering(false);
                          }
                        }}
                        className="rounded-xl border border-slate-800 bg-slate-950/20 p-5 flex flex-col justify-between"
                      >
                        <div>
                          <h4 className="text-sm font-bold text-slate-200 mb-1">Create a Team</h4>
                          <p className="text-[11px] text-slate-500 mb-4 leading-relaxed">
                            Start a new team as the leader and invite others to join using a code.
                          </p>
                          <input
                            type="text"
                            placeholder="Enter team name..."
                            value={newTeamName}
                            onChange={(e) => setNewTeamName(e.target.value)}
                            className="w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-2 text-xs text-white transition-all focus:border-indigo-500 focus:outline-none mb-3"
                            disabled={isRegistering}
                          />
                        </div>
                        <button
                          type="submit"
                          className="w-full rounded-lg bg-indigo-650 hover:bg-indigo-500 py-2 text-xs font-bold text-white transition-all active:scale-[0.98]"
                          disabled={isRegistering}
                        >
                          {isRegistering ? 'Registering...' : 'Create Team & Register'}
                        </button>
                      </form>

                      {/* Join Team Box */}
                      <div className="rounded-xl border border-slate-800 bg-slate-950/20 p-5 flex flex-col justify-between">
                        <div>
                          <h4 className="text-sm font-bold text-slate-200 mb-1">Join an Existing Team</h4>
                          <p className="text-[11px] text-slate-500 mb-6 leading-relaxed">
                            Have an invite code from your teammate? Input it to join their registered team.
                          </p>
                        </div>
                        <Link
                          to="/teams/join"
                          className="w-full rounded-lg border border-indigo-555/30 hover:bg-indigo-600/10 text-center py-2 text-xs font-bold text-indigo-400 transition-all active:scale-[0.98]"
                        >
                          Enter Invite Code
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })()
            ) : (
              <div className="text-center rounded-xl border border-slate-850 p-6">
                <p className="text-sm text-slate-400 mb-4">Please log in to register for this hackathon.</p>
                <Link
                  to="/login"
                  className="rounded-lg bg-indigo-600 hover:bg-indigo-500 px-6 py-2.5 text-xs font-bold text-white shadow-lg transition-all"
                >
                  Sign In to Continue
                </Link>
              </div>
            )}
          </div>

        </div>
      </main>
    </div>
  );
};

export default HackathonDetails;
