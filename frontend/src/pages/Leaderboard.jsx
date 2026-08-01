import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../services/api';

const Leaderboard = () => {
  const { hackathonId } = useParams();
  const [hackathon, setHackathon] = useState(null);
  const [rankings, setRankings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchLeaderboardData = async () => {
      try {
        const hackathonRes = await API.get(`/hackathons/${hackathonId}`);
        if (hackathonRes.data.success) {
          setHackathon(hackathonRes.data.data);
        }

        const rankingsRes = await API.get(`/reviews/leaderboard/${hackathonId}`);
        if (rankingsRes.data.success) {
          setRankings(rankingsRes.data.data);
        }
      } catch (err) {
        setError(err.response?.data?.error || 'Failed to retrieve rankings details.');
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboardData();
  }, [hackathonId]);

  const getRankBadge = (rank) => {
    switch (rank) {
      case 1:
        return <span className="text-xl inline-block" title="Gold Medal">🥇</span>;
      case 2:
        return <span className="text-xl inline-block" title="Silver Medal">🥈</span>;
      case 3:
        return <span className="text-xl inline-block" title="Bronze Medal">🥉</span>;
      default:
        return <span className="text-slate-500 font-mono text-xs">#{rank}</span>;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white cyber-bg grid-bg relative">
      <nav className="border-b border-white/5 bg-slate-950/40 backdrop-blur-md px-6 py-4 flex items-center justify-between">
        <Link to="/hackathons" className="text-xs text-indigo-400 hover:text-indigo-300 font-bold uppercase tracking-widest font-mono">
          ← Back to Arena
        </Link>
        <span className="text-xs font-bold font-mono text-cyan-400 uppercase">// LEADERBOARD_RANKINGS</span>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="border-b border-white/5 pb-6 mb-8 font-mono">
          <span className="text-[10px] font-bold text-slate-500 tracking-wider uppercase pl-1">// Active Standings</span>
          <h1 className="text-3xl font-black uppercase text-white mt-1">Leaderboard</h1>
          <p className="text-xs text-indigo-400 font-bold uppercase tracking-wider mt-1">{hackathon?.title}</p>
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
        ) : rankings.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-white/10 rounded-2xl bg-white/5 font-mono text-xs text-slate-500">
            NO SQUADS HAVE BEEN EVALUATED YET
          </div>
        ) : (
          <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-6 backdrop-blur-md overflow-hidden relative">
            <div className="scanline"></div>

            {/* Desktop Table View */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs font-mono">
                <thead>
                  <tr className="border-b border-white/10 text-slate-500 font-bold uppercase text-[9px] tracking-widest">
                    <th className="py-4 px-4">Rank</th>
                    <th className="py-4 px-4">Squad (Team)</th>
                    <th className="py-4 px-4">Project Name</th>
                    <th className="py-4 px-4 text-right">Avg Score</th>
                    <th className="py-4 px-4 text-right">Award</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {rankings.map((item) => (
                    <tr
                      key={item.submissionId}
                      className={`hover:bg-white/5 transition-colors ${
                        item.rank <= 3 ? 'bg-indigo-500/5' : ''
                      }`}
                    >
                      <td className="py-4 px-4 font-bold">{getRankBadge(item.rank)}</td>
                      <td className="py-4 px-4 text-slate-200 font-bold uppercase">{item.teamName}</td>
                      <td className="py-4 px-4 text-slate-350">{item.projectName}</td>
                      <td className="py-4 px-4 text-right text-cyan-400 font-bold">{item.totalScore} / 60</td>
                      <td className="py-4 px-4 text-right font-bold text-[10px]">
                        {item.rank === 1 && <span className="text-yellow-400 bg-yellow-500/10 border border-yellow-500/20 px-2 py-0.5 rounded uppercase">Gold Class</span>}
                        {item.rank === 2 && <span className="text-slate-300 bg-slate-300/10 border border-slate-300/20 px-2 py-0.5 rounded uppercase">Silver Class</span>}
                        {item.rank === 3 && <span className="text-orange-400 bg-orange-500/10 border border-orange-500/20 px-2 py-0.5 rounded uppercase">Bronze Class</span>}
                        {item.rank > 3 && <span className="text-slate-500">Contender</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Leaderboard;
