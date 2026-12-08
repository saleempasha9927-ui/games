import { useEffect, useRef, useState } from 'react';
import GameShell from '../../components/GameShell.jsx';
import useHighScore from '../../hooks/useHighScore.js';
import { beep } from '../../utils/sound.js';
import { newDeck, finalScore } from './memoryLogic.js';
import './memory.css';
export default function MemoryGame() {
  const [deck, setDeck] = useState(newDeck); const [picked, setPicked] = useState([]); const [moves, setMoves] = useState(0);
  const [status, setStatus] = useState('idle'); const [score, setScore] = useState(0);
  const lock = useRef(false);
  const { best, submit } = useHighScore('memory');
  const start = () => { setDeck(newDeck()); setPicked([]); setMoves(0); setScore(0); lock.current = false; setStatus('playing'); };
  const pause = () => setStatus((s) => (s === 'playing' ? 'paused' : s === 'paused' ? 'playing' : s));
  const flip = (id) => {
    if (status !== 'playing' || lock.current) return;
    const c = deck.find((x) => x.id === id); if (c.flipped || c.matched) return;
    beep(440, 0.04);
    const d = deck.map((x) => (x.id === id ? { ...x, flipped: true } : x)); const p = [...picked, id];
    setDeck(d); setPicked(p);
    if (p.length < 2) return;
    setMoves((m) => m + 1); lock.current = true;
    const [a, b] = p.map((i) => d.find((x) => x.id === i));
    setTimeout(() => {
      const hit = a.face === b.face;
      const nd = d.map((x) => (p.includes(x.id) ? (hit ? { ...x, matched: true } : { ...x, flipped: false }) : x));
      setDeck(nd); setPicked([]); lock.current = false;
      if (hit) beep(780, 0.1);
      if (nd.every((x) => x.matched)) { const s = finalScore(moves + 1); setScore(s); submit(s); setStatus('over'); }
    }, 700);
  };
  return (
    <GameShell title="Memory Match" score={score} best={best} status={status} onStart={start} onPause={pause} onRestart={start}
      instructions="Click or tap cards to flip two at a time. Match all 8 pairs in as few moves as you can. Score = 1000 − 25 per move (min 100), awarded when you finish.">
      <div>
        <div className="mem-grid">{deck.map((c) => <button key={c.id} onClick={() => flip(c.id)} className={'mem-card ' + (c.flipped || c.matched ? 'show ' : '') + (c.matched ? 'matched' : '')}>{c.flipped || c.matched ? c.face : '?'}</button>)}</div>
        <p className="text-center mt-3 muted">Moves: {moves}</p>
      </div>
    </GameShell>
  );
}
