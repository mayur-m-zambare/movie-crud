import { Film, Menu, Bell } from "lucide-react";

export default function Header({ mobileMenuOpen, onToggleMenu, onOpenNotifications, hasUnreadActivity, activeView }) {
  return (
    <header className="topbar">
      <div className="mobile-header-left">
        <button className="icon-btn mobile-menu-button" onClick={onToggleMenu} aria-label="Open navigation menu" aria-expanded={mobileMenuOpen}>
          <Menu size={20} />
        </button>
        <div className="mobile-brand"><Film size={20} /> movie-crud</div>
      </div>
      <div className="breadcrumb">Workspace <span>/</span> <b>{activeView === "favorites" ? "My Movies" : "Dashboard"}</b></div>
      <div className="top-actions">
        <span className="date-label">YOUR PERSONAL CINEMA</span>
        <button className="icon-btn notification-button" title="Notifications" aria-label="Open notifications" onClick={onOpenNotifications}>
          <Bell size={18} />{hasUnreadActivity && <span className="notification-dot" />}
        </button>
        <div className="avatar small">M</div>
      </div>
    </header>
  );
}
