import { Plus, Popcorn } from "lucide-react";

export default function EmptyState({ query, genre, rating, activeView, onClearFilters, onAdd }) {
  const hasFilters = Boolean(query || genre || rating);
  const title = hasFilters ? "No matching movies" : activeView === "favorites" ? "No favorites yet" : "Your movie story starts here";
  const description = hasFilters ? "Try changing your search or filters." : activeView === "favorites" ? "Use the heart button on a movie to add it here." : "Add your first favorite movie and build your personal cinema.";
  return (
    <div className="empty-state">
      <div className="empty-icon"><Popcorn size={30} /></div>
      <h3>{title}</h3><p>{description}</p>
      <button className="btn btn-primary" onClick={hasFilters ? onClearFilters : onAdd}>
        {hasFilters ? "Clear filters" : <><Plus size={16} /> Add your first movie</>}
      </button>
    </div>
  );
}
