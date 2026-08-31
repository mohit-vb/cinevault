import { useState, useEffect } from "react";

const KEY = "951e5239";

export function useMovies(searchQuery) {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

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

      if (searchQuery?.length < 3) return;

      fetchMovies();

      return function () {
        controller.abort();
      };
    },
    [searchQuery],
  );

  return { movies, isLoading, error };
}
