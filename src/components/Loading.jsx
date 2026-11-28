// Trois "tranches de livres" qui montent et descendent pendant le chargement (animation CSS).
export default function Loading({ message = "Chargement..." }) {
  return (
    <div className="loading" role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true">
        <span /><span /><span />
      </div>
      <p>{message}</p>
    </div>
  );
}
