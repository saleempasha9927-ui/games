import { Suspense, useEffect } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { getGame } from '../utils/gameData.js';
import { addRecent } from '../utils/storage.js';
export default function GamePage() {
  const { id } = useParams(); const game = getGame(id);
  useEffect(() => { if (game) addRecent(game.id); }, [game]);
  if (!game) return <Navigate to="/404" replace />;
  const Game = game.component;
  return <Suspense fallback={<p className="text-center py-20">Loading {game.name}...</p>}><Game /></Suspense>;
}
