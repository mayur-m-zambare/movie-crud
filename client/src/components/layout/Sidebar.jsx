import { Film, LayoutDashboard, Clapperboard, Plus } from "lucide-react";

export default function Sidebar({ activeView, mobileMenuOpen, onDashboard, onFavorites, onAdd, onClose }) {
  return (
    <>
      {mobileMenuOpen && (
        <button className="mobile-menu-backdrop" aria-label="Close navigation menu" onClick={onClose} />
      )}
      <aside className={`sidebar ${mobileMenuOpen ? "mobile-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><Film size={23} /></div>
          <div><strong>movie-crud</strong><small>MOVIE TRACKER</small></div>
        </div>
        <div className="nav-label">WORKSPACE</div>
        <button className={`nav-item ${activeView === "dashboard" ? "active" : ""}`} onClick={onDashboard}>
          <LayoutDashboard size={17} /> Dashboard
        </button>
        <button className={`nav-item ${activeView === "favorites" ? "active" : ""}`} onClick={onFavorites}>
          <Clapperboard size={17} /> My Movies
        </button>
        <button className="nav-item" onClick={onAdd}><Plus size={17} /> Add Movie</button>
        <div className="sidebar-bottom">
          <div className="profile">
            <div className="avatar">M</div>
            <div><strong>Movie Lover</strong><small>Personal library</small></div>
            <span className="online-dot" />
          </div>
        </div>
      </aside>
    </>
  );
}
