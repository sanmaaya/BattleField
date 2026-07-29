import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';

const SubmissionPage = () => {
  const { hackathonId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [hackathon, setHackathon] = useState(null);
  const [myTeam, setMyTeam] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form Fields
  const [projectName, setProjectName] = useState('');
  const [problemStatement, setProblemStatement] = useState('');
  const [solution, setSolution] = useState('');
  const [description, setDescription] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [liveDemoUrl, setLiveDemoUrl] = useState('');
  const [techStack, setTechStack] = useState('');
  const [architecture, setArchitecture] = useState('');
  const [screenshots, setScreenshots] = useState('');
  const [demoVideo, setDemoVideo] = useState('');
  const [presentationSlides, setPresentationSlides] = useState('');
  const [finalReportPdf, setFinalReportPdf] = useState('');
  const [additionalResources, setAdditionalResources] = useState('');
  const [status, setStatus] = useState('Submitted');
  const [isEditMode, setIsEditMode] = useState(false);
  const [submissionId, setSubmissionId] = useState(null);

  useEffect(() => {
    const fetchContext = async () => {
      try {
        // 1. Get hackathon details
        const hackathonRes = await API.get(`/hackathons/${hackathonId}`);
        if (hackathonRes.data.success) {
          setHackathon(hackathonRes.data.data);
        }

        // 2. Find user's team for this hackathon
        const teamRes = await API.get('/teams/my');
        if (teamRes.data.success) {
          const team = teamRes.data.data.find(t => t.hackathon?._id === hackathonId);
          if (team) {
            setMyTeam(team);
            
            // 3. Check if team has already submitted a project
            const submissionsRes = await API.get(`/submissions/hackathon/${hackathonId}`);
            if (submissionsRes.data.success) {
              const submission = submissionsRes.data.data.find(s => s.team?._id === team._id);
              if (submission) {
                setIsEditMode(true);
                setSubmissionId(submission._id);
                setProjectName(submission.projectName);
                setProblemStatement(submission.problemStatement);
                setSolution(submission.solution);
                setDescription(submission.description);
                setGithubUrl(submission.githubUrl);
                setLiveDemoUrl(submission.liveDemoUrl || '');
                setTechStack(submission.techStack.join(', '));
                setArchitecture(submission.architecture || '');
                setScreenshots(submission.screenshots?.join(', ') || '');
                setDemoVideo(submission.demoVideo || '');
                setPresentationSlides(submission.presentationSlides || '');
                setFinalReportPdf(submission.finalReportPdf || '');
                setAdditionalResources(submission.additionalResources || '');
                setStatus(submission.status || 'Submitted');
              }
            }
          } else {
            setError('You must belong to a team registered in this hackathon to submit projects.');
          }
        }
      } catch (err) {
        console.error('Error fetching submission context:', err);
        setError('Failed to load page. Make sure you are authenticated.');
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchContext();
    }
  }, [hackathonId, user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!projectName || !problemStatement || !solution || !description || !githubUrl || !techStack) {
      setError('Please fill in all required fields');
      return;
    }

    // Verify timeline has not ended
    if (hackathon && new Date() > new Date(hackathon.endDate)) {
      setError('This hackathon has completed. Project submissions are locked.');
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        hackathonId,
        teamId: myTeam._id,
        projectName,
        problemStatement,
        solution,
        description,
        githubUrl,
        liveDemoUrl,
        techStack,
        architecture,
        screenshots: screenshots ? screenshots.split(',').map(s => s.trim()).filter(Boolean) : [],
        demoVideo,
        presentationSlides,
        finalReportPdf,
        additionalResources,
        status
      };

      let res;
      if (isEditMode) {
        res = await API.put(`/submissions/${submissionId}`, payload);
      } else {
        res = await API.post('/submissions', payload);
      }

      if (res.data.success) {
        alert(isEditMode ? 'Project submission updated successfully!' : 'Project submitted successfully!');
        navigate('/teams/my');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to process submission.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen w-screen flex-col items-center justify-center bg-[#03060f] text-white">
        <div className="h-12 w-12 animate-spin rounded-full border-t-2 border-indigo-500"></div>
        <p className="mt-4 text-xs font-mono tracking-widest text-slate-550">SYS_CONNECTING // SECURING_TUNNEL</p>
      </div>
    );
  }

  if (error && !myTeam) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#03060f] text-white cyber-bg px-4">
        <div className="rounded-2xl border border-red-950 bg-red-950/20 p-8 max-w-md text-center">
          <h2 className="text-xl font-bold uppercase text-red-400 mb-2">Access Denied</h2>
          <p className="text-slate-400 text-xs font-mono mb-6">[SYS_ALERT] // {error}</p>
          <Link to="/hackathons" className="rounded-xl bg-slate-900 border border-white/10 px-4 py-2.5 text-xs font-bold text-slate-300">
            Back to Arena
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#03060f] text-white cyber-bg grid-bg relative">
      <nav className="border-b border-white/5 bg-slate-950/40 backdrop-blur-md px-6 py-4 flex items-center justify-between">
        <Link to="/teams/my" className="text-xs text-indigo-400 hover:text-indigo-300 font-bold uppercase tracking-widest font-mono">
          ← Cancel and Return
        </Link>
        <span className="text-xs font-bold font-mono text-cyan-400 uppercase">// PROJECT_SUBMISSION_CONSOLE</span>
      </nav>

      <main className="max-w-3xl mx-auto px-6 py-12">
        <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-8 backdrop-blur-md relative overflow-hidden">
          <div className="scanline"></div>

          <div className="mb-8 font-mono">
            <h1 className="text-3xl font-black uppercase text-white tracking-tight">
              {isEditMode ? 'Modify Project' : 'Submit Project'}
            </h1>
            <p className="text-xs text-slate-400 uppercase tracking-widest mt-1">
              {hackathon?.title} // Team: <span className="text-slate-200 font-bold">{myTeam?.name}</span>
            </p>
          </div>

          {error && (
            <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-xs text-red-400 font-mono">
              [SUBMIT_ERROR] // {error}
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 font-mono">
                Project Name *
              </label>
              <input
                type="text"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-900/30 px-4 py-3 text-sm text-white focus:border-indigo-500 focus:outline-none"
                placeholder="e.g. HealthAI Agent"
                disabled={isSubmitting}
                required
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 font-mono">
                Problem Statement *
              </label>
              <textarea
                value={problemStatement}
                onChange={(e) => setProblemStatement(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-900/30 px-4 py-3 text-sm text-white focus:border-indigo-500 focus:outline-none"
                placeholder="What real-world problem does your project solve?"
                rows="3"
                disabled={isSubmitting}
                required
              ></textarea>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 font-mono">
                Proposed Solution *
              </label>
              <textarea
                value={solution}
                onChange={(e) => setSolution(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-900/30 px-4 py-3 text-sm text-white focus:border-indigo-500 focus:outline-none"
                placeholder="How does your application resolve the problem statement?"
                rows="3"
                disabled={isSubmitting}
                required
              ></textarea>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 font-mono">
                Project Description *
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-900/30 px-4 py-3 text-sm text-white focus:border-indigo-500 focus:outline-none"
                placeholder="Detailed features list, user workflows, and system design..."
                rows="4"
                disabled={isSubmitting}
                required
              ></textarea>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 font-mono">
                  GitHub Repository *
                </label>
                <input
                  type="url"
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-900/30 px-4 py-3 text-sm text-white focus:border-indigo-500 focus:outline-none"
                  placeholder="https://github.com/..."
                  disabled={isSubmitting}
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 font-mono">
                  Live Demo URL
                </label>
                <input
                  type="url"
                  value={liveDemoUrl}
                  onChange={(e) => setLiveDemoUrl(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-900/30 px-4 py-3 text-sm text-white focus:border-indigo-500 focus:outline-none"
                  placeholder="https://yourapp.vercel.app/"
                  disabled={isSubmitting}
                />
              </div>
            </div>

             <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 font-mono">
                Tech Stack Used (Comma separated) *
              </label>
              <input
                type="text"
                value={techStack}
                onChange={(e) => setTechStack(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-900/30 px-4 py-3 text-sm text-white focus:border-indigo-500 focus:outline-none font-mono"
                placeholder="React, Express, MongoDB, Tailwind, Recharts"
                disabled={isSubmitting}
                required
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 font-mono">
                System Architecture / Design Description
              </label>
              <textarea
                value={architecture}
                onChange={(e) => setArchitecture(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-900/30 px-4 py-3 text-sm text-white focus:border-indigo-500 focus:outline-none font-mono"
                placeholder="Describe structural layers, databases, servers, APIs..."
                rows="3"
                disabled={isSubmitting}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 font-mono">
                  Screenshot Image URLs (Comma separated)
                </label>
                <input
                  type="text"
                  value={screenshots}
                  onChange={(e) => setScreenshots(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-900/30 px-4 py-3 text-sm text-white focus:border-indigo-500 focus:outline-none font-mono"
                  placeholder="https://imgur.com/image1.png, https://imgur.com/image2.png"
                  disabled={isSubmitting}
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 font-mono">
                  Demo Video URL
                </label>
                <input
                  type="url"
                  value={demoVideo}
                  onChange={(e) => setDemoVideo(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-900/30 px-4 py-3 text-sm text-white focus:border-indigo-500 focus:outline-none font-mono"
                  placeholder="https://youtube.com/watch?v=..."
                  disabled={isSubmitting}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 font-mono">
                  Presentation Slides Link
                </label>
                <input
                  type="url"
                  value={presentationSlides}
                  onChange={(e) => setPresentationSlides(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-900/30 px-4 py-3 text-sm text-white focus:border-indigo-500 focus:outline-none font-mono"
                  placeholder="https://docs.google.com/presentation/..."
                  disabled={isSubmitting}
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 font-mono">
                  Final Project Report (PDF Link)
                </label>
                <input
                  type="url"
                  value={finalReportPdf}
                  onChange={(e) => setFinalReportPdf(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-900/30 px-4 py-3 text-sm text-white focus:border-indigo-500 focus:outline-none font-mono"
                  placeholder="https://drive.google.com/file/..."
                  disabled={isSubmitting}
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 font-mono">
                Additional Documents / Resources
              </label>
              <textarea
                value={additionalResources}
                onChange={(e) => setAdditionalResources(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-900/30 px-4 py-3 text-sm text-white focus:border-indigo-500 focus:outline-none font-mono"
                placeholder="List any extra resource URLs or helpful references..."
                rows="2"
                disabled={isSubmitting}
              />
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                onClick={() => setStatus('Draft')}
                className="w-1/2 rounded-xl border border-indigo-500/30 hover:bg-indigo-550/10 py-3.5 text-xs font-bold text-indigo-400 transition-all font-mono uppercase tracking-widest"
                disabled={isSubmitting}
              >
                Save Draft
              </button>
              <button
                type="submit"
                onClick={() => setStatus('Submitted')}
                className="w-1/2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-650 py-3.5 text-xs font-bold text-white transition-all hover:brightness-110 active:scale-[0.98] disabled:opacity-50 font-mono uppercase tracking-widest"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'PROCESSING...' : 'SUBMIT_PROJECT_FINAL'}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default SubmissionPage;
