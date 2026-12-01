import { useCallback, useEffect, useState } from "react";
import { movieApi, getErrorMessage } from "../services/api";

const DEFAULT_STATS = {
  total: 0,
  average: "0.0",
  top: 0,
  favorite: "—",
};

/**
 * Owns the movie list, server-side filters, pagination, and dashboard stats.
 * The API request runs whenever the active view or a filter changes.
 */
export function useMovies(activeView) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("");
  const [rating, setRating] = useState("");
  const [sort, setSort] = useState("newest");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [stats, setStats] = useState(DEFAULT_STATS);

  const loadMovies = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await movieApi.list({
        q: query,
        genre,
        rating,
        sort,
        page,
        limit: 10,
        favorite: activeView === "favorites" ? "true" : "",
      });

      const payload = response.data;
      setMovies(payload.data || []);
      setTotalPages(payload.pages || 1);
      setStats(payload.stats || DEFAULT_STATS);

      // If a filter reduces the number of pages, move back to the last page.
      if (payload.pages > 0 && page > payload.pages) {
        setPage(payload.pages);
      }
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  }, [activeView, genre, page, query, rating, sort]);

  useEffect(() => {
    loadMovies();
  }, [loadMovies]);

  function clearFilters() {
    setQuery("");
    setGenre("");
    setRating("");
    setPage(1);
  }

  return {
    movies,
    loading,
    error,
    query,
    setQuery,
    genre,
    setGenre,
    rating,
    setRating,
    sort,
    setSort,
    page,
    setPage,
    totalPages,
    stats,
    loadMovies,
    clearFilters,
  };
}
