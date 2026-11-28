export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-box" role="alert">
      <div className="error-box__icon" aria-hidden="true">!</div>
      <div className="error-box__body">
        <strong>Oups, un problème est survenu</strong>
        <p>{message}</p>
      </div>
      {onRetry && (
        <button className="btn btn--outline" onClick={onRetry}>
          Réessayer
        </button>
      )}
    </div>
  );
}
