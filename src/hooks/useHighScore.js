import { useState, useCallback } from 'react';
import { getScores, save } from '../utils/storage.js';
// Returns the best score for a game and a submit() that saves it if it is a new record.
export default function useHighScore(gameId) {
  const [best, setBest] = useState(() => getScores()[gameId] || 0);
  const submit = useCallback((score) => {
    const all = getScores();
    if (score > (all[gameId] || 0)) { save('scores', { ...all, [gameId]: score }); setBest(score); }
  }, [gameId]);
  return { best, submit };
}
