import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import GameShell from '../../components/GameShell.jsx';
import useHighScore from '../../hooks/useHighScore.js';
import { beep } from '../../utils/sound.js';
import { newBoard, move, canMove } from './game2048Logic.js';
import './game2048.css';
const COLORS = { 2: '#22d3ee', 4: '#38bdf8', 8: '#818cf8', 16: '#a855f7', 32: '#d946ef', 64: '#f472b6', 128: '#fb923c', 256: '#f97316', 512: '#ef4444', 1024: '#eab308', 2048: '#22c55e' };
const KEYS = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down', a: 'left', d: 'right', w: 'up', s: 'down' };
export default function Game2048() {
  const [board, setBoard] = useState(newBoard); const [score, setScore] = useState(0); const [status, setStatus] = useState('idle');
  const { best, submit } = useHighScore('2048');
  const ref = useRef({}); ref.current = { board, score, status };
  const start = () => { setBoard(newBoard()); setScore(0); setStatus('playing'); };
  const pause = () => setStatus((s) => (s === 'playing' ? 'paused' : s === 'paused' ? 'playing' : s));
  const go = (dir) => {
    const { board: b, score: sc, status: st } = ref.current; if (st !== 'playing') return;
    const r = move(b, dir); if (!r.moved) return;
    const total = sc + r.pts; setBoard(r.board); setScore(total); beep(r.pts ? 520 : 320, 0.05);
    if (!canMove(r.board)) { setStatus('over'); submit(total); beep(120, 0.3, 'sawtooth'); }
  };
  useEffect(() => {
    const k = (e) => { const d = KEYS[e.key]; if (d) { e.preventDefault(); go(d); } };
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  }, []);
  const touch = useRef(null); // swipe support
  const onDown = (e) => { touch.current = [e.clientX, e.clientY]; };
  const onUp = (e) => {
    if (!touch.current) return; const dx = e.clientX - touch.current[0]; const dy = e.clientY - touch.current[1]; touch.current = null;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 25) return;
    go(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'));
  };
  return (
    <GameShell title="2048" score={score} best={best} status={status} onStart={start} onPause={pause} onRestart={start}
      instructions="Arrow keys / WASD or swipe to slide all tiles. Equal tiles merge into one. Reach 2048, and keep going for a high score. No moves left = game over.">
      <div className="g2048-board" onPointerDown={onDown} onPointerUp={onUp}>
        {board.flat().map((v, i) => (
          <motion.div key={i + '-' + v} initial={{ scale: v ? 0.7 : 1 }} animate={{ scale: 1 }} className="g2048-tile"
            style={v ? { background: COLORS[v] || '#fff', color: '#06091a', boxShadow: `0 0 14px ${COLORS[v] || '#fff'}` } : undefined}>{v || ''}</motion.div>
        ))}
      </div>
    </GameShell>
  );
}
