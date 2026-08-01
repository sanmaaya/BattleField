import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';

const JudgeDashboard = () => {
  const { user } = useAuth();
  const [hackathons, setHackathons] = useState([]);
  const [selectedHackathon, setSelectedHackathon] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingSubmissions, setLoadingSubmissions] = useState(false);
  const [error, setError] = useState('');

  // Evaluation modal/form state
  const [activeSubmission, setActiveSubmission] = useState(null);
  const [innovation, setInnovation] = useState(5);
  const [complexity, setComplexity] = useState(5);
  const [ui, setUi] = useState(5);
  const [functionality, setFunctionality] = useState(5);
  const [scalability, setScalability] = useState(5);
  const [presentation, setPresentation] = useState(5);
  const [feedback, setFeedback] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  const fetchAssignedHackathons = async () => {
    setLoading(true);
    try {
      const response = await API.get('/hackathons');
      if (response.data.success) {
        // Filter hackathons where current judge is assigned
        const assigned = response.data.data.filter(
          (h) => h.judges?.some((j) => j._id === user?._id)
        );
        setHackathons(assigned);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load assigned hackathons');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchAssignedHackathons();
    }
  }, [user]);

  const fetchSubmissions = async (hackathonId) => {
    setLoadingSubmissions(true);
    try {
      const response = await API.get(`/submissions/hackathon/${hackathonId}`);
      if (response.data.success) {
        setSubmissions(response.data.data);
      }
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to load submissions');
    } finally {
      setLoadingSubmissions(false);
    }
  };

  useEffect(() => {
    if (selectedHackathon) {
      fetchSubmissions(selectedHackathon._id);
    }
  }, [selectedHackathon]);

  const handleOpenEvaluation = async (submission) => {
    setActiveSubmission(submission);
    setInnovation(5);
    setComplexity(5);
    setUi(5);
    setFunctionality(5);
    setScalability(5);
    setPresentation(5);
    setFeedback('');

    // Prepopulate if review already exists
    try {
      const reviewsRes = await API.get(`/reviews/submission/${submission._id}`);
      if (reviewsRes.data.success) {
        const myReview = reviewsRes.data.data.find(r => r.judge?._id === user?._id);
        if (myReview) {
          setInnovation(myReview.scores.innovation);
          setComplexity(myReview.scores.complexity);
          setUi(myReview.scores.ui);
          setFunctionality(myReview.scores.functionality);
          setScalability(myReview.scores.scalability);
          setPresentation(myReview.scores.presentation);
          setFeedback(myReview.feedback);
        }
      }
    } catch (err) {
      console.error('Error fetching existing reviews:', err);
    }
  };

  const submitEvaluation = async (e) => {
    e.preventDefault();
    if (!feedback.trim()) {
      alert('Please provide feedback comments.');
      return;
    }

    setSubmittingReview(true);
    try {
      const payload = {
        submissionId: activeSubmission._id,
        scores: { innovation, complexity, ui, functionality, scalability, presentation },
        feedback
      };

      const res = await API.post('/reviews', payload);
      if (res.data.success) {
        alert('Evaluation scores submitted successfully!');
        setActiveSubmission(null);
        fetchSubmissions(selectedHackathon._id);
      }
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to submit review');
    } finally {
      setSubmittingReview(false);
    }
  };

  const getComputedTotal = () => {
    return innovation + complexity + ui + functionality + scalability + presentation;
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white cyber-bg grid-bg relative">
      <nav className="border-b border-white/5 bg-slate-950/40 backdrop-blur-md px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link to="/" className="text-2xl font-black bg-gradient-to-r from-indigo-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent tracking-widest font-mono">
            HACKVERSE
          </Link>
          <span className="px-2 py-0.5 rounded text-[10px] bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 font-bold uppercase tracking-wider font-mono">
            JUDGING_CONSOLE
          </span>
        </div>
        <Link
          to="/dashboard"
          className="rounded-lg bg-slate-900 border border-white/10 px-4 py-2 text-xs font-bold text-slate-200 transition-all hover:bg-slate-800 font-mono"
        >
          Dashboard
        </Link>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="border-b border-white/5 pb-6 mb-8 font-mono">
          <h1 className="text-3xl font-black uppercase">Review Panel</h1>
          <p className="text-xs text-slate-400 uppercase tracking-widest mt-1">// ASSIGNED_PROJECT_EVALUATION</p>
        </div>

        {error && (
          <div className="mb-6 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-xs text-red-400 text-center font-mono">
            [SYS_ERROR] // {error}
          </div>
        )}

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="h-12 w-12 animate-spin rounded-full border-t-2 border-indigo-500"></div>
          </div>
        ) : hackathons.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-white/10 rounded-2xl bg-white/5 font-mono">
            <h3 className="text-sm font-bold text-slate-400">NO ASSIGNED TOURNAMENTS</h3>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Hackathons Sidebar */}
            <div className="md:col-span-1 space-y-3 font-mono">
              <h2 className="text-[10px] font-bold text-slate-500 tracking-wider uppercase pl-1">Assigned Events</h2>
              {hackathons.map((h) => (
                <button
                  key={h._id}
                  onClick={() => setSelectedHackathon(h)}
                  className={`w-full text-left rounded-xl p-4 border transition-all text-xs font-bold ${
                    selectedHackathon?._id === h._id
                      ? 'border-indigo-500 bg-indigo-500/10 text-white'
                      : 'border-white/10 bg-slate-900/10 text-slate-400 hover:bg-slate-900/30'
                  }`}
                >
                  {h.title}
                </button>
              ))}
            </div>

            {/* Submissions Panel */}
            <div className="md:col-span-3 space-y-6">
              {selectedHackathon ? (
                <div>
                  <div className="flex justify-between items-center border-b border-white/5 pb-3 mb-6">
                    <h2 className="text-lg font-black uppercase font-mono">{selectedHackathon.title} Submissions</h2>
                    <Link
                      to={`/leaderboard/${selectedHackathon._id}`}
                      className="text-xs font-bold text-cyan-400 hover:text-cyan-300 font-mono"
                    >
                      View Live Leaderboard →
                    </Link>
                  </div>

                  {loadingSubmissions ? (
                    <div className="flex justify-center py-12">
                      <div className="h-8 w-8 animate-spin rounded-full border-t-2 border-indigo-500"></div>
                    </div>
                  ) : submissions.length === 0 ? (
                    <div className="text-center py-16 border border-dashed border-white/10 rounded-2xl bg-white/5 font-mono text-xs text-slate-500">
                      NO PROJECTS SUBMITTED YET
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {submissions.map((sub) => (
                        <div
                          key={sub._id}
                          className="rounded-2xl border border-white/10 bg-slate-950/40 p-6 flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex justify-between items-start mb-4">
                              <span className="text-[10px] font-bold text-cyan-400 px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20 font-mono">
                                SQUAD: {sub.team?.name}
                              </span>
                              <span className={`text-[9px] font-mono font-bold uppercase ${
                                sub.status === 'Approved' ? 'text-green-400' : 'text-slate-400'
                              }`}>
                                ● {sub.status}
                              </span>
                            </div>
                            <h3 className="text-xl font-bold uppercase text-white line-clamp-1">{sub.projectName}</h3>
                            <p className="text-xs text-slate-400 line-clamp-2 mt-2 leading-relaxed">{sub.problemStatement}</p>
                          </div>

                          <div className="mt-6 pt-4 border-t border-white/5 flex gap-4 items-center">
                            <button
                              onClick={() => handleOpenEvaluation(sub)}
                              className="flex-1 rounded-xl bg-indigo-650 hover:bg-indigo-600 text-center py-2.5 text-xs font-bold uppercase font-mono transition-all"
                            >
                              Evaluate / Grade
                            </button>
                            <a
                              href={sub.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="rounded-xl border border-white/10 bg-slate-900 hover:bg-slate-800 px-4 py-2.5 text-xs font-mono font-bold"
                            >
                              Code
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-24 border border-dashed border-white/10 rounded-2xl bg-white/5 font-mono text-xs text-slate-500">
                  SELECT AN EVENT TO START GRADING
                </div>
              )}
            </div>
          </div>
        )}

        {/* Evaluation Dialog / Form */}
        {activeSubmission && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto">
            <div className="w-full max-w-2xl rounded-2xl border border-white/15 bg-slate-950 p-8 shadow-2xl relative font-mono text-xs max-h-[90vh] overflow-y-auto">
              <div className="scanline"></div>

              <div className="flex justify-between items-start border-b border-white/5 pb-4 mb-6">
                <div>
                  <h3 className="text-lg font-black uppercase text-white">Project Evaluation</h3>
                  <span className="text-cyan-400 font-bold uppercase tracking-wider block mt-0.5">
                    {activeSubmission.projectName} // Squad: {activeSubmission.team?.name}
                  </span>
                </div>
                <button
                  onClick={() => setActiveSubmission(null)}
                  className="text-slate-500 hover:text-white text-base font-bold"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={submitEvaluation} className="space-y-6">
                
                {/* Scoring metrics sliders */}
                <div className="space-y-4">
                  <h4 className="text-[10px] font-bold text-slate-500 tracking-widest uppercase">// CRITERIA GRADING (0 - 10)</h4>
                  
                  {/* Innovation */}
                  <div className="space-y-1">
                    <div className="flex justify-between font-bold">
                      <span>Innovation / Originality</span>
                      <span className="text-indigo-400 font-bold">{innovation} / 10</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="10"
                      value={innovation}
                      onChange={(e) => setInnovation(Number(e.target.value))}
                      className="w-full accent-indigo-500"
                    />
                  </div>

                  {/* Complexity */}
                  <div className="space-y-1">
                    <div className="flex justify-between font-bold">
                      <span>Technical Complexity</span>
                      <span className="text-indigo-400 font-bold">{complexity} / 10</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="10"
                      value={complexity}
                      onChange={(e) => setComplexity(Number(e.target.value))}
                      className="w-full accent-indigo-500"
                    />
                  </div>

                  {/* UI/UX */}
                  <div className="space-y-1">
                    <div className="flex justify-between font-bold">
                      <span>UI/UX Interface Appeal</span>
                      <span className="text-indigo-400 font-bold">{ui} / 10</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="10"
                      value={ui}
                      onChange={(e) => setUi(Number(e.target.value))}
                      className="w-full accent-indigo-500"
                    />
                  </div>

                  {/* Functionality */}
                  <div className="space-y-1">
                    <div className="flex justify-between font-bold">
                      <span>Functionality & Completion</span>
                      <span className="text-indigo-400 font-bold">{functionality} / 10</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="10"
                      value={functionality}
                      onChange={(e) => setFunctionality(Number(e.target.value))}
                      className="w-full accent-indigo-500"
                    />
                  </div>

                  {/* Scalability */}
                  <div className="space-y-1">
                    <div className="flex justify-between font-bold">
                      <span>Scalability / Feasibility</span>
                      <span className="text-indigo-400 font-bold">{scalability} / 10</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="10"
                      value={scalability}
                      onChange={(e) => setScalability(Number(e.target.value))}
                      className="w-full accent-indigo-500"
                    />
                  </div>

                  {/* Presentation */}
                  <div className="space-y-1">
                    <div className="flex justify-between font-bold">
                      <span>Presentation / Pitch</span>
                      <span className="text-indigo-400 font-bold">{presentation} / 10</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="10"
                      value={presentation}
                      onChange={(e) => setPresentation(Number(e.target.value))}
                      className="w-full accent-indigo-500"
                    />
                  </div>
                </div>

                {/* Score Summary */}
                <div className="rounded-xl border border-white/5 bg-slate-900/40 p-4 flex justify-between items-center text-sm font-bold">
                  <span>COMPUTED TOTAL SCORE</span>
                  <span className="text-cyan-400 text-lg">{getComputedTotal()} / 60</span>
                </div>

                {/* Feedback comment box */}
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold text-slate-500 tracking-widest uppercase">EVALUATION REMARKS</label>
                  <textarea
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-slate-900/30 px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
                    placeholder="Write constructive criticism, feature feedback, or review remarks..."
                    rows="3"
                    required
                  ></textarea>
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveSubmission(null)}
                    className="flex-1 rounded-xl border border-white/10 bg-slate-900 py-3 text-xs font-bold text-slate-400 uppercase tracking-widest"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-650 py-3 text-xs font-bold text-white transition-all uppercase tracking-widest"
                    disabled={submittingReview}
                  >
                    {submittingReview ? 'SUBMITTING...' : 'SUBMIT_EVALUATION'}
                  </button>
                </div>

              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default JudgeDashboard;
