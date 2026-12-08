// Pure Snake rules: no React, no drawing. Grid is SIZE x SIZE cells.
export const SIZE = 20;
const rnd = () => Math.floor(Math.random() * SIZE);
export function randomFood(snake) {
  let f; do { f = { x: rnd(), y: rnd() }; } while (snake.some((s) => s.x === f.x && s.y === f.y));
  return f;
}
export function newState() {
  const snake = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }];
  return { snake, lastDir: { x: 1, y: 0 }, food: randomFood(snake), score: 0, dead: false };
}
// Advance one tick in direction d. Returns a new state.
export function step(s, d) {
  const head = { x: s.snake[0].x + d.x, y: s.snake[0].y + d.y };
  const hitWall = head.x < 0 || head.y < 0 || head.x >= SIZE || head.y >= SIZE;
  const hitSelf = s.snake.slice(0, -1).some((p) => p.x === head.x && p.y === head.y);
  if (hitWall || hitSelf) return { ...s, dead: true };
  const ate = head.x === s.food.x && head.y === s.food.y;
  const snake = [head, ...s.snake]; if (!ate) snake.pop();
  return { ...s, snake, lastDir: d, food: ate ? randomFood(snake) : s.food, score: s.score + (ate ? 10 : 0) };
}
