import { useState } from "react";

// Carte réutilisable : utilisée dans /ressources ET dans /favoris.
export default function ResourceCard({ resource, isFavorite, onToggleFavorite }) {
  const { title, author, year, pages, subjects, coverUrl, url } = resource;
  const [imageFailed, setImageFailed] = useState(false); // la couverture n'a pas pu se charger

  return (
    <article className="card resource-card">
      <div className="resource-card__cover">
        {coverUrl && !imageFailed ? (
          <img
            src={coverUrl}
            alt={`Couverture de ${title}`}
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="resource-card__placeholder" aria-hidden="true">
            {title.charAt(0).toUpperCase()}
          </div>
        )}
        <button
          className={isFavorite ? "fav-btn is-active" : "fav-btn"}
          onClick={() => onToggleFavorite(resource)}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
          title={isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
        >
          {isFavorite ? "✓" : "+"}
        </button>
      </div>

      <div className="resource-card__body">
        <h3 className="resource-card__title" title={title}>{title}</h3>
        <p className="resource-card__author">{author}</p>

        <div className="tags">
          {subjects.map((subject) => (
            <span key={subject} className="tag">{subject}</span>
          ))}
        </div>

        <p className="resource-card__meta">
          {year && <span>{year}</span>}
          {pages && <span>{pages} p.</span>}
        </p>

        <a className="resource-card__link" href={url} target="_blank" rel="noreferrer">
          Voir sur Open Library
        </a>
      </div>
    </article>
  );
}
