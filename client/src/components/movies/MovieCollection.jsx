import MovieCard from "../MovieCard";
import LoadingGrid from "../common/LoadingGrid";
import ErrorState from "../common/ErrorState";
import EmptyState from "../common/EmptyState";
import Pagination from "./Pagination";

export default function MovieCollection({ error, loading, movies, query, genre, rating, activeView, onRetry, onClearFilters, onAdd, onEdit, onDelete, onToggleFavorite, page, totalPages, setPage }) {
  if (error) return <ErrorState error={error} onRetry={onRetry} />;
  if (loading) return <LoadingGrid />;
  if (!movies.length) return <EmptyState query={query} genre={genre} rating={rating} activeView={activeView} onClearFilters={onClearFilters} onAdd={onAdd} />;

  return (
    <>
      <section className="movie-grid">
        {movies.map((movie, index) => <MovieCard key={movie._id} movie={movie} index={index} onEdit={onEdit} onDelete={onDelete} onToggleFavorite={onToggleFavorite} />)}
      </section>
      {totalPages > 1 && <Pagination page={page} totalPages={totalPages} setPage={setPage} />}
    </>
  );
}
