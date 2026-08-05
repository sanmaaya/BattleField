import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { STATIC_HACKATHONS } from '../services/staticData';

const HackathonList = () => {
  const { user } = useAuth();
  const [hackathons, setHackathons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Filters State
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('Ongoing');
  const [mode, setMode] = useState('');

  const fetchHackathons = async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (search) params.search = search;
      if (status) params.status = status;
      if (mode) params.mode = mode;

      const response = await API.get('/hackathons', { params });
      if (response.data.success) {
        let data = response.data.data;
        if (!status) {
          data = data.filter(h => h.status !== 'Completed');
        }
        setHackathons(data);
      }
    } catch (err) {
      console.warn('API error fetching hackathons, falling back to static data:', err);
      // Perform local filtering on STATIC_HACKATHONS
      let filtered = [...STATIC_HACKATHONS];
      if (search) {
        const query = search.toLowerCase();
        filtered = filtered.filter(h => 
          h.title.toLowerCase().includes(query) || 
          h.description.toLowerCase().includes(query) || 
          h.theme.toLowerCase().includes(query)
        );
      }
      if (status) {
        filtered = filtered.filter(h => h.status === status);
      } else {
        filtered = filtered.filter(h => h.status !== 'Completed');
      }
      if (mode) {
        filtered = filtered.filter(h => h.mode === mode);
      }
      setHackathons(filtered);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHackathons();
  }, [status, mode]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchHackathons();
  };

  const getStatusBadgeColor = (status) => {
    switch (status) {
      case 'Upcoming':
        return 'border-blue-500/30 bg-blue-500/10 text-blue-400';
      case 'Ongoing':
        return 'border-green-500/30 bg-green-500/10 text-green-400';
      case 'Completed':
      default:
        return 'border-slate-500/30 bg-slate-500/10 text-slate-400';
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white cyber-bg grid-bg relative flex flex-col justify-between">
      <div>
        <Header />

      {/* Main Workspace */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-black uppercase text-white font-mono">Explore Hackathons</h1>
            <p className="text-xs text-slate-400 uppercase tracking-widest mt-1 font-mono">// BATTLEFIELD_TOURNAMENT_STREAM</p>
          </div>
        </div>

        {/* Search & Filters */}
        <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {/* Search Box */}
          <div className="md:col-span-2 relative">
            <input
              type="text"
              placeholder="Search by title, theme, description..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-slate-900/30 pl-4 pr-10 py-3 text-xs text-white placeholder-slate-600 transition-all focus:border-indigo-500 focus:outline-none font-mono"
            />
            <button
              type="submit"
              className="absolute right-3 top-3 text-slate-500 hover:text-white"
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
            className="rounded-xl border border-white/10 bg-slate-900/40 px-4 py-3 text-xs text-slate-400 focus:border-indigo-500 focus:outline-none font-mono"
          >
            <option value="" className="bg-slate-950 text-white">Active Tournaments</option>
            <option value="Upcoming" className="bg-slate-950 text-white">Upcoming</option>
            <option value="Ongoing" className="bg-slate-950 text-white">Ongoing</option>
            <option value="Completed" className="bg-slate-950 text-white">Completed</option>
          </select>

          {/* Mode Filter */}
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value)}
            className="rounded-xl border border-white/10 bg-slate-900/40 px-4 py-3 text-xs text-slate-400 focus:border-indigo-500 focus:outline-none font-mono"
          >
            <option value="" className="bg-slate-950 text-white">All Modes</option>
            <option value="Online" className="bg-slate-950 text-white">Online</option>
            <option value="Offline" className="bg-slate-950 text-white">Offline</option>
          </select>
        </form>

        {error && (
          <div className="mb-6 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-xs text-red-400 text-center font-mono">
            [ERROR] // {error}
          </div>
        )}

        {/* Catalog List */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="h-12 w-12 animate-spin rounded-full border-t-2 border-indigo-500"></div>
          </div>
        ) : hackathons.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-white/10 rounded-2xl bg-white/5 font-mono">
            <h3 className="text-sm font-bold text-slate-400">NO TOURNAMENTS MATCH SEARCH</h3>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hackathons.map((h) => (
              <div
                key={h._id}
                className="group relative rounded-2xl border border-white/10 bg-slate-900/20 hover:bg-slate-900/40 p-6 flex flex-col justify-between transition-all duration-300 hover:scale-[1.02] hover:border-indigo-500/30"
              >
                <div>
                  <div className="flex justify-between items-center gap-2 mb-4">
                    <span className="text-[10px] font-bold text-indigo-400 capitalize px-2 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/20 font-mono">
                      {h.theme}
                    </span>
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded border capitalize font-mono ${getStatusBadgeColor(h.status)}`}>
                      {h.status}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold uppercase text-white group-hover:text-indigo-300 transition-colors line-clamp-1">
                    {h.title}
                  </h3>
                  
                  <p className="text-xs text-slate-400 line-clamp-3 mt-3 mb-4 leading-relaxed">
                    {h.description}
                  </p>

                  {h.grandPrize && (
                    <div className="mb-4 p-2.5 rounded-xl border border-yellow-500/20 bg-yellow-500/5 flex items-center gap-2">
                      <span className="text-yellow-400 text-xs">🏆</span>
                      <div>
                        <span className="block text-[8px] uppercase tracking-wider text-slate-500 font-mono">GRAND PRIZE</span>
                        <span className="text-[11px] font-bold text-yellow-350 font-mono leading-none">{h.grandPrize}</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="border-t border-white/10 pt-4 mt-4 space-y-2.5 font-mono text-xs">
                  <div className="flex justify-between text-slate-500">
                    <span>MODE</span>
                    <span className="text-slate-350 font-bold">{h.mode}</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>LIMIT</span>
                    <span className="text-slate-350 font-bold">
                      {h.minTeamSize}-{h.maxTeamSize} members
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>REGISTRATION</span>
                    <span className={`font-bold ${h.isRegistrationOpen ? 'text-green-400' : 'text-red-400'}`}>
                      {h.isRegistrationOpen ? 'OPEN' : 'CLOSED'}
                    </span>
                  </div>

                  <Link
                    to={`/hackathons/${h._id}`}
                    className="w-full mt-4 flex items-center justify-center rounded-xl bg-indigo-600/10 hover:bg-indigo-650 border border-indigo-500/30 text-indigo-300 hover:text-white py-3 text-xs font-bold transition-all"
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
      <Footer />
    </div>
  );
};

export default HackathonList;
