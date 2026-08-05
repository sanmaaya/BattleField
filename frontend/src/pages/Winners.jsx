import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import API from '../services/api';
import { STATIC_HACKATHONS } from '../services/staticData';

// Realistic mock winners matching completed tournaments
const MOCK_WINNERS = {
  'Genesis Hack 2024': {
    teamName: 'ByteForce',
    members: ['Alice Zhao', 'Bob Nguyen'],
    projectName: 'EcoTrack IoT',
    projectDescription: 'A unified real-time dashboard tracking IoT sensor carbon outputs across localized grid zones.',
    githubUrl: 'https://github.com/example/ecotrack',
    liveDemoUrl: 'https://ecotrack.vercel.app'
  },
  'AI Spring Sprint 2024': {
    teamName: 'Neural Knights',
    members: ['Charlie Rao', 'Diana Müller', 'Evan Park'],
    projectName: 'FakeScope NLP',
    projectDescription: 'A high-speed fake news detection pipeline using a custom fine-tuned BERT transformer classifier.',
    githubUrl: 'https://github.com/example/fakescope',
    liveDemoUrl: 'https://fakescope.vercel.app'
  },
  'FinTech Forge 2024': {
    teamName: 'PayShield',
    members: ['Siddharth Mehta', 'Aisha Patel'],
    projectName: 'UPI Guard',
    projectDescription: 'Real-time anomaly detection modeling designed to mitigate fraudulent UPI transactions.',
    githubUrl: 'https://github.com/example/upiguard',
    liveDemoUrl: 'https://upiguard.in'
  },
  'GreenCode Earth Hack 2024': {
    teamName: 'SolarFlows',
    members: ['Liam O\'Connor', 'Mikael Sundstrom'],
    projectName: 'GridBalance',
    projectDescription: 'Dynamic routing algorithmic framework balancing peak community solar power load distribution.',
    githubUrl: 'https://github.com/example/gridbalance',
    liveDemoUrl: 'https://gridbalance.net'
  },
  'Cyber Siege 2024': {
    teamName: 'GhostSec',
    members: ['Max Black', 'Zero Cool', 'Acid Burn'],
    projectName: 'VaultPatrol',
    projectDescription: 'Zero-trust authorization layer protecting REST APIs against rate limiting and privilege escalation.',
    githubUrl: 'https://github.com/example/vaultpatrol',
    liveDemoUrl: 'https://vaultpatrol.dev'
  },
  'HealthByte Summit 2024': {
    teamName: 'MedPulse',
    members: ['Yuki Tanaka', 'Priya Sen'],
    projectName: 'DocConnect AI',
    projectDescription: 'Automated clinical documentation synthesizer leveraging localized low-latency LLMs.',
    githubUrl: 'https://github.com/example/docconnect',
    liveDemoUrl: 'https://docconnect.ai'
  },
  'EdTech Breakthrough 2024': {
    teamName: 'PixelAcademy',
    members: ['Ethan Vance', 'Olivia Wilde'],
    projectName: 'QuestClass',
    projectDescription: 'A gamified adaptive learning canvas optimizing homework and quiz schedules for students.',
    githubUrl: 'https://github.com/example/questclass',
    liveDemoUrl: 'https://questclass.edu'
  },
  'Web3 Genesis Bowl 2024': {
    teamName: 'DecentraBuild',
    members: ['Nakamoto Dev', 'Solana Dev'],
    projectName: 'VoteSafe DAO',
    projectDescription: 'Cryptographically verifiable, zero-knowledge ballot box for transparent decentralized voting.',
    githubUrl: 'https://github.com/example/votesafe',
    liveDemoUrl: 'https://votesafe.io'
  },
  'RoboWars Autumn 2024': {
    teamName: 'SwarmTech',
    members: ['Alex Chen', 'Vikram Rao'],
    projectName: 'RescueBot OS',
    projectDescription: 'Autonomous navigation core coordinate system for search-and-rescue indoor robot swarms.',
    githubUrl: 'https://github.com/example/rescuebot',
    liveDemoUrl: 'https://swarmtech.org'
  },
  'Year-End Code Clash 2024': {
    teamName: 'Ultimate Agents',
    members: ['Agent Smith', 'Trinity Code', 'Neo Hacker'],
    projectName: 'Battlefield SDK',
    projectDescription: 'Comprehensive software development kit automating authentication pipelines and token distribution.',
    githubUrl: 'https://github.com/example/battlefield-sdk',
    liveDemoUrl: 'https://battlefield-sdk.dev'
  },
  'New Horizons Hack 2025': {
    teamName: 'Zenith Labs',
    members: ['Chloe Chen', 'Lucas Wright'],
    projectName: 'SpendSphere',
    projectDescription: 'AI-driven dynamic personal budget ledger mapping out smart automated savings targets.',
    githubUrl: 'https://github.com/example/spendsphere',
    liveDemoUrl: 'https://spendsphere.app'
  },
  'AgriHack Spring 2025': {
    teamName: 'HarvestAI',
    members: ['Ramesh Patil', 'Sita Devi'],
    projectName: 'LeafScan',
    projectDescription: 'Mobile computer-vision app diagnosing crop leaf blight and offering targeted chemical treatments.',
    githubUrl: 'https://github.com/example/leafscan',
    liveDemoUrl: 'https://leafscan.agri'
  },
  'QuantumLeap Hackfest 2025': {
    teamName: 'Qubits Assemble',
    members: ['Dr. Quantum', 'Quantum Hacker'],
    projectName: 'CircuitOptimizer',
    projectDescription: 'A variational quantum algorithm solver mapping circuit configurations to minimum error rates.',
    githubUrl: 'https://github.com/example/circuitopt',
    liveDemoUrl: 'https://circuitopt.com'
  },
  'Space & Satellite Hack 2025': {
    teamName: 'CosmosTrack',
    members: ['Neil Armstrong', 'Buzz Aldrin'],
    projectName: 'OrbitSweep',
    projectDescription: 'Satellite orbital trajectory monitoring system plotting debris paths and near-miss warnings.',
    githubUrl: 'https://github.com/example/orbitsweep',
    liveDemoUrl: 'https://orbitsweep.space'
  },
  'Mobile Mayhem 2025': {
    teamName: 'NativeFlow',
    members: ['Steve Jobs', 'Wozniak Dev'],
    projectName: 'FitCore',
    projectDescription: 'Offline-first hybrid mobile coordinate dashboard sync engine with background telemetry.',
    githubUrl: 'https://github.com/example/fitcore',
    liveDemoUrl: 'https://fitcore.dev'
  }
};

