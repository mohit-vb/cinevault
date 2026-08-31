import { Star } from "lucide-react";
import Button from "./Button";

export default function WatchList({ watchedlist, onRemove }) {
  return (
    <div className="watch-list">
      <h3>My Watchlist</h3>
      <p>movies you've added to keep track of.</p>
      <ul>
        {watchedlist?.map((movie) => (
          <li key={movie?.imdbID}>
            <div
              className="watch-list__poster"
              style={{ backgroundImage: `url(${movie?.poster})` }}
            >
              &nbsp;
            </div>
            <div className="watch-list__details">
              <h4>{movie?.title}</h4>
              <p>{movie?.year}</p>
              <span className="rating">
                Imdb rating :
                <Star />
                {movie?.imdbRating}
              </span>
              <span className="rating">
                User rating :
                <Star />
                {movie?.userRating}
              </span>
              <Button
                styles={{ padding: ".5rem", fontSize: "1rem" }}
                onClick={() => onRemove(movie?.imdbID)}
              >
                Remove
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
