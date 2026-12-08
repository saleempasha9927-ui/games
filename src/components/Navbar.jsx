import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Search, Sun, Moon, Menu, X } from 'lucide-react';
export default function Navbar({ theme, setTheme }) {
  const [open, setOpen] = useState(false); const [q, setQ] = useState(''); const [showSearch, setShowSearch] = useState(false);
  const nav = useNavigate();
  const links = [['/', 'Home'], ['/games', 'All Games'], ['/games#categories', 'Categories'], ['/leaderboard', 'Leaderboard']];
  const submit = (e) => { e.preventDefault(); nav('/games?q=' + encodeURIComponent(q)); setShowSearch(false); setOpen(false); };
  return (
    <header className="glass sticky top-3 z-40 mx-3 mt-3 px-5 py-3">
      <div className="flex items-center justify-between gap-4">
        <Link to="/" className="text-2xl font-black tracking-widest neon-text">ARCADEVERSE</Link>
        <nav className="hidden md:flex gap-6">
          {links.map(([to, label]) => <NavLink key={label} to={to} className="muted hover:text-white font-semibold">{label}</NavLink>)}
        </nav>
        <div className="flex items-center gap-3">
          <button aria-label="Search" onClick={() => setShowSearch((s) => !s)}><Search size={20} /></button>
          <button aria-label="Toggle theme" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}</button>
          <button className="md:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {showSearch && <form onSubmit={submit} className="mt-3"><input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search games..." className="w-full rounded-xl bg-transparent border px-4 py-2 outline-none" style={{ borderColor: 'var(--border)' }} /></form>}
      {open && <nav className="md:hidden mt-3 flex flex-col gap-3">{links.map(([to, label]) => <Link key={label} to={to} onClick={() => setOpen(false)} className="font-semibold">{label}</Link>)}</nav>}
    </header>
  );
}
