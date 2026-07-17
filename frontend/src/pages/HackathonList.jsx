import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';

const HackathonList = () => {
  const { user } = useAuth();
  const [hackathons, setHackathons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Filters State
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [mode, setMode] = useState('');

  const fetchHackathons = async () => {
    setLoading(true);
    setError('');
    try {
      // Construct dynamic query params
      const params = {};
      if (search) params.search = search;
      if (status) params.status = status;
      if (mode) params.mode = mode;

      const response = await API.get('/hackathons', { params });
      if (response.data.success) {
        setHackathons(response.data.data);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch hackathons list');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Debounce search/filter calls slightly or execute on change
    fetchHackathons();
  }, [status, mode]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchHackathons();
  };

  const getStatusBadgeColor = (status) => {
    switch (status) {
      case 'Upcoming':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'Ongoing':
        return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'Completed':
        return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
      default:
        return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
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
          {user && (user.role === 'Organizer' || user.role === 'Admin') && (
            <Link
              to="/manage-hackathons"
              className="rounded-lg bg-indigo-600 hover:bg-indigo-500 px-4 py-2 text-xs font-semibold text-white transition-all shadow-md"
            >
              Organizer Console
            </Link>
          )}
          {user ? (
            <Link
              to="/"
              className="rounded-lg bg-slate-800 hover:bg-slate-700 px-4 py-2 text-xs font-semibold text-slate-200 transition-all"
            >
              Dashboard
            </Link>
          ) : (
            <Link
              to="/login"
              className="rounded-lg bg-indigo-600 hover:bg-indigo-500 px-4 py-2 text-xs font-semibold text-white transition-all"
            >
              Sign In
            </Link>
          )}
        </div>
      </nav>

      {/* Main Workspace */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-white">Explore Hackathons</h1>
            <p className="text-sm text-slate-400 mt-1">Discover, join, and build innovative creations</p>
          </div>
        </div>

        {/* Search & Filters */}
        <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {/* Search Box */}
          <div className="md:col-span-2 relative">
            <input
              type="text"
              placeholder="Search hackathons by title, theme, description..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-slate-800 bg-slate-900/40 pl-4 pr-10 py-2.5 text-sm text-white placeholder-slate-500 transition-all focus:border-indigo-500 focus:outline-none"
            />
            <button
              type="submit"
              className="absolute right-3 top-2.5 text-slate-400 hover:text-white"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>

          {/* Status Filter */}
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="rounded-lg border border-slate-800 bg-slate-900/60 px-4 py-2 text-sm text-slate-300 focus:border-indigo-500 focus:outline-none"
          >
            <option value="">All Statuses</option>
            <option value="Upcoming">Upcoming</option>
            <option value="Ongoing">Ongoing</option>
            <option value="Completed">Completed</option>
          </select>

          {/* Mode Filter */}
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value)}
            className="rounded-lg border border-slate-800 bg-slate-900/60 px-4 py-2 text-sm text-slate-300 focus:border-indigo-500 focus:outline-none"
          >
            <option value="">All Modes</option>
            <option value="Online">Online</option>
            <option value="Offline">Offline</option>
          </select>
        </form>

        {error && (
          <div className="mb-6 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400 text-center">
            {error}
          </div>
        )}

        {/* Catalog List */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="h-12 w-12 animate-spin rounded-full border-t-4 border-indigo-500 border-opacity-70"></div>
          </div>
        ) : hackathons.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-slate-800 rounded-2xl bg-slate-900/10">
            <svg className="mx-auto h-12 w-12 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="mt-4 text-lg font-semibold text-slate-300">No hackathons found</h3>
            <p className="mt-1 text-sm text-slate-500">Try adjusting your keywords or filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hackathons.map((h) => (
              <div
                key={h._id}
                className="group relative rounded-xl border border-slate-800 bg-slate-900/20 hover:bg-slate-900/40 p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/5"
              >
                <div>
                  <div className="flex justify-between items-center gap-2 mb-3">
                    <span className="text-xs font-semibold text-indigo-400 capitalize px-2.5 py-0.5 rounded-full bg-indigo-500/10">
                      {h.theme}
                    </span>
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded border capitalize ${getStatusBadgeColor(h.status)}`}>
                      {h.status}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-200 group-hover:text-indigo-300 transition-all line-clamp-1">
                    {h.title}
                  </h3>
                  
                  <p className="text-xs text-slate-400 line-clamp-3 mt-2 mb-4 leading-relaxed">
                    {h.description}
                  </p>
                </div>

                <div className="border-t border-slate-800/80 pt-4 mt-4 space-y-2">
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>Mode:</span>
                    <span className="text-slate-300 font-medium">{h.mode}</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>Team limits:</span>
                    <span className="text-slate-300 font-medium">
                      {h.minTeamSize}-{h.maxTeamSize} members
                    </span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>Registration:</span>
                    <span className={`font-semibold ${h.isRegistrationOpen ? 'text-green-400' : 'text-red-400'}`}>
                      {h.isRegistrationOpen ? 'Open' : 'Closed'}
                    </span>
                  </div>

                  <Link
                    to={`/hackathons/${h._id}`}
                    className="w-full mt-4 flex items-center justify-center rounded-lg bg-slate-800 hover:bg-indigo-600 hover:text-white py-2 text-xs font-semibold text-slate-300 transition-all"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default HackathonList;
