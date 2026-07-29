import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import API from '../services/api';

const CreateHackathon = () => {
  const { id } = useParams(); // Holds ID if editing
  const isEditMode = !!id;
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    theme: '',
    startDate: '',
    endDate: '',
    registrationDeadline: '',
    mode: 'Online',
    location: '',
    minTeamSize: 1,
    maxTeamSize: 4,
    judgingCriteria: '',
    entryFee: 0,
    problemAssignmentMode: 'Manual',
    banner: '',
    sponsors: '',
    maxGradYear: '',
    minCgpa: '',
    requiredSkills: '',
    collegeOnly: false,
    country: '',
    minAge: '',
    rules: '',
    resources: '',
    timeline: ''
  });
  const [problemStatements, setProblemStatements] = useState([{ title: '', description: '' }]);

  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(isEditMode);

  // Fetch hackathon details if in edit mode
  useEffect(() => {
    if (isEditMode) {
      const fetchHackathon = async () => {
        try {
          const response = await API.get(`/hackathons/${id}`);
          if (response.data.success) {
            const hackathon = response.data.data;
            
            // Format dates for input tags (YYYY-MM-DDThh:mm)
            const formatDate = (dateStr) => {
              if (!dateStr) return '';
              const date = new Date(dateStr);
              return date.toISOString().slice(0, 16);
            };

            setFormData({
              title: hackathon.title || '',
              description: hackathon.description || '',
              theme: hackathon.theme || '',
              startDate: formatDate(hackathon.startDate),
              endDate: formatDate(hackathon.endDate),
              registrationDeadline: formatDate(hackathon.registrationDeadline),
              mode: hackathon.mode || 'Online',
              location: hackathon.location || '',
              minTeamSize: hackathon.minTeamSize || 1,
              maxTeamSize: hackathon.maxTeamSize || 4,
              judgingCriteria: hackathon.judgingCriteria?.join(', ') || '',
              entryFee: hackathon.entryFee || 0,
              problemAssignmentMode: hackathon.problemAssignmentMode || 'Manual',
              banner: hackathon.banner || '',
              sponsors: hackathon.sponsors?.join(', ') || '',
              maxGradYear: hackathon.eligibility?.maxGradYear || '',
              minCgpa: hackathon.eligibility?.minCgpa || '',
              requiredSkills: hackathon.eligibility?.requiredSkills?.join(', ') || '',
              collegeOnly: hackathon.eligibility?.collegeOnly || false,
              country: hackathon.eligibility?.country || '',
              minAge: hackathon.eligibility?.minAge || '',
              rules: hackathon.rules || '',
              resources: hackathon.resources || '',
              timeline: hackathon.timeline || ''
            });
            if (hackathon.problemStatements?.length) {
              setProblemStatements(hackathon.problemStatements);
            }
          } else {
            setError('Could not fetch hackathon data');
          }
        } catch (err) {
          setError(err.response?.data?.error || 'Error loading hackathon details');
        } finally {
          setIsLoading(false);
        }
      };

      fetchHackathon();
    }
  }, [id, isEditMode]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    const { title, description, theme, startDate, endDate, registrationDeadline, mode, location, minTeamSize, maxTeamSize } = formData;

    if (!title || !description || !theme || !startDate || !endDate || !registrationDeadline) {
      setError('Please fill in all required fields');
      return false;
    }

    if (mode === 'Offline' && !location) {
      setError('Location is required for offline hackathons');
      return false;
    }

    const regDeadlineDate = new Date(registrationDeadline);
    const startEventDate = new Date(startDate);
    const endEventDate = new Date(endDate);

    if (startEventDate >= endEventDate) {
      setError('Start date must be before the end date');
      return false;
    }

    if (regDeadlineDate > startEventDate) {
      setError('Registration deadline cannot be after the hackathon start date');
      return false;
    }

    if (parseInt(minTeamSize) < 1) {
      setError('Minimum team size must be at least 1');
      return false;
    }

    if (parseInt(maxTeamSize) < parseInt(minTeamSize)) {
      setError('Maximum team size cannot be smaller than minimum team size');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!validateForm()) return;

    setIsSubmitting(true);

    // Format judging criteria into array
    const criteriaArray = formData.judgingCriteria
      ? formData.judgingCriteria.split(',').map((item) => item.trim()).filter(Boolean)
      : undefined;

    const payload = {
      title: formData.title,
      description: formData.description,
      theme: formData.theme,
      startDate: formData.startDate,
      endDate: formData.endDate,
      registrationDeadline: formData.registrationDeadline,
      mode: formData.mode,
      location: formData.location,
      minTeamSize: parseInt(formData.minTeamSize),
      maxTeamSize: parseInt(formData.maxTeamSize),
      judgingCriteria: criteriaArray,
      entryFee: parseFloat(formData.entryFee) || 0,
      problemAssignmentMode: formData.problemAssignmentMode,
      banner: formData.banner,
      sponsors: formData.sponsors ? formData.sponsors.split(',').map(s => s.trim()).filter(Boolean) : [],
      eligibility: {
        maxGradYear: formData.maxGradYear ? Number(formData.maxGradYear) : undefined,
        minCgpa: formData.minCgpa ? Number(formData.minCgpa) : undefined,
        requiredSkills: formData.requiredSkills ? formData.requiredSkills.split(',').map(s => s.trim()).filter(Boolean) : [],
        collegeOnly: !!formData.collegeOnly,
        country: formData.country || '',
        minAge: formData.minAge ? Number(formData.minAge) : undefined
      },
      rules: formData.rules,
      resources: formData.resources,
      timeline: formData.timeline,
      problemStatements: problemStatements.filter(p => p.title.trim()),
      isDraft: true // Always start as draft – organizer must pay to publish
    };

    try {
      let response;
      if (isEditMode) {
        response = await API.put(`/hackathons/${id}`, payload);
      } else {
        response = await API.post('/hackathons', payload);
      }

      if (response.data.success) {
        navigate(isEditMode ? `/hackathons/${id}` : '/manage-hackathons');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to submit hackathon event');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-screen w-screen flex-col items-center justify-center bg-[#0b0f19] text-white">
        <div className="h-16 w-16 animate-spin rounded-full border-t-4 border-indigo-500 border-opacity-70"></div>
        <p className="mt-4 text-slate-400 font-medium">Loading form details...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b0f19] py-12 px-4 md:px-8 text-white">
      <div className="max-w-3xl mx-auto rounded-2xl border border-slate-800 bg-slate-900/40 p-8 backdrop-blur-xl shadow-2xl">
        
        <div className="mb-8 border-b border-slate-800 pb-4 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-extrabold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              {isEditMode ? 'Edit Hackathon' : 'Create Hackathon'}
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              {isEditMode ? 'Modify hackathon configuration settings' : 'Configure and launch a new hackathon event'}
            </p>
          </div>
          <button
            onClick={() => navigate(-1)}
            className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold px-3 py-1.5 rounded-lg transition-all"
          >
            Cancel
          </button>
        </div>

        {error && (
          <div className="mb-6 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Title */}
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Hackathon Title *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950/60 px-4 py-2 text-sm text-white transition-all focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                placeholder="Global AI Hackathon 2026"
                required
              />
            </div>

            {/* Theme */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Theme / Target Focus *
              </label>
              <input
                type="text"
                name="theme"
                value={formData.theme}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950/60 px-4 py-2 text-sm text-white transition-all focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                placeholder="e.g. AI, Web3, FinTech"
                required
              />
            </div>

            {/* Mode */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Event Mode *
              </label>
              <select
                name="mode"
                value={formData.mode}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950/80 px-4 py-2 text-sm text-white transition-all focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              >
                <option value="Online">Online (Virtual)</option>
                <option value="Offline">Offline (Physical Venue)</option>
              </select>
            </div>

            {/* Location (conditional) */}
            {formData.mode === 'Offline' && (
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Venue Location *
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950/60 px-4 py-2 text-sm text-white transition-all focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  placeholder="Silicon Valley Convention Center, Hall B"
                  required
                />
              </div>
            )}

            {/* Description */}
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Hackathon Description *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950/60 px-4 py-2 text-sm text-white transition-all focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                placeholder="Detail guidelines, rules, rewards, and roadmap..."
                rows="5"
                required
              ></textarea>
            </div>

            {/* Dates */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Registration Deadline *
              </label>
              <input
                type="datetime-local"
                name="registrationDeadline"
                value={formData.registrationDeadline}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950/60 px-4 py-2 text-sm text-white transition-all focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Start Date & Time *
              </label>
              <input
                type="datetime-local"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950/60 px-4 py-2 text-sm text-white transition-all focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                End Date & Time *
              </label>
              <input
                type="datetime-local"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950/60 px-4 py-2 text-sm text-white transition-all focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                required
              />
            </div>

            {/* Team sizes */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Min Team Size
                </label>
                <input
                  type="number"
                  name="minTeamSize"
                  value={formData.minTeamSize}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950/60 px-4 py-2 text-sm text-white transition-all focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  min="1"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Max Team Size
                </label>
                <input
                  type="number"
                  name="maxTeamSize"
                  value={formData.maxTeamSize}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950/60 px-4 py-2 text-sm text-white transition-all focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  min="1"
                />
              </div>
            </div>

            {/* Judging Criteria */}
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Judging Criteria (Comma separated values)
              </label>
              <input
                type="text"
                name="judgingCriteria"
                value={formData.judgingCriteria}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950/60 px-4 py-2 text-sm text-white transition-all focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono"
                placeholder="Innovation, UI/UX, Documentation, Scalability"
              />
              <span className="text-[10px] text-slate-500 mt-1 block font-mono">
                Leave blank to use defaults (Innovation, Technical Complexity, UI/UX, Functionality, Scalability, Documentation, Presentation).
              </span>
            </div>
          </div>

          {/* Banner & Sponsors */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono">
                Banner Image URL
              </label>
              <input
                type="url"
                name="banner"
                value={formData.banner}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950/60 px-4 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none font-mono"
                placeholder="https://images.unsplash.com/..."
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono">
                Sponsors (Comma separated)
              </label>
              <input
                type="text"
                name="sponsors"
                value={formData.sponsors}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950/60 px-4 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none font-mono"
                placeholder="Google, Microsoft, OpenAI"
              />
            </div>
          </div>

          {/* Eligibility Section */}
          <div className="border border-indigo-500/20 bg-indigo-500/5 rounded-xl p-5 mt-6 space-y-4">
            <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-widest font-mono">// ELIGIBILITY_RULES</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-400">Max Graduation Year</label>
                <input
                  type="number"
                  name="maxGradYear"
                  value={formData.maxGradYear}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-1.5 text-xs text-white focus:border-indigo-500 focus:outline-none"
                  placeholder="e.g. 2027"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-400">Min CGPA</label>
                <input
                  type="number"
                  step="0.1"
                  name="minCgpa"
                  value={formData.minCgpa}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-1.5 text-xs text-white focus:border-indigo-500 focus:outline-none"
                  placeholder="e.g. 8.0"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-400">Required Skills</label>
                <input
                  type="text"
                  name="requiredSkills"
                  value={formData.requiredSkills}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-1.5 text-xs text-white focus:border-indigo-500 focus:outline-none"
                  placeholder="React, Python"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-400">Country</label>
                <input
                  type="text"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-1.5 text-xs text-white focus:border-indigo-500 focus:outline-none"
                  placeholder="e.g. India"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-400">Min Age</label>
                <input
                  type="number"
                  name="minAge"
                  value={formData.minAge}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-1.5 text-xs text-white focus:border-indigo-500 focus:outline-none"
                  placeholder="e.g. 18"
                />
              </div>
              <div className="flex items-center gap-2 mt-5">
                <input
                  type="checkbox"
                  id="collegeOnly"
                  name="collegeOnly"
                  checked={formData.collegeOnly}
                  onChange={e => setFormData(prev => ({ ...prev, collegeOnly: e.target.checked }))}
                  className="rounded border-slate-700 bg-slate-950 text-indigo-500 focus:ring-indigo-500"
                />
                <label htmlFor="collegeOnly" className="text-[10px] font-bold uppercase text-slate-400 cursor-pointer select-none">
                  College Only
                </label>
              </div>
            </div>
          </div>

          {/* Rules, Resources & Timeline Textareas */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono">
                Event Rules / Guidelines
              </label>
              <textarea
                name="rules"
                value={formData.rules}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950/60 px-4 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none font-mono"
                placeholder="1. Plagiarism is strictly prohibited.
2. Teams must develop their solution during the event timeline."
                rows="3"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono">
                Sponsors & Resources / Timeline Description
              </label>
              <textarea
                name="resources"
                value={formData.resources}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950/60 px-4 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none font-mono"
                placeholder="Links to APIs, SDKs, boilerplates, or schedule descriptions..."
                rows="3"
              />
            </div>
          </div>

          {/* ─── Entry Fee ─── */}
          <div className="mt-6">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
              Entry Fee (₹) — Leave 0 for Free
            </label>
            <input
              type="number"
              name="entryFee"
              value={formData.entryFee}
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950/60 px-4 py-2 text-sm text-white transition-all focus:border-indigo-500 focus:outline-none"
              min="0"
              placeholder="0"
            />
          </div>

          {/* ─── Problem Statements ─── */}
          <div className="mt-6 space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Problem Statements
              </label>
              <div className="flex gap-3 items-center">
                <select
                  name="problemAssignmentMode"
                  value={formData.problemAssignmentMode}
                  onChange={handleChange}
                  className="text-xs rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-300 focus:outline-none focus:border-indigo-500"
                >
                  <option value="Manual">Option A: Participants Choose</option>
                  <option value="Random">Option B: Random Assignment</option>
                </select>
                <button
                  type="button"
                  onClick={() => setProblemStatements(prev => [...prev, { title: '', description: '' }])}
                  className="text-xs rounded-lg bg-indigo-500/10 border border-indigo-500/30 px-3 py-2 text-indigo-400 hover:bg-indigo-500/20 font-bold"
                >
                  + Add Problem
                </button>
              </div>
            </div>
            {problemStatements.map((ps, idx) => (
              <div key={idx} className="border border-white/5 rounded-xl p-4 bg-slate-950/30 space-y-3 relative">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-bold text-slate-500 uppercase">Problem {idx + 1}</span>
                  {problemStatements.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setProblemStatements(prev => prev.filter((_, i) => i !== idx))}
                      className="text-red-400 text-[10px] hover:text-red-300"
                    >
                      Remove
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  value={ps.title}
                  onChange={e => setProblemStatements(prev => prev.map((p, i) => i === idx ? { ...p, title: e.target.value } : p))}
                  placeholder="Problem Title (e.g. Rural Healthcare Access)"
                  className="w-full rounded-lg border border-slate-700 bg-slate-950/60 px-4 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
                />
                <textarea
                  value={ps.description}
                  onChange={e => setProblemStatements(prev => prev.map((p, i) => i === idx ? { ...p, description: e.target.value } : p))}
                  placeholder="Detailed problem description..."
                  className="w-full rounded-lg border border-slate-700 bg-slate-950/60 px-4 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
                  rows="2"
                ></textarea>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-xl border border-yellow-500/20 bg-yellow-500/5 p-4 text-[10px] text-yellow-400 font-mono">
            ⚠ This hackathon will be saved as a DRAFT. Go to Organizer Console → Pay Publishing Fee to make it LIVE.
          </div>

          <button
            type="submit"
            className="w-full mt-4 flex justify-center rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:brightness-110 active:scale-[0.98] disabled:opacity-50"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <svg className="h-4 w-4 animate-spin text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Saving configuration...
              </span>
            ) : isEditMode ? (
              'Save Config'
            ) : (
              'Create Hackathon'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateHackathon;
