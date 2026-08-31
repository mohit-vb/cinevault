import Button from "./Button";
import { Bookmark } from "lucide-react";

export default function UserRating({
  children,
  onAddMovieToWatchlist,
  onRemovedFromList,
  userRating,
  isWatched,
  selectedId,
}) {
  return (
    <div className="user-rating">
      <h3>Your rating</h3>
      {children}
      {userRating > 0 && (
        <div className="watchedlist-status">
          {isWatched ? (
            <Button onClick={() => onRemovedFromList(selectedId)}>
              <Bookmark />
              Remove From Watchlist
            </Button>
          ) : (
            <Button onClick={onAddMovieToWatchlist}>
              <Bookmark />
              Add to Watched List
            </Button>
          )}

          {isWatched && <p>Added to your watched list</p>}
        </div>
      )}
    </div>
  );
}
