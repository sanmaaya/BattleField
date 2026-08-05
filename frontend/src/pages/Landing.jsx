import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import Header from '../components/Header';
import Footer from '../components/Footer';

import { STATIC_HACKATHONS } from '../services/staticData';

// ─── Theme → color config ─────────────────────────────────────────────────────
const THEME_COLORS = {
  'AI / ML':           { bg: 'bg-violet-500/10', text: 'text-violet-300', border: 'border-violet-500/20' },
  'AI / Agents':       { bg: 'bg-violet-500/10', text: 'text-violet-300', border: 'border-violet-500/20' },
  'FinTech':           { bg: 'bg-yellow-500/10', text: 'text-yellow-300', border: 'border-yellow-500/20' },
  'ClimaTech':         { bg: 'bg-green-500/10',  text: 'text-green-300',  border: 'border-green-500/20'  },
  'ClimaTech / Web3':  { bg: 'bg-green-500/10',  text: 'text-green-300',  border: 'border-green-500/20'  },
  'Cybersecurity':     { bg: 'bg-red-500/10',    text: 'text-red-300',    border: 'border-red-500/20'    },
  'HealthTech':        { bg: 'bg-pink-500/10',   text: 'text-pink-300',   border: 'border-pink-500/20'   },
  'HealthTech / AI':   { bg: 'bg-pink-500/10',   text: 'text-pink-300',   border: 'border-pink-500/20'   },
  'EdTech':            { bg: 'bg-sky-500/10',    text: 'text-sky-300',    border: 'border-sky-500/20'    },
  'Web3 / Blockchain': { bg: 'bg-orange-500/10', text: 'text-orange-300', border: 'border-orange-500/20' },
  'Robotics / Embedded':{ bg: 'bg-cyan-500/10',  text: 'text-cyan-300',   border: 'border-cyan-500/20'   },
  'AgriTech':          { bg: 'bg-lime-500/10',   text: 'text-lime-300',   border: 'border-lime-500/20'   },
  'Quantum Computing': { bg: 'bg-fuchsia-500/10',text: 'text-fuchsia-300',border: 'border-fuchsia-500/20'},
  'SpaceTech':         { bg: 'bg-indigo-500/10', text: 'text-indigo-300', border: 'border-indigo-500/20' },
  'Mobile Dev':        { bg: 'bg-teal-500/10',   text: 'text-teal-300',   border: 'border-teal-500/20'   },
  'DevOps / Cloud':    { bg: 'bg-blue-500/10',   text: 'text-blue-300',   border: 'border-blue-500/20'   },
  'AR / VR':           { bg: 'bg-rose-500/10',   text: 'text-rose-300',   border: 'border-rose-500/20'   },
  'Open Innovation':   { bg: 'bg-emerald-500/10',text: 'text-emerald-300',border: 'border-emerald-500/20'},
};
const themeColor = (theme) =>
  THEME_COLORS[theme] || { bg: 'bg-white/5', text: 'text-slate-300', border: 'border-white/10' };

const fmtDate = (iso) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

