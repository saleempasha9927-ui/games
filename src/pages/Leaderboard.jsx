import { games } from '../utils/gameData.js';
import { getScores } from '../utils/storage.js';
export function LeaderboardTable() {
  const s = getScores();
  const rows = games.map((g) => ({ g, score: s[g.id] || 0 })).sort((a, b) => b.score - a.score);
  return (
    <div className="glass overflow-hidden">
      {rows.map(({ g, score }, i) => (
        <div key={g.id} className="flex items-center justify-between px-5 py-3 border-b" style={{ borderColor: 'var(--border)' }}>
          <span>#{i + 1} {g.emoji} {g.name}</span><b className="text-neon-orange">{score}</b>
        </div>
      ))}
    </div>
  );
}
export default function Leaderboard() {
  return <div className="max-w-3xl mx-auto px-4 py-8"><h1 className="text-4xl font-black neon-text mb-6">Leaderboard</h1><LeaderboardTable /><p className="muted text-sm mt-3">High scores are stored in this browser only.</p></div>;
}
