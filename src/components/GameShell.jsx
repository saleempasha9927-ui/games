import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Play, Pause, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { isMuted, toggleMute } from '../utils/sound.js';
// Common UI for every game: title, score/best, buttons, instructions, game-over overlay.
// status: 'idle' | 'playing' | 'paused' | 'over'. Space = start / pause.
export default function GameShell({ title, instructions, score, best, status, onStart, onPause, onRestart, children }) {
  const [muted, setMuted] = useState(isMuted());
  useEffect(() => {
    const k = (e) => { if (e.code !== 'Space') return; e.preventDefault(); if (status === 'idle' || status === 'over') onStart(); else onPause(); };
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  });
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Link to="/games" className="btn inline-flex items-center gap-2 mb-4"><ArrowLeft size={16} /> Back to Arcade</Link>
      <div className="glass p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h1 className="text-3xl font-black neon-text">{title}</h1>
          <div className="flex gap-4 font-bold"><span>Score: {score}</span><span className="text-neon-orange">Best: {best}</span></div>
        </div>
        <div className="relative flex justify-center">
          {children}
          {status !== 'playing' && (
            <div className="absolute inset-0 grid place-items-center rounded-xl" style={{ background: 'rgba(5,8,20,.75)' }}>
              <div className="text-center">
                <div className="text-3xl font-black mb-3">{status === 'over' ? 'GAME OVER' : status === 'paused' ? 'PAUSED' : title}</div>
                {status === 'over' && <div className="mb-3">Score {score}</div>}
                <button className="btn btn-primary" onClick={status === 'paused' ? onPause : onStart}>{status === 'paused' ? 'Resume' : status === 'over' ? 'Play Again' : 'Play'}</button>
              </div>
            </div>
          )}
        </div>
        <div className="flex gap-3 justify-center mt-4">
          <button className="btn" onClick={onPause} disabled={status === 'idle' || status === 'over'} aria-label="Pause">{status === 'paused' ? <Play size={18} /> : <Pause size={18} />}</button>
          <button className="btn" onClick={onRestart} aria-label="Restart"><RotateCcw size={18} /></button>
          <button className="btn" onClick={() => setMuted(toggleMute())} aria-label="Mute">{muted ? <VolumeX size={18} /> : <Volume2 size={18} />}</button>
        </div>
        <p className="muted text-sm text-center mt-4"><b>How to play:</b> {instructions}</p>
      </div>
    </div>
  );
}
