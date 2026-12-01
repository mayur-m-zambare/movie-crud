import { Bell, X } from "lucide-react";

export function formatActivityTime(timestamp) {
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

export default function NotificationsModal({ activities, onClose, onClear }) {
  return (
    <div className="modal-backdrop notification-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="modal notification-modal" role="dialog" aria-modal="true" aria-label="Recent activity">
        <div className="modal-head notification-head">
          <div><span className="eyebrow">RECENT TASKS</span><h2>Notifications</h2></div>
          <button className="icon-btn" onClick={onClose} aria-label="Close notifications"><X size={18} /></button>
        </div>
        {activities.length ? (
          <div className="activity-list">
            {activities.slice(0, 10).map((activity) => (
              <article className="activity-item" key={activity.id}>
                <span className={`activity-icon activity-${activity.type}`}>{activity.type === "delete" ? "−" : activity.type === "edit" ? "✎" : "+"}</span>
                <div><p>{activity.message}</p><time>{formatActivityTime(activity.createdAt)}</time></div>
              </article>
            ))}
          </div>
        ) : (
          <div className="notification-empty"><Bell size={28} /><strong>No recent tasks</strong><p>Your movie additions, edits, deletes, and favorites will appear here.</p></div>
        )}
        {activities.length > 0 && <div className="modal-actions"><button type="button" className="btn btn-ghost" onClick={onClear}>Clear all</button></div>}
      </section>
    </div>
  );
}
