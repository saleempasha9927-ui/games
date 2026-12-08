import { Link } from 'react-router-dom';
import { Github, Twitter, Instagram, Youtube } from 'lucide-react';
import { categories } from '../utils/gameData.js';
export default function Footer() {
  return (
    <footer className="glass mx-3 mb-3 mt-16 p-8 grid gap-8 md:grid-cols-4">
      <div><div className="text-2xl font-black neon-text">ARCADEVERSE</div><p className="muted mt-2 text-sm">Play more. Challenge yourself. Beat every record.</p></div>
      <div className="flex flex-col gap-1"><b>Navigate</b><Link to="/">Home</Link><Link to="/games">All Games</Link><Link to="/leaderboard">Leaderboard</Link></div>
      <div className="flex flex-col gap-1"><b>Categories</b>{categories.map((c) => <Link key={c} to={'/games?cat=' + encodeURIComponent(c)}>{c}</Link>)}</div>
      <div><b>Follow</b><div className="flex gap-3 mt-2"><Github /><Twitter /><Instagram /><Youtube /></div><p className="muted text-xs mt-6">© {new Date().getFullYear()} ARCADEVERSE</p></div>
    </footer>
  );
}
