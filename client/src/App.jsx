import { useEffect, useState } from "react";

import MainLayout from "./components/layout/MainLayout";
import WelcomeSection from "./components/dashboard/WelcomeSection";
import StatsGrid from "./components/dashboard/StatsGrid";
import SectionHeading from "./components/movies/SectionHeading";
import MovieToolbar from "./components/movies/MovieToolbar";
import MovieCollection from "./components/movies/MovieCollection";
import MovieModal from "./components/MovieModal";
import NotificationsModal from "./components/notifications/NotificationsModal";

import { useMovies } from "./hooks/useMovies";
import { useMovieActions } from "./hooks/useMovieActions";
import { useActivityLog } from "./hooks/useActivityLog";
import { useMobileMenu } from "./hooks/useMobileMenu";

/**
 * App is the composition layer: it connects page state, hooks, and UI
 * components. Data fetching and movie mutations live in custom hooks.
 */
export default function App() {
  // Page and popup visibility are UI-level state, so they stay here.
  const [activeView, setActiveView] = useState("dashboard");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMovie, setModalMovie] = useState(null);
  const [notificationOpen, setNotificationOpen] = useState(false);

  // Feature logic is delegated to custom hooks.
  const moviesData = useMovies(activeView);
  const activity = useActivityLog();
  const mobileMenu = useMobileMenu();

  const actions = useMovieActions({
    modalMovie,
    refresh: moviesData.loadMovies,
    addActivity: activity.addActivity,
    onSaved: () => {
      setModalOpen(false);
      setModalMovie(null);
    },
  });

  function openAdd() {
    setModalMovie(null);
    setModalOpen(true);
    mobileMenu.closeMobileMenu();
  }

  function openEdit(movie) {
    setModalMovie(movie);
    setModalOpen(true);
  }

  function showDashboard() {
    setActiveView("dashboard");
    moviesData.clearFilters();
    mobileMenu.closeMobileMenu();
  }

  function showFavorites() {
    setActiveView("favorites");
    moviesData.clearFilters();
    mobileMenu.closeMobileMenu();
  }

  function openNotifications() {
    setNotificationOpen(true);
    activity.markAsRead();
  }

  // Allow the notifications dialog to close with Escape.
  useEffect(() => {
    if (!notificationOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setNotificationOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [notificationOpen]);

  return (
    <>
      <MainLayout
        activeView={activeView}
        mobileMenuOpen={mobileMenu.mobileMenuOpen}
        onDashboard={showDashboard}
        onFavorites={showFavorites}
        onAdd={openAdd}
        onCloseMobileMenu={mobileMenu.closeMobileMenu}
        onToggleMobileMenu={mobileMenu.toggleMobileMenu}
        onOpenNotifications={openNotifications}
        hasUnreadActivity={activity.hasUnreadActivity}
      >
        {activeView !== "favorites" && (
          <>
            <WelcomeSection onAdd={openAdd} />
            <StatsGrid stats={moviesData.stats} />
          </>
        )}

        <SectionHeading
          activeView={activeView}
          total={moviesData.stats.total}
          onRefresh={moviesData.loadMovies}
        />

        <MovieToolbar
          query={moviesData.query}
          setQuery={moviesData.setQuery}
          genre={moviesData.genre}
          setGenre={moviesData.setGenre}
          rating={moviesData.rating}
          setRating={moviesData.setRating}
          sort={moviesData.sort}
          setSort={moviesData.setSort}
          setPage={moviesData.setPage}
        />

        <MovieCollection
          error={moviesData.error}
          loading={moviesData.loading}
          movies={moviesData.movies}
          query={moviesData.query}
          genre={moviesData.genre}
          rating={moviesData.rating}
          activeView={activeView}
          onRetry={moviesData.loadMovies}
          onClearFilters={moviesData.clearFilters}
          onAdd={openAdd}
          onEdit={openEdit}
          onDelete={actions.deleteMovie}
          onToggleFavorite={actions.toggleFavorite}
          page={moviesData.page}
          totalPages={moviesData.totalPages}
          setPage={moviesData.setPage}
        />
      </MainLayout>

      {modalOpen && (
        <MovieModal
          movie={modalMovie}
          onClose={() => setModalOpen(false)}
          onSave={actions.saveMovie}
          saving={actions.saving}
        />
      )}

      {notificationOpen && (
        <NotificationsModal
          activities={activity.activities}
          onClose={() => setNotificationOpen(false)}
          onClear={activity.clearActivities}
        />
      )}
    </>
  );
}
