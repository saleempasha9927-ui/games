import { useEffect, useRef, useState } from 'react';
import GameShell from '../../components/GameShell.jsx';
import useHighScore from '../../hooks/useHighScore.js';
import { beep } from '../../utils/sound.js';
import { W, H, PH, WIN, newState, update } from './pongLogic.js';
import './pong.css';
export default function Pong() {
  const canvas = useRef(); const st = useRef(newState()); const keys = useRef({ up: false, down: false });
  const [status, setStatus] = useState('idle'); const [score, setScore] = useState(0);
  const { best, submit } = useHighScore('pong');
  const draw = () => {
    const c = canvas.current.getContext('2d'); const s = st.current;
    c.fillStyle = '#050816'; c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(255,255,255,.2)'; c.setLineDash([8, 10]); c.beginPath(); c.moveTo(W / 2, 0); c.lineTo(W / 2, H); c.stroke(); c.setLineDash([]);
    c.shadowBlur = 16; c.shadowColor = '#a855f7'; c.fillStyle = '#a855f7'; c.fillRect(20, s.py, 10, PH);
    c.shadowColor = '#fb923c'; c.fillStyle = '#fb923c'; c.fillRect(W - 30, s.ay, 10, PH);
    c.shadowColor = '#22d3ee'; c.fillStyle = '#22d3ee'; c.beginPath(); c.arc(s.bx, s.by, 8, 0, 7); c.fill(); c.shadowBlur = 0;
    c.fillStyle = '#fff'; c.font = 'bold 32px sans-serif'; c.fillText(s.ps, W / 2 - 60, 40); c.fillText(s.as, W / 2 + 40, 40);
  };
  const start = () => { st.current = newState(); setScore(0); setStatus('playing'); };
  const pause = () => setStatus((s) => (s === 'playing' ? 'paused' : s === 'paused' ? 'playing' : s));
  useEffect(draw, [status]);
  useEffect(() => {
    if (status !== 'playing') return;
    let raf; let last = performance.now();
    const loop = (t) => {
      const dt = Math.min(0.03, (t - last) / 1000); last = t; const s = st.current;
      update(s, dt, (keys.current.down ? 1 : 0) - (keys.current.up ? 1 : 0)).forEach((e) => beep({ hit: 520, wall: 300, point: 880, lose: 150 }[e], 0.06));
      setScore(s.ps); draw();
      if (s.as >= WIN || s.ps >= WIN) { submit(s.ps); setStatus('over'); return; } // first to 5 ends the match
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop); return () => cancelAnimationFrame(raf);
  }, [status]);
  useEffect(() => {
    const set = (v) => (e) => { if (['ArrowUp', 'w', 'W'].includes(e.key)) { e.preventDefault(); keys.current.up = v; } if (['ArrowDown', 's', 'S'].includes(e.key)) { e.preventDefault(); keys.current.down = v; } };
    const d = set(true); const u = set(false);
    window.addEventListener('keydown', d); window.addEventListener('keyup', u);
    return () => { window.removeEventListener('keydown', d); window.removeEventListener('keyup', u); };
  }, []);
  const drag = (e) => { const r = canvas.current.getBoundingClientRect(); st.current.py = Math.min(H - PH, Math.max(0, ((e.clientY - r.top) / r.height) * H - PH / 2)); }; // touch/mouse drag
  return (
    <GameShell title="Pong" score={score} best={best} status={status} onStart={start} onPause={pause} onRestart={start}
      instructions="W/S or Up/Down arrows move your left paddle; on mobile drag on the field. Score points past the AI. First to 5 wins the match. Score = your points.">
      <canvas ref={canvas} width={W} height={H} className="pong-canvas" onPointerMove={(e) => e.buttons && drag(e)} onPointerDown={drag} />
    </GameShell>
  );
}
