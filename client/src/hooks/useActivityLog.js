import { useState } from "react";

const ACTIVITY_KEY = "movie-crud-recent-activity";

function getSavedActivities() {
  try {
    const saved = JSON.parse(localStorage.getItem(ACTIVITY_KEY) || "[]");
    return Array.isArray(saved) ? saved.slice(0, 10) : [];
  } catch {
    return [];
  }
}

/** Owns recent activity and persists it in the browser's local storage. */
export function useActivityLog() {
  const [activities, setActivities] = useState(getSavedActivities);
  const [hasUnreadActivity, setHasUnreadActivity] = useState(
    () => getSavedActivities().length > 0
  );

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
        // The activity still appears for this session if storage is unavailable.
      }
      return updated;
    });
  }

  function markAsRead() {
    setHasUnreadActivity(false);
  }

  function clearActivities() {
    setActivities([]);
    setHasUnreadActivity(false);
    try {
      localStorage.removeItem(ACTIVITY_KEY);
    } catch {
      // Ignore storage errors; the in-memory list has still been cleared.
    }
  }

  return {
    activities,
    hasUnreadActivity,
    addActivity,
    markAsRead,
    clearActivities,
  };
}