const Winners = () => {
  const [winnersList, setWinnersList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedYear, setSelectedYear] = useState('All');

  useEffect(() => {
    const loadWinners = async () => {
      setLoading(true);
      try {
        // Query the database for completed events
        const res = await API.get('/hackathons?status=Completed');
        if (res.data.success && res.data.data.length > 0) {
          // If we have database records, map them with winner data
          const mapped = res.data.data.map(h => {
            const mock = MOCK_WINNERS[h.title] || {
              teamName: 'Championship Squad',
              members: ['Elite Battlefield Hackers'],
              projectName: 'Next-Gen Platform Core',
              projectDescription: h.description,
              githubUrl: 'https://github.com/sanmaaya/BattleField',
              liveDemoUrl: 'https://localhost:5173'
            };
            return {
              id: h._id,
              title: h.title,
              theme: h.theme,
              grandPrize: h.grandPrize || '$5,000 USD Equivalent',
              endDate: h.endDate,
              mode: h.mode,
              location: h.location,
              winner: mock
            };
          });
          setWinnersList(mapped);
        } else {
          loadStaticFallback();
        }
      } catch (err) {
        console.warn('API error fetching completed hackathons, falling back to static data');
        loadStaticFallback();
      } finally {
        setLoading(false);
      }
    };

    const loadStaticFallback = () => {
      const completedStatic = STATIC_HACKATHONS.filter(h => h.status === 'Completed' || new Date(h.endDate) < new Date());
      const mapped = completedStatic.map(h => {
        const mock = MOCK_WINNERS[h.title] || {
          teamName: 'Championship Squad',
          members: ['Elite Battlefield Hackers'],
          projectName: 'Next-Gen Platform Core',
          projectDescription: h.description,
          githubUrl: 'https://github.com/sanmaaya/BattleField',
          liveDemoUrl: 'https://localhost:5173'
        };
        return {
          id: h._id,
          title: h.title,
          theme: h.theme,
          grandPrize: h.grandPrize || '$5,000 USD Equivalent',
          endDate: h.endDate,
          mode: h.mode,
          location: h.location,
          winner: mock
        };
      });
      setWinnersList(mapped);
    };

    loadWinners();
  }, []);

  const years = ['All', '2025', '2024'];

  const filteredWinners = winnersList.filter(w => {
    if (selectedYear === 'All') return true;
    const year = new Date(w.endDate).getFullYear().toString();
    return year === selectedYear;
  }).sort((a, b) => new Date(b.endDate) - new Date(a.endDate)); // Newest victories first

  return (
    <div className="min-h-screen bg-slate-950 text-white relative flex flex-col justify-between overflow-x-hidden">
      {/* Visual Parallax Background Image */}
      <div 
        className="fixed inset-0 w-full h-full bg-cover bg-center bg-no-repeat opacity-5 pointer-events-none mix-blend-lighten z-0 bg-fixed"
        style={{ backgroundImage: 'url("/hackathon_battlefield.png")' }}
      />
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-indigo-500/5 to-transparent pointer-events-none z-0" />

      <div className="z-10 relative flex-grow">
        <Header />

        <main className="max-w-7xl mx-auto px-6 py-12">
          {/* Page Title Header */}
          <div className="border-b border-white/10 pb-6 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[9px] font-mono uppercase tracking-wider mb-2">
                🏆 CHAMPION ACCLAIMS
              </span>
              <h1 className="text-4xl font-extrabold tracking-tight text-white mt-1">Hall of Fame</h1>
              <p className="text-sm text-slate-400 mt-2 max-w-2xl leading-relaxed font-sans">
                Celebrating the outstanding teams, developers, and projects that conquered the Battlefield arenas and claimed the grand prizes.
              </p>
            </div>

            {/* Year Filters */}
            <div className="flex gap-2">
              {years.map(y => (
                <button
                  key={y}
                  onClick={() => setSelectedYear(y)}
                  className={`px-4 py-1.5 rounded-xl text-xs font-bold font-mono transition-all border
                    ${selectedYear === y
                      ? 'bg-yellow-500 text-slate-950 border-yellow-400 shadow-lg shadow-yellow-500/10'
                      : 'bg-slate-900/40 text-slate-400 border-white/5 hover:border-white/10 hover:text-slate-200'
                    }`}
                >
                  {y}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="h-12 w-12 animate-spin rounded-full border-t-2 border-yellow-500" />
            </div>
          ) : filteredWinners.length === 0 ? (
            <div className="text-center py-20 border border-dashed border-white/15 rounded-3xl bg-slate-900/10 font-mono">
              <p className="text-slate-500">NO CHAMPIONS FOUND FOR THE SELECTED TIMELINE</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredWinners.map(w => (
                <div 
                  key={w.id}
                  className="group relative rounded-2xl border border-amber-500/15 bg-slate-900/60 p-6 flex flex-col justify-between transition-all duration-300 hover:scale-[1.01] hover:border-amber-500/30 hover:shadow-[0_10px_30px_rgba(245,158,11,0.05)] relative overflow-hidden"
                >
                  {/* Decorative neon top border block */}
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-amber-500/40 to-transparent pointer-events-none" />

                  <div>
                    {/* Header: Event details */}
                    <div className="flex justify-between items-start gap-3 mb-4">
                      <div>
                        <span className="text-[10px] font-semibold text-amber-400 font-mono uppercase tracking-wider">
                          {new Date(w.endDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })} | {w.theme}
                        </span>
                        <h3 className="text-xl font-bold uppercase text-white mt-1 leading-tight font-sans">
                          {w.title}
                        </h3>
                      </div>
                      <span className="text-[10px] font-bold text-slate-400 bg-white/5 border border-white/10 px-2 py-0.5 rounded font-mono uppercase">
                        Concluded
                      </span>
                    </div>

                    {/* Prize detail */}
                    <div className="mb-6 p-3 rounded-xl border border-amber-500/20 bg-amber-500/5 flex items-center gap-3">
                      <span className="text-amber-400 text-lg">🏆</span>
                      <div>
                        <span className="block text-[8px] uppercase tracking-wider text-slate-400 font-mono">GRAND PRIZE POOL</span>
                        <span className="text-sm font-extrabold text-amber-300 font-mono leading-none">{w.grandPrize}</span>
                      </div>
                    </div>

                    {/* Champion Squad dossier card */}
                    <div className="space-y-4">
                      {/* Team Section */}
                      <div>
                        <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 font-mono">🏆 Winning Team</span>
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="text-lg font-black text-white uppercase tracking-wide font-mono">
                            {w.winner.teamName}
                          </h4>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {w.winner.members.map((m, i) => (
                            <span key={i} className="text-[10px] font-medium text-slate-300 bg-white/5 border border-white/10 px-2.5 py-0.5 rounded-full">
                              {m}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Project Section */}
                      <div className="pt-3 border-t border-white/5 space-y-2">
                        <div>
                          <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono font-bold">🚀 Winning Submission</span>
                          <h5 className="text-sm font-bold uppercase text-white mt-1 font-mono">
                            {w.winner.projectName}
                          </h5>
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed font-sans font-light">
                          {w.winner.projectDescription}
                        </p>

                        {/* Project Links */}
                        <div className="flex gap-4 pt-2">
                          {w.winner.githubUrl && (
                            <a 
                              href={w.winner.githubUrl} 
                              target="_blank" 
                              rel="noreferrer" 
                              className="inline-flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 font-bold tracking-wide font-mono"
                            >
                              <span>📁</span> Source Code
                            </a>
                          )}
                          {w.winner.liveDemoUrl && (
                            <a 
                              href={w.winner.liveDemoUrl} 
                              target="_blank" 
                              rel="noreferrer" 
                              className="inline-flex items-center gap-1.5 text-xs text-emerald-400 hover:text-emerald-300 font-bold tracking-wide font-mono"
                            >
                              <span>⚡</span> Live Demo
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card bottom info */}
                  <div className="mt-6 border-t border-white/5 pt-4 flex justify-between items-center text-[10px] font-mono text-slate-500">
                    <div>
                      <span>FORMAT: </span>
                      <span className="text-slate-400 font-bold uppercase">{w.mode}</span>
                    </div>
                    {w.location && (
                      <div className="text-right">
                        <span>VENUE: </span>
                        <span className="text-slate-400 font-bold uppercase">{w.location}</span>
                      </div>
                    )}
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

export default Winners;
