import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';

const ParticipantProfile = () => {
  const { user, login } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Form Fields
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [college, setCollege] = useState('');
  const [degree, setDegree] = useState('');
  const [branch, setBranch] = useState('');
  const [graduationYear, setGraduationYear] = useState('');
  const [cgpa, setCgpa] = useState('');
  const [resumeUrl, setResumeUrl] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [github, setGithub] = useState('');
  const [linkedin, setLinkedin] = useState('');
  const [skills, setSkills] = useState('');
  const [experience, setExperience] = useState('');
  const [avatar, setAvatar] = useState('');
  const [certificates, setCertificates] = useState([]);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setBio(user.profile?.bio || '');
      setCollege(user.profile?.college || '');
      setDegree(user.profile?.degree || '');
      setBranch(user.profile?.branch || '');
      setGraduationYear(user.profile?.graduationYear || '');
      setCgpa(user.profile?.cgpa || '');
      setResumeUrl(user.profile?.resumeUrl || '');
      setPortfolioUrl(user.profile?.portfolioUrl || '');
      setGithub(user.profile?.github || '');
      setLinkedin(user.profile?.linkedin || '');
      setSkills(user.profile?.skills?.join(', ') || '');
      setExperience(user.profile?.experience || '');
      setAvatar(user.profile?.avatar || '');
      setCertificates(user.profile?.certificates || []);
      setProjects(user.profile?.projects || []);
      setLoading(false);
    }
  }, [user]);

  const addCertificate = () => {
    setCertificates([...certificates, { title: '', issuer: '', issueDate: '' }]);
  };
  const removeCertificate = (index) => {
    setCertificates(certificates.filter((_, i) => i !== index));
  };
  const updateCertificate = (index, field, value) => {
    const updated = [...certificates];
    updated[index][field] = value;
    setCertificates(updated);
  };

  const addProject = () => {
    setProjects([...projects, { title: '', description: '', githubUrl: '', demoUrl: '' }]);
  };
  const removeProject = (index) => {
    setProjects(projects.filter((_, i) => i !== index));
  };
  const updateProject = (index, field, value) => {
    const updated = [...projects];
    updated[index][field] = value;
    setProjects(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setUpdating(true);

    if (!name || !college || !degree || !branch || !graduationYear || !github || !linkedin || !skills) {
      setError('Please fill in all required fields marked with *');
      setUpdating(false);
      return;
    }

    try {
      const payload = {
        name,
        bio,
        college,
        degree,
        branch,
        graduationYear: Number(graduationYear),
        cgpa: cgpa ? Number(cgpa) : undefined,
        resumeUrl,
        portfolioUrl,
        github,
        linkedin,
        skills,
        experience,
        avatar,
        certificates,
        projects
      };

      const res = await API.put('/auth/profile', payload);
      if (res.data.success) {
        setSuccess('Developer profile updated successfully!');
        // Refresh token state or profile state in context
        const response = await API.get('/auth/me');
        if (response.data.success) {
          // Trigger local state revalidation
          window.location.reload();
        }
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to update developer profile.');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen w-screen flex-col items-center justify-center bg-slate-950 text-white font-mono">
        <div className="h-12 w-12 animate-spin rounded-full border-t-2 border-indigo-500"></div>
        <p className="mt-4 text-xs font-mono tracking-widest text-slate-500">SYS_CONNECTING // SECURING_PROFILE_TUNNEL</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white cyber-bg grid-bg relative font-mono text-xs">
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 blur-[130px] rounded-full pointer-events-none"></div>

      <nav className="border-b border-white/5 bg-slate-950/40 backdrop-blur-md px-6 py-4 flex items-center justify-between">
        <button onClick={() => navigate('/dashboard')} className="text-xs text-indigo-400 hover:text-indigo-300 font-bold uppercase tracking-widest">
          ← Back to HUD
        </button>
        <span className="text-xs font-bold text-cyan-400 uppercase">// PROFILE_PORTFOLIO_EDITOR</span>
      </nav>

      <main className="max-w-3xl mx-auto px-6 py-12">
        <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-8 backdrop-blur-md relative overflow-hidden">
          <div className="scanline"></div>

          <div className="mb-8">
            <h1 className="text-3xl font-black uppercase text-white tracking-tight">Developer Profile</h1>
            <p className="text-xs text-slate-400 uppercase tracking-widest mt-1">
              Assemble your reusable credentials across all Battlefield events
            </p>
          </div>

          {error && (
            <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-red-400">
              [UPDATE_ERROR] // {error}
            </div>
          )}

          {success && (
            <div className="mb-6 rounded-xl border border-green-500/20 bg-green-500/10 p-4 text-green-400">
              [SUCCESS] // {success}
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Full Name */}
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400">Full Name *</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-900/30 px-4 py-3 text-white focus:border-indigo-500 focus:outline-none"
                required
              />
            </div>

            {/* Academic details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400">College / Institution *</label>
                <input
                  type="text"
                  value={college}
                  onChange={(e) => setCollege(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-900/30 px-4 py-3 text-white focus:border-indigo-500 focus:outline-none"
                  placeholder="e.g. Stanford University"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400">Degree *</label>
                <input
                  type="text"
                  value={degree}
                  onChange={(e) => setDegree(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-900/30 px-4 py-3 text-white focus:border-indigo-500 focus:outline-none"
                  placeholder="e.g. Bachelor of Science"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400">Branch / Major *</label>
                <input
                  type="text"
                  value={branch}
                  onChange={(e) => setBranch(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-900/30 px-4 py-3 text-white focus:border-indigo-500 focus:outline-none font-mono"
                  placeholder="e.g. Computer Science"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400">Graduation Year *</label>
                <input
                  type="number"
                  value={graduationYear}
                  onChange={(e) => setGraduationYear(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-900/30 px-4 py-3 text-white focus:border-indigo-500 focus:outline-none font-mono"
                  placeholder="e.g. 2027"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400">CGPA</label>
                <input
                  type="number"
                  step="0.01"
                  value={cgpa}
                  onChange={(e) => setCgpa(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-900/30 px-4 py-3 text-white focus:border-indigo-500 focus:outline-none font-mono"
                  placeholder="e.g. 9.5"
                />
              </div>
            </div>

            {/* Links */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400">GitHub Profile *</label>
                <input
                  type="url"
                  value={github}
                  onChange={(e) => setGithub(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-900/30 px-4 py-3 text-white focus:border-indigo-500 focus:outline-none"
                  placeholder="https://github.com/..."
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400">LinkedIn Profile *</label>
                <input
                  type="url"
                  value={linkedin}
                  onChange={(e) => setLinkedin(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-900/30 px-4 py-3 text-white focus:border-indigo-500 focus:outline-none"
                  placeholder="https://linkedin.com/in/..."
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400">Resume Link</label>
                <input
                  type="url"
                  value={resumeUrl}
                  onChange={(e) => setResumeUrl(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-900/30 px-4 py-3 text-white focus:border-indigo-500 focus:outline-none"
                  placeholder="https://drive.google.com/..."
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400">Portfolio Website</label>
                <input
                  type="url"
                  value={portfolioUrl}
                  onChange={(e) => setPortfolioUrl(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-900/30 px-4 py-3 text-white focus:border-indigo-500 focus:outline-none"
                  placeholder="https://myportfolio.com"
                />
              </div>
            </div>

            {/* Skills */}
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400">Skills (Comma separated) *</label>
              <input
                type="text"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-900/30 px-4 py-3 text-white focus:border-indigo-500 focus:outline-none"
                placeholder="React, Node.js, ML, Python"
                required
              />
            </div>

            {/* Bio */}
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400">Bio Summary</label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-slate-900/30 px-4 py-3 text-white focus:border-indigo-500 focus:outline-none font-mono"
                placeholder="Brief summary of your coding background..."
                rows="3"
              ></textarea>
            </div>

            {/* Certificates list */}
            <div className="border-t border-white/10 pt-6">
              <div className="flex justify-between items-center mb-4">
                <label className="text-[10px] font-bold uppercase tracking-widest text-indigo-400">// CERTIFICATIONS</label>
                <button
                  type="button"
                  onClick={addCertificate}
                  className="px-3 py-1 rounded bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 hover:bg-indigo-600/40 transition-colors uppercase tracking-widest text-[9px] font-bold"
                >
                  + Add Certificate
                </button>
              </div>

              {certificates.length === 0 ? (
                <p className="text-slate-500 italic text-[10px] font-mono">No certificates added yet.</p>
              ) : (
                <div className="space-y-4">
                  {certificates.map((cert, index) => (
                    <div key={index} className="p-4 rounded-xl border border-white/5 bg-slate-900/10 flex flex-col gap-3 relative">
                      <button
                        type="button"
                        onClick={() => removeCertificate(index)}
                        className="absolute top-2 right-2 text-red-500 hover:text-red-400 font-bold"
                      >
                        [✕]
                      </button>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <input
                            type="text"
                            value={cert.title}
                            onChange={e => updateCertificate(index, 'title', e.target.value)}
                            placeholder="Certificate Title"
                            className="w-full rounded-lg border border-white/10 bg-slate-900/30 px-3 py-2 text-white focus:outline-none font-mono text-xs"
                            required
                          />
                        </div>
                        <div>
                          <input
                            type="text"
                            value={cert.issuer}
                            onChange={e => updateCertificate(index, 'issuer', e.target.value)}
                            placeholder="Issuing Authority"
                            className="w-full rounded-lg border border-white/10 bg-slate-900/30 px-3 py-2 text-white focus:outline-none font-mono text-xs"
                            required
                          />
                        </div>
                        <div>
                          <input
                            type="text"
                            value={cert.issueDate}
                            onChange={e => updateCertificate(index, 'issueDate', e.target.value)}
                            placeholder="Issue Date (e.g. June 2026)"
                            className="w-full rounded-lg border border-white/10 bg-slate-900/30 px-3 py-2 text-white focus:outline-none font-mono text-xs"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Projects list */}
            <div className="border-t border-white/10 pt-6">
              <div className="flex justify-between items-center mb-4">
                <label className="text-[10px] font-bold uppercase tracking-widest text-cyan-400">// REUSABLE_PROJECTS</label>
                <button
                  type="button"
                  onClick={addProject}
                  className="px-3 py-1 rounded bg-cyan-600/20 text-cyan-400 border border-cyan-500/30 hover:bg-cyan-600/40 transition-colors uppercase tracking-widest text-[9px] font-bold"
                >
                  + Add Project
                </button>
              </div>

              {projects.length === 0 ? (
                <p className="text-slate-500 italic text-[10px] font-mono">No projects added yet.</p>
              ) : (
                <div className="space-y-4">
                  {projects.map((proj, index) => (
                    <div key={index} className="p-4 rounded-xl border border-white/5 bg-slate-900/10 flex flex-col gap-3 relative">
                      <button
                        type="button"
                        onClick={() => removeProject(index)}
                        className="absolute top-2 right-2 text-red-500 hover:text-red-400 font-bold"
                      >
                        [✕]
                      </button>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <input
                            type="text"
                            value={proj.title}
                            onChange={e => updateProject(index, 'title', e.target.value)}
                            placeholder="Project Title"
                            className="w-full rounded-lg border border-white/10 bg-slate-900/30 px-3 py-2 text-white focus:outline-none font-mono text-xs"
                            required
                          />
                        </div>
                        <div>
                          <input
                            type="text"
                            value={proj.description}
                            onChange={e => updateProject(index, 'description', e.target.value)}
                            placeholder="Project Short Description"
                            className="w-full rounded-lg border border-white/10 bg-slate-900/30 px-3 py-2 text-white focus:outline-none font-mono text-xs"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <input
                            type="url"
                            value={proj.githubUrl}
                            onChange={e => updateProject(index, 'githubUrl', e.target.value)}
                            placeholder="GitHub Repository URL"
                            className="w-full rounded-lg border border-white/10 bg-slate-900/30 px-3 py-2 text-white focus:outline-none font-mono text-xs"
                          />
                        </div>
                        <div>
                          <input
                            type="url"
                            value={proj.demoUrl}
                            onChange={e => updateProject(index, 'demoUrl', e.target.value)}
                            placeholder="Live Demo URL"
                            className="w-full rounded-lg border border-white/10 bg-slate-900/30 px-3 py-2 text-white focus:outline-none font-mono text-xs"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-indigo-500 to-purple-650 py-3.5 font-bold text-white transition-all uppercase tracking-widest hover:brightness-110 active:scale-[0.98]"
              disabled={updating}
            >
              {updating ? 'SAVING...' : 'SAVE_PORTFOLIO_CREDENTIALS'}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default ParticipantProfile;
