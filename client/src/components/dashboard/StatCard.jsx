export default function StatCard({ icon, label, value, note, color, compact }) {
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
