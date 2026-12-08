import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { getFavorites, toggleFavorite } from '../utils/storage.js';
export default function GameCard({ game }) {
  const [fav, setFav] = useState(() => getFavorites().includes(game.id));
  return (
    <motion.div whileHover={{ y: -8, rotateX: 4, rotateY: -4, scale: 1.03 }} style={{ perspective: 800 }} className="glass p-5 flex flex-col gap-3 relative">
      <button aria-label="Favorite" className="absolute top-4 right-4" onClick={() => setFav(toggleFavorite(game.id).includes(game.id))}><Heart size={20} fill={fav ? '#fb923c' : 'none'} color="#fb923c" /></button>
      <div className="h-32 rounded-xl grid place-items-center text-6xl" style={{ background: 'linear-gradient(135deg,rgba(168,85,247,.35),rgba(34,211,238,.25))' }}>{game.emoji}</div>
      <div className="text-xs font-bold uppercase text-neon-orange">{game.category}</div>
      <h3 className="text-xl font-extrabold">{game.name}</h3>
      <p className="muted text-sm flex-1">{game.desc}</p>
      <Link to={'/play/' + game.id} className="btn btn-primary text-center">Play Now</Link>
    </motion.div>
  );
}
