import { Star } from "lucide-react";
import { useEffect, useState } from "react";
import fallbackPoster from "../assets/fallback-poster.jpg";
import Button from "./Button";
import UserRating from "./UserRating";
import StarRating from "./StarRating";
import Tip from "./Tip";
const KEY = "951e5239";

const btnStyles = {
  position: "absolute",
  top: "1rem",
  right: "1rem",
  padding: ".5rem 1rem",
  fontSize: "1.4rem",
};

export default function Details({
  selectedId,
  onCloseMovie,
  onAddToWatchedList,
  onRemovedFromList,
  watchedlist,
}) {
  const [movie, setMovie] = useState({});
  const [userRating, setUserRating] = useState("");

  const isWatched = watchedlist
    .map((watchedMovie) => watchedMovie.imdbID)
    .includes(selectedId);

  const watchedUserRating = watchedlist.find(
    (movie) => movie.imdbID === selectedId,
  )?.userRating;

  console.log(isWatched);

  const {
    Title: title,
    Poster: poster,
    Actors: actors,
    Director: director,
    Genre: genre,
    Language: lang,
    Plot: plot,
    Rated: rated,
    Year: year,
    Runtime: runtime,
    imdbRating,
  } = movie;

  const handleAddToWatchList = function () {
    const newWatchedMovie = {
      imdbID: selectedId,
      title,
      poster,
      year,
      imdbRating,
      userRating,
    };
    onAddToWatchedList(newWatchedMovie);
  };

  useEffect(
    function () {
      async function fetchMovieDetails() {
        const response = await fetch(
          `http://www.omdbapi.com/?apikey=${KEY}&i=${selectedId}`,
        );
        const movieData = await response.json();
        setMovie(movieData);
      }

      fetchMovieDetails();
    },
    [selectedId],
  );

  return (
    <>
      <div className="details">
        <div
          className="details__poster"
          role="image"
          style={{
            backgroundImage: `url(${
              poster && poster !== "N/A" ? poster : fallbackPoster
            })`,
          }}
        >
          &nbsp;
        </div>
        <div className="details__detail">
          <h4 className="details__title">{title}</h4>
          <div className="details__metadata">
            <span>{year}</span> | <span>{rated}</span>|{" "}
            <span>{formatRuntime(runtime)}</span>|
            <span className="rating">
              <Star />
              {imdbRating} ( 10 )
            </span>{" "}
            | <span>Language : {lang}</span>
          </div>
          <p>
            <strong>Director : </strong> <span>{director}</span>
          </p>
          <p>
            <strong>Actors : </strong> <span>{actors}</span>
          </p>
          <p>
            <strong>Plot : </strong>
            {plot}
          </p>
          <div className="details__genre">
            {genre?.split(",").map((genre, i) => (
              <span key={genre + i}>{genre.trim()}</span>
            ))}
          </div>
        </div>
        <Button styles={btnStyles} onClick={onCloseMovie}>
          Close
        </Button>
      </div>
      <UserRating
        onAddMovieToWatchlist={handleAddToWatchList}
        onRemovedFromList={onRemovedFromList}
        userRating={userRating}
        isWatched={isWatched}
        selectedId={selectedId}
      >
        {watchedUserRating ? (
          <div className="user-rating-message">
            You rated this movie with
            <Star /> <strong>{watchedUserRating} / (10)</strong>
          </div>
        ) : (
          <StarRating maxRating={10} onSetRating={setUserRating} />
        )}
      </UserRating>
      <Tip />
    </>
  );
}

function formatRuntime(runtime) {
  if (!runtime || runtime === "N/A") return "N/A";

  // Extract digits (e.g., "142 min" -> 142)
  const totalMinutes = parseInt(runtime, 10);
  if (isNaN(totalMinutes)) return "N/A";

  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  // Format the output dynamically
  if (hours > 0 && minutes > 0) return `${hours}h ${minutes}m`;
  if (hours > 0) return `${hours}h`;
  return `${minutes}m`;
}
