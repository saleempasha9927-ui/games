import { lazy } from 'react';
// GAME REGISTRY. To add a game: create src/games/<Name>/, then add one entry here.
export const categories = ['Classic Arcade', 'Action', 'Racing', 'Puzzle', 'Shooting', 'Adventure'];
export const games = [
  { id: 'snake', name: 'Snake', category: 'Classic Arcade', emoji: '🐍', popularity: 95, desc: 'Eat, grow, and never bite your own tail.', component: lazy(() => import('../games/Snake/Snake.jsx')) },
  { id: 'pong', name: 'Pong', category: 'Classic Arcade', emoji: '🏓', popularity: 80, desc: 'The original duel. First to 5 points against the AI... or survive.', component: lazy(() => import('../games/Pong/Pong.jsx')) },
  { id: '2048', name: '2048', category: 'Puzzle', emoji: '🔢', popularity: 90, desc: 'Slide and merge tiles to reach 2048.', component: lazy(() => import('../games/Game2048/Game2048.jsx')) },
  { id: 'memory', name: 'Memory Match', category: 'Puzzle', emoji: '🃏', popularity: 70, desc: 'Flip cards and find every matching pair.', component: lazy(() => import('../games/MemoryGame/MemoryGame.jsx')) },
];
export const getGame = (id) => games.find((g) => g.id === id);
