import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

export default function MainLayout({ children, activeView, mobileMenuOpen, onDashboard, onFavorites, onAdd, onCloseMobileMenu, onToggleMobileMenu, onOpenNotifications, hasUnreadActivity }) {
  return (
    <div className="app-shell">
      <Sidebar activeView={activeView} mobileMenuOpen={mobileMenuOpen} onDashboard={onDashboard} onFavorites={onFavorites} onAdd={onAdd} onClose={onCloseMobileMenu} />
      <main className="main-content">
        <Header mobileMenuOpen={mobileMenuOpen} onToggleMenu={onToggleMobileMenu} onOpenNotifications={onOpenNotifications} hasUnreadActivity={hasUnreadActivity} activeView={activeView} />
        {children}
        <Footer />
      </main>
    </div>
  );
}
