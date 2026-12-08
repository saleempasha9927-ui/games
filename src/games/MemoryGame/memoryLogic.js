// Pure memory-game helpers.
const FACES = ['🍎', '🚀', '👾', '⭐', '🎲', '🎧', '🔥', '💎'];
export function newDeck() {
  const d = [...FACES, ...FACES].map((f, i) => ({ id: i, face: f, flipped: false, matched: false }));
  for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; } // Fisher-Yates
  return d;
}
// Score: 1000 base, minus 25 per move, minimum 100. Only awarded on completion.
export const finalScore = (moves) => Math.max(100, 1000 - moves * 25);
