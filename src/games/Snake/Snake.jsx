import { useEffect, useRef, useState } from 'react';
import GameShell from '../../components/GameShell.jsx';
import useHighScore from '../../hooks/useHighScore.js';
import { beep } from '../../utils/sound.js';
import { SIZE, newState, step } from './snakeLogic.js';
import './snake.css';
const CELL = 24;
const DIRS = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0] };
export default function Snake() {
  const canvas = useRef(); const st = useRef(newState()); const dir = useRef({ x: 1, y: 0 });
  const [status, setStatus] = useState('idle'); const [score, setScore] = useState(0);
  const { best, submit } = useHighScore('snake');
  const draw = () => {
    const c = canvas.current.getContext('2d'); const s = st.current;
    c.fillStyle = '#050816'; c.fillRect(0, 0, SIZE * CELL, SIZE * CELL);
    c.shadowBlur = 14; c.shadowColor = '#fb923c'; c.fillStyle = '#fb923c';
    c.beginPath(); c.arc(s.food.x * CELL + CELL / 2, s.food.y * CELL + CELL / 2, CELL / 2.8, 0, 7); c.fill();
    c.shadowColor = '#22d3ee';
    s.snake.forEach((p, i) => { c.fillStyle = i === 0 ? '#a855f7' : '#22d3ee'; c.fillRect(p.x * CELL + 1, p.y * CELL + 1, CELL - 2, CELL - 2); });
    c.shadowBlur = 0;
  };
  const start = () => { st.current = newState(); dir.current = { x: 1, y: 0 }; setScore(0); setStatus('playing'); };
  const turn = (dx, dy) => { const l = st.current.lastDir; if (dx !== -l.x || dy !== -l.y) dir.current = { x: dx, y: dy }; }; // block 180° reversal
  const pause = () => setStatus((s) => (s === 'playing' ? 'paused' : s === 'paused' ? 'playing' : s));
  useEffect(draw, [status]);
  useEffect(() => {
    if (status !== 'playing') return;
    const id = setInterval(() => {
      const n = step(st.current, dir.current); st.current = n; setScore(n.score);
      if (n.score > score) beep(660);
      draw();
      if (n.dead) { setStatus('over'); submit(n.score); beep(120, 0.3, 'sawtooth'); }
    }, 110);
    return () => clearInterval(id);
  }, [status]);
  useEffect(() => {
    const k = (e) => { const d = DIRS[e.key] || DIRS[e.key.toLowerCase()]; if (d) { e.preventDefault(); turn(...d); } };
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  }, []);
  const Btn = ({ d, t }) => <button className="btn" onClick={() => turn(...d)}>{t}</button>;
  return (
    <GameShell title="Snake" score={score} best={best} status={status} onStart={start} onPause={pause} onRestart={start}
      instructions="Arrow keys or WASD to steer (D-pad on mobile). Eat orange orbs to grow. Hitting a wall or yourself ends the run. Space pauses.">
      <div>
        <canvas ref={canvas} width={SIZE * CELL} height={SIZE * CELL} className="snake-canvas" />
        <div className="snake-pad"><span /><Btn d={[0, -1]} t="▲" /><span /><Btn d={[-1, 0]} t="◀" /><Btn d={[0, 1]} t="▼" /><Btn d={[1, 0]} t="▶" /></div>
      </div>
    </GameShell>
  );
}
