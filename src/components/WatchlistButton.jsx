import { Bookmark } from "lucide-react";

export default function WatchlistButton({ onToggleWatchlist, watchlistItems }) {
  return (
    <button className="button-badge" onClick={onToggleWatchlist}>
      <Bookmark />
      <span>My Watchlist ({watchlistItems})</span>
    </button>
  );
}
