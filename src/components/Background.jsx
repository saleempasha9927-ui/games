import { useEffect, useRef } from 'react';
// Fixed canvas of drifting neon particles behind the whole site.
export default function Background() {
  const ref = useRef();
  useEffect(() => {
    const c = ref.current; const x = c.getContext('2d'); let raf;
    const resize = () => { c.width = innerWidth; c.height = innerHeight; };
    resize(); addEventListener('resize', resize);
    const cols = ['#a855f7', '#22d3ee', '#fb923c'];
    const ps = Array.from({ length: 60 }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height, r: Math.random() * 2 + 1, v: Math.random() * 0.5 + 0.1, c: cols[(Math.random() * 3) | 0] }));
    const tick = () => {
      x.clearRect(0, 0, c.width, c.height);
      ps.forEach((p) => { p.y -= p.v; if (p.y < 0) { p.y = c.height; p.x = Math.random() * c.width; } x.fillStyle = p.c; x.globalAlpha = 0.6; x.beginPath(); x.arc(p.x, p.y, p.r, 0, 7); x.fill(); });
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize); };
  }, []);
  return <canvas ref={ref} className="fixed inset-0 -z-10 pointer-events-none" />;
}
