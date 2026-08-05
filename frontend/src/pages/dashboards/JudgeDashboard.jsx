import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import API from '../../services/api';
import {
  FaGavel, FaSignOutAlt, FaClipboardList, FaCheckDouble,
  FaChartBar, FaStar, FaExternalLinkAlt, FaGithub, FaFlask
} from 'react-icons/fa';
import { HiLightningBolt } from 'react-icons/hi';

// ── Judge Dashboard ──────────────────────────────────────────────────────────
// Font:   DM Mono  (clinical, precise)
// Colors: Deep black bg · Teal (#14b8a6) primary · Rose (#f43f5e) accent
// Vibe:   Evaluation Chamber / Scoring Cockpit
// ─────────────────────────────────────────────────────────────────────────────

const ScoreSlider = ({ label, value, onChange, color }) => (
  <div className="space-y-1.5">
    <div className="flex justify-between items-center">
      <label className="text-[10px] tracking-widest uppercase" style={{ color: 'rgba(255,255,255,0.5)' }}>{label}</label>
      <span className="text-sm font-bold" style={{ color }}>{value}<span className="text-[10px] opacity-50">/10</span></span>
    </div>
    <input
      type="range" min="1" max="10" value={value}
      onChange={e => onChange(Number(e.target.value))}
      className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
      style={{ accentColor: color, background: `linear-gradient(to right, ${color} ${value * 10}%, rgba(255,255,255,0.1) ${value * 10}%)` }}
    />
  </div>
);

