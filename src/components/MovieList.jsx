import { CalendarDays } from "lucide-react";
import fallbackPoster from "../assets/fallback-poster.jpg";

export default function MovieList({ movies, onSelectMovie }) {
  const numOfMovies = movies.length;
  return (
    <div className="movie-list">
      <h3>Search result</h3>
      <span>Found {numOfMovies} movies</span>

      <ul>
        {movies.map((movie) => (
          <li
            className="movie"
            key={movie.imdbID}
            onClick={() => onSelectMovie(movie.imdbID)}
          >
            <div
              role="image"
              className="movie__poster"
              style={{
                backgroundImage: `url(${
                  movie?.Poster && movie.Poster !== "N/A"
                    ? movie.Poster
                    : fallbackPoster
                })`,
              }}
            >
              &nbsp;
            </div>
            <h4 className="movie__title">{movie.Title}</h4>
            <span className="movie__release-date">
              <CalendarDays />
              {movie.Year}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
