import { Search, SlidersHorizontal } from "lucide-react";

const genres = ["Action", "Adventure", "Animation", "Comedy", "Crime", "Drama", "Fantasy", "Horror", "Romance", "Sci-Fi", "Thriller", "Other"];

export default function MovieToolbar({ query, setQuery, genre, setGenre, rating, setRating, sort, setSort, setPage }) {
  return (
    <section className="toolbar">
      <div className="search-box">
        <Search size={17} />
        <input value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} placeholder="Search your movie collection..." />
        {query && <button onClick={() => { setQuery(""); setPage(1); }}>×</button>}
      </div>
      <div className="filter-wrap">
        <SlidersHorizontal size={16} />
        <select value={genre} onChange={(e) => { setGenre(e.target.value); setPage(1); }}>
          <option value="">All genres</option>
          {genres.map((item) => <option key={item}>{item}</option>)}
        </select>
      </div>
      <select className="sort-select" value={rating} onChange={(e) => { setRating(e.target.value); setPage(1); }}>
        <option value="">All ratings</option>
        {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} stars</option>)}
      </select>
      <select className="sort-select" value={sort} onChange={(e) => { setSort(e.target.value); setPage(1); }}>
        <option value="newest">Recently added</option><option value="oldest">Oldest first</option>
        <option value="ratingHigh">Highest rated</option><option value="ratingLow">Lowest rated</option><option value="title">Title A–Z</option>
      </select>
    </section>
  );
}
