import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { games, categories } from '../utils/gameData.js';
import GameCard from '../components/GameCard.jsx';
import { LeaderboardTable } from './Leaderboard.jsx';
export default function Home() {
  const trending = [...games].sort((a, b) => b.popularity - a.popularity);
  return (
    <div className="max-w-6xl mx-auto px-4">
      <section className="py-20 text-center relative">
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-5xl md:text-7xl font-black neon-text">ENTER THE ARCADEVERSE</motion.h1>
        <p className="muted mt-4 text-lg">Play More. Challenge Yourself. Beat Every Record.</p>
        <div className="flex gap-4 justify-center mt-8">
          <Link to="/games" className="btn btn-primary">Explore Games</Link>
          <Link to={'/play/' + trending[0].id} className="btn">Featured Game</Link>
        </div>
        <motion.div animate={{ y: [0, -14, 0], rotate: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 4 }} className="text-8xl mt-10 select-none">🕹️</motion.div>
        {['👾', '🚀', '⭐', '🎮'].map((e, i) => <motion.span key={e} className="absolute text-4xl opacity-70" style={{ left: `${10 + i * 25}%`, top: `${10 + (i % 2) * 60}%` }} animate={{ y: [0, -20, 0] }} transition={{ repeat: Infinity, duration: 3 + i }}>{e}</motion.span>)}
      </section>
      <h2 className="text-2xl font-extrabold mb-4">Featured Games</h2>
      <div className="grid gap-6 md:grid-cols-3">{trending.slice(0, 3).map((g) => <GameCard key={g.id} game={g} />)}</div>
      <h2 id="categories" className="text-2xl font-extrabold mt-14 mb-4">Categories</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">{categories.map((c) => <Link key={c} to={'/games?cat=' + encodeURIComponent(c)} className="glass p-6 text-center font-bold hover:scale-105 transition">{c}</Link>)}</div>
      <h2 className="text-2xl font-extrabold mt-14 mb-4">Trending</h2>
      <div className="scroll-x">{trending.map((g) => <GameCard key={g.id} game={g} />)}</div>
      <h2 className="text-2xl font-extrabold mt-14 mb-4">Leaderboard</h2>
      <LeaderboardTable />
    </div>
  );
}
