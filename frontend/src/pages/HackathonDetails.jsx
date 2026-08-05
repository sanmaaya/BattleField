import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { STATIC_HACKATHONS } from '../services/staticData';

const HackathonDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [hackathon, setHackathon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [myTeams, setMyTeams] = useState([]);
  const [newTeamName, setNewTeamName] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [regError, setRegError] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentType, setPaymentType] = useState(''); // 'Publishing' or 'Entry'
  const [payingTeamId, setPayingTeamId] = useState(null);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [realDbId, setRealDbId] = useState(null);

  const fetchHackathonDetails = async () => {
    try {
      // If static ID, bypass API and load from static array directly
      if (id && id.startsWith('static-')) {
        const staticH = STATIC_HACKATHONS.find(h => h._id === id);
        if (staticH) {
          setHackathon(staticH);
          setLoading(false);
          // Try to look up real DB ID by title in backend
          try {
            const res = await API.get('/hackathons', { params: { search: staticH.title } });
            if (res.data.success && res.data.data?.length > 0) {
              const dbMatch = res.data.data.find(h => h.title.toLowerCase() === staticH.title.toLowerCase());
              if (dbMatch) {
                setRealDbId(dbMatch._id);
                // Fetch user teams if logged in
                if (user) {
                  const teamsRes = await API.get('/teams/my');
                  if (teamsRes.data.success) {
                    setMyTeams(teamsRes.data.data);
                  }
                }
              }
            }
          } catch (e) {
            console.warn('API error searching for matching db hackathon:', e);
          }
          return;
        }
      }

      const response = await API.get(`/hackathons/${id}`);
      if (response.data.success) {
        setHackathon(response.data.data);
      }

      if (user) {
        const teamsRes = await API.get('/teams/my');
        if (teamsRes.data.success) {
          setMyTeams(teamsRes.data.data);
        }
      }
    } catch (err) {
      // Fallback search in static array
      const staticH = STATIC_HACKATHONS.find(h => h._id === id);
      if (staticH) {
        console.warn('API error fetching hackathon details, falling back to static data:', err);
        setHackathon(staticH);
      } else {
        setError(err.response?.data?.error || 'Failed to retrieve hackathon details');
      }
    } finally {
      setLoading(false);
    }
  };

  const checkUserEligibility = () => {
    if (!hackathon || !hackathon.eligibility || !user) return { eligible: true };
    const { maxGradYear, minCgpa, requiredSkills, collegeOnly } = hackathon.eligibility;
    const profile = user.profile || {};

    if (maxGradYear && profile.graduationYear && profile.graduationYear > maxGradYear) {
      return { eligible: false, reason: `Graduation year must be <= ${maxGradYear} (your profile is ${profile.graduationYear})` };
    }
    if (minCgpa && profile.cgpa && profile.cgpa < minCgpa) {
      return { eligible: false, reason: `Minimum CGPA required is ${minCgpa} (your profile is ${profile.cgpa})` };
    }
    if (collegeOnly && !profile.college) {
      return { eligible: false, reason: 'This hackathon is open to college students only. Please update your profile.' };
    }
    if (requiredSkills && requiredSkills.length > 0) {
      const userSkills = (profile.skills || []).map(s => s.toLowerCase());
      const hasRequiredSkill = requiredSkills.some(skill => userSkills.includes(skill.toLowerCase()));
      if (!hasRequiredSkill) {
        return { eligible: false, reason: `You must possess at least one of these skills: ${requiredSkills.join(', ')}` };
      }
    }
    return { eligible: true };
  };

  const handleConfirmPayment = async () => {
    setPaymentLoading(true);
    try {
      if (paymentType === 'Publishing') {
        const res = await API.post(`/hackathons/${id}/pay-publishing-fee`);
        if (res.data.success) {
          alert('Publishing fee paid successfully! Your hackathon is now LIVE.');
          setShowPaymentModal(false);
          fetchHackathonDetails();
        }
      } else if (paymentType === 'Entry' && payingTeamId) {
        const res = await API.post(`/teams/${payingTeamId}/pay-entry-fee`);
        if (res.data.success) {
          alert('Entry fee paid successfully! Registration Confirmed.');
          setShowPaymentModal(false);
          fetchHackathonDetails();
        }
      }
    } catch (err) {
      alert(err.response?.data?.error || 'Payment failed');
    } finally {
      setPaymentLoading(false);
    }
  };

  useEffect(() => {
    fetchHackathonDetails();
  }, [id, user]);

  const handleToggleRegistration = async () => {
    try {
      const response = await API.patch(`/hackathons/${id}/registration`);
      if (response.data.success) {
        setHackathon((prev) => ({
          ...prev,
          isRegistrationOpen: response.data.data.isRegistrationOpen
        }));
      }
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to toggle registration');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this hackathon event permanently?')) {
      return;
    }

    setIsDeleting(true);
    try {
      const response = await API.delete(`/hackathons/${id}`);
      if (response.data.success) {
        navigate('/manage-hackathons');
      }
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to delete hackathon');
      setIsDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen w-screen flex-col items-center justify-center bg-slate-950 text-white">
        <div className="h-12 w-12 animate-spin rounded-full border-t-2 border-indigo-500"></div>
        <p className="mt-4 text-slate-400 font-mono text-xs uppercase tracking-widest">FETCHING_CONFIG // HACKVERSE_SYSTEM</p>
      </div>
    );
  }

  if (error || !hackathon) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-center text-white cyber-bg">
        <div className="rounded-xl border border-red-950 bg-red-950/20 p-8 max-w-md">
          <h2 className="text-xl font-bold uppercase text-red-400 mb-2">Error Loading Event</h2>
          <p className="text-slate-400 mb-6 font-mono text-xs">[ERROR] // {error || 'Hackathon not found'}</p>
          <Link to="/hackathons" className="rounded-lg bg-slate-900 border border-white/10 px-4 py-2 text-xs font-bold text-slate-200">
            Back to Arena
          </Link>
        </div>
      </div>
    );
  }

  const isOwner = user && (user._id === hackathon.organizer?._id || user.role === 'Admin');

  const formatDate = (dateStr) => {
    const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateStr).toLocaleDateString('en-US', options);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white cyber-bg grid-bg relative flex flex-col justify-between">
      <div>
        <Header />
        {/* Top navigation */}
      <nav className="border-b border-white/5 bg-slate-950/40 backdrop-blur-md px-6 py-4 flex items-center justify-between">
        <Link to="/hackathons" className="text-xs text-indigo-400 hover:text-indigo-300 font-bold uppercase tracking-widest font-mono">
          ← Back to Arena
        </Link>
        {isOwner && (
          <div className="flex gap-2">
            <button
              onClick={handleToggleRegistration}
              className={`rounded-xl px-3 py-2 text-xs font-bold font-mono border transition-all uppercase ${
                hackathon.isRegistrationOpen
                  ? 'border-orange-500/20 bg-orange-500/10 text-orange-400'
                  : 'border-green-500/20 bg-green-500/10 text-green-400'
              }`}
            >
              {hackathon.isRegistrationOpen ? 'Close Reg' : 'Open Reg'}
            </button>
            <Link
              to={`/hackathons/${id}/edit`}
              className="rounded-xl bg-slate-900 border border-white/10 px-3.5 py-2 text-xs font-bold font-mono text-slate-200 transition-all"
            >
              Edit Config
            </Link>
            <button
              onClick={handleDelete}
              disabled={isDeleting}
              className="rounded-xl bg-red-650/15 border border-red-500/30 hover:bg-red-550/20 px-3.5 py-2 text-xs font-bold font-mono text-red-400 transition-all disabled:opacity-50"
            >
              {isDeleting ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        )}
      </nav>

      {/* Main card */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        {hackathon.isDraft && isOwner && (
          <div className="mb-6 rounded-2xl border border-yellow-500/30 bg-yellow-500/5 p-5 font-mono text-xs text-yellow-400 flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <span className="font-bold uppercase block">// WARNING: TOURNAMENT_IN_DRAFT</span>
              <p className="mt-1 text-slate-350 leading-relaxed">
                This event is currently in Draft mode. It will not be visible to participants on the dashboard search indices until you publish.
              </p>
            </div>
            <button
              onClick={() => {
                setPaymentType('Publishing');
                setShowPaymentModal(true);
              }}
              className="px-4 py-2.5 rounded-xl bg-yellow-500 hover:bg-yellow-400 text-slate-950 font-bold uppercase tracking-wider transition-all flex-shrink-0"
            >
              Pay Publishing Fee ($99)
            </button>
          </div>
        )}

        <div className="rounded-2xl border border-white/15 bg-slate-900/90 p-8 backdrop-blur-md shadow-2xl relative overflow-hidden z-10">
          <div className="scanline" />

          {/* Cyberpunk Visual Banner Artwork */}
          <div className="relative h-48 w-full -mx-8 -mt-8 mb-8 bg-gradient-to-r from-indigo-950 via-slate-900 to-purple-950 border-b border-indigo-500/25 flex items-end p-6 overflow-hidden">
            {/* Ambient Background Grid & Glows */}
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 mix-blend-lighten pointer-events-none"
              style={{ backgroundImage: 'url("/hackathon_battlefield.png")' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/35 to-transparent pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,transparent_30%,#0f172a_95%)] pointer-events-none" />
            <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/15 blur-3xl pointer-events-none" />
            
            <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end w-full gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-[9px] font-mono uppercase tracking-widest mb-2.5">
                  🛡️ TOURNAMENT_DOSSIER
                </span>
                <h1 className="text-3xl font-black uppercase text-white tracking-tight leading-none">
                  {hackathon.title}
                </h1>
              </div>
              <div className="flex flex-col items-end gap-1.5 self-stretch md:self-auto font-mono text-xs">
                <span className={`text-[9px] font-bold px-3 py-1 rounded border capitalize ${
                  hackathon.status === 'Ongoing'
                    ? 'border-emerald-500/30 bg-emerald-500/15 text-emerald-400'
                    : hackathon.status === 'Upcoming'
                    ? 'border-yellow-500/30 bg-yellow-500/10 text-yellow-350'
                    : 'border-slate-500/30 bg-slate-500/10 text-slate-400'
                }`}>
                  ● {hackathon.status === 'Ongoing' ? 'Live Active' : hackathon.status === 'Upcoming' ? 'Upcoming' : 'Concluded'}
                </span>
              </div>
            </div>
          </div>

          {/* Organizer Info & Theme badge */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/5 pb-5 mb-6 font-mono text-[11px] text-slate-400">
            <div className="flex items-center gap-2">
              <span className="text-slate-600">ORGANIZED BY:</span>
              <strong className="text-slate-300">{hackathon.organizer?.name || 'Battlefield Team'}</strong>
              {hackathon.organizer?.email && <span className="text-slate-600">// {hackathon.organizer?.email}</span>}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-slate-600">THEME:</span>
              <span className="text-indigo-400 font-bold uppercase tracking-wider">{hackathon.theme}</span>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-4 mb-8">
            <h2 className="text-xs font-bold text-slate-500 uppercase tracking-widest font-mono">// CORE OBJECTIVE</h2>
            <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap font-sans font-light">
              {hackathon.description}
            </p>
          </div>

          {/* Creative Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8 z-10 relative">
            
            {/* CARD 1: 🏆 Prize Pool & Entry Fee */}
            <div className="rounded-2xl border border-yellow-500/35 bg-slate-950/60 p-6 space-y-4 shadow-[0_4px_20px_rgba(0,0,0,0.4)] transition-all hover:border-yellow-500/50 hover:shadow-[0_0_15px_rgba(234,179,8,0.1)]">
              <div className="flex items-center justify-between border-b border-yellow-500/10 pb-2">
                <span className="text-[10px] font-bold text-yellow-400 font-mono uppercase tracking-widest">// PRIZES & ENTRY</span>
                <span className="text-yellow-400">🏆</span>
              </div>
              <div className="space-y-1">
                <span className="block text-[9px] uppercase tracking-wider text-slate-400 font-mono">GRAND PRIZE POOL</span>
                <span className="text-2xl font-black text-white font-mono tracking-tight leading-tight block">
                  {hackathon.grandPrize || '$5,000 USD Equivalent'}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div>
                  <span className="block text-[9px] uppercase tracking-wider text-slate-400 font-mono">ENTRY FEE</span>
                  <span className={`text-sm font-extrabold font-mono ${hackathon.entryFee ? 'text-yellow-400' : 'text-emerald-400'}`}>
                    {hackathon.entryFee ? `₹${hackathon.entryFee}` : 'FREE ENTRY'}
                  </span>
                </div>
                <div>
                  <span className="block text-[9px] uppercase tracking-wider text-slate-400 font-mono">SPONSORS</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {hackathon.sponsors?.length > 0 ? (
                      hackathon.sponsors.map((s, idx) => (
                        <span key={idx} className="text-[8px] font-mono text-slate-300 bg-white/5 border border-white/10 px-1.5 py-0.5 rounded">
                          {s}
                        </span>
                      ))
                    ) : (
                      <span className="text-[9px] text-slate-500 font-mono">Platform Sponsored</span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* CARD 2: 📅 Timeline & Schedule */}
            <div className="rounded-2xl border border-blue-500/35 bg-slate-950/60 p-6 space-y-4 shadow-[0_4px_20px_rgba(0,0,0,0.4)] transition-all hover:border-blue-500/50 hover:shadow-[0_0_15px_rgba(59,130,246,0.1)]">
              <div className="flex items-center justify-between border-b border-blue-500/10 pb-2">
                <span className="text-[10px] font-bold text-blue-400 font-mono uppercase tracking-widest">// SCHEDULE & TIMELINE</span>
                <span className="text-blue-400">📅</span>
              </div>
              <div className="space-y-3 font-mono text-xs">
                <div>
                  <span className="text-slate-400 block text-[9px] uppercase tracking-wider">REGISTRATION DEADLINE</span>
                  <span className="text-white font-bold">{formatDate(hackathon.registrationDeadline)}</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-slate-400 block text-[9px] uppercase tracking-wider">STARTS</span>
                    <span className="text-slate-300 font-bold text-[11px]">{formatDate(hackathon.startDate)}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[9px] uppercase tracking-wider">ENDS</span>
                    <span className="text-slate-300 font-bold text-[11px]">{formatDate(hackathon.endDate)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* CARD 3: 📍 Venue & Logistics */}
            <div className="rounded-2xl border border-emerald-500/35 bg-slate-950/60 p-6 space-y-4 shadow-[0_4px_20px_rgba(0,0,0,0.4)] transition-all hover:border-emerald-500/50 hover:shadow-[0_0_15px_rgba(16,185,129,0.1)]">
              <div className="flex items-center justify-between border-b border-emerald-500/10 pb-2">
                <span className="text-[10px] font-bold text-emerald-400 font-mono uppercase tracking-widest">// PLACE & MODE</span>
                <span className="text-emerald-400">📍</span>
              </div>
              <div className="space-y-3 font-mono text-xs">
                <div>
                  <span className="text-slate-400 block text-[9px] uppercase tracking-wider">TOURNAMENT FORMAT</span>
                  <span className="text-white font-bold uppercase tracking-wider text-sm flex items-center gap-1.5 mt-0.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    {hackathon.mode} Mode
                  </span>
                </div>
                {hackathon.mode === 'Offline' && (
                  <div>
                    <span className="text-slate-400 block text-[9px] uppercase tracking-wider">VENUE LOCATION</span>
                    <span className="text-slate-300 font-extrabold">{hackathon.location || 'Announced soon'}</span>
                  </div>
                )}
              </div>
            </div>

            {/* CARD 4: 👥 Squad capacity & Eligibility */}
            <div className="rounded-2xl border border-indigo-500/35 bg-slate-950/60 p-6 space-y-4 shadow-[0_4px_20px_rgba(0,0,0,0.4)] transition-all hover:border-indigo-500/50 hover:shadow-[0_0_15px_rgba(99,102,241,0.1)]">
              <div className="flex items-center justify-between border-b border-indigo-500/10 pb-2">
                <span className="text-[10px] font-bold text-indigo-400 font-mono uppercase tracking-widest">// PEOPLE & SQUAD INFO</span>
                <span className="text-indigo-400">👥</span>
              </div>
              <div className="grid grid-cols-2 gap-4 font-mono text-xs">
                <div>
                  <span className="text-slate-400 block text-[9px] uppercase tracking-wider">SQUAD LIMITS</span>
                  <span className="text-white font-extrabold text-sm">{hackathon.minTeamSize} to {hackathon.maxTeamSize} Members</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[9px] uppercase tracking-wider">ELIGIBILITY</span>
                  <span className="text-indigo-300 font-extrabold">
                    {hackathon.eligibility?.collegeOnly ? 'College Only' : 'Open to All'}
                  </span>
                </div>
              </div>
              {hackathon.eligibility?.requiredSkills?.length > 0 && (
                <div>
                  <span className="text-slate-400 block text-[9px] uppercase tracking-wider font-mono">RECOMMENDED SKILLS</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {hackathon.eligibility.requiredSkills.map((s, idx) => (
                      <span key={idx} className="text-[9px] font-mono text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* Judging Criteria */}
          <div className="mb-8 border-t border-white/5 pt-6">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-4 font-mono">// JUDGING CRITERIA & METRICS</h3>
            <div className="flex flex-wrap gap-2.5">
              {hackathon.judgingCriteria?.map((criterion, index) => (
                <span key={index} className="text-xs bg-slate-900/50 text-indigo-300 border border-indigo-500/20 rounded-xl px-3 py-2 font-bold font-mono uppercase">
                  {criterion}
                </span>
              ))}
            </div>
          </div>

          {/* Problem Statements */}
          {hackathon.problemStatements?.length > 0 && (
            <div className="mb-8">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-4 font-mono">
                // PROBLEM STATEMENTS
                <span className="ml-3 text-[9px] text-indigo-400 border border-indigo-500/20 bg-indigo-500/5 px-2 py-0.5 rounded">
                  {hackathon.problemAssignmentMode === 'Random' ? 'RANDOMLY ASSIGNED' : 'CHOOSE YOUR PROBLEM'}
                </span>
              </h3>
              <div className="space-y-4">
                {hackathon.problemStatements.map((ps, idx) => (
                  <div key={idx} className="rounded-xl border border-white/10 bg-slate-950/30 p-5">
                    <h4 className="font-bold text-slate-200 uppercase text-sm mb-2">{idx + 1}. {ps.title}</h4>
                    {ps.description && <p className="text-xs text-slate-400 leading-relaxed">{ps.description}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-white/5">
            {user ? (
              (() => {
                const registeredTeam = myTeams.find((t) => t.hackathon?._id === id || (realDbId && t.hackathon?._id === realDbId));

                if (registeredTeam) {
                  const needsPayment = hackathon.entryFee > 0 && !registeredTeam.entryFeePaid;
                  return (
                    <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-6 text-center font-mono">
                      <p className="text-xs text-slate-400 uppercase tracking-widest">
                        AGENT REGISTERED UNDER SQUAD:
                      </p>
                      <p className="text-2xl font-black text-indigo-400 mt-2 mb-6 uppercase tracking-wider">
                        {registeredTeam.name}
                      </p>
                      <div className="flex flex-col items-center gap-3">
                        {needsPayment ? (
                          <>
                            <div className="text-xs text-yellow-400 uppercase tracking-wider font-bold">
                              ⚠️ Entry Fee Unpaid (₹{hackathon.entryFee})
                            </div>
                            <p className="text-[10px] text-slate-500 uppercase max-w-xs leading-relaxed">
                              Your team registration is pending payment of the entry fee. The squad leader must pay to activate the squad.
                            </p>
                            <button
                              onClick={() => {
                                setPaymentType('Entry');
                                setPayingTeamId(registeredTeam._id);
                                setShowPaymentModal(true);
                              }}
                              className="rounded-xl bg-yellow-500 hover:bg-yellow-400 text-slate-950 px-6 py-3 text-xs font-bold uppercase tracking-wider transition-all"
                            >
                              Pay Entry Fee (₹{hackathon.entryFee})
                            </button>
                          </>
                        ) : (
                          <Link
                            to="/teams/my"
                            className="rounded-xl bg-gradient-to-r from-indigo-500 to-purple-650 px-6 py-3 text-xs font-bold text-white shadow-lg uppercase tracking-wider"
                          >
                            Access Team Workspace
                          </Link>
                        )}
                      </div>
                    </div>
                  );
                }

                if (!hackathon.isRegistrationOpen) {
                  return (
                    <button
                      className="w-full flex items-center justify-center rounded-xl bg-slate-900 border border-white/5 py-4 text-xs font-bold text-slate-500 font-mono uppercase tracking-widest cursor-not-allowed"
                      disabled
                    >
                      [REGISTRATION_CLOSED]
                    </button>
                  );
                }

                // Eligibility check
                const eligibility = checkUserEligibility();
                if (!eligibility.eligible) {
                  return (
                    <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-6 text-center font-mono">
                      <h3 className="text-sm font-bold uppercase tracking-widest text-red-500">
                        // INELIGIBILITY_WARN
                      </h3>
                      <p className="text-slate-400 text-xs mt-2 uppercase tracking-wide">
                        You do not meet the eligibility requirements for this hackathon:
                      </p>
                      <p className="text-red-400 font-bold mt-2 uppercase text-xs">
                        {eligibility.reason}
                      </p>
                    </div>
                  );
                }

                return (
                  <div className="space-y-6">
                    <div className="text-center font-mono">
                      <h3 className="text-sm font-bold uppercase tracking-widest text-slate-350">
                        // REGISTER_FOR_TOURNAMENT
                      </h3>
                      <p className="text-[10px] text-slate-500 uppercase tracking-wider mt-1">
                        Form a new squad or input a code to join an active squad
                      </p>
                    </div>

                    {/* Terms & Conditions Agreement */}
                    <div className="border border-white/5 bg-slate-950/40 rounded-xl p-4 flex items-start gap-3 font-mono text-[10px] text-slate-400">
                      <input
                        type="checkbox"
                        id="acceptTerms"
                        checked={termsAccepted}
                        onChange={e => setTermsAccepted(e.target.checked)}
                        className="mt-0.5 rounded border-slate-700 bg-slate-950 text-indigo-500 focus:ring-indigo-500 cursor-pointer"
                      />
                      <label htmlFor="acceptTerms" className="cursor-pointer select-none leading-relaxed uppercase">
                        I agree to the Battlefield rules, guidelines, code of conduct, and authorize the evaluation of our source code. I verify that all profile details are accurate.
                      </label>
                    </div>

                    {regError && (
                      <div className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-xs text-red-400 font-mono">
                        [ERROR] // {regError}
                      </div>
                    )}

                    <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 transition-opacity ${termsAccepted ? 'opacity-100' : 'opacity-30 pointer-events-none'}`}>
                      {/* Create Team Form */}
                      <form
                        onSubmit={async (e) => {
                          e.preventDefault();
                          setRegError('');
                          if (!newTeamName.trim()) {
                            setRegError('Please enter a team name');
                            return;
                          }
                          setIsRegistering(true);
                          try {
                            const res = await API.post('/teams', {
                              name: newTeamName,
                              hackathonId: realDbId || id
                            });
                            if (res.data.success) {
                              setNewTeamName('');
                              fetchHackathonDetails();
                            }
                          } catch (err) {
                            setRegError(err.response?.data?.error || 'Registration failed');
                          } finally {
                            setIsRegistering(false);
                          }
                        }}
                        className="rounded-xl border border-white/10 bg-slate-900/10 p-5 flex flex-col justify-between"
                      >
                        <div>
                          <h4 className="text-sm font-bold text-slate-200 mb-1 uppercase font-mono tracking-wider">// CREATE SQUAD</h4>
                          <p className="text-[10px] text-slate-500 mb-4 leading-relaxed font-mono uppercase tracking-wide">
                            Start a new squad as the leader.
                          </p>
                          <input
                            type="text"
                            placeholder="SQUAD NAME..."
                            value={newTeamName}
                            onChange={(e) => setNewTeamName(e.target.value)}
                            className="w-full rounded-xl border border-white/10 bg-slate-900/30 px-3 py-2.5 text-xs text-white placeholder-slate-600 transition-all focus:border-indigo-500 focus:outline-none mb-3 font-mono"
                            disabled={isRegistering}
                          />
                        </div>
                        <button
                          type="submit"
                          className="w-full rounded-xl bg-indigo-600 hover:bg-indigo-500 py-3 text-xs font-bold text-white transition-all uppercase font-mono tracking-wider shadow-lg shadow-indigo-500/10"
                          disabled={isRegistering}
                        >
                          {isRegistering ? 'Registering...' : 'REGISTER_NEW_SQUAD'}
                        </button>
                      </form>

                      {/* Join Team Box */}
                      <div className="rounded-xl border border-white/10 bg-slate-900/10 p-5 flex flex-col justify-between font-mono">
                        <div>
                          <h4 className="text-sm font-bold text-slate-200 mb-1 uppercase tracking-wider">// JOIN SQUAD</h4>
                          <p className="text-[10px] text-slate-500 mb-6 leading-relaxed uppercase tracking-wide">
                            Have an invite code from your squad leader?
                          </p>
                        </div>
                        <Link
                          to="/teams/join"
                          className="w-full rounded-xl border border-indigo-500/30 hover:bg-indigo-550/10 text-center py-3 text-xs font-bold text-indigo-400 transition-all uppercase tracking-wider"
                        >
                          ENTER_INVITE_CODE
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })()
            ) : (
              <div className="text-center rounded-xl border border-white/10 p-6 font-mono">
                <p className="text-xs text-slate-400 uppercase tracking-widest mb-4">Please authenticate to register for this tournament.</p>
                <Link
                  to="/login"
                  className="rounded-xl bg-gradient-to-r from-indigo-500 to-purple-650 px-6 py-3 text-xs font-bold text-white shadow-lg uppercase tracking-wider"
                >
                  Access Terminal
                </Link>
              </div>
            )}
          </div>

        </div>
      </main>

      {/* Cyberpunk Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-md border border-indigo-500/30 bg-slate-950 rounded-2xl p-6 md:p-8 font-mono text-xs text-slate-300 shadow-2xl relative overflow-hidden">
            <div className="scanline"></div>
            
            <div className="flex justify-between items-center border-b border-white/5 pb-3 mb-6">
              <span className="text-indigo-400 font-bold tracking-widest uppercase">// SECURE_GATEWAY_TUNNEL</span>
              <button
                onClick={() => setShowPaymentModal(false)}
                className="text-slate-500 hover:text-white font-bold"
              >
                [✕]
              </button>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-xl border border-indigo-500/20 bg-indigo-500/5 text-center">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Transaction Amount</span>
                <span className="text-2xl font-black text-white mt-1 block">
                  {paymentType === 'Publishing' ? '$99.00' : `₹${hackathon.entryFee}.00`}
                </span>
                <span className="text-[9px] text-indigo-400 mt-1 block uppercase">Purpose: {paymentType === 'Publishing' ? 'Platform Hackathon Publishing' : 'Tournament Squad Admission'}</span>
              </div>

              {/* Credit Card Graphic */}
              <div className="rounded-xl bg-gradient-to-br from-indigo-900 to-purple-950 p-4 border border-white/10 shadow-lg relative overflow-hidden">
                <div className="absolute top-2 right-2 text-indigo-400 font-bold uppercase text-[8px] tracking-widest">HACKVERSE_SECURE</div>
                <div className="h-6 w-8 rounded bg-yellow-500/80 mb-6"></div>
                <div className="text-slate-300 font-mono text-sm tracking-widest mb-3">•••• •••• •••• 4022</div>
                <div className="flex justify-between text-[8px] text-slate-500 uppercase tracking-widest">
                  <div>
                    <span>Card Holder</span>
                    <span className="block text-slate-300 text-[10px] font-bold mt-0.5">{user?.name}</span>
                  </div>
                  <div>
                    <span>Expires</span>
                    <span className="block text-slate-300 text-[10px] font-bold mt-0.5">12/28</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <div>
                  <label className="block text-[10px] uppercase text-slate-500 font-bold">Dummy Card Number</label>
                  <input
                    type="text"
                    defaultValue="4000 1234 5678 4022"
                    disabled
                    className="mt-1 w-full rounded-lg border border-white/5 bg-slate-900/50 px-3 py-2 text-slate-400 focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase text-slate-500 font-bold">Expiry Date</label>
                    <input
                      type="text"
                      defaultValue="12/28"
                      disabled
                      className="mt-1 w-full rounded-lg border border-white/5 bg-slate-900/50 px-3 py-2 text-slate-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase text-slate-500 font-bold">CVV Code</label>
                    <input
                      type="password"
                      defaultValue="982"
                      disabled
                      className="mt-1 w-full rounded-lg border border-white/5 bg-slate-900/50 px-3 py-2 text-slate-400 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <button
                onClick={handleConfirmPayment}
                disabled={paymentLoading}
                className="w-full mt-4 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-650 text-white font-bold uppercase tracking-widest text-[10px] shadow-lg shadow-indigo-500/20 transition-all hover:brightness-110 active:scale-[0.98] disabled:opacity-50"
              >
                {paymentLoading ? 'AUTHORIZING TRANSACTION...' : 'CONFIRM_PAYMENT'}
              </button>
            </div>
          </div>
        </div>
      )}
      </div>
      <Footer />
    </div>
  );
};

export default HackathonDetails;
