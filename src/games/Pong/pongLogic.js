// Pure Pong physics on a 600x400 field. Returns event strings so the UI can play sounds.
export const W = 600, H = 400, PH = 80, WIN = 5;
export function newState() { return { py: 160, ay: 160, bx: 300, by: 200, vx: 260, vy: 80, ps: 0, as: 0 }; }
function serve(s, dir) { s.bx = W / 2; s.by = H / 2; s.vx = dir * 260; s.vy = (Math.random() - 0.5) * 200; }
// dt in seconds; move = -1 | 0 | 1 for the player paddle.
export function update(s, dt, move) {
  const ev = [];
  s.py = Math.min(H - PH, Math.max(0, s.py + move * 360 * dt));
  const target = s.by - PH / 2; const diff = target - s.ay; // AI follows the ball at limited speed
  s.ay = Math.min(H - PH, Math.max(0, s.ay + Math.sign(diff) * Math.min(Math.abs(diff), 230 * dt)));
  s.bx += s.vx * dt; s.by += s.vy * dt;
  if (s.by < 8 || s.by > H - 8) { s.vy = -s.vy; s.by = Math.min(H - 8, Math.max(8, s.by)); ev.push('wall'); }
  if (s.vx < 0 && s.bx - 8 <= 30 && s.bx > 10 && s.by > s.py && s.by < s.py + PH) { s.vx = -s.vx * 1.06; s.vy += ((s.by - (s.py + PH / 2)) / (PH / 2)) * 150; ev.push('hit'); }
  if (s.vx > 0 && s.bx + 8 >= W - 30 && s.bx < W - 10 && s.by > s.ay && s.by < s.ay + PH) { s.vx = -s.vx * 1.06; s.vy += ((s.by - (s.ay + PH / 2)) / (PH / 2)) * 150; ev.push('hit'); }
  if (s.bx < 0) { s.as++; serve(s, 1); ev.push('lose'); }
  if (s.bx > W) { s.ps++; serve(s, -1); ev.push('point'); }
  return ev;
}
