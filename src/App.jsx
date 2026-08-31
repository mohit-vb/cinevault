import { useState, useEffect } from "react";
import Header from "./components/Header";
import Logo from "./components/Logo";
import MovieDetails from "./components/MovieDetails";
import SearchBar from "./components/SearchBar";
import SearchResult from "./components/SearchResult";
import WatchlistButton from "./components/WatchlistButton";

import EmptySearch from "./components/EmptySearch";
import EmptyDetails from "./components/EmptyDetails";
import MovieList from "./components/MovieList";
import Details from "./components/Details";
import Loader from "./components/Loader";
import Error from "./components/Error";
import WatchList from "./components/WatchList";

const KEY = "951e5239";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [watchedlist, setWatchedlist] = useState(function () {
    const storedList = localStorage.getItem("watchlist");
    return JSON.parse(storedList);
  });
  const [isWatchedOpen, setIsWatchedOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  const watchlistItems = watchedlist?.length;

  const handleSelectMovie = function (movieId) {
    setSelectedId((selectedId) => (movieId === selectedId ? null : movieId));
  };

  const handleCloseSlectedMovie = function () {
    setSelectedId(null);
  };

  const handleAddWatchedMovie = function (watchedMovie) {
    setWatchedlist((watchedlist) => [...watchedlist, watchedMovie]);
  };

  const handleRemoveFromWatchlist = function (watchedId) {
    setWatchedlist((currentMovies) =>
      currentMovies.filter((movie) => movie.imdbID !== watchedId),
    );
  };

  const handleToggleWatchlist = function () {
    setIsWatchedOpen((isOpen) => !isOpen);
    handleCloseSlectedMovie();
  };

  useEffect(
    function () {
      localStorage.setItem("watchlist", JSON.stringify(watchedlist));
    },
    [watchedlist],
  );

  useEffect(
    function () {
      const controller = new AbortController();
      async function fetchMovies() {
        try {
          setError("");
          setIsLoading(true);
          const response = await fetch(
            `https://www.omdbapi.com/?i=tt3896198&apikey=${KEY}&s=${searchQuery}`,
            { signal: controller.signal },
          );

          if (!response.ok) {
            throw new Error("Something went wrong with fetching movies!");
          }

          const moviesData = await response.json();

          if (moviesData.Response === "False")
            throw new Error("Movie not found! Try different keywords.");

          setMovies(moviesData.Search);
          setError("");
        } catch (err) {
          if (err.name !== "AbortError") setError(err.message);
        } finally {
          setIsLoading(false);
        }
      }

      if (searchQuery.length < 3) {
        setMovies([]);
        setError("");
        return;
      }

      fetchMovies();

      return function () {
        controller.abort();
      };
    },
    [searchQuery],
  );

  return (
    <div className="app">
      <Header>
        <Logo />
        <WatchlistButton
          onToggleWatchlist={handleToggleWatchlist}
          watchlistItems={watchlistItems}
        />
      </Header>

      <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      <main>
        <SearchResult>
          {movies?.length > 0 ? (
            <>
              {!isLoading && !error && (
                <MovieList movies={movies} onSelectMovie={handleSelectMovie} />
              )}
              {isLoading && <Loader />}
              {error && <Error msg={error} />}
            </>
          ) : (
            <EmptySearch />
          )}
        </SearchResult>
        <MovieDetails>
          {selectedId ? (
            <Details
              selectedId={selectedId}
              onCloseMovie={handleCloseSlectedMovie}
              onAddToWatchedList={handleAddWatchedMovie}
              onRemovedFromList={handleRemoveFromWatchlist}
              watchedlist={watchedlist}
            />
          ) : isWatchedOpen && watchedlist.length > 0 ? (
            <WatchList
              watchedlist={watchedlist}
              onRemove={handleRemoveFromWatchlist}
            />
          ) : (
            <EmptyDetails />
          )}
        </MovieDetails>
      </main>
    </div>
  );
}
