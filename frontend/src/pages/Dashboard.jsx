import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-[#0b0f19] text-white">
      {/* Navbar */}
      <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            HackVerse
          </span>
          <span className="px-2 py-0.5 rounded text-xs bg-slate-800 text-slate-300 font-medium">
            v1.0.0
          </span>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm font-semibold">{user?.name}</p>
            <p className="text-xs text-indigo-400 capitalize">{user?.role}</p>
          </div>
          <button
            onClick={logout}
            className="rounded-lg bg-slate-800 hover:bg-slate-700 px-3.5 py-1.5 text-xs font-semibold text-slate-200 transition-all active:scale-[0.98]"
          >
            Log Out
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* Hero Welcome banner */}
        <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-indigo-950/40 via-slate-900/40 to-slate-950/40 p-8 shadow-xl">
          <h1 className="text-4xl font-extrabold text-white leading-tight">
            Welcome back, <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">{user?.name}</span>!
          </h1>
          <p className="mt-2 text-slate-400 max-w-xl">
            You are logged into the platform as a <strong className="text-indigo-400 capitalize">{user?.role}</strong>. Here is where you will manage and participate in hackathons.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/hackathons"
              className="rounded-lg bg-indigo-600 hover:bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all"
            >
              Browse Hackathons
            </Link>
            <Link
              to="/teams/my"
              className="rounded-lg bg-slate-800 hover:bg-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-200 border border-slate-750 transition-all"
            >
              My Teams & Projects
            </Link>
            {(user?.role === 'Organizer' || user?.role === 'Admin') && (
              <Link
                to="/manage-hackathons"
                className="rounded-lg bg-slate-800 hover:bg-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-200 border border-slate-750 transition-all"
              >
                Go to Organizer Console
              </Link>
            )}
          </div>

          {/* User profile card details */}
          <div className="mt-8 border-t border-slate-800 pt-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4">
              Your Profile Summary
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-lg bg-slate-950/50 p-4 border border-slate-900">
                <span className="text-xs text-slate-500 block uppercase">Email Address</span>
                <span className="text-sm text-slate-300 font-medium">{user?.email}</span>
              </div>
              <div className="rounded-lg bg-slate-950/50 p-4 border border-slate-900">
                <span className="text-xs text-slate-500 block uppercase">Account Role</span>
                <span className="text-sm text-indigo-400 font-medium capitalize">{user?.role}</span>
              </div>
            </div>
            {user?.profile?.bio && (
              <div className="mt-4 rounded-lg bg-slate-950/50 p-4 border border-slate-900">
                <span className="text-xs text-slate-500 block uppercase">Short Biography</span>
                <p className="text-sm text-slate-300 mt-1">{user?.profile?.bio}</p>
              </div>
            )}
          </div>
        </div>

        {/* Roles information info boxes */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl border border-slate-800 bg-slate-900/20 p-6">
            <h3 className="font-semibold text-slate-300 mb-2">Hackathon Center</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Explore active registrations, view leaderboards, and check details of ongoing virtual or physical hackathon tournaments.
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/20 p-6">
            <h3 className="font-semibold text-slate-300 mb-2">Next Steps</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              In the upcoming phases, we will create the Hackathon creation workflow, registration pipelines, teams forming workspace, and judging systems.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