const statusConfig = {
  Completed: { dot: 'bg-slate-500',   badge: 'bg-slate-800 text-slate-400 border-slate-700',     label: 'Completed'   },
  Ongoing:   { dot: 'bg-emerald-400 animate-ping', badge: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30', label: '● Live Now'  },
  Upcoming:  { dot: 'bg-yellow-400',  badge: 'bg-yellow-500/10 text-yellow-300 border-yellow-500/20', label: 'Upcoming'    },
};

// ─── Single hackathon card ─────────────────────────────────────────────────────
const HackCard = ({ h, isStatic }) => {
  const tc = themeColor(h.theme);
  const sc = statusConfig[h.status] || statusConfig['Upcoming'];
  const isLive = h.status === 'Ongoing';
  const isDone = h.status === 'Completed';

  return (
    <div
      className={`group relative flex flex-col rounded-2xl border transition-all duration-300 overflow-hidden
        ${isLive
          ? 'bg-gradient-to-br from-emerald-950/60 to-slate-900 border-emerald-500/30 shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/20'
          : isDone
          ? 'bg-slate-900/30 border-white/5 hover:border-white/10'
          : 'bg-slate-900/50 border-white/5 hover:border-yellow-500/25 hover:shadow-md hover:shadow-yellow-500/5'
        }
        hover:-translate-y-1`}
    >
      {/* Top accent bar */}
      {isLive && (
        <div className="h-0.5 w-full bg-gradient-to-r from-emerald-500 via-green-400 to-emerald-500 opacity-60" />
      )}

      <div className="p-6 flex flex-col flex-1">
        {/* Header row */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <span className={`text-[9px] uppercase font-bold tracking-widest px-2.5 py-1 rounded font-mono border ${tc.bg} ${tc.text} ${tc.border}`}>
            {h.theme}
          </span>
          <span className={`text-[9px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full border font-mono ${sc.badge}`}>
            {sc.label}
          </span>
        </div>

        {/* Title */}
        <h3 className={`font-extrabold uppercase tracking-tight leading-tight mb-2 line-clamp-2
          ${isLive ? 'text-white text-xl' : isDone ? 'text-slate-300 text-lg' : 'text-white text-xl'}`}>
          {h.title}
        </h3>

        {/* Description */}
        <p className="text-slate-400 text-xs leading-relaxed line-clamp-3 mb-4 flex-1">
          {h.description}
        </p>

        {/* Grand Prize */}
        {h.grandPrize && (
          <div className="mb-4 p-2.5 rounded-xl border border-yellow-500/20 bg-yellow-500/5 flex items-center gap-2">
            <span className="text-yellow-400 text-xs">🏆</span>
            <div>
              <span className="block text-[8px] uppercase tracking-wider text-slate-500 font-mono">GRAND PRIZE</span>
              <span className="text-xs font-bold text-yellow-350 font-mono">{h.grandPrize}</span>
            </div>
          </div>
        )}

        {/* Problem statements preview */}
        {h.problemStatements?.length > 0 && (
          <div className="mb-4 space-y-1.5">
            {h.problemStatements.slice(0, 2).map((ps, i) => (
              <div key={i} className="flex items-start gap-1.5">
                <span className={`mt-0.5 text-[10px] ${isLive ? 'text-emerald-400' : 'text-slate-500'}`}>◆</span>
                <span className="text-[10px] text-slate-400 leading-snug line-clamp-1">{ps.title}</span>
              </div>
            ))}
          </div>
        )}

        {/* Sponsors */}
        {h.sponsors?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {h.sponsors.map((s, i) => (
              <span key={i} className="text-[9px] font-mono text-slate-500 px-1.5 py-0.5 rounded bg-white/5 border border-white/5">
                {s}
              </span>
            ))}
          </div>
        )}

        {/* Date / mode row */}
        <div className={`border-t pt-4 mt-auto flex justify-between items-center text-[10px] font-mono
          ${isLive ? 'border-emerald-500/20' : 'border-white/5'}`}>
          <div>
            <div className={`text-[8px] uppercase tracking-wider mb-0.5 ${isLive ? 'text-emerald-500' : 'text-slate-600'}`}>
              {isDone ? 'Held' : isLive ? 'Ends' : 'Starts'}
            </div>
            <div className={`font-bold ${isLive ? 'text-emerald-300' : isDone ? 'text-slate-400' : 'text-yellow-300'}`}>
              {isDone ? fmtDate(h.endDate) : isLive ? fmtDate(h.endDate) : fmtDate(h.startDate)}
            </div>
          </div>
          <div className="text-right">
            <div className="text-[8px] uppercase tracking-wider mb-0.5 text-slate-600">Mode</div>
            <div className="text-slate-300 font-bold">{h.mode}</div>
            {h.location && <div className="text-slate-500 text-[9px]">{h.location}</div>}
          </div>
          <div className="text-right">
            <div className="text-[8px] uppercase tracking-wider mb-0.5 text-slate-600">Team</div>
            <div className="text-slate-300 font-bold">{h.minTeamSize}–{h.maxTeamSize}</div>
          </div>
        </div>

        {/* CTA */}
        {!isDone && (
          <Link
            to={`/hackathons/${h._id}`}
            className={`mt-4 block text-center rounded-xl py-2.5 text-[11px] font-bold transition-all active:scale-[0.98]
              ${isLive
                ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                : 'bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-300 border border-yellow-500/20'
              }`}
          >
            {isLive ? '⚡ Enter Tournament' : '🔔 Register Now'}
          </Link>
        )}
        {isDone && (
          <div className="mt-4 text-center text-[10px] text-slate-600 font-mono py-2">
            TOURNAMENT CONCLUDED
          </div>
        )}
      </div>
    </div>
  );
};

// ─── Main Landing component ───────────────────────────────────────────────────
const Landing = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [hackathons, setHackathons] = useState(STATIC_HACKATHONS);
  const [isFromAPI, setIsFromAPI] = useState(false);
  const [loading, setLoading] = useState(true);

  const [activeTab, setActiveTab] = useState('Ongoing');
  const [search, setSearch] = useState('');
  const [activeOverviewTab, setActiveOverviewTab] = useState('participant');

  // Live prize pool counter
  const [livePrize, setLivePrize] = useState(284250);

  useEffect(() => {
    if (user) { navigate('/dashboard', { replace: true }); return; }

    const fetchHackathons = async () => {
      try {
        const res = await API.get('/hackathons');
        if (res.data.success && res.data.data?.length > 0) {
          setHackathons(res.data.data);
          setIsFromAPI(true);
        }
      } catch {
        // silent — static data already set
      } finally {
        setLoading(false);
      }
    };
    fetchHackathons();
  }, [user, navigate]);

  useEffect(() => {
    const t = setInterval(() => setLivePrize(p => p + Math.floor(Math.random() * 12) + 3), 2800);
    return () => clearInterval(t);
  }, []);

  // Derived lists
  const now = new Date();
  const computeStatus = (h) => {
    if (h.status) return h.status;
    const s = new Date(h.startDate), e = new Date(h.endDate);
    if (now < s) return 'Upcoming';
    if (now >= s && now <= e) return 'Ongoing';
    return 'Completed';
  };

  const enriched = hackathons.map(h => ({ ...h, _status: computeStatus(h) }));

  const tabs = [
    { id: 'all',       label: 'Active Tournaments', count: enriched.filter(h => h._status !== 'Completed').length },
    { id: 'Ongoing',   label: '⚡ Live Now',        count: enriched.filter(h => h._status === 'Ongoing').length },
    { id: 'Upcoming',  label: '🔔 Upcoming',        count: enriched.filter(h => h._status === 'Upcoming').length },
    { id: 'Completed', label: '🏆 Past Events',     count: enriched.filter(h => h._status === 'Completed').length },
  ];

  const filtered = enriched
    .filter(h => (activeTab === 'all' ? h._status !== 'Completed' : h._status === activeTab))
    .filter(h =>
      !search ||
      h.title.toLowerCase().includes(search.toLowerCase()) ||
      h.theme.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      // Live first, then upcoming soonest, then completed latest
      const order = { Ongoing: 0, Upcoming: 1, Completed: 2 };
      if (order[a._status] !== order[b._status]) return order[a._status] - order[b._status];
      return new Date(a.startDate) - new Date(b.startDate);
    });

  const featuredOngoing = enriched.filter(h => h._status === 'Ongoing').slice(0, 3);
  const statsCompleted = enriched.filter(h => h._status === 'Completed').length;
  const statsOngoing   = enriched.filter(h => h._status === 'Ongoing').length;
  const statsUpcoming  = enriched.filter(h => h._status === 'Upcoming').length;

  return (
    <div className="min-h-screen bg-slate-950 text-white relative flex flex-col justify-between overflow-x-hidden">
      {/* Full-bleed Fixed Parallax Background Image */}
      <div 
        className="fixed inset-0 w-full h-full bg-cover bg-center bg-no-repeat opacity-10 pointer-events-none mix-blend-lighten z-0 bg-fixed"
        style={{ backgroundImage: 'url("/hackathon_battlefield.png")' }}
      />
      {/* Dynamic scanlines & cyber grid overlay across the whole page height */}
      <div className="fixed inset-0 w-full h-full bg-[linear-gradient(rgba(18,24,38,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(18,24,38,0.1)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none z-0" />
      <div className="fixed inset-0 w-full h-full bg-[radial-gradient(circle_at_center,transparent_40%,#020617_95%)] pointer-events-none z-0" />

      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[700px] bg-gradient-to-b from-indigo-500/8 via-purple-500/4 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute top-60 right-0 w-96 h-96 bg-emerald-500/5 blur-3xl pointer-events-none" />

      <div>
        <Header />

        <main className="max-w-7xl mx-auto px-6 py-16 relative">

          {/* ── Hero ───────────────────────────────────────────────── */}
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-6 mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold uppercase tracking-wider font-mono">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
              Running Since 2024 · {enriched.length} Tournaments Hosted
            </div>

            <h1 className="text-6xl lg:text-8xl font-black leading-none tracking-tight uppercase">
              WE ARE <br />
              <span className="bg-gradient-to-r from-emerald-400 via-green-400 to-emerald-500 bg-clip-text text-transparent">
                BATTLEFIELD
              </span>
            </h1>
            <p className="text-slate-400 text-lg max-w-3xl leading-relaxed">
              Two years of elite developer tournaments. Assemble your squad, compete in AI, security, FinTech, and more — and leave your mark on the leaderboard.
            </p>

            {/* Stats bar */}
            <div className="flex flex-wrap justify-center gap-6 pt-4">
              {[
                { label: 'Tournaments Held', value: statsCompleted, color: 'text-slate-300' },
                { label: 'Live Right Now',   value: statsOngoing,   color: 'text-emerald-400' },
                { label: 'Coming Soon',      value: statsUpcoming,  color: 'text-yellow-400'  },
                { label: 'Prize Pool ($)',   value: `${livePrize.toLocaleString()}+`, color: 'text-indigo-300' },
              ].map(s => (
                <div key={s.label} className="text-center px-6 py-3 rounded-2xl bg-white/5 border border-white/5">
                  <div className={`text-2xl font-black font-mono ${s.color}`}>{s.value}</div>
                  <div className="text-[10px] uppercase tracking-widest text-slate-500 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Featured Live Tournaments ────────────────────────── */}
          {featuredOngoing.length > 0 && (
            <section className="mb-20">
              <div className="flex items-center gap-3 mb-6">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                <h2 className="text-sm font-bold uppercase tracking-widest text-emerald-400 font-mono">
                  LIVE TOURNAMENTS — REGISTER NOW
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {featuredOngoing.map(h => (
                  <HackCard key={h._id} h={{ ...h, status: h._status }} isStatic={!isFromAPI} />
                ))}
              </div>
            </section>
          )}

          {/* ── Hero CTA buttons ─────────────────────────────────── */}
          <div className="flex flex-wrap justify-center gap-4 mb-20">
            <Link to="/hackathons" className="rounded-xl bg-emerald-500 hover:bg-emerald-400 px-8 py-4 text-sm font-bold text-slate-950 shadow-xl shadow-emerald-500/10 transition-all hover:-translate-y-0.5 active:scale-[0.98]">
              Explore Full Arena
            </Link>
            <Link to="/signup" className="rounded-xl bg-slate-900 border border-white/10 hover:bg-slate-800 px-8 py-4 text-sm font-bold text-slate-200 transition-all hover:-translate-y-0.5">
              Create Account →
            </Link>
          </div>

          {/* ── Tournament Browser ───────────────────────────────── */}
          <section className="mb-24">
            <div className="text-center mb-10">
              <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-400 font-mono">ARENA ARCHIVES</span>
              <h2 className="text-3xl font-black uppercase text-white mt-2">ALL TOURNAMENTS</h2>
              <p className="text-slate-400 text-sm mt-2">
                Every hackathon ever hosted on Battlefield — past, present, and future.
                {!isFromAPI && (
                  <span className="ml-2 text-yellow-400 text-xs font-mono">[OFFLINE MODE — showing cached data]</span>
                )}
              </p>
            </div>

            {/* Tab + Search bar */}
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-8">
              <div className="flex flex-wrap gap-2">
                {tabs.map(t => (
                  <button
                    key={t.id}
                    onClick={() => setActiveTab(t.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all border
                      ${activeTab === t.id
                        ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-lg shadow-emerald-500/10'
                        : 'bg-slate-900/40 text-slate-400 border-white/5 hover:border-white/15 hover:text-slate-200'
                      }`}
                  >
                    {t.label}
                    <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-mono
                      ${activeTab === t.id ? 'bg-slate-950/30 text-slate-950' : 'bg-white/5 text-slate-500'}`}>
                      {t.count}
                    </span>
                  </button>
                ))}
              </div>

              <input
                type="text"
                placeholder="Search by title or theme…"
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="bg-slate-900/60 border border-white/10 rounded-xl px-4 py-2 text-xs text-slate-300 placeholder-slate-600 focus:outline-none focus:border-emerald-500/40 w-full sm:w-64 font-mono"
              />
            </div>

            {/* Cards grid */}
            {loading ? (
              <div className="flex justify-center py-20">
                <div className="h-10 w-10 animate-spin rounded-full border-t-2 border-emerald-500" />
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-20 border border-dashed border-white/5 rounded-3xl">
                <p className="text-slate-500 font-mono">No tournaments found for this filter.</p>
              </div>
            ) : (
              <>
                {/* Group by status when showing all */}
                {activeTab === 'all' ? (
                  ['Ongoing', 'Upcoming'].map(status => {
                    const group = filtered.filter(h => h._status === status);
                    if (!group.length) return null;
                    const labels = { Ongoing: '⚡ Live Now', Upcoming: '🔔 Upcoming', Completed: '🏆 Past Events' };
                    return (
                      <div key={status} className="mb-12">
                        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-5 font-mono border-b border-white/5 pb-3">
                          {labels[status]} <span className="text-slate-600">({group.length})</span>
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                          {group.map(h => (
                            <HackCard key={h._id} h={{ ...h, status: h._status }} isStatic={!isFromAPI} />
                          ))}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                    {filtered.map(h => (
                      <HackCard key={h._id} h={{ ...h, status: h._status }} isStatic={!isFromAPI} />
                    ))}
                  </div>
                )}
              </>
            )}
          </section>

          {/* ── Platform OS Section ─────────────────────────────── */}
          <section className="border-t border-white/5 pt-20 mb-12">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-400 font-mono">CLASSIFICATION DIRECTORY</span>
              <h2 className="text-3xl font-black uppercase text-white mt-2">THE ARENA OPERATING SYSTEM</h2>
              <p className="text-slate-400 text-sm mt-3 font-light">
                An all-in-one tournament platform configured for every role. Click to view custom terminals.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-4 mb-10">
              {[
                { id: 'participant', name: 'Participant (Hacker)', icon: '💻' },
                { id: 'organizer',   name: 'Organizer (Host)',     icon: '🛡️' },
                { id: 'judge',       name: 'Judge (Reviewer)',     icon: '⚖️' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveOverviewTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-3.5 rounded-xl border text-xs font-bold transition-all duration-300
                    ${activeOverviewTab === tab.id
                      ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-lg shadow-emerald-500/10 scale-[1.03]'
                      : 'bg-slate-900/40 text-slate-300 border-white/5 hover:border-white/15'
                    }`}
                >
                  <span>{tab.icon}</span><span>{tab.name}</span>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-slate-900/10 border border-white/5 rounded-3xl p-8 backdrop-blur-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 blur-3xl pointer-events-none" />

              <div className="space-y-5">
                {activeOverviewTab === 'participant' && (
                  <>
                    <div className="inline-flex px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-[10px] font-bold font-mono uppercase tracking-widest">
                      SYSTEM_CLASSIFICATION // PARTICIPANT
                    </div>
                    <h3 className="text-2xl font-bold text-white">BUILD SQUADS & SUBMIT SOLUTIONS</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      Hone your skills in high-fidelity developer tournaments. Assemble your squad using secure 6-character decrypt keys and submit repository URLs for instant evaluation.
                    </p>
                    <ul className="space-y-2 text-xs text-slate-300 font-mono">
                      <li className="flex items-center gap-2"><span className="text-emerald-400">✔</span> Register or join squads with unique decrypt keys</li>
                      <li className="flex items-center gap-2"><span className="text-emerald-400">✔</span> Track milestones and coordinate with teammates</li>
                      <li className="flex items-center gap-2"><span className="text-emerald-400">✔</span> Securely submit project details and GitHub links</li>
                    </ul>
                  </>
                )}
                {activeOverviewTab === 'organizer' && (
                  <>
                    <div className="inline-flex px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-[10px] font-bold font-mono uppercase tracking-widest">
                      SYSTEM_CLASSIFICATION // ORGANIZER
                    </div>
                    <h3 className="text-2xl font-bold text-white">MANAGE THE TOURNAMENT ARENA</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      Host elite hackathons with custom parameters — team limits, deadlines, judging criteria, and venues. Approve squads and control registration in real-time.
                    </p>
                    <ul className="space-y-2 text-xs text-slate-300 font-mono">
                      <li className="flex items-center gap-2"><span className="text-emerald-400">✔</span> Launch and modify hackathon rules and dates</li>
                      <li className="flex items-center gap-2"><span className="text-emerald-400">✔</span> Approve / reject registered hacker squads</li>
                      <li className="flex items-center gap-2"><span className="text-emerald-400">✔</span> Assign expert judges and monitor scoring</li>
                    </ul>
                  </>
                )}
                {activeOverviewTab === 'judge' && (
                  <>
                    <div className="inline-flex px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-[10px] font-bold font-mono uppercase tracking-widest">
                      SYSTEM_CLASSIFICATION // JUDGE
                    </div>
                    <h3 className="text-2xl font-bold text-white">EVALUATE AND ASSIGN RATINGS</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      Access the interactive judging dashboard. Review deliverables and grade submissions across custom parameters like Innovation, UI/UX, Scalability, and Presentation.
                    </p>
                    <ul className="space-y-2 text-xs text-slate-300 font-mono">
                      <li className="flex items-center gap-2"><span className="text-emerald-400">✔</span> Review project repositories and demo links</li>
                      <li className="flex items-center gap-2"><span className="text-emerald-400">✔</span> Use precision sliders to score each criterion</li>
                      <li className="flex items-center gap-2"><span className="text-emerald-400">✔</span> View live leaderboard updates as you submit ratings</li>
                    </ul>
                  </>
                )}
              </div>

              {/* Terminal preview */}
              <div className="rounded-2xl border border-white/10 bg-slate-950/80 p-6 flex flex-col font-mono text-[11px] min-h-[220px] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-2xl pointer-events-none" />
                {activeOverviewTab === 'participant' && (
                  <div className="space-y-3">
                    <div className="flex justify-between items-center border-b border-white/5 pb-2">
                      <span className="text-emerald-400 font-bold">ALPHA_SQUAD // DECRYPTED</span>
                      <span className="text-[9px] bg-emerald-500/20 text-emerald-400 px-1 py-0.5 rounded">3/4 MEMBERS</span>
                    </div>
                    {[['Alice (Leader)', 'READY'], ['Bob (Hacker)', 'READY'], ['Charlie (Hacker)', 'PENDING_APPROVAL']].map(([name, status]) => (
                      <div key={name} className="flex justify-between items-center bg-white/5 p-2 rounded">
                        <span>{name}</span>
                        <span className={status === 'READY' ? 'text-emerald-400' : 'text-slate-500'}>{status}</span>
                      </div>
                    ))}
                    <div className="p-2 border border-dashed border-emerald-500/20 bg-emerald-500/5 text-center text-emerald-300 rounded text-[10px]">
                      INVITE_KEY: <span className="font-extrabold select-all tracking-wider bg-slate-900 px-1 py-0.5 rounded text-white ml-1">F17D9A</span>
                    </div>
                  </div>
                )}
                {activeOverviewTab === 'organizer' && (
                  <div className="space-y-3">
                    <div className="flex justify-between items-center border-b border-white/5 pb-2">
                      <span className="text-emerald-400 font-bold">ORGANIZER CONSOLE</span>
                      <span className="text-[9px] bg-yellow-500/20 text-yellow-400 px-1 py-0.5 rounded">ACTION_REQUIRED</span>
                    </div>
                    <div className="flex justify-between items-center bg-white/5 p-2 rounded border border-white/5">
                      <div>
                        <span className="block font-bold">SQUAD: ByteStorm</span>
                        <span className="text-[9px] text-slate-400">Mega Hackathon 2026</span>
                      </div>
                      <div className="flex gap-1.5">
                        <button className="px-2 py-1 bg-emerald-500 text-slate-950 rounded font-bold text-[9px]">APPROVE</button>
                        <button className="px-2 py-1 bg-red-950 text-red-400 border border-red-900 rounded font-bold text-[9px]">REJECT</button>
                      </div>
                    </div>
                    <div className="flex justify-between text-[10px] text-slate-500">
                      <span>REGISTRATIONS: OPEN</span>
                      <span>TOTAL_TEAMS: 27</span>
                    </div>
                  </div>
                )}
                {activeOverviewTab === 'judge' && (
                  <div className="space-y-3">
                    <div className="flex justify-between items-center border-b border-white/5 pb-2">
                      <span className="text-emerald-400 font-bold">JUDGING TERM // ALPHA_SQUAD</span>
                      <span className="text-slate-500 text-[9px]">CRITERIA_VERIFICATION</span>
                    </div>
                    {[['INNOVATION', 80], ['UI / UX DESIGN', 90], ['SCALABILITY', 70]].map(([label, pct]) => (
                      <div key={label}>
                        <div className="flex justify-between mb-1">
                          <span>{label}:</span>
                          <span className="text-emerald-400 font-bold">{pct / 10} / 10</span>
                        </div>
                        <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    ))}
                    <div className="text-[9px] text-slate-500 text-center animate-pulse pt-1">[SUBMIT_GRADE] // LIVE_UPDATING_LEADERBOARD</div>
                  </div>
                )}
              </div>
            </div>
          </section>
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default Landing;
