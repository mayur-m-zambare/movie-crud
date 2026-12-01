export default function DeleteConfirmationToast({ movieTitle, onCancel, onConfirm }) {
  return (
    <div className="delete-confirm">
      <p>Delete "{movieTitle}" from your collection?</p>
      <div className="delete-confirm-actions">
        <button type="button" className="btn btn-ghost" onClick={onCancel}>
          Cancel
        </button>
        <button type="button" className="btn btn-danger" onClick={onConfirm}>
          Delete
        </button>
      </div>
    </div>
  );
}
