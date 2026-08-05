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
          <div className="border-b border-white/5 pb-6 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-[10px] font-bold text-yellow-400 font-mono uppercase tracking-widest">// ARCHIVE_HALL_OF_FAME</span>
              <h1 className="text-4xl font-black uppercase tracking-tight text-white mt-2">Legendary Champions</h1>
              <p className="text-xs text-slate-400 font-mono uppercase tracking-widest mt-1">
                // Tracking victorious code bases and squads since Genesis 2024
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
                  className="group relative rounded-2xl border border-white/10 bg-slate-900/20 hover:bg-slate-900/30 p-6 flex flex-col justify-between transition-all duration-300 hover:scale-[1.01] hover:border-yellow-500/25"
                >
                  {/* Decorative neon top border block */}
                  <div className="absolute top-0 left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-yellow-500/40 to-transparent pointer-events-none" />

                  <div>
                    {/* Header: Event details */}
                    <div className="flex justify-between items-start gap-2 mb-4">
                      <div>
                        <span className="text-[9px] font-bold text-slate-500 font-mono uppercase tracking-widest">
                          {new Date(w.endDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })} // {w.theme}
                        </span>
                        <h3 className="text-lg font-black uppercase text-slate-200 mt-0.5 font-sans tracking-wide">
                          {w.title}
                        </h3>
                      </div>
                      <span className="text-[10px] font-bold text-yellow-400 bg-yellow-500/10 border border-yellow-500/20 px-2 py-0.5 rounded font-mono uppercase">
                        Concluded
                      </span>
                    </div>

                    {/* Prize detail */}
                    <div className="mb-5 p-3 rounded-xl border border-yellow-500/20 bg-yellow-500/5 flex items-center gap-2">
                      <span className="text-yellow-400 text-xs">🏆</span>
                      <div>
                        <span className="block text-[8px] uppercase tracking-wider text-slate-500 font-mono">GRAND PRIZE DISTRIBUTED</span>
                        <span className="text-xs font-bold text-yellow-350 font-mono leading-none">{w.grandPrize}</span>
                      </div>
                    </div>

                    {/* Champion Squad dossier card */}
                    <div className="rounded-xl border border-white/10 bg-slate-950/60 p-4 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-500/5 blur-2xl pointer-events-none" />
                      
                      <div className="flex justify-between items-center border-b border-white/5 pb-2 mb-3">
                        <span className="text-[8px] font-mono text-yellow-400 uppercase tracking-widest">🥇 CHAMPION SQUAD</span>
                        <span className="text-[9px] text-slate-500 font-mono uppercase">ID: #{w.id.slice(-6)}</span>
                      </div>

                      <h4 className="text-md font-bold uppercase text-white font-mono leading-tight tracking-wide mb-1 flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-yellow-500" />
                        {w.winner.teamName}
                      </h4>

                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {w.winner.members.map((m, i) => (
                          <span key={i} className="text-[9px] font-mono text-slate-400 bg-white/5 border border-white/10 px-2 py-0.5 rounded">
                            {m}
                          </span>
                        ))}
                      </div>

                      {/* Project info */}
                      <div className="space-y-1.5 border-t border-white/5 pt-3 font-mono text-xs">
                        <div className="flex justify-between">
                          <span className="text-slate-500 text-[9px] uppercase">PROJECT</span>
                          <span className="text-slate-200 font-bold uppercase">{w.winner.projectName}</span>
                        </div>
                        <p className="text-[10px] text-slate-400 leading-relaxed font-sans font-light mt-1">
                          {w.winner.projectDescription}
                        </p>

                        {/* Project Links */}
                        <div className="flex gap-3 pt-2 text-[10px] uppercase font-bold text-slate-500">
                          {w.winner.githubUrl && (
                            <a 
                              href={w.winner.githubUrl} 
                              target="_blank" 
                              rel="noreferrer" 
                              className="text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1.5 normal-case font-mono"
                            >
                              <span>📁</span> repository
                            </a>
                          )}
                          {w.winner.liveDemoUrl && (
                            <a 
                              href={w.winner.liveDemoUrl} 
                              target="_blank" 
                              rel="noreferrer" 
                              className="text-emerald-400 hover:text-emerald-300 transition-colors flex items-center gap-1.5 normal-case font-mono"
                            >
                              <span>⚡</span> live_demo
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card bottom info */}
                  <div className="mt-4 border-t border-white/5 pt-3.5 flex justify-between items-center text-[10px] font-mono text-slate-500">
                    <div>
                      <span>FORMAT: </span>
                      <span className="text-slate-350 font-bold uppercase">{w.mode}</span>
                    </div>
                    {w.location && (
                      <div className="text-right">
                        <span>VENUE: </span>
                        <span className="text-slate-350 font-bold uppercase">{w.location}</span>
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
