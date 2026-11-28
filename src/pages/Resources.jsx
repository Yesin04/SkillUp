import { useEffect, useState } from "react";
import PageHeader from "../components/PageHeader";
import ResourceCard from "../components/ResourceCard";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";
import { CATEGORIES, searchResources } from "../services/resourceService";

export default function Resources({ favorites, onToggleFavorite }) {
  const [searchInput, setSearchInput] = useState(""); // ce que l'utilisateur tape
  const [query, setQuery] = useState("");             // la recherche validée (déclenche l'API)
  const [category, setCategory] = useState("");
  const [resources, setResources] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);      // incrémenté pour "Réessayer"

  // Se relance à chaque changement de recherche, de catégorie ou de reloadKey.
  useEffect(() => {
    let ignore = false; // évite d'afficher une réponse "périmée" si une nouvelle recherche a démarré

    async function loadResources() {
      setLoading(true);
      setError("");
      try {
        const result = await searchResources({ query, category });
        if (!ignore) {
          setResources(result.items);
          setTotal(result.total);
        }
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadResources();
    return () => {
      ignore = true; // fonction de nettoyage
    };
  }, [query, category, reloadKey]);

  function handleSubmit(event) {
    event.preventDefault();
    setQuery(searchInput.trim());
  }

  function handleReset() {
    setSearchInput("");
    setQuery("");
    setCategory("");
  }

  const hasFilters = query !== "" || category !== "";

  return (
    <>
      <PageHeader
        title="Catalogue de ressources"
        subtitle="Recherchez des livres et supports pédagogiques via Open Library."
      />

      <form className="toolbar card" onSubmit={handleSubmit}>
        <input
          type="search"
          className="input toolbar__search"
          placeholder="Rechercher un titre, un auteur, un mot-clé (ex. react, sql...)"
          value={searchInput}
          onChange={(event) => setSearchInput(event.target.value)}
          aria-label="Rechercher une ressource"
        />
        <select
          className="input toolbar__select"
          value={category}
          onChange={(event) => {
            setCategory(event.target.value);
            setQuery(searchInput.trim()); // applique aussi le texte déjà saisi
          }}
          aria-label="Filtrer par catégorie"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat.value} value={cat.value}>{cat.label}</option>
          ))}
        </select>
        <button type="submit" className="btn btn--primary">Rechercher</button>
        {hasFilters && (
          <button type="button" className="btn btn--ghost" onClick={handleReset}>Réinitialiser</button>
        )}
      </form>

      {loading && <Loading message="Recherche des ressources..." />}

      {!loading && error && (
        <ErrorMessage message={error} onRetry={() => setReloadKey((key) => key + 1)} />
      )}

      {!loading && !error && resources.length === 0 && (
        <EmptyState
          icon="?"
          title="Aucun résultat"
          text="Aucune ressource ne correspond à votre recherche. Essayez d'autres mots-clés ou une autre catégorie."
        />
      )}

      {!loading && !error && resources.length > 0 && (
        <>
          <p className="results-count">
            {total.toLocaleString("fr-FR")} résultat(s) — {resources.length} affiché(s)
          </p>
          <div className="grid grid--cards">
            {resources.map((resource) => (
              <ResourceCard
                key={resource.id}
                resource={resource}
                isFavorite={favorites.some((fav) => fav.id === resource.id)}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        </>
      )}
    </>
  );
}
