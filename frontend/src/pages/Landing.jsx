import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Landing = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [hackathons, setHackathons] = useState([]);
  const [loading, setLoading] = useState(true);

  // Live simulation states
  const [livePrize, setLivePrize] = useState(84250);
  const [simulatedScore, setSimulatedScore] = useState(1945);
  const [activeOverviewTab, setActiveOverviewTab] = useState('participant'); // 'participant' | 'organizer' | 'judge'

  useEffect(() => {
    if (user) {
      navigate('/dashboard', { replace: true });
      return;
    }

    const fetchHackathons = async () => {
      try {
        const res = await API.get('/hackathons');
        if (res.data.success) {
          // Take the top 3 featured hackathons
          setHackathons(res.data.data.slice(0, 3));
        }
      } catch (err) {
        console.error('Error fetching landing page hackathons:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchHackathons();
  }, [user, navigate]);

  // Live updates simulator
  useEffect(() => {
    const prizeTimer = setInterval(() => {
      setLivePrize(prev => prev + Math.floor(Math.random() * 8) + 2);
    }, 2800);

    const scoreTimer = setInterval(() => {
      setSimulatedScore(prev => prev + Math.floor(Math.random() * 10) - 4);
    }, 2000);

    return () => {
      clearInterval(prizeTimer);
      clearInterval(scoreTimer);
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white cyber-bg grid-bg relative flex flex-col justify-between">
      <div>
        {/* Background radial overlays */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-gradient-to-b from-indigo-500/10 via-purple-500/5 to-transparent blur-3xl pointer-events-none"></div>

        {/* Global Header */}
        <Header />

        {/* Hero Section */}
        <main className="max-w-7xl mx-auto px-6 py-20 relative">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-8 mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold uppercase tracking-wider font-mono">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span>
              ● The Ultimate Developer Tournament Arena
            </div>
            
            <h1 className="text-6xl lg:text-8xl font-black leading-none tracking-tight uppercase">
              WE ARE <br />
              <span className="bg-gradient-to-r from-emerald-400 via-green-400 to-emerald-500 bg-clip-text text-transparent neon-text-purple">
                BATTLEFIELD
              </span>
            </h1>

            <p className="text-slate-450 text-lg lg:text-xl max-w-3xl leading-relaxed mx-auto">
              Assemble your squad, build production-grade AI agents or web pipelines, and compete in active tournaments. Track your team pass in real-time.
            </p>
          </div>

          {/* Active Tournaments Grid */}
          <div className="w-full text-left">
            {loading ? (
              <div className="flex justify-center py-16">
                <div className="h-12 w-12 animate-spin rounded-full border-t-2 border-emerald-500"></div>
              </div>
            ) : hackathons.length === 0 ? (
              <div className="text-center py-16 border border-dashed border-white/5 rounded-3xl bg-white/5">
                <p className="text-slate-500">No active tournaments listed. Check back soon!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {hackathons.map((hackathon, idx) => {
                  const isFeatured = idx === 0;
                  return (
                    <div
                      key={hackathon._id}
                      className={`rounded-[32px] p-10 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1.5 ${
                        isFeatured
                          ? 'bg-indigo-950/80 text-white shadow-2xl shadow-indigo-500/10 border border-indigo-500/30'
                          : 'bg-slate-900/40 border border-white/5 hover:border-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/5'
                      }`}
                    >
                      <div>
                        {/* Header */}
                        <div className="flex justify-between items-start mb-8">
                          <span className={`text-[10px] uppercase font-bold tracking-widest px-3 py-1.5 rounded font-mono border ${
                            isFeatured
                              ? 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20'
                              : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                          }`}>
                            {hackathon.theme}
                          </span>
                          <span className={`text-xs font-mono capitalize ${
                            isFeatured ? 'text-indigo-300' : 'text-slate-500'
                          }`}>
                            {hackathon.mode}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="text-3xl font-extrabold uppercase line-clamp-1 mb-4 tracking-tight">
                          {hackathon.title}
                        </h3>
                        <p className={`text-sm line-clamp-4 mb-10 leading-relaxed ${
                          isFeatured ? 'text-slate-300' : 'text-slate-400'
                        }`}>
                          {hackathon.description}
                        </p>
                      </div>

                      {/* Detail Footer */}
                      <div className={`pt-8 border-t ${
                        isFeatured ? 'border-indigo-500/20' : 'border-white/5'
                      }`}>
                        <div className="flex justify-between items-center text-xs font-mono mb-6">
                          <div>
                            <span className={`block text-[9px] uppercase tracking-wider mb-1 ${
                              isFeatured ? 'text-indigo-400' : 'text-slate-500'
                            }`}>LIMIT</span>
                            <span className="font-extrabold text-sm">{hackathon.minTeamSize}-{hackathon.maxTeamSize} Members</span>
                          </div>
                          <div className="text-right">
                            <span className={`block text-[9px] uppercase tracking-wider mb-1 ${
                              isFeatured ? 'text-indigo-400' : 'text-slate-500'
                            }`}>STATUS</span>
                            <span className={`font-extrabold text-sm ${
                              isFeatured ? 'text-indigo-300' : 'text-emerald-400'
                            }`}>{hackathon.status}</span>
                          </div>
                        </div>
                        <Link
                          to={`/hackathons/${hackathon._id}`}
                          className={`w-full block text-center rounded-2xl py-4 text-xs font-bold transition-all active:scale-[0.98] ${
                            isFeatured
                              ? 'bg-indigo-650 hover:bg-indigo-600 text-white border border-indigo-500/30'
                              : 'bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-slate-955 border border-emerald-500/20 hover:border-emerald-500'
                          }`}
                        >
                          Enter Tournament
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="flex flex-wrap justify-center gap-4 pt-12">
            <Link
              to="/hackathons"
              className="rounded-xl bg-emerald-500 hover:bg-emerald-400 px-8 py-4 text-sm font-bold text-slate-955 shadow-xl shadow-emerald-500/10 transition-all hover:-translate-y-0.5 active:scale-[0.98]"
            >
              Explore Arena
            </Link>
            <Link
              to="/signup"
              className="rounded-xl bg-slate-900 border border-white/10 hover:bg-slate-800 px-8 py-4 text-sm font-bold text-slate-200 transition-all hover:-translate-y-0.5"
            >
              Create Account →
            </Link>
          </div>

          {/* Interactive Platform Overview Section */}
          <section className="mt-32 border-t border-white/5 pt-20">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-400 font-mono">CLASSIFICATION DIRECTORY</span>
              <h2 className="text-3xl font-black uppercase text-white mt-2">THE ARENA OPERATING SYSTEM</h2>
              <p className="text-slate-400 text-sm mt-3 font-light">
                An all-in-one tournament platform configured to handle every role classification. Click to view custom terminals.
              </p>
            </div>

            {/* Role selector tabs */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {[
                { id: 'participant', name: 'Participant (Hacker)', icon: '💻' },
                { id: 'organizer', name: 'Organizer (Host)', icon: '🛡️' },
                { id: 'judge', name: 'Judge (Reviewer)', icon: '⚖️' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveOverviewTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-3.5 rounded-xl border text-xs font-bold transition-all duration-300 ${
                    activeOverviewTab === tab.id
                      ? 'bg-emerald-500 text-slate-955 border-emerald-400 shadow-lg shadow-emerald-500/10 scale-[1.03]'
                      : 'bg-slate-900/40 text-slate-300 border-white/5 hover:border-white/15'
                  }`}
                >
                  <span>{tab.icon}</span>
                  <span>{tab.name}</span>
                </button>
              ))}
            </div>

            {/* Interactive display details */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-slate-900/10 border border-white/5 rounded-3xl p-8 backdrop-blur-sm relative overflow-hidden">
              {/* Interactive workflow explanation */}
              <div className="space-y-6">
                {activeOverviewTab === 'participant' && (
                  <>
                    <div className="inline-flex px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-[10px] font-bold font-mono uppercase tracking-widest">
                      SYSTEM_CLASSIFICATION // PARTICIPANT
                    </div>
                    <h3 className="text-2xl font-bold text-white">BUILD SQUADS & SUBMIT SOLUTIONS</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      Hone your skills in high-fidelity developer tournaments. Assemble your squad using secure 6-character decrypt keys, coordinate milestones inside your personal dashboard, and submit repository URLs for instant evaluation.
                    </p>
                    <ul className="space-y-2 text-xs text-slate-300 font-mono">
                      <li className="flex items-center gap-2"><span className="text-emerald-400">✔</span> Register or join squads with unique decrypt keys</li>
                      <li className="flex items-center gap-2"><span className="text-emerald-400">✔</span> Track milestones, coordinating with teammates</li>
                      <li className="flex items-center gap-2"><span className="text-emerald-400">✔</span> Securely submit project details and links</li>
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
                      Host elite hackathons with custom parameters. Create dynamic events specifying team capacity limits, submission deadlines, judging metrics, and venues. Accept or reject squads with one click and control registration phases in real-time.
                    </p>
                    <ul className="space-y-2 text-xs text-slate-300 font-mono">
                      <li className="flex items-center gap-2"><span className="text-emerald-400">✔</span> Launch and modify hackathon rules and dates</li>
                      <li className="flex items-center gap-2"><span className="text-emerald-400">✔</span> Approve/reject registered hacker squads</li>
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
                      Access the interactive judging dashboard. Review completed squad deliverables, read descriptions, and grade submissions using precise sliders across custom parameters like Innovation, UI/UX, Scalability, and Presentation.
                    </p>
                    <ul className="space-y-2 text-xs text-slate-300 font-mono">
                      <li className="flex items-center gap-2"><span className="text-emerald-400">✔</span> Review project repositories and video links</li>
                      <li className="flex items-center gap-2"><span className="text-emerald-400">✔</span> Use precision sliders to score each criterion</li>
                      <li className="flex items-center gap-2"><span className="text-emerald-400">✔</span> View live leaderboard updates as you submit ratings</li>
                    </ul>
                  </>
                )}
              </div>

              {/* Interactive preview illustration panel */}
              <div className="rounded-2xl border border-white/10 bg-slate-950/80 p-6 flex flex-col justify-between font-mono text-[11px] min-h-[220px] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-2xl pointer-events-none"></div>
                {activeOverviewTab === 'participant' && (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center border-b border-white/5 pb-2">
                      <span className="text-emerald-400 font-bold">ALPHA_SQUAD // DECRYPTED</span>
                      <span className="text-[9px] bg-emerald-500/20 text-emerald-400 px-1 py-0.5 rounded">3/4 MEMBERS</span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center bg-white/5 p-2 rounded">
                        <span>Alice (Leader)</span>
                        <span className="text-emerald-400">READY</span>
                      </div>
                      <div className="flex justify-between items-center bg-white/5 p-2 rounded">
                        <span>Bob (Hacker)</span>
                        <span className="text-emerald-400">READY</span>
                      </div>
                      <div className="flex justify-between items-center bg-white/5 p-2 rounded">
                        <span>Charlie (Hacker)</span>
                        <span className="text-slate-500 font-mono">PENDING_APPROVAL</span>
                      </div>
                    </div>
                    <div className="p-2 border border-dashed border-emerald-500/20 bg-emerald-500/5 text-center text-emerald-300 rounded text-[10px]">
                      INVITE_KEY: <span className="font-extrabold select-all tracking-wider bg-slate-900 px-1 py-0.5 rounded text-white ml-1 font-mono">F17D9A</span>
                    </div>
                  </div>
                )}

                {activeOverviewTab === 'organizer' && (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center border-b border-white/5 pb-2">
                      <span className="text-emerald-400 font-bold">ORGANIZER CONSOLE</span>
                      <span className="text-[9px] bg-yellow-500/20 text-yellow-400 px-1 py-0.5 rounded">ACTION_REQUIRED</span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center bg-white/5 p-2 rounded border border-white/5">
                        <div>
                          <span className="block font-bold">SQUAD: Beta_Builders</span>
                          <span className="text-[9px] text-slate-400">Mega Hackathon 2026</span>
                        </div>
                        <div className="flex gap-1.5">
                          <button className="px-2 py-1 bg-emerald-500 text-slate-955 rounded font-bold text-[9px] hover:brightness-110">APPROVE</button>
                          <button className="px-2 py-1 bg-red-950 text-red-400 border border-red-900 rounded font-bold text-[9px] hover:bg-red-900/20">REJECT</button>
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-between text-[10px] text-slate-500">
                      <span>REGISTRATIONS: OPEN</span>
                      <span>TOTAL_TEAMS: 12</span>
                    </div>
                  </div>
                )}

                {activeOverviewTab === 'judge' && (
                  <div className="space-y-3.5">
                    <div className="flex justify-between items-center border-b border-white/5 pb-2">
                      <span className="text-emerald-400 font-bold">JUDGING TERM // ALPHA_SQUAD</span>
                      <span className="text-slate-500 text-[9px]">CRITERIA_VERIFICATION</span>
                    </div>
                    <div className="space-y-2.5">
                      <div>
                        <div className="flex justify-between mb-1">
                          <span>INNOVATION:</span>
                          <span className="text-emerald-400 font-bold">8 / 10</span>
                        </div>
                        <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-500 w-[80%]"></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span>UI / UX DESIGN:</span>
                          <span className="text-emerald-400 font-bold">9 / 10</span>
                        </div>
                        <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-500 w-[90%]"></div>
                        </div>
                      </div>
                    </div>
                    <div className="text-[9px] text-slate-500 text-center animate-pulse pt-1">
                      [SUBMIT_GRADE] // LIVE_UPDATING_LEADERBOARD
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* Global Footer */}
      <Footer />
    </div>
  );
};

export default Landing;
