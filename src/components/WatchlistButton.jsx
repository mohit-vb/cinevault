import { Bookmark } from "lucide-react";

export default function WatchlistButton() {
  return (
    <button className="button-badge">
      <Bookmark />
      <span>My Watchlist (3)</span>
    </button>
  );
}