const JudgeDashboard = () => {
  const { user, logout } = useAuth();
  const [hackathons, setHackathons]             = useState([]);
  const [selectedHackathon, setSelectedHackathon] = useState(null);
  const [submissions, setSubmissions]           = useState([]);
  const [loading, setLoading]                   = useState(true);
  const [loadingSubs, setLoadingSubs]           = useState(false);
  const [activeSubmission, setActiveSubmission] = useState(null);
  const [activePanel, setActivePanel]           = useState('assignments');

  // Score state
  const [innovation,    setInnovation]    = useState(5);
  const [complexity,    setComplexity]    = useState(5);
  const [ui,            setUi]            = useState(5);
  const [functionality, setFunctionality] = useState(5);
  const [scalability,   setScalability]   = useState(5);
  const [presentation,  setPresentation]  = useState(5);
  const [feedback,      setFeedback]      = useState('');
  const [submitting,    setSubmitting]    = useState(false);
  const [reviewSuccess, setReviewSuccess] = useState('');

  const judgeId = user?._id ? `J-${user._id.slice(-8).toUpperCase()}` : 'J---------';
  const totalScore = Math.round((innovation + complexity + ui + functionality + scalability + presentation) / 6 * 10) / 10;

  useEffect(() => {
    const load = async () => {
      try {
        const r = await API.get('/hackathons');
        if (r.data.success) {
          setHackathons(r.data.data.filter(h => h.judges?.some(j => j._id === user?._id || j === user?._id)));
        }
      } catch (_) {}
      finally { setLoading(false); }
    };
    if (user) load();
  }, [user]);

  useEffect(() => {
    if (!selectedHackathon) return;
    const load = async () => {
      setLoadingSubs(true);
      try {
        const r = await API.get(`/submissions/hackathon/${selectedHackathon._id}`);
        if (r.data.success) setSubmissions(r.data.data);
      } catch (_) {}
      finally { setLoadingSubs(false); }
    };
    load();
  }, [selectedHackathon]);

  const openEval = (sub) => {
    setActiveSubmission(sub);
    setInnovation(5); setComplexity(5); setUi(5);
    setFunctionality(5); setScalability(5); setPresentation(5);
    setFeedback(''); setReviewSuccess('');
    setActivePanel('scoring');
  };

  const submitReview = async () => {
    if (!activeSubmission) return;
    setSubmitting(true);
    try {
      await API.post('/reviews', {
        submission: activeSubmission._id,
        hackathon: selectedHackathon._id,
        scores: { innovation, complexity, ui, functionality, scalability, presentation },
        feedback
      });
      setReviewSuccess('Review submitted successfully!');
      setActivePanel('queue');
    } catch (e) {
      alert(e.response?.data?.error || 'Submission failed');
    } finally { setSubmitting(false); }
  };

  const scoreColor = (v) => v >= 8 ? '#4ade80' : v >= 5 ? '#14b8a6' : '#f43f5e';

  return (
    <div
      className="min-h-screen text-white overflow-hidden"
      style={{ fontFamily: "'DM Mono', 'Courier New', monospace", background: 'linear-gradient(160deg, #030b0e 0%, #060f12 50%, #040b0d 100%)' }}
    >
      {/* Ambient glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-8" style={{ background: 'radial-gradient(circle, #14b8a6, transparent)' }} />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full opacity-6" style={{ background: 'radial-gradient(circle, #f43f5e, transparent)' }} />
      </div>

      {/* ── TOP BAR ── */}
      <header className="relative z-20 px-8 py-4 flex items-center justify-between border-b" style={{ borderColor: 'rgba(20,184,166,0.15)', background: 'rgba(3,11,14,0.95)', backdropFilter: 'blur(20px)' }}>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #14b8a6, #0d9488)' }}>
              <FaGavel className="text-xs text-white" />
            </div>
            <div>
              <p className="text-xs font-bold tracking-widest" style={{ color: '#14b8a6' }}>EVALUATION CHAMBER</p>
              <p className="text-[9px]" style={{ color: 'rgba(255,255,255,0.3)' }}>JUDGE TERMINAL // {judgeId}</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-right">
            <p className="text-xs font-bold text-white">{user?.name}</p>
            <p className="text-[9px]" style={{ color: '#f43f5e' }}>SENIOR EVALUATOR</p>
          </div>
          <button onClick={logout} className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs transition-all" style={{ background: 'rgba(244,63,94,0.1)', color: '#f43f5e', border: '1px solid rgba(244,63,94,0.2)' }}>
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </header>

      {/* ── PANEL NAV ── */}
      <div className="relative z-20 px-8 pt-5 pb-0 flex items-center gap-1 border-b" style={{ borderColor: 'rgba(20,184,166,0.1)' }}>
        {[
          { id: 'assignments', label: 'Assignments', icon: <FaClipboardList /> },
          { id: 'queue',       label: 'Submissions', icon: <FaFlask />, badge: submissions.length },
          { id: 'scoring',     label: 'Scoring Panel', icon: <FaGavel /> },
          { id: 'overview',    label: 'Overview', icon: <FaChartBar /> },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActivePanel(tab.id)}
            className="flex items-center gap-2 px-4 py-2.5 text-xs font-medium transition-all border-b-2"
            style={activePanel === tab.id
              ? { color: '#14b8a6', borderColor: '#14b8a6' }
              : { color: 'rgba(255,255,255,0.35)', borderColor: 'transparent' }
            }
          >
            {tab.icon}
            {tab.label}
            {tab.badge > 0 && <span className="px-1.5 py-0.5 rounded text-[9px]" style={{ background: 'rgba(20,184,166,0.2)', color: '#14b8a6' }}>{tab.badge}</span>}
          </button>
        ))}
      </div>

      {/* ── MAIN ── */}
      <div className="relative z-10 p-8">

        {/* ── ASSIGNMENTS PANEL ── */}
        {activePanel === 'assignments' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold tracking-tight">Assigned Hackathons</h2>
              <span className="text-[10px] px-3 py-1 rounded-full tracking-widest" style={{ background: 'rgba(20,184,166,0.1)', color: '#14b8a6' }}>
                {hackathons.length} EVENTS
              </span>
            </div>

            {loading ? (
              <div className="flex justify-center py-20">
                <div className="w-8 h-8 rounded-full animate-spin border-t-2" style={{ borderColor: '#14b8a6' }} />
              </div>
            ) : hackathons.length === 0 ? (
              <div className="text-center py-20 rounded-3xl" style={{ background: 'rgba(20,184,166,0.03)', border: '1px dashed rgba(20,184,166,0.15)' }}>
                <div className="text-4xl mb-3">📋</div>
                <p className="text-sm tracking-wide" style={{ color: 'rgba(255,255,255,0.3)' }}>NO ASSIGNMENTS FOUND</p>
                <p className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.2)' }}>You have not been assigned to any hackathons yet.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {hackathons.map(h => (
                  <div
                    key={h._id}
                    className="rounded-3xl p-6 cursor-pointer transition-all hover:scale-[1.02]"
                    style={{
                      background: selectedHackathon?._id === h._id
                        ? 'linear-gradient(135deg, rgba(20,184,166,0.15), rgba(13,148,136,0.08))'
                        : 'rgba(6,15,18,0.9)',
                      border: `1px solid ${selectedHackathon?._id === h._id ? 'rgba(20,184,166,0.4)' : 'rgba(20,184,166,0.1)'}`,
                    }}
                    onClick={() => { setSelectedHackathon(h); setActivePanel('queue'); }}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[9px] tracking-widest px-2 py-0.5 rounded" style={{ background: 'rgba(20,184,166,0.1)', color: '#14b8a6' }}>{h.theme?.toUpperCase()}</span>
                      <span className="text-[9px]" style={{ color: h.mode === 'Online' ? '#4ade80' : '#f59e0b' }}>{h.mode}</span>
                    </div>
                    <h3 className="text-sm font-bold mb-2">{h.title}</h3>
                    <p className="text-[10px] leading-relaxed mb-4" style={{ color: 'rgba(255,255,255,0.35)' }}>{h.description?.slice(0, 80)}...</p>
                    <div className="flex items-center justify-between">
                      <span className="text-[9px]" style={{ color: 'rgba(255,255,255,0.3)' }}>
                        {new Date(h.startDate).toLocaleDateString()} – {new Date(h.endDate).toLocaleDateString()}
                      </span>
                      <span className="text-[10px] font-bold" style={{ color: '#14b8a6' }}>EVALUATE →</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── SUBMISSIONS QUEUE ── */}
        {activePanel === 'queue' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold tracking-tight">Submissions Queue</h2>
                {selectedHackathon && <p className="text-[11px] mt-0.5" style={{ color: '#14b8a6' }}>{selectedHackathon.title}</p>}
              </div>
              {!selectedHackathon && (
                <button onClick={() => setActivePanel('assignments')} className="text-xs px-3 py-1.5 rounded-xl" style={{ background: 'rgba(20,184,166,0.1)', color: '#14b8a6' }}>
                  ← Select Assignment
                </button>
              )}
            </div>

            {!selectedHackathon ? (
              <div className="text-center py-20 rounded-3xl" style={{ background: 'rgba(20,184,166,0.03)', border: '1px dashed rgba(20,184,166,0.15)' }}>
                <p className="text-sm" style={{ color: 'rgba(255,255,255,0.3)' }}>SELECT A HACKATHON FROM ASSIGNMENTS FIRST</p>
              </div>
            ) : loadingSubs ? (
              <div className="flex justify-center py-20">
                <div className="w-8 h-8 rounded-full animate-spin border-t-2" style={{ borderColor: '#14b8a6' }} />
              </div>
            ) : submissions.length === 0 ? (
              <div className="text-center py-20 rounded-3xl" style={{ background: 'rgba(20,184,166,0.03)', border: '1px dashed rgba(20,184,166,0.15)' }}>
                <div className="text-4xl mb-3">📭</div>
                <p className="text-sm" style={{ color: 'rgba(255,255,255,0.3)' }}>NO SUBMISSIONS YET</p>
              </div>
            ) : (
              <div className="space-y-3">
                {submissions.map((sub, i) => (
                  <div key={sub._id} className="flex items-center justify-between p-5 rounded-2xl transition-all" style={{ background: 'rgba(6,15,18,0.9)', border: '1px solid rgba(20,184,166,0.1)' }}>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold" style={{ background: 'rgba(20,184,166,0.15)', color: '#14b8a6' }}>
                        {String(i + 1).padStart(2, '0')}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold">{sub.projectName}</h4>
                        <p className="text-[10px] mt-0.5" style={{ color: 'rgba(255,255,255,0.35)' }}>
                          Team: {sub.team?.name} · By {sub.submittedBy?.name}
                        </p>
                        <div className="flex gap-2 mt-1.5">
                          {sub.techStack?.slice(0, 3).map(t => (
                            <span key={t} className="text-[9px] px-1.5 py-0.5 rounded" style={{ background: 'rgba(20,184,166,0.08)', color: '#14b8a6' }}>{t}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {sub.githubUrl && (
                        <a href={sub.githubUrl} target="_blank" rel="noreferrer" className="p-2 rounded-xl transition-all" style={{ background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.4)' }}>
                          <FaGithub />
                        </a>
                      )}
                      <button
                        onClick={() => openEval(sub)}
                        className="px-4 py-2 rounded-xl text-xs font-bold tracking-widest transition-all"
                        style={{ background: 'linear-gradient(135deg, #14b8a6, #0d9488)', color: '#fff' }}
                      >
                        EVALUATE
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── SCORING PANEL ── */}
        {activePanel === 'scoring' && (
          <div className="max-w-4xl mx-auto">
            {!activeSubmission ? (
              <div className="text-center py-20 rounded-3xl" style={{ background: 'rgba(20,184,166,0.03)', border: '1px dashed rgba(20,184,166,0.15)' }}>
                <div className="text-4xl mb-3">⚖️</div>
                <p className="text-sm" style={{ color: 'rgba(255,255,255,0.3)' }}>SELECT A SUBMISSION FROM THE QUEUE</p>
                <button onClick={() => setActivePanel('queue')} className="mt-4 px-4 py-2 rounded-xl text-xs font-bold" style={{ background: 'rgba(20,184,166,0.2)', color: '#14b8a6' }}>
                  Go to Queue
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Submission Info */}
                <div className="space-y-5">
                  <div className="rounded-3xl p-6" style={{ background: 'rgba(6,15,18,0.95)', border: '1px solid rgba(20,184,166,0.15)' }}>
                    <p className="text-[10px] tracking-widest mb-3" style={{ color: '#14b8a6' }}>SUBMISSION DETAILS</p>
                    <h3 className="text-xl font-bold mb-2">{activeSubmission.projectName}</h3>
                    <p className="text-xs leading-relaxed mb-4" style={{ color: 'rgba(255,255,255,0.5)' }}>{activeSubmission.description}</p>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span style={{ color: 'rgba(255,255,255,0.35)' }}>TEAM</span>
                        <span style={{ color: '#14b8a6' }}>{activeSubmission.team?.name}</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span style={{ color: 'rgba(255,255,255,0.35)' }}>SUBMITTED BY</span>
                        <span>{activeSubmission.submittedBy?.name}</span>
                      </div>
                    </div>
                    <div className="flex gap-3 mt-4">
                      {activeSubmission.githubUrl && (
                        <a href={activeSubmission.githubUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs" style={{ background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.5)' }}>
                          <FaGithub /> GitHub
                        </a>
                      )}
                      {activeSubmission.liveDemoUrl && (
                        <a href={activeSubmission.liveDemoUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs" style={{ background: 'rgba(20,184,166,0.1)', color: '#14b8a6' }}>
                          <FaExternalLinkAlt /> Demo
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Total Score Display */}
                  <div className="rounded-3xl p-6 text-center" style={{ background: `linear-gradient(135deg, ${totalScore >= 7 ? 'rgba(20,184,166,0.15)' : totalScore >= 4 ? 'rgba(245,158,11,0.1)' : 'rgba(244,63,94,0.1)'}, transparent)`, border: `1px solid ${scoreColor(totalScore)}33` }}>
                    <p className="text-[10px] tracking-widest mb-2" style={{ color: 'rgba(255,255,255,0.4)' }}>AGGREGATE SCORE</p>
                    <p className="text-5xl font-bold" style={{ color: scoreColor(totalScore) }}>{totalScore}</p>
                    <p className="text-[10px] mt-1" style={{ color: 'rgba(255,255,255,0.3)' }}>/ 10.0</p>
                  </div>
                </div>

                {/* Scoring Form */}
                <div className="rounded-3xl p-6 space-y-5" style={{ background: 'rgba(6,15,18,0.95)', border: '1px solid rgba(20,184,166,0.15)' }}>
                  <p className="text-[10px] tracking-widest" style={{ color: '#14b8a6' }}>SCORING MATRIX</p>
                  <ScoreSlider label="Innovation"    value={innovation}    onChange={setInnovation}    color="#14b8a6" />
                  <ScoreSlider label="Complexity"    value={complexity}    onChange={setComplexity}    color="#14b8a6" />
                  <ScoreSlider label="UI/UX"         value={ui}            onChange={setUi}            color="#a78bfa" />
                  <ScoreSlider label="Functionality" value={functionality} onChange={setFunctionality} color="#14b8a6" />
                  <ScoreSlider label="Scalability"   value={scalability}   onChange={setScalability}   color="#f43f5e" />
                  <ScoreSlider label="Presentation"  value={presentation}  onChange={setPresentation}  color="#f59e0b" />

                  <div>
                    <p className="text-[10px] tracking-widest mb-2" style={{ color: 'rgba(255,255,255,0.4)' }}>EVALUATOR FEEDBACK</p>
                    <textarea
                      value={feedback} onChange={e => setFeedback(e.target.value)}
                      rows={4} placeholder="Detailed evaluation notes..."
                      className="w-full text-xs p-3 rounded-xl outline-none resize-none"
                      style={{ background: 'rgba(20,184,166,0.05)', border: '1px solid rgba(20,184,166,0.15)', color: '#fff' }}
                    />
                  </div>

                  {reviewSuccess && (
                    <p className="text-xs text-center py-2 rounded-xl" style={{ background: 'rgba(74,222,128,0.1)', color: '#4ade80' }}>{reviewSuccess}</p>
                  )}

                  <button
                    onClick={submitReview} disabled={submitting}
                    className="w-full py-3 rounded-xl text-xs font-bold tracking-widest transition-all disabled:opacity-50"
                    style={{ background: 'linear-gradient(135deg, #14b8a6, #0d9488)', color: '#fff' }}
                  >
                    {submitting ? 'SUBMITTING...' : 'SUBMIT EVALUATION'}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── OVERVIEW PANEL ── */}
        {activePanel === 'overview' && (
          <div className="space-y-6">
            <h2 className="text-lg font-bold tracking-tight">Judge Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                { label: 'Assigned Events', value: hackathons.length, color: '#14b8a6', icon: <FaClipboardList /> },
                { label: 'Submissions To Review', value: submissions.length, color: '#f43f5e', icon: <FaFlask /> },
                { label: 'Reviews Completed', value: '—', color: '#a78bfa', icon: <FaCheckDouble /> },
              ].map(s => (
                <div key={s.label} className="rounded-3xl p-6" style={{ background: 'rgba(6,15,18,0.95)', border: `1px solid ${s.color}22` }}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${s.color}15`, color: s.color }}>{s.icon}</div>
                    <span className="text-[10px] tracking-widest" style={{ color: 'rgba(255,255,255,0.4)' }}>{s.label.toUpperCase()}</span>
                  </div>
                  <p className="text-3xl font-bold" style={{ color: s.color }}>{s.value}</p>
                </div>
              ))}
            </div>
            <div className="rounded-3xl p-6" style={{ background: 'rgba(6,15,18,0.95)', border: '1px solid rgba(20,184,166,0.1)' }}>
              <p className="text-[10px] tracking-widest mb-4" style={{ color: '#14b8a6' }}>ASSIGNED HACKATHONS</p>
              {hackathons.map(h => (
                <div key={h._id} className="flex items-center justify-between py-3 border-b" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                  <div>
                    <p className="text-sm font-semibold">{h.title}</p>
                    <p className="text-[10px] mt-0.5" style={{ color: 'rgba(255,255,255,0.35)' }}>{h.theme} · {h.mode}</p>
                  </div>
                  <button onClick={() => { setSelectedHackathon(h); setActivePanel('queue'); }} className="text-[10px] px-3 py-1.5 rounded-xl" style={{ background: 'rgba(20,184,166,0.1)', color: '#14b8a6' }}>
                    View Submissions
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default JudgeDashboard;
