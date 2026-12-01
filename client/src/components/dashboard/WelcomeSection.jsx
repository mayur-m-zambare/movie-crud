import { Plus } from "lucide-react";

export default function WelcomeSection({ onAdd }) {
  return (
    <section className="welcome-row">
      <div>
        <span className="eyebrow">YOUR COLLECTION, YOUR STORY</span>
        <h1>Good evening, <em>Movie Lover.</em></h1>
        <p>Keep your favorites close. Discover your next obsession.</p>
      </div>
      <button className="btn btn-primary add-main" onClick={onAdd}><Plus size={17} /> Add movie</button>
    </section>
  );
}
