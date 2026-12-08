// Pure 2048 rules. Board is a 4x4 array of numbers (0 = empty).
export const emptyBoard = () => Array.from({ length: 4 }, () => [0, 0, 0, 0]);
export function addTile(b) {
  const cells = []; b.forEach((r, y) => r.forEach((v, x) => !v && cells.push([x, y])));
  if (!cells.length) return b;
  const [x, y] = cells[Math.floor(Math.random() * cells.length)];
  const n = b.map((r) => [...r]); n[y][x] = Math.random() < 0.9 ? 2 : 4; return n;
}
export const newBoard = () => addTile(addTile(emptyBoard()));
// Slide one line toward index 0, merging equal neighbours once. Returns [line, points].
function slide(line) {
  const t = line.filter(Boolean); let pts = 0;
  for (let i = 0; i < t.length - 1; i++) if (t[i] === t[i + 1]) { t[i] *= 2; pts += t[i]; t.splice(i + 1, 1); }
  while (t.length < 4) t.push(0);
  return [t, pts];
}
// dir: 'left' | 'right' | 'up' | 'down'. Rows/columns are extracted so every move reuses slide().
export function move(b, dir) {
  const horiz = dir === 'left' || dir === 'right'; const rev = dir === 'right' || dir === 'down';
  let pts = 0; let moved = false; const n = emptyBoard();
  for (let i = 0; i < 4; i++) {
    let line = horiz ? b[i] : b.map((r) => r[i]);
    if (rev) line = [...line].reverse();
    let [out, p] = slide(line); pts += p;
    if (rev) out = out.reverse();
    out.forEach((v, j) => { if (horiz) n[i][j] = v; else n[j][i] = v; });
    if (out.some((v, j) => v !== (horiz ? b[i][j] : b[j][i]))) moved = true;
  }
  return { board: moved ? addTile(n) : b, pts, moved };
}
export const canMove = (b) => ['left', 'right', 'up', 'down'].some((d) => move(b, d).moved);
