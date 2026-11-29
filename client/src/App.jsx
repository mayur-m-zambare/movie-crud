import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  Film,
  LayoutDashboard,
  Clapperboard,
  Plus,
  Search,
  Bell,
  Sparkles,
  SlidersHorizontal,
  Star,
  Trophy,
  Layers3,
  RefreshCw,
  Popcorn,
  Menu,
  X,
} from "lucide-react";
import { movieApi, getErrorMessage } from "./services/api";
import MovieCard from "./components/MovieCard";
import MovieModal from "./components/MovieModal";

const ACTIVITY_KEY = "movie-crud-recent-activity";

function getSavedActivities() {
  try {
    const saved = JSON.parse(localStorage.getItem(ACTIVITY_KEY) || "[]");
    return Array.isArray(saved) ? saved.slice(0, 10) : [];
  } catch {
    return [];
  }
}

function formatActivityTime(timestamp) {
  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) return "Recently";
  const diff = Date.now() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return days === 1 ? "Yesterday" : `${days}d ago`;
}

export default function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("");
  const [rating, setRating] = useState("");
  const [sort, setSort] = useState("newest");
  const [modalMovie, setModalMovie] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [error, setError] = useState("");
  const [activeView, setActiveView] = useState("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [stats, setStats] = useState({
    total: 0,
    average: "0.0",
    top: 0,
    favorite: "—",
  });
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [activities, setActivities] = useState(getSavedActivities);
  const [hasUnreadActivity, setHasUnreadActivity] = useState(() => getSavedActivities().length > 0);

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
      setStats(
        payload.stats || { total: 0, average: "0.0", top: 0, favorite: "—" },
      );

      if (payload.pages > 0 && page > payload.pages) {
        setPage(payload.pages);
      }
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [query, genre, rating, sort, activeView, page]);

  useEffect(() => {
    loadMovies();
  }, [loadMovies]);

  async function saveMovie(payload) {
    setSaving(true);
    const isEditing = Boolean(modalMovie);
    try {
      if (isEditing) await movieApi.update(modalMovie._id, payload);
      else await movieApi.create(payload);
      setModalOpen(false);
      setModalMovie(null);
      toast.success(isEditing
        ? "Movie updated successfully."
        : "Movie added to your collection.");
      const title = payload instanceof FormData ? payload.get("title") : "Movie";
      addActivity(
        isEditing ? "edit" : "add",
        isEditing ? `Updated "${title}"` : `Added "${title}" to your collection`,
      );
      await loadMovies();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  }

  async function deleteMovie(movie) {
    toast((t) => (
      <div className="delete-confirm">
        <p>Delete "{movie.title}" from your collection?</p>
        <div className="delete-confirm-actions">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => toast.dismiss(t.id)}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={async () => {
              toast.dismiss(t.id);
              try {
                await movieApi.remove(movie._id);
                toast.success("Movie deleted successfully.");
                addActivity("delete", `Deleted "${movie.title}" from your collection`);
                await loadMovies();
              } catch (err) {
                toast.error(getErrorMessage(err));
              }
            }}
          >
            Delete
          </button>
        </div>
      </div>
    ), { duration: 5000 });
  }

  async function toggleFavorite(movie) {
    try {
      await movieApi.toggleFavorite(movie._id);
      toast.success(
        movie.favorite ? "Removed from My Movies." : "Added to My Movies.",
      );
      addActivity(
        movie.favorite ? "unfavorite" : "favorite",
        movie.favorite
          ? `Removed "${movie.title}" from My Movies`
          : `Added "${movie.title}" to My Movies`,
      );
      await loadMovies();
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  }

  function showDashboard() {
    setActiveView("dashboard");
    setQuery("");
    setGenre("");
    setRating("");
    setPage(1);
    setMobileMenuOpen(false);
  }

  function showFavorites() {
    setActiveView("favorites");
    setQuery("");
    setGenre("");
    setRating("");
    setPage(1);
    setMobileMenuOpen(false);
  }

  function openAdd() {
    setModalMovie(null);
    setModalOpen(true);
    setMobileMenuOpen(false);
  }
  function openEdit(movie) {
    setModalMovie(movie);
    setModalOpen(true);
  }

  function toggleMobileMenu() {
    setMobileMenuOpen((prev) => !prev);
  }

  function closeMobileMenu() {
    setMobileMenuOpen(false);
  }

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    const closeOnDesktop = () => {
      if (window.matchMedia("(min-width: 801px)").matches) {
        setMobileMenuOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("resize", closeOnDesktop);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("resize", closeOnDesktop);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!notificationOpen) return;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setNotificationOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [notificationOpen]);

  function addActivity(type, message) {
    setHasUnreadActivity(true);
    const activity = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      type,
      message,
      createdAt: new Date().toISOString(),
    };
    setActivities((current) => {
      const updated = [activity, ...current].slice(0, 10);
      try {
        localStorage.setItem(ACTIVITY_KEY, JSON.stringify(updated));
      } catch {
        // Activity history still works for the current session if storage is unavailable.
      }
      return updated;
    });
  }

  return (
    <div className="app-shell">
      {mobileMenuOpen && (
        <button
          className="mobile-menu-backdrop"
          aria-label="Close navigation menu"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
      <aside className={`sidebar ${mobileMenuOpen ? "mobile-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">
            <Film size={23} />
          </div>
          <div>
            <strong>
              movie-crud
            </strong>
            <small>MOVIE TRACKER</small>
          </div>
        </div>
        <div className="nav-label">WORKSPACE</div>
        <button
          className={`nav-item ${activeView === "dashboard" ? "active" : ""}`}
          onClick={() => {
            showDashboard();
            closeMobileMenu();
          }}
        >
          <LayoutDashboard size={17} />
          Dashboard
        </button>
        <button
          className={`nav-item ${activeView === "favorites" ? "active" : ""}`}
          onClick={() => {
            showFavorites();
            closeMobileMenu();
          }}
        >
          <Clapperboard size={17} />
          My Movies
        </button>
        <button className="nav-item" onClick={() => {
          openAdd();
          closeMobileMenu();
        }}>
          <Plus size={17} />
          Add Movie
        </button>
        <div className="sidebar-bottom">
          <div className="profile">
            <div className="avatar">M</div>
            <div>
              <strong>Movie Lover</strong>
              <small>Personal library</small>
            </div>
            <span className="online-dot" />
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="mobile-header-left">
            <button
              className="icon-btn mobile-menu-button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              <Menu size={20} />
            </button>
            <div className="mobile-brand">
              <Film size={20} /> movie-crud
            </div>
          </div>
          <div className="breadcrumb">
            Workspace <span>/</span> <b>Dashboard</b>
          </div>
          <div className="top-actions">
            <span className="date-label">YOUR PERSONAL CINEMA</span>
            <button
              className="icon-btn notification-button"
              title="Notifications"
              aria-label="Open notifications"
              onClick={() => {
                setNotificationOpen(true);
                setHasUnreadActivity(false);
              }}
            >
              <Bell size={18} />
              {hasUnreadActivity && <span className="notification-dot" />}
            </button>
            <div className="avatar small">M</div>
          </div>
        </header>

        {activeView !== "favorites" && (
          <>
            <section className="welcome-row">
              <div>
                <span className="eyebrow">YOUR COLLECTION, YOUR STORY</span>
                <h1>
                  Good evening, <em>Movie Lover.</em>
                </h1>
                <p>Keep your favorites close. Discover your next obsession.</p>
              </div>
              <button className="btn btn-primary add-main" onClick={openAdd}>
                <Plus size={17} /> Add movie
              </button>
            </section>

            <section className="stats-grid">
              <Stat
                icon={<Clapperboard />}
                label="TOTAL MOVIES"
                value={stats.total}
                note="In your collection"
                color="purple"
              />
              <Stat
                icon={<Star />}
                label="AVERAGE RATING"
                value={stats.average}
                note="Out of 5.0"
                color="gold"
              />
              <Stat
                icon={<Trophy />}
                label="TOP PICKS"
                value={stats.top}
                note="Rated five stars"
                color="pink"
              />
              <Stat
                icon={<Layers3 />}
                label="FAVORITE GENRE"
                value={stats.favorite}
                note="Most collected genre"
                color="blue"
                compact
              />
            </section>
          </>
        )}

        <section className="section-heading">
          <div>
            <span className="eyebrow">
              {activeView === "favorites" ? "MY FAVORITES" : "THE COLLECTION"}
            </span>
            <h2>
              {activeView === "favorites" ? "My Movies" : "Your movies"}{" "}
              <span className="count-pill">{stats.total}</span>
            </h2>
          </div>
          <button className="text-btn" onClick={loadMovies}>
            <RefreshCw size={14} /> Refresh
          </button>
        </section>

        <section className="toolbar">
          <div className="search-box">
            <Search size={17} />
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search your movie collection..."
            />
            {query && (
              <button onClick={() => { setQuery(""); setPage(1); }}>×</button>
            )}
          </div>
          <div className="filter-wrap">
            <SlidersHorizontal size={16} />
            <select
              value={genre}
              onChange={(e) => {
                setGenre(e.target.value);
                setPage(1);
              }}
            >
              <option value="">All genres</option>
              {[
                "Action",
                "Adventure",
                "Animation",
                "Comedy",
                "Crime",
                "Drama",
                "Fantasy",
                "Horror",
                "Romance",
                "Sci-Fi",
                "Thriller",
                "Other",
              ].map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </div>
          <select
            className="sort-select"
            value={rating}
            onChange={(e) => {
              setRating(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All ratings</option>
            {[5, 4, 3, 2, 1].map((n) => (
              <option key={n} value={n}>
                {n} stars
              </option>
            ))}
          </select>
          <select
            className="sort-select"
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              setPage(1);
            }}
          >
            <option value="newest">Recently added</option>
            <option value="oldest">Oldest first</option>
            <option value="ratingHigh">Highest rated</option>
            <option value="ratingLow">Lowest rated</option>
            <option value="title">Title A–Z</option>
          </select>
        </section>

        {error ? (
          <div className="state-panel error-panel">
            <strong>Could not load your movies</strong>
            <p>{error}</p>
            <button className="btn btn-secondary" onClick={loadMovies}>
              Try again
            </button>
          </div>
        ) : loading ? (
          <div className="loading-grid">
            {[1, 2, 3, 4].map((n) => (
              <div className="skeleton" key={n} />
            ))}
          </div>
        ) : movies.length ? (
          <section className="movie-grid">
            {movies.map((movie, index) => (
              <MovieCard
                key={movie._id}
                movie={movie}
                index={index}
                onEdit={openEdit}
                onDelete={deleteMovie}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </section>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">
              <Popcorn size={30} />
            </div>
            <h3>
              {query || genre || rating
                ? "No matching movies"
                : activeView === "favorites"
                  ? "No favorites yet"
                  : "Your movie story starts here"}
            </h3>
            <p>
              {query || genre || rating
                ? "Try changing your search or filters."
                : activeView === "favorites"
                  ? "Use the heart button on a movie to add it here."
                  : "Add your first favorite movie and build your personal cinema."}
            </p>
            <button
              className="btn btn-primary"
              onClick={
                query || genre || rating
                  ? () => {
                      setQuery("");
                      setGenre("");
                      setRating("");
                      setPage(1);
                    }
                  : openAdd
              }
            >
              {query || genre || rating ? (
                "Clear filters"
              ) : (
                <>
                  <Plus size={16} /> Add your first movie
                </>
              )}
            </button>
          </div>
        )}

        {!loading && !error && movies.length > 0 && totalPages > 1 && (
          <nav className="pagination" aria-label="Movie list pagination">
            <button
              className="pagination-button"
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              disabled={page <= 1}
            >
              Previous
            </button>
            <span className="pagination-pages">
              Page {page} of {totalPages}
            </span>
            <button
              className="pagination-button"
              onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
              disabled={page >= totalPages}
            >
              Next
            </button>
          </nav>
        )}

        <footer className="footer">
          <span>© 2026 movie-crud</span>
          <span>
            <i /> Mayur Zambare
          </span>
        </footer>
      </main>
      {modalOpen && (
        <MovieModal
          movie={modalMovie}
          onClose={() => setModalOpen(false)}
          onSave={saveMovie}
          saving={saving}
        />
      )}
      {notificationOpen && (
        <div
          className="modal-backdrop notification-backdrop"
          onMouseDown={(event) => event.target === event.currentTarget && setNotificationOpen(false)}
        >
          <section className="modal notification-modal" role="dialog" aria-modal="true" aria-label="Recent activity">
            <div className="modal-head notification-head">
              <div>
                <span className="eyebrow">RECENT TASKS</span>
                <h2>Notifications</h2>
              </div>
              <button
                className="icon-btn"
                onClick={() => setNotificationOpen(false)}
                aria-label="Close notifications"
              >
                <X size={18} />
              </button>
            </div>

            {activities.length ? (
              <div className="activity-list">
                {activities.slice(0, 10).map((activity) => (
                  <article className="activity-item" key={activity.id}>
                    <span className={`activity-icon activity-${activity.type}`}>
                      {activity.type === "delete" ? "−" : activity.type === "edit" ? "✎" : "+"}
                    </span>
                    <div>
                      <p>{activity.message}</p>
                      <time>{formatActivityTime(activity.createdAt)}</time>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="notification-empty">
                <Bell size={28} />
                <strong>No recent tasks</strong>
                <p>Your movie additions, edits, deletes, and favorites will appear here.</p>
              </div>
            )}

            {activities.length > 0 && (
              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => {
                    setActivities([]);
                    setHasUnreadActivity(false);
                    try {
                      localStorage.removeItem(ACTIVITY_KEY);
                    } catch {
                      // Storage may be unavailable.
                    }
                  }}
                >
                  Clear all
                </button>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}

function Stat({ icon, label, value, note, color, compact }) {
  return (
    <article className="stat-card">
      <div className={`stat-icon ${color}`}>{icon}</div>
      <div className="stat-copy">
        <span>{label}</span>
        <strong className={compact ? "compact-value" : ""}>{value}</strong>
        <small>{note}</small>
      </div>
    </article>
  );
}
