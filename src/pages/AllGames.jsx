import { useSearchParams } from 'react-router-dom';
import { games, categories } from '../utils/gameData.js';
import { getFavorites, getRecent } from '../utils/storage.js';
import GameGrid from '../components/GameGrid.jsx';
export default function AllGames() {
  const [sp, setSp] = useSearchParams();
  const q = sp.get('q') || ''; const cat = sp.get('cat') || ''; const sort = sp.get('sort') || 'popular'; const favOnly = sp.get('fav') === '1';
  const set = (k, v) => { const n = new URLSearchParams(sp); v ? n.set(k, v) : n.delete(k); setSp(n); };
  const favs = getFavorites();
  let list = games.filter((g) => g.name.toLowerCase().includes(q.toLowerCase()) && (!cat || g.category === cat) && (!favOnly || favs.includes(g.id)));
  list = [...list].sort((a, b) => (sort === 'name' ? a.name.localeCompare(b.name) : b.popularity - a.popularity));
  const recent = getRecent().map((id) => games.find((g) => g.id === id)).filter(Boolean);
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-black neon-text mb-6">All Games</h1>
      <div className="flex flex-wrap gap-3 mb-6">
        <input value={q} onChange={(e) => set('q', e.target.value)} placeholder="Search..." className="glass px-4 py-2 bg-transparent outline-none" />
        <select value={cat} onChange={(e) => set('cat', e.target.value)} className="glass px-3 py-2 bg-transparent"><option value="">All categories</option>{categories.map((c) => <option key={c} value={c} style={{ color: '#000' }}>{c}</option>)}</select>
        <select value={sort} onChange={(e) => set('sort', e.target.value)} className="glass px-3 py-2 bg-transparent"><option value="popular" style={{ color: '#000' }}>Most popular</option><option value="name" style={{ color: '#000' }}>A-Z</option></select>
        <button className={'btn ' + (favOnly ? 'btn-primary' : '')} onClick={() => set('fav', favOnly ? '' : '1')}>Favorites</button>
      </div>
      {recent.length > 0 && <><h2 className="font-bold mb-2">Recently played</h2><div className="mb-8"><GameGrid list={recent.slice(0, 4)} /></div></>}
      <GameGrid list={list} />
    </div>
  );
}
