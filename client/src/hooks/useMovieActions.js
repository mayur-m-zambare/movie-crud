import { createElement, useState } from "react";
import toast from "react-hot-toast";
import { movieApi, getErrorMessage } from "../services/api";
import DeleteConfirmationToast from "../components/common/DeleteConfirmationToast";

/** Owns movie mutations: create, update, delete, and favorite toggling. */
export function useMovieActions({ modalMovie, refresh, addActivity, onSaved }) {
  const [saving, setSaving] = useState(false);

  async function saveMovie(payload) {
    setSaving(true);
    const isEditing = Boolean(modalMovie);

    try {
      if (isEditing) {
        await movieApi.update(modalMovie._id, payload);
      } else {
        await movieApi.create(payload);
      }

      onSaved();
      toast.success(
        isEditing
          ? "Movie updated successfully."
          : "Movie added to your collection."
      );

      const title = payload instanceof FormData ? payload.get("title") : "Movie";
      addActivity(
        isEditing ? "edit" : "add",
        isEditing
          ? `Updated "${title}"`
          : `Added "${title}" to your collection`
      );

      await refresh();
    } catch (requestError) {
      toast.error(getErrorMessage(requestError));
    } finally {
      setSaving(false);
    }
  }

  function deleteMovie(movie) {
    toast.custom(
      (toastItem) =>
        createElement(DeleteConfirmationToast, {
          movieTitle: movie.title,
          onCancel: () => toast.dismiss(toastItem.id),
          onConfirm: async () => {
            toast.dismiss(toastItem.id);
            try {
              await movieApi.remove(movie._id);
              toast.success("Movie deleted successfully.");
              addActivity(
                "delete",
                `Deleted "${movie.title}" from your collection`
              );
              await refresh();
            } catch (requestError) {
              toast.error(getErrorMessage(requestError));
            }
          },
        }),
      { duration: 5000 }
    );
  }

  async function toggleFavorite(movie) {
    try {
      await movieApi.toggleFavorite(movie._id);
      toast.success(
        movie.favorite
          ? "Removed from My Movies."
          : "Added to My Movies."
      );
      addActivity(
        movie.favorite ? "unfavorite" : "favorite",
        movie.favorite
          ? `Removed "${movie.title}" from My Movies`
          : `Added "${movie.title}" to My Movies`
      );
      await refresh();
    } catch (requestError) {
      toast.error(getErrorMessage(requestError));
    }
  }

  return { saving, saveMovie, deleteMovie, toggleFavorite };
}
