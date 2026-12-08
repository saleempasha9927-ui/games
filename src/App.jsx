import { useEffect, useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { load, save } from './utils/storage.js';
import Background from './components/Background.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import AllGames from './pages/AllGames.jsx';
import GamePage from './pages/GamePage.jsx';
import Leaderboard from './pages/Leaderboard.jsx';
const NotFound = () => <div className="text-center py-28"><div className="text-8xl font-black neon-text">404</div><p className="muted my-4">This level doesn't exist.</p><Link to="/" className="btn btn-primary">Back to Arcade</Link></div>;
export default function App() {
  const [theme, setTheme] = useState(() => load('theme', 'dark'));
  const [loading, setLoading] = useState(true);
  useEffect(() => { document.documentElement.dataset.theme = theme; save('theme', theme); }, [theme]);
  useEffect(() => { const t = setTimeout(() => setLoading(false), 1200); return () => clearTimeout(t); }, []);
  if (loading) return <div className="fixed inset-0 grid place-items-center"><div className="text-4xl font-black neon-text animate-pulse">ARCADEVERSE</div></div>;
  return (
    <>
      <Background />
      <Navbar theme={theme} setTheme={setTheme} />
      <main className="min-h-[70vh]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/games" element={<AllGames />} />
          <Route path="/play/:id" element={<GamePage />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
