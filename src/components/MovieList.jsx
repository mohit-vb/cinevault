import { CalendarDays } from "lucide-react";

export default function MovieList() {
  return (
    <div className="movie-list">
      <h3>Search result</h3>
      <span>Found 9 movies</span>

      <ul>
        <li className="movie">
          <div role="image" className="movie__poster">
            &nbsp;
          </div>
          <h4 className="movie__title">Interstellar</h4>
          <span className="movie__release-date">
            <CalendarDays />
            2010
          </span>
        </li>
      </ul>
    </div>
  );
}
