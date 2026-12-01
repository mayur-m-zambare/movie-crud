export default function Pagination({ page, totalPages, setPage }) {
  return (
    <nav className="pagination" aria-label="Movie list pagination">
      <button className="pagination-button" onClick={() => setPage((current) => Math.max(1, current - 1))} disabled={page <= 1}>Previous</button>
      <span className="pagination-pages">Page {page} of {totalPages}</span>
      <button className="pagination-button" onClick={() => setPage((current) => Math.min(totalPages, current + 1))} disabled={page >= totalPages}>Next</button>
    </nav>
  );
}
