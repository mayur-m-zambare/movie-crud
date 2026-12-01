import { RefreshCw } from "lucide-react";

export default function SectionHeading({ activeView, total, onRefresh }) {
  return (
    <section className="section-heading">
      <div>
        <span className="eyebrow">{activeView === "favorites" ? "MY FAVORITES" : "THE COLLECTION"}</span>
        <h2>{activeView === "favorites" ? "My Movies" : "Your movies"} <span className="count-pill">{total}</span></h2>
      </div>
      <button className="text-btn" onClick={onRefresh}><RefreshCw size={14} /> Refresh</button>
    </section>
  );
}
