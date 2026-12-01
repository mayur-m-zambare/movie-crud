export default function ErrorState({ error, onRetry }) {
  return <div className="state-panel error-panel"><strong>Could not load your movies</strong><p>{error}</p><button className="btn btn-secondary" onClick={onRetry}>Try again</button></div>;
}
