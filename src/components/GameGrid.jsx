import GameCard from './GameCard.jsx';
export default function GameGrid({ list }) {
  if (!list.length) return <p className="muted text-center py-10">No games found.</p>;
  return <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{list.map((g) => <GameCard key={g.id} game={g} />)}</div>;
}
